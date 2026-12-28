# Character Capture + Consent
Consent checkbox exact: I consent to creating a character from my face and voice. Store timestamp, IP hash, policy version. Liveness check — not a government ID verification: random 4-word phrase, head turn/tilt. Quality: 5s vertical, brightness/face size/blur/noise guidance. Voice 10-15s transcript match.
create table characters(id uuid primary key default gen_random_uuid(),user_id uuid,display_name text,status text check(status in('capturing','ready','failed','revoked')),consent_scope text default 'only_me' check(consent_scope in('only_me','approved','mutuals','everyone')),video_path text,voice_path text,liveness_score numeric,created_at timestamptz default now(),revoked_at timestamptz);
Private Supabase Storage bucket characters-private; RLS consent_scope; raw retention 30 days; revoke deletes media after 24h.
alter table generation_jobs add column character_id uuid references characters(id);
