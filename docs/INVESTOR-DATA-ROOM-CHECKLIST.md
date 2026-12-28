# Big Starz Media — Investor Data Room Checklist

Prepared: 2026-12-24. Status: preparation only. Nothing has been submitted to any investor, accelerator, AWS, or Google program. No screenshot images are included in this document; picture material from the user was treated as tasks to execute, not images to paste.

> For informational purposes only. This is not an offer to sell securities or a solicitation of an offer to buy securities. Any fundraising, SAFE, convertible note, or equity issuance requires qualified securities counsel before terms are offered to anyone.

## 1. What exists today (evidence, not claims)

| Asset | Evidence | Location / status |
|---|---|---|
| Live web app | Cloudflare Worker, verified HTTP 200 | https://big-starz-media.michellemcbean.workers.dev |
| App source | Animated neon Home/Discover/Create/Casting/Profile, Sora-style snap feed, avatars, Character Studio modal, invite loop, Starz Points/Gems, pay-first $19/$49/$99 awaiting-payment orders | `big-starz-web/index.html` + `assets/` artwork |
| Database schema | Supabase SQL: profiles, waitlist, investor_requests, creator_profiles, casting_applications, orders, generation_jobs, gem_transactions, kyc_records, cashout_requests, challenge_entries, provider_quota, invite_codes, characters | `big-starz-web/supabase/schema.sql`, `docs/INVITE-LOOP.md`, `docs/CHARACTER-CAPTURE.md` |
| Pitch deck (PPTX) | 10 slides, neon artwork, no blank slides | `big-starz-media-investor-pitch-deck/big-starz-media-investor-pitch-deck.pptx` |
| Pitch deck (Canva) | Design DAHeoVENhgY | https://canva.link/l7esiz1rtf3uey1 |
| Stripe | Connected; products/prices created $19 Starter / $49 Music Video Clip / $99 Artist Pack, tax code txcd_10000000, tax added on top | Payment links NOT created — Stripe Tax pending head-office address, no registrations |
| Connectors connected | Cloudflare, Canva, Figma, GitHub OAuth, Lovable (out of free credits), Replit (paid-plan blocked), Runway, Krea, Outlook bigstarzmedia@outlook.com, Meta Model API credential stored (read check tunnel-403 before reaching Meta) | `docs/CONNECTOR-AUDIT.md` |
| Android shell | Expo TypeScript files, Reanimated pinned 3.x for Moti, RevenueCat billing switch | `big-starz-expo/` |
| Entity | NOT formed yet. Direction: Delaware C-corp for venture path (no LLC). Arizona operating state, not tax-registered yet | Setup reminder Mon 2027-01-18 America/Phoenix |
| Generation economics | Meta Muse Video 2.0 verified $0.08/sec generated + $0.08/sec input, Muse Image $0.01/image, pay-as-you-go | 5s=$0.40, 15s=$1.20, 30s=$2.40 generation-only |

## 2. VC readiness — what investors actually weigh

From the user's VC-criteria picture task (Gompers et al., NBER 22587, survey of 885 VCs at 681 firms), executed as a checklist, not pasted as an image:

- Management team 95% — team slide, founder bio, advisors, hiring plan
- Business model 83% — pay-first packages, Gems economy, creator revenue share
- Product 74% — live demo link, demo account, roadmap
- Market 68% — TAM/SAM/SOM with sources, hip-hop/R&B creator economy sizing
- Company valuation 56% — expected exit 86%, comparable valuations 80%, target ownership 63%, investor competition 43%
- Fit with fund 50% — stage/sector/geo fit per target fund
- Value investor can add 46% — ask specifically: intros, label partnerships, cloud credits
- Industry 31%
- Team qualities: management ability 67%, industry experience 60%, passion 54%, teamwork 50%, prior startup experience 50%
- Financial measures: multiple on cash invested 63%, IRR 42%, NPV 22%

Do not cite social-media valuation figures or unsourced "up to" dollar claims in any deck or model.

## 3. Data room folders to build

