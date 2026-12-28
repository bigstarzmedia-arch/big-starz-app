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

Live surfaces (keep all, do not delete): Cloudflare https://big-starz-media.michellemcbean.workers.dev/
(`/app`, `/investors`, `/shop`), Lovable https://big-starz-media.lovable.app,
apparel https://big-starz-apparel-shop-all-stores-fnxd.pages.grok.bot/,
Muse Space demo https://muse.ai/s/big-starz-media-xpl77t16k13xd/VfTze4_vOr82dn8m5VVtMbXVjlrs_a5m1AtfUzbapnA

## Vercel (config ready, not yet deployed)
`vercel.json` in this folder is deploy-ready: build `npm run build`, output `dist/`,
`cleanUrls`, rewrites `/app`, `/investors`, `/privacy`, `/terms` → `/index.html`,
redirect `/shop` → the apparel store, security + cache headers (icons immutable,
service worker/manifest short/no cache).

Status 2026-12-27: Vercel connector **not connected**, so no deployment was made and
no money was spent. To connect: https://agent.meta.ai/connectors/connect/vercel
Then import this folder as the project root (Root Directory = `big-starz-web`),
framework preset **Other**, and deploy — no domain or plan purchase needed for the
free `*.vercel.app` URL.

⚠️ **Vercel Hobby caveat:** the free Hobby plan is for personal/non-commercial use.
Big Starz is a commercial business, so Hobby is fine only for a preview/demo deploy;
running the real commercial site on Vercel requires a paid Pro plan (or keep production
on Cloudflare, which is already live). Do not upgrade/buy a domain without explicit approval.

## Environment variables
See `.env.example` for the full list (Supabase, Stripe, Meta/Krea/Runway, Klaviyo,
HubSpot portal 245999462, apparel/Space URLs). `VITE_*` = browser-safe public values only;
service-role/Stripe-secret/provider keys are server-only (Vercel/Cloudflare/Supabase secrets),
never in browser code or git.

## Android / Google Play
See `README-ANDROID.md`: GitHub Actions `app-debug-apk` artifact install, PWABuilder fallback,
signed AAB + keystore secrets, Play Console $25, Data Safety/AI declarations, 12 testers × 14 days.
