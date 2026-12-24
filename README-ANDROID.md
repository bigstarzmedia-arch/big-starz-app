# Big Starz Media — Android APK / AAB

App ID: `com.bigstarzmedia.app` · Name: Big Starz Media · Web dir: `dist/`

## A) Fastest test APK (no Play Store, no Android Studio)
1. Push this folder to GitHub (`main` branch). GitHub Actions runs **Android Build (APK + AAB)** automatically.
2. Repo → **Actions** tab → latest run → **Artifacts** → download **`app-debug-apk`** (contains `app-debug.apk`).
   - Also attached to the GitHub Release tagged **`android-latest`**.
3. Transfer `app-debug.apk` to your Android phone (or download it directly on the phone from GitHub).
4. Tap the APK → allow **Install unknown apps** for your browser/Files app → Install → open **Big Starz**.
5. Repo settings needed: Settings → Actions → General → Workflow permissions = **Read and write** (for the Release attach step). No other settings.

Local alternative: `npm install && npm run build && npx cap add android && npx cap sync android && cd android && ./gradlew assembleDebug`
APK path: `android/app/build/outputs/apk/debug/app-debug.apk`

## B) PWABuilder alternative
1. Go to https://www.pwabuilder.com → paste the deployed URL (`https://big-starz-media.michellemcbean.workers.dev/app`).
2. **Package for Android** → download APK (test) / AAB (Play). Manifest + service worker + icons are already in `public/`.

## C) Google Play Store submission
1. Pay the one-time **$25** at https://play.google.com/console and verify identity.
2. Create app: **Big Starz Media**, package `com.bigstarzmedia.app`.
3. Upload the **signed AAB**: Actions artifact **`app-release-aab`** (`app-release.aab`).
   Signing secrets to add in GitHub → Settings → Secrets and variables → Actions:
   - `KEYSTORE_BASE64` — `base64 -w0 release.keystore`
   - `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`
   Create keystore once: `keytool -genkeypair -v -keystore release.keystore -alias bigstarz -keyalg RSA -keysize 2048 -validity 10000`
   Without secrets the AAB builds unsigned and Play will reject it — signing is required.
4. **Data Safety** form: declare email/account data, camera + microphone (face/voice character capture), generated media, app activity. Data encrypted in transit; deletion on request.
5. **AI-generated content declaration: YES** — AI music videos + licensed character likeness.
6. **Privacy Policy URL + Terms URL must be live** before submission: use `/privacy` and `/terms` on the company site.
7. **Reviewer demo account**: provide login with unlimited demo credits + a pre-made character so reviewers can test @mention casting without recording their face.
8. **Closed testing**: 12 testers opted in continuously for **14 days** before applying for production access (new personal developer accounts).
9. Store listing: icon `public/icons/icon-512.png`, feature graphic + screenshots from the neon artwork, short/full description, category Music & Audio / Entertainment, content rating questionnaire (IARC).

## D) Sideload troubleshooting
- "Install unknown apps": Settings → Apps → Special access → Install unknown apps → allow your browser/Files.
- Play Protect warning on debug APK: tap **More details → Install anyway** (normal for sideloaded debug builds).
- "App not installed" / conflict: uninstall the old Big Starz first, then install the new APK.
- Permissions: camera/mic/notifications are requested in-app (Character Studio); deny = that feature only is blocked.

## What only you must do manually
- $25 Play Console fee + identity verification
- Add the 4 signing secrets above (or approve generating a keystore)
- Invite 12 closed testers
- Approve privacy/terms text going live at /privacy and /terms