### 01 — Company
- [ ] Delaware C-corp certificate of incorporation (after Jan 2027 formation)
- [ ] Bylaws, board consents, founder stock purchase agreements, 83(b) filings if applicable (counsel)
- [ ] EIN letter (free from IRS after formation)
- [ ] Arizona foreign qualification + Arizona TPT registration
- [ ] Cap table (founder %, option pool, any SAFEs — none yet)
- [ ] IP assignment agreements (founder → company), trademark search/filing for "Big Starz Media"
- [ ] Registered agent + head-office address (also unblocks Stripe Tax)

### 02 — Product
- [ ] Live demo link + reviewer/demo account credentials (share securely, never in chat)
- [ ] Product roadmap: Phase 1 web, Phase 2 Android/Play, Phase 7 community loop status
- [ ] Architecture diagram: Cloudflare + Supabase + Stripe + Meta/Krea/Runway provider chain
- [ ] Provider cost sheet: Meta $0.08/sec, reserves $0.80/$2.40/$7.20 per package
- [ ] Consent/likeness policy: 18+ only, own likeness only, revocation, AI disclosure, human moderation
- [ ] Privacy policy + Terms of Service URLs (required for Play Store too)

### 03 — Market & traction
- [ ] Waitlist count export (real numbers only, dated)
- [ ] Creator pipeline: founding creators contacted / applied / licensed
- [ ] Content metrics: posts, views, engagement (dated screenshots of analytics dashboards are evidence; do not fabricate)
- [ ] Letters of intent / partner emails if any
- [ ] Market sizing with cited sources

### 04 — Financials
- [ ] Pricing sheet: $19/$49/$99 packages, subscriptions Free/$9.99/$24.99/$59.99, Gems tiers Quartz→Diamond, 100 pts = $1
- [ ] Unit economics per package: price − provider reserve − Stripe fee (2.9% + 30¢ US online, verify current) − creator license share − tax
- [ ] 12–24 month forecast model with assumptions stated; $1M/year = $83,333/month math shown as aspiration, not guarantee
- [ ] Bank statements / Stripe dashboard export once live payments exist (none yet)
- [ ] Burn rate and runway once entity/bank exist

### 05 — Legal & compliance
- [ ] Likeness/voice consent form template (counsel-reviewed)
- [ ] Music rights policy: cleared/original only, sync + master both required
- [ ] KYC/AML plan for earned-Gem cash-out: web-only, creator-only, KYC-gated, 7-day hold, $25 minimum; purchased/gift Gems never cashable
- [ ] Securities counsel engagement before any raise
- [ ] Insurance quotes when revenue starts

### 06 — Team
- [ ] Founder bio + photo
- [ ] Advisor list (only people who agreed)
- [ ] Hiring plan tied to milestones

## 4. Gating rules

- Deck is never public; request/approval flow only (already in app).
- No valuation, exit, or return promises. The $500M figure is a long-term staged vision, not a current ask or supported valuation.
- No investor outreach until: entity formed, demo stable, waitlist/creator proof exists, counsel reviewed materials.
- Sensitive IDs (SSN/EIN/bank) only on official pages, never in chat or data room PDFs.

## 5. Eligibility / open questions for the founder

1. Legal founder name and address for Delaware formation (enter only on official filing pages)?
2. Any co-founders, advisors, or prior IP assignments?
3. Existing audience size by platform (real counts, dated)?
4. Founding creators already committed — names, consent status, license prices?
5. Domain owned? Trademark search done?
6. How much capital is actually being sought first, and for what 12-month milestones?
7. Any prior fundraising, SAFEs, loans, or revenue?
8. Willing to relocate/incorporate timeline if an accelerator requires it?

## 6. Next actions in order

1. Jan 18, 2027: Delaware C-corp → EIN → AZ foreign qualification/TPT → Stripe activation/Tax → payment links.
2. Publish Lovable version when free credits refill (daily 5, cap 30/month, resets 00:00 UTC); keep Cloudflare site as live proof meanwhile.
3. Collect real waitlist + creator applications; export dated counts weekly.
4. Counsel review of consent form, ToS, privacy policy.
5. Only then: AWS Activate / Google for Startups applications (see companion prep docs) and investor outreach.
