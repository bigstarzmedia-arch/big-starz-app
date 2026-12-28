# Invite Loop
create table invite_codes(id uuid primary key default gen_random_uuid(),code text unique,owner_user_id uuid,max_uses int default 4,used_count int default 0,created_at timestamptz default now(),expires_at timestamptz);
alter table profiles add column referred_by uuid;
Validation Edge Function in supabase/functions/validate-invite/index.ts; rate-limit by IP hash; consume atomically used_count<max_uses.
