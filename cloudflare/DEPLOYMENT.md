# Cloudflare Pages deployment
1. Create Supabase project, run `supabase/schema.sql`, enable RLS policies for public insert-only waitlist/investor/casting/challenge tables.
2. Put Supabase URL + anon key into `index.html` config or build-time env. Never put service-role, Stripe secret, or provider keys in browser.
3. Cloudflare dashboard → Workers & Pages → Create → Pages → Upload assets → upload this folder, or connect GitHub repo with output directory `big-starz-web`.
4. Project name: `big-starz-media`. Production URL will be `https://big-starz-media.pages.dev` if available.
5. Add custom domain in Cloudflare Pages → Custom domains after domain purchase/DNS.
6. Add server secrets in Pages → Settings → Environment variables for Stripe webhook/provider functions when backend functions are added.
7. Verify live URL: Home/Discover/Create/Casting/Profile, waitlist save, order mailto, Gems tip, investor form.
