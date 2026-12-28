# Big Starz Media — Android APK / AAB / Google Play

App ID: `com.bigstarzmedia.app` · Name: Big Starz Media · Web dir: `dist/` (Capacitor)
Live web: https://big-starz-media.michellemcbean.workers.dev/app · Lovable: https://big-starz-media.lovable.app
Apparel: https://big-starz-apparel-shop-all-stores-fnxd.pages.grok.bot/ (linked as `/shop`)

## 1) Download the test APK (no Play Store, no Android Studio)
1. GitHub repo → **Actions** tab → latest **Android Build (APK + AAB)** run.
2. Scroll to **Artifacts** → download **`app-debug-apk`** → unzip → `app-debug.apk`.
   (Also attached to the GitHub Release tagged **`android-latest`**.)
3. Open/download the APK on the Android phone.
4. Tap it → when prompted, allow **Install unknown apps** for your browser/Files app
   (Settings → Apps → Special access → Install unknown apps) → **Install** → open **Big Starz**.
5. Play Protect warning on a debug/sideloaded build is normal: **More details → Install anyway**.
6. "App not installed"/conflict: uninstall the old Big Starz first, then install the new APK.
7. Repo setting needed once: Settings → Actions → General → Workflow permissions = **Read and write**
   (for the Release attach step).

Local alternative: `npm install && npm run build && npx cap sync android && cd android && ./gradlew assembleDebug`
→ `android/app/build/outputs/apk/debug/app-debug.apk`

## 2) PWABuilder fallback (no Capacitor build)
1. Go to https://www.pwabuilder.com
2. Paste the deployed app URL — Cloudflare `https://big-starz-media.michellemcbean.workers.dev/app`
   (or the Vercel URL once deployed, e.g. `https://<project>.vercel.app/app`).
3. Fix any manifest/service-worker warnings it reports (manifest + service worker + 192/512/maskable
   icons are already in `public/` and copied to `dist/` by `npm run build`).
4. **Package for stores → Android** → generate: **APK** for phone testing, **AAB** for Play.
5. Keep the signing key PWABuilder generates (download + back it up) — Play updates must use the
   same key. Do not mix PWABuilder signing with the Capacitor keystore below; pick one path for Play.

## 3) Google Play Console submission
### Account + app
1. https://play.google.com/console — pay the one-time **$25** registration fee and complete
   identity verification. (This is a real charge: only when you decide to submit.)
2. **Create app**: name **Big Starz Media**, default language English (US), App (not Game),
   Free. Package name is set by the AAB: `com.bigstarzmedia.app` — it can never change later.

### Signed AAB
3. Create the upload keystore **once** and back it up offline (losing it = losing update access):
   `keytool -genkeypair -v -keystore release.keystore -alias bigstarz -keyalg RSA -keysize 2048 -validity 10000`
4. Add GitHub → Settings → Secrets and variables → **Actions** secrets:
   - `KEYSTORE_BASE64` — output of `base64 -w0 release.keystore`
   - `KEYSTORE_PASSWORD` — keystore password you set
   - `KEY_ALIAS` — `bigstarz`
   - `KEY_PASSWORD` — key password you set
   Never commit `release.keystore` or these values to git/chat.
5. Re-run **Android Build (APK + AAB)** → download artifact **`app-release-aab`** (`app-release.aab`).
   Without the secrets the AAB is unsigned and Play will reject it.
6. Play Console → your app → **Test and release → Production (or Closed testing first)** →
   **Create new release** → upload `app-release.aab` → enroll in **Play App Signing** when prompted.

### Required declarations (App content section)
7. **Privacy policy URL** (must be live + publicly reachable before review):
   `https://big-starz-media.michellemcbean.workers.dev/privacy`
   **Terms URL**: `https://big-starz-media.michellemcbean.workers.dev/terms`
   ⚠️ Verify both actually load the real policy text (not the app home) before submitting —
   if they don't yet, publish the approved text there first. Same URLs go in the store listing.
8. **Data Safety** — declare what the app actually collects/shares, including:
   - Personal info: email address, name, user IDs (account/waitlist/casting/investor forms)
   - Photos/videos + audio/voice recordings: camera + microphone character capture
   - **Biometric-adjacent data**: face/voice likeness used to create a licensed character —
     declare under the closest Data Safety types (photos/videos, audio, personal info/other),
     state purpose = app functionality / account, consent-first, revocable, deletable
   - App activity: in-app actions, generated media, remix lineage
   - Financial info: purchase history (if/when payments run in-app)
   - Data encrypted in transit: **Yes** · Users can request deletion: **Yes** (provide the
     in-app/email deletion path) · Data shared with processors (Supabase, Stripe, AI render
     providers, HubSpot/Klaviyo) must be listed as sharing where applicable.
9. **AI-generated content declaration: YES** — AI music videos and licensed character likeness.
   In-app: label AI output, consent/licensing flow before any real person's likeness is used,
   report/block + moderation for user-generated content.
10. **Target audience / content rating**: adults (18+) — licensed likeness/casting; complete the
    IARC questionnaire honestly. Ads declaration: No (unless ads are added).
11. **Permissions**: CAMERA, RECORD_AUDIO, INTERNET, POST_NOTIFICATIONS (already injected by the
    workflow). Explain camera/mic in the listing + in-app before the system prompt.
12. **Digital goods**: if Starz Gems/packages are sold inside the Android app, Play policy
    generally requires **Google Play Billing** for in-app digital goods — keep web checkout
    (Stripe) for web, or add Play Billing/RevenueCat before selling in-app. Cash-out/KYC stays web.

### Reviewer access
13. **App access** section: provide a reviewer demo account (email + password entered only in
    Play Console, never in git) with **unlimited demo credits** and a **pre-made sample character**
    already licensed, so reviewers can test Create/@mention casting/remix without recording their
    own face or paying. Note in the instructions field exactly where to tap.

### Closed testing before production (new personal developer accounts)
14. **Closed testing** track → create release with the signed AAB → add **at least 12 testers**
    (email list or Google Group) → testers must **opt in and stay opted in for 14 continuous days**.
15. After 14 days with 12+ testers, apply for **production access** in Play Console and answer
    the production-access questionnaire. Then promote the release to Production.

### Store listing
16. Icon `public/icons/icon-512.png`, feature graphic (1024×500), phone screenshots of the real
    neon feed/create/casting UI, short + full description, category Music & Audio / Entertainment,
    contact email, privacy URL above.

## Exact manual steps only you can do
- [ ] Pay $25 Play Console fee + identity verification (your card/ID)
- [ ] Create + back up the release keystore; add the 4 GitHub Actions secrets above
- [ ] Approve final privacy/terms text and confirm `/privacy` + `/terms` URLs load it live
- [ ] Create the reviewer demo account (unlimited demo credits + sample character)
- [ ] Recruit + invite 12 closed testers; keep them opted in 14 days
- [ ] Confirm Data Safety / AI / rating answers match the live app before submitting
- [ ] Decide Play Billing vs web-only checkout before selling Gems/packages in-app
