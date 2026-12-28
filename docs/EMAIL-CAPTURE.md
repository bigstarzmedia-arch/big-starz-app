# Email Capture
Landing live on Cloudflare Worker; waitlist form stores local + Supabase REST when keys configured; UTM/source captured in JS. Brevo custom connector message: Create custom connector for Brevo REST https://api.brevo.com/v3 header api-key: create/update contact, add to list, send transactional email, contact stats. Key only in Secure Vault. Duplicate email message: You're already on the list. Fallback Mailrelay.
SQL: create table waitlist(id uuid primary key default gen_random_uuid(),email citext unique,source text,utm jsonb,created_at timestamptz default now());
