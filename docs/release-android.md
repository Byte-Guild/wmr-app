# Releasing to Google Play (Android)

## One-time setup
1. Google Play Console **organization** account (US$25 one-time; needs a D-U-N-S number and business verification).
2. Expo account (free) at expo.dev.
3. In Codespaces (or locally), inside `apps/mobile`:
   ```sh
   npx eas-cli login
   npx eas-cli init            # links the app to your Expo account (writes extra.eas.projectId to app.json)
   ```
   The Expo project belongs to the Expo organization `byte-guild` (`app.json` → `expo.owner`); the robot token in
   `EXPO_TOKEN` must be a robot of that organization.
4. Application ID is `com.byte_guild.wmrapp` (`app.json` → `expo.android.package`).
   It can be changed freely **until the first upload to Play Console**; after that it is permanent.

## Build
```sh
cd apps/mobile
npx eas-cli build -p android --profile preview      # APK of the production app for quick install on your phone
npx eas-cli build -p android --profile staging      # APK of "WMR Staging" (installs next to it, see docs/environments.md)
npx eas-cli build -p android --profile production   # AAB (Android App Bundle) for Google Play
```
The free Expo plan includes a limited number of low-priority builds per month; builds queue and may take a while.

### From GitHub Actions
The workflow **EAS build (Android APK)** (`.github/workflows/eas-build.yml`) starts an APK build by hand:
Actions → EAS build (Android APK) → Run workflow, with the profile `preview`, `staging` or `development`. It only uploads the project and exits (`--no-wait`); the APK
appears on expo.dev. It needs the repository secret `EXPO_TOKEN` (an Expo robot token) and `extra.eas.projectId`
in `app.json`. The first Android build had to be interactive to create the keystore; later builds reuse it.
The run summary also shows which build of the current Expo billing period this is and how many Android builds are left.
To see only that, tick **Jen ukázat zbývající buildy**: nothing is built.

## First upload (manual)
1. Play Console → Create app (name, language, free, app/game, declarations).
2. Testing → **Internal testing** → Create release → upload the `.aab` from the EAS build page.
3. Testers → create an email list (up to 100) → copy the opt-in link and open it on the phone.
4. Fill the store listing, content rating, **Data safety** (see below) and the privacy policy URL
   https://wmr.byte-guild.com/privacy.html (see `docs/privacy-policy.md`) before moving to closed/production testing.
   Add an Android OAuth client with the Play App Signing SHA-1 so Google sign-in works in the Play build.

### Data safety form
Without usage analytics in the uploaded build (production today, see `docs/analytics.md`) the app collects no data.
Optional sync stores the user's armies in their own Google Drive app folder (`docs/google-sync-setup.md`).

Once production measures, declare what Google Analytics collects after consent:

| Data type | Collected | Shared | Required or optional | Purpose |
|---|---|---|---|---|
| App activity → App interactions | yes | no | optional | Analytics |
| Device or other IDs (app instance ID) | yes | no | optional | Analytics |
| Location → Approximate location (from the IP address) | yes | no | optional | Analytics |

Data is encrypted in transit. Advertising ID: the app does not use it. Check the current wording of the form and
Google's own guidance for Firebase Analytics when you fill it in.

## Next uploads
Bump nothing by hand: `autoIncrement` raises `versionCode` on each production build. Optionally automate with
`npx eas-cli submit -p android --latest` once a Google service account key is set up.

## Publishing to the public
Organization accounts are exempt from the closed-test requirement for new personal accounts; check the current Play Console
requirements when you get there. Store name/description must not suggest the app is an official Games Workshop product.
