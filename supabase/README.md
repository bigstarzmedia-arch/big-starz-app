# Supabase — Big Starz
Run `schema.sql` then `rls.sql` in Supabase SQL editor. Deploy: `supabase functions deploy waitlist invite character gems orders`.
Secrets (server only): `supabase secrets set SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=...` — never in client/chat/repo.
Not live until project keys/RLS applied and functions deployed; test waitlist insert, duplicate, invite consume, character consent/revoke, gem spend insufficient, order awaiting-payment.
