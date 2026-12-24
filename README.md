# Big Starz Media Web App
Real static web app source: animated neon single-page app with Home, Discover, Create, Casting, Profile, waitlist/investor forms, Starz Gems, pay-first packages, VC/AWS/Google task sections. No screenshot images are embedded; picture tasks are executed as checklists/sections.

## Run locally
Open `index.html` or serve folder: `python3 -m http.server 8080`.

## Data
Forms/orders save to localStorage immediately. To store in Supabase, create project, run `supabase/schema.sql`, enable RLS, then set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `index.html` config.

## Payments/KYC honesty
Stripe products exist for $19/$49/$99, but live payment links require Delaware C-corp/EIN/Arizona TPT/Stripe Tax head office. Until then orders are awaiting-payment and open invoice email. KYC/cash-out are gated; no fake checkout, render, or cash-out.

## Deploy
See `cloudflare/DEPLOYMENT.md`. Lovable/Replit/GitHub can import this folder; Cloudflare Pages can upload it directly.
