# Usage analytics

Status by variant (`apps/mobile/variants.ts`):

| Variant | Measurement |
|---|---|
| development | events are only printed to the console |
| staging | sent to Google Analytics 4 (GA4), Firebase project `wmr-app-staging`, after consent |
| production | off, the app does not even ask; waits for its own Firebase project |

## Rules

- **Opt-in.** Nothing is measured before the user chooses *Allow*. The card on the Armies screen does not block the
  app and both buttons look the same. The choice can be changed in Settings → Usage analytics.
- Consent is valid for 12 months; after a refusal the app asks again after 6 months at the earliest
  (`src/analytics/consent.ts`). The choice, its date and the version of the text are stored on the device.
- When the purpose, the scope or the processor changes, raise `CONSENT_VERSION`: older consent stops being valid.
- **Never sent:** army names, share codes, search text, the Google account email, backups, the local id of an army.
  Ids from packs other than the official ones are sent as `custom`.
- Turning measurement off stops the collection and deletes the identifier on the device.
- No advertising: no advertising ID, no Google Signals, no ad personalization, and all ad consents are denied.
- What users are told is in the privacy policy (`docs/privacy-policy.md` and `apps/mobile/public/privacy.html`).

## Code (`apps/mobile/src/analytics`)

- `events.ts`: all events and their parameters (types), and pure functions which turn an army edit into events.
- `consent.ts`: validity of the consent.
- `tracker.ts`: the only gate; without consent the backend does not even start.
- `ga.ts`, `gaNative.ts`, `gaWeb.ts`: Google Analytics for Android (`@react-native-firebase/analytics`) and for web
  (`gtag.js`). They load on first use, so without consent no Google script gets on the page.
- `index.tsx`: selects the backend by app variant, `track()`, `ConsentProvider`, `useConsent()`.

On Android the native library starts with the app, before any JavaScript. `apps/mobile/firebase.json` therefore turns
the collection off by default; `gaNative.ts` turns it on after consent. The switch survives a restart, so `tracker.ts`
turns it off again when a stored consent has expired. `app.json` → `android.blockedPermissions` removes the
advertising ID permissions which the library would add.

A new event: add it to `Events` in `events.ts`, call `track()`, and add it to the table below.

## Events

Events about an army carry `army_id`, `army_size` and `pack`.

| Event | When | Extra parameters |
|---|---|---|
| `screen_view` | a screen opens | `screen_name`, `content_id` (library army, game table) |
| `army_created` | new army or a copy | `method` |
| `army_imported` | backup or share codes imported | `method`, `added`, `updated`, `invalid` |
| `army_deleted` | army deleted | |
| `army_resized` | size of the game changed | `previous_size` |
| `army_data_updated` | army moved to other data packs | |
| `army_completed` | leaving an edited army which became complete (no problems, at least 90 % of points) | `points`, `fill_percent`, `unit_count` |
| `army_invalid` | leaving an edited army with problems, once per kind of problem | as above, `issue_code`, `unit_id` |
| `unit_added`, `unit_removed` | unit or character | `unit_id` |
| `extra_added`, `extra_removed` | mount or another extra | `unit_id`, `extra_id` |
| `item_added`, `item_removed` | magic item | `unit_id`, `magic_item_id` |
| `regiment_added`, `regiment_removed` | Regiment of Renown | `unit_id` |
| `army_shared` | code or list copied or shared | `content`, `method` |
| `play_opened` | switch to Play (army view Play / Edit) | |
| `library_part_opened` | another part of an army in the Library | `part` (only `army_id` from the common ones) |
| `backup_saved` | backup saved | `method` |
| `sync_enabled`, `sync_disabled`, `sync_failed` | Google Drive sync | `delete_remote`; `reason` |
| `packs_checked`, `pack_installed`, `pack_activated` | data packs | `available`; `pack` |
| `setting_changed` | a setting changed | `setting`, `value` |

On the web, `screen_view` also sets `page_title` to the screen name, because GA4 reports take the screen name from the
page title there ("Page title and screen name").

User properties: `app_language`, `rules_language`, `armies_language`, `theme`, `army_view`, `army_order`, `sync`,
`armies_count` (range only).

## Turning on a variant

1. Create a Firebase project with Google Analytics, an Android app with the exact package of the variant, and a web app.
2. Save its `google-services.json` as `apps/mobile/firebase/google-services.<variant>.json`. It holds no secrets: the
   same values are in every published APK.
3. Add `analytics` with this file and the web `G-…` id to the variant in `variants.ts`. `app.config.ts` then adds the
   native Firebase plugins; a test checks that the file matches the package.
4. Make a new Android build. An Expo update is not enough, the native part changes.
5. In Google Analytics → Admin:
   - Data collection and modification → Data retention: event and user data 14 months, *Reset user data on new activity* off (the
     privacy policy promises deletion after 14 months at the latest),
   - Data streams → web → Enhanced measurement: off (the app sends its own `screen_view`, and moving between screens
     would be counted as page views),
   - Data collection: Google Signals off,
   - Custom definitions: register the parameters and user properties you want in reports (`army_id`, `army_size`,
     `unit_id`, `magic_item_id`, `issue_code`, …). Reports show them only from that moment on.

iOS is not connected yet: it needs an iOS app in the Firebase project, `ios.googleServicesFile` and a check of
the library's iOS build requirements. Until then an iOS build does not measure and does not ask.
