# Environments: development, staging, production

| | Development | Staging | Production |
|---|---|---|---|
| Code | branches and PRs | `main` | release tag `vX.Y.Z` (planned) |
| Web + data | local `expo start --web` | https://byte-guild.github.io/wmr-app/ (GitHub Pages) | https://wmr.byte-guild.com/ (Cloudflare Pages, workflow Release) |
| Usage analytics | console only | Google Analytics, project `wmr-app-staging` | off for now (see `docs/analytics.md`) |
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

## App icons and the non-production banner

Every variant has its own icon (motif "Prapor", a banner on a spear; own drawing, no Games Workshop artwork):
production on parchment, `staging` on orange with the label STAGING, `development` on blue with the label DEV.
`variants.ts` (`VARIANT_BRAND`, `variantIcons`) holds the colours and paths, `app.config.ts` sets `icon`, `ios.icon`,
`android.adaptiveIcon` (incl. the monochrome themed icon) and `web.favicon`. Files are in `apps/mobile/assets/brand/`,
drawn by `tools/brand/brand.ts` and rendered with `node tools/brand/render.ts` (needs Playwright). Icons are native:
a change needs a new build, an Expo update does not change them.

The launch screen (`expo-splash-screen` plugin in `app.config.ts`) shows the same banner (`splash.png`) on the variant
colour until the fonts are loaded. It is native too, so a change needs a new build.

Non-production builds show a thin strip in the variant colour under the status bar (`src/ui/VariantBanner.tsx`).
Tapping it shows build details (variant, version, channel, update, data URL) to copy into a bug report; the same
details are under Settings → About in every variant.

## Updates without a new build (Expo Update)

`expo-updates` is configured with `runtimeVersion` policy `fingerprint` (`app.json`) and one channel per EAS profile
(`eas.json`: `development`, `staging`, `preview`, `production`). The workflow **EAS update (staging)**
(`.github/workflows/eas-update.yml`) publishes the JavaScript and bundled data of every merge to `main` to the channel
`staging`; "WMR Staging" downloads it on the next start. An update reaches only builds with the same fingerprint of the
native part: after a change to native dependencies or `app.json`, build `staging` again. The free Expo plan includes
15 Android builds a month and 1,000 monthly active users for updates.

## Release to production

1. Raise `expo.version` in `apps/mobile/app.json` in a normal PR and merge it.
2. GitHub → Releases → *Draft a new release* → new tag `vX.Y.Z` (same version) on `main` → *Publish release*.
3. The workflow **Release (production)** (`.github/workflows/release.yml`) checks the tag, the version and the tests,
   then waits for approval in the GitHub environment `production`.
4. After approval it builds the web app and the data packs and deploys them to Cloudflare Pages (project `wmr-app`,
   https://wmr.byte-guild.com). With the repository variable `PRODUCTION_OTA=true` it also sends an Expo Update
   to the channel `production`.
5. A production build for Google Play stays manual: `npx eas-cli build -p android --profile production`.

One-time setup:
- Cloudflare: account and an API token with *Cloudflare Pages: Edit*. The first release creates the Pages project
  `wmr-app`; then add the custom domain `wmr.byte-guild.com` to it.
- GitHub: environment `production` with *Required reviewers* and deployment tags `v*`; secrets
  `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; optional variables `PRODUCTION_URL`, `PRODUCTION_OTA`
  (then also `EXPO_TOKEN` in the environment).

## Domain byte-guild.com

- DNS on Cloudflare. `wmr.byte-guild.com` is a custom domain of the Cloudflare Pages project `wmr-app`.
- Email Routing forwards `support@byte-guild.com` (privacy policy, Google Play, Google consent screen).
- The domain is verified in Google Search Console (needed for the Google consent screen branding) and on the GitHub
  organization.
- The production app variant reads data from `https://wmr.byte-guild.com/data/index.json` (`variants.ts`); staging
  and development read from GitHub Pages.
