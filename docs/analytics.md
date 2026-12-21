# Usage analytics

Status: **nothing is sent anywhere yet.** Development and staging only print events to the console; in production
the measurement and the consent question are switched off. Google Analytics 4 (GA4) comes in a follow-up change,
together with the new privacy policy.

## Rules

- **Opt-in.** Nothing is measured before the user chooses *Allow*. The card on the Armies screen does not block the
  app and both buttons look the same. The choice can be changed in Settings → Usage analytics.
- Consent is valid for 12 months; after a refusal the app asks again after 6 months at the earliest
  (`src/analytics/consent.ts`). The choice, its date and the version of the text are stored on the device.
- When the purpose, the scope or the processor changes, raise `CONSENT_VERSION`: older consent stops being valid.
- **Never sent:** army names, share codes, search text, the Google account email, backups, the local id of an army.
  Ids from packs other than the official ones are sent as `custom`.
- Turning measurement off stops the collection and deletes the identifier on the device.

## Code (`apps/mobile/src/analytics`)

- `events.ts`: all events and their parameters (types), and pure functions which turn an army edit into events.
- `consent.ts`: validity of the consent.
- `tracker.ts`: the only gate; without consent the backend does not even start.
- `index.tsx`: selects the backend by app variant, `track()`, `ConsentProvider`, `useConsent()`.

A new event: add it to `Events` in `events.ts`, call `track()`, and add it to the table below.

## Events

Events about an army carry `army_id`, `army_size` and `pack`.

| Event | When | Extra parameters |
|---|---|---|
| `screen_view` | a screen opens | `screen_name`, `item_id` (library army, game table) |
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

User properties: `app_language`, `rules_language`, `armies_language`, `theme`, `army_view`, `army_order`, `sync`,
`armies_count` (range only).
