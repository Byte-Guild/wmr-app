# Environments: development, staging, production

| | Development | Staging | Production |
|---|---|---|---|
| Code | branches and PRs | `main` | release tag `vX.Y.Z` (planned) |
| Web + data | local `expo start --web` | https://byte-guild.github.io/wmr-app/ (GitHub Pages) | own domain on Cloudflare Pages (planned, after the domain byte-guild.com is bought) |
| Android app | "WMR Dev", `com.byte_guild.wmrapp.dev` | "WMR Staging", `com.byte_guild.wmrapp.staging` | "Warmaster Revolution App", `com.byte_guild.wmrapp` |
| EAS profile / update channel | `development` | `staging` (updates on every merge to `main`) | `preview` (APK), `production` (AAB for Google Play) |

## App variants

`apps/mobile/app.json` holds the production configuration. `apps/mobile/app.config.ts` changes the app name, the
Android package and the iOS bundle id by the environment variable `APP_VARIANT` (`development`, `staging`,
`production`; unset = production), see `apps/mobile/variants.ts`. Each variant is a separate app on the phone with
its own saved armies, so all three can be installed side by side. Settings → About shows the variant next to the
version for non-production builds.

- Local: `APP_VARIANT=staging npx expo start` (in `apps/mobile`).
- EAS: the profile sets `APP_VARIANT` (`apps/mobile/eas.json` → `build.<profile>.env`).
- GitHub Actions: **EAS build (Android APK)** → Run workflow → choose the profile.
- Data address: each variant has a default index URL (`variants.ts`); `PACK_INDEX_URL=<url>` overrides it at build
  time, e.g. to test packs from a local server. The app reads it from `extra.packIndexUrl` (`src/config.ts`).

Every new variant needs once:
1. Its first EAS build run interactively (`npx eas-cli build -p android --profile staging`) so EAS creates its keystore.
2. An Android OAuth client in Google Cloud for its package and the SHA-1 of that keystore (Google sign-in for sync),
   see `docs/google-sync-setup.md`.

## Updates without a new build (Expo Update)

`expo-updates` is configured with `runtimeVersion` policy `fingerprint` (`app.json`) and one channel per EAS profile
(`eas.json`: `development`, `staging`, `preview`, `production`). The workflow **EAS update (staging)**
(`.github/workflows/eas-update.yml`) publishes the JavaScript and bundled data of every merge to `main` to the channel
`staging`; "WMR Staging" downloads it on the next start. An update reaches only builds with the same fingerprint of the
native part: after a change to native dependencies or `app.json`, build `staging` again. The free Expo plan includes
15 Android builds a month and 1,000 monthly active users for updates.

## Next steps (planned)

1. A "Release" workflow with the GitHub environment `production` (approval required): tag `vX.Y.Z`, deploy web and
   data to Cloudflare Pages on the own domain, then an update to the channel `production` or a production build for
   Google Play. Needs the domain byte-guild.com and a Cloudflare account.
2. Then the web on GitHub Pages becomes staging only (`APP_VARIANT=staging` in `publish-data.yml`) and the production
   app reads data from the own domain (`variants.ts`).
