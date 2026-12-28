-- Big Starz RLS. Run after schema.sql. No secrets. Service role bypasses RLS (Edge Functions only).
create extension if not exists pgcrypto;
alter table profiles add column if not exists user_id uuid unique, add column if not exists referred_by uuid;
create table if not exists invite_codes(id uuid primary key default gen_random_uuid(),code text unique not null,owner_user_id uuid,max_uses int default 4 check(max_uses>0),used_count int default 0 check(used_count>=0),expires_at timestamptz,created_at timestamptz default now());
create table if not exists characters(id uuid primary key default gen_random_uuid(),user_id uuid not null,display_name text,status text default 'capturing' check(status in('capturing','ready','failed','revoked')),consent_scope text default 'only_me' check(consent_scope in('only_me','approved','mutuals','everyone')),video_path text,voice_path text,liveness_score numeric,policy_version text,consented_at timestamptz,revoked_at timestamptz,created_at timestamptz default now());
alter table generation_jobs add column if not exists character_id uuid references characters(id), add column if not exists credits_charged int default 0;
alter table orders add column if not exists user_id uuid, add column if not exists email text;
alter table waitlist add constraint waitlist_email_unique unique(email);
-- enable RLS
do $$ declare t text; begin foreach t in array array['profiles','waitlist','investor_requests','creator_profiles','casting_applications','orders','generation_jobs','gem_transactions','kyc_records','cashout_requests','challenge_entries','provider_quota','invite_codes','characters'] loop execute format('alter table %I enable row level security',t); end loop; end $$;
-- helper admin via JWT claim app_role=admin (set server-side only)
create or replace function is_admin() returns boolean language sql stable as $$ select coalesce(auth.jwt()->>'app_role','')='admin' $$;
-- profiles: own read/update, admin all
create policy profiles_own on profiles for all using(user_id=auth.uid() or is_admin()) with check(user_id=auth.uid() or is_admin());
-- waitlist/investor/casting/challenge: anon insert only, admin read (no public email leak)
create policy waitlist_insert on waitlist for insert with check(email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
create policy waitlist_admin on waitlist for select using(is_admin());
create policy investor_insert on investor_requests for insert with check(true);
create policy investor_admin on investor_requests for select using(is_admin());
create policy casting_insert on casting_applications for insert with check(true);
create policy casting_admin on casting_applications for select using(is_admin());
create policy challenge_insert on challenge_entries for insert with check(true);
create policy challenge_admin on challenge_entries for select using(is_admin());
-- creator profiles public read if not paused/revoked, admin write
create policy creators_public on creator_profiles for select using(paused=false and revoked=false or is_admin());
create policy creators_admin on creator_profiles for all using(is_admin()) with check(is_admin());
-- orders/jobs own or admin; insert own/anon awaiting payment only (Edge Function preferred)
create policy orders_own on orders for select using(user_id=auth.uid() or is_admin());
create policy orders_insert on orders for insert with check(status='awaiting_payment_do_not_render' and amount in(19,49,99));
create policy jobs_admin on generation_jobs for all using(is_admin()) with check(is_admin());
-- gems: own read, NO client insert/update (RPC/Edge only prevents minting)
create policy gems_own_read on gem_transactions for select using(profile_id in(select id from profiles where user_id=auth.uid()) or is_admin());
-- kyc/cashout own read, admin write
create policy kyc_own on kyc_records for select using(profile_id in(select id from profiles where user_id=auth.uid()) or is_admin());
create policy cashout_own on cashout_requests for select using(profile_id in(select id from profiles where user_id=auth.uid()) or is_admin());
create policy quota_admin on provider_quota for all using(is_admin()) with check(is_admin());
-- invite codes: no public read (brute force), owner read, admin all; validation via Edge Function service role
create policy invite_owner on invite_codes for select using(owner_user_id=auth.uid() or is_admin());
create policy invite_admin on invite_codes for all using(is_admin()) with check(is_admin());
-- characters consent scope
create policy characters_read on characters for select using(status<>'revoked' and (consent_scope='everyone' or user_id=auth.uid() or is_admin()));
create policy characters_own_write on characters for all using(user_id=auth.uid() or is_admin()) with check(user_id=auth.uid() or is_admin());
-- atomic invite consume (service role / security definer, revoke public)
create or replace function consume_invite(p_code text) returns boolean language plpgsql security definer set search_path=public as $$ declare ok boolean; begin update invite_codes set used_count=used_count+1 where code=p_code and used_count<max_uses and (expires_at is null or expires_at>now()) returning true into ok; return coalesce(ok,false); end $$;
revoke all on function consume_invite(text) from public, anon, authenticated;
-- atomic gem spend: balance check per bucket, gift/purchased never cashable enforced in cashout function
create or replace function spend_gems(p_profile uuid,p_bucket text,p_amount int,p_reason text) returns boolean language plpgsql security definer set search_path=public as $$ declare bal int; begin if p_amount<=0 then return false; end if; select coalesce(sum(amount),0) into bal from gem_transactions where profile_id=p_profile and bucket=p_bucket; if bal<p_amount then return false; end if; insert into gem_transactions(profile_id,bucket,amount,reason) values(p_profile,p_bucket,-p_amount,p_reason); return true; end $$;
revoke all on function spend_gems(uuid,text,int,text) from public, anon, authenticated;
-- private storage bucket (run once; policies owner-only)
insert into storage.buckets(id,name,public) values('characters-private','characters-private',false) on conflict(id) do nothing;
create policy char_storage_own on storage.objects for all using(bucket_id='characters-private' and (storage.foldername(name))[1]=auth.uid()::text) with check(bucket_id='characters-private' and (storage.foldername(name))[1]=auth.uid()::text);

-- ===== Sora mechanics + apparel shop RLS (2026-12-27) =====
do $$ declare t text; begin foreach t in array array['character_clips','character_consent_grants','videos','store_orders'] loop execute format('alter table %I enable row level security',t); end loop; end $$;
-- clips/grants: character owner only (private capture, never public)
create policy clips_owner on character_clips for all using(character_id in(select id from characters where user_id=auth.uid()) or is_admin()) with check(character_id in(select id from characters where user_id=auth.uid()) or is_admin());
create policy grants_owner on character_consent_grants for all using(character_id in(select id from characters where user_id=auth.uid()) or is_admin()) with check(character_id in(select id from characters where user_id=auth.uid()) or is_admin());
-- @mention eligibility: only_me=owner, approved=grant, mutuals/everyone handled with follow graph server-side; revoked never
create or replace function character_mention_allowed(p_character uuid,p_user uuid) returns boolean language sql stable as $$
 select exists(select 1 from characters c where c.id=p_character and c.status<>'revoked' and (
   c.user_id=p_user or c.consent_scope='everyone'
   or (c.consent_scope='approved' and exists(select 1 from character_consent_grants g where g.character_id=c.id and g.grantee_user_id=p_user and g.revoked_at is null))
   or c.consent_scope='mutuals')) $$;
-- videos: public read (AI label columns always present), owner/admin write
create policy videos_public_read on videos for select using(true);
create policy videos_owner_write on videos for all using(creator_id=auth.uid() or is_admin()) with check(creator_id=auth.uid() or is_admin());
-- store orders: admin read only; inserts via service-role webhook stub only
create policy store_orders_admin on store_orders for select using(is_admin());
