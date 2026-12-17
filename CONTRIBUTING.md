# Contributing

## Adding or fixing an army

1. Edit or add `packages/data/packs/armies/armies/<army-id>.json` (model: `packages/data/src/types.ts`).
   Experimental/developmental changes go to `packages/data/packs/armies-experimental/armies/` – an army file there replaces
   the official army with the same id for users of the experimental pack. To add units, rules, items or spells to an
   official army without copying it, use a patch `packages/data/packs/armies-experimental/patches/<army-id>.json`
   (`ArmyPatch` in `types.ts`: `units`, `replaceUnits`, `rules`, `replaceRules`, `items`, `spells`, `replaceSpells`,
   `removeSpells`, `constraints`, `minCredits`); new armies go to `armies/`. Content from the rulebook (and anything
   that is in both books, e.g. general magic items) goes to the rules pack `packages/data/packs/rules/`. Bump `version` in the pack's `pack.json`
   when the content of a pack changes, otherwise users will not be offered the update.
   - Unit ids: lowercase `[a-z0-9-]` only (they appear in share codes and must stay stable).
   - `min` / `max` are per full 1000 points, exactly as printed in the book. `null` = no limit.
   - Special rules: summarise in your own words; the book remains the authoritative text.
   - Rules that don't fit min/max (e.g. "needs Flagellants") go to `constraints` / `minCredits`.
2. Run `pnpm data:build && pnpm test`.
3. Add or extend a test in `packages/core/test` for any army-specific rule.
4. Open a PR that cites the book version and page.

## Conventions

- TypeScript, erasable syntax only (no enums / parameter properties), `.ts` import extensions.
- Game logic belongs in `packages/core` (no React, no I/O). UI stays thin.
- Never change an existing unit id; share codes depend on it. Bump the pack `version` when the data changes.
- Saved armies and share codes are pinned to `packId@version`; old versions stay valid on devices that installed them.
- UI text lives in `apps/mobile/src/i18n` (`en.ts` is the source, `cs.ts` must have the same keys and placeholders; `pnpm test` checks it). Game data (unit names, rules) stays in English.
- UI building blocks are in `apps/mobile/src/ui` and colours/fonts in `apps/mobile/src/theme.ts` (Parchment and Night palettes). Touch targets are at least 44 px.

## Licence

Code is licensed under the [MIT License](LICENSE); by contributing code you agree to license it under the same terms.
Game data in `packages/data/packs` is used with the permission of the Warmaster Rules Committee (WMRC) and is not
covered by the MIT License.
