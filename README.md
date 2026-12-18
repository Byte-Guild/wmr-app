# Warmaster Revolution App

Free, open-source, **offline-first** companion app (army builder with rules checking, quick reference for play) for the tabletop game
[Warmaster Revolution](https://www.wm-revolution.com/). Android first, then tablets, iOS and web.
A community project maintained by [Byte Guild](https://github.com/Byte-Guild); not an official Games Workshop product.

> Status: early version. All 25 armies, the Regiments of Renown and the magic items are imported (Armies book v2.26);
> the builder validates army lists against the books, shows a quick reference (stats, special rules, items) for play,
> shares/backs up armies as plain text codes, and can download, verify and switch
> between data packs (stable / experimental / custom) without reinstalling the app.

## Repository layout

| Path | What |
|---|---|
| `packages/data` | Swappable **data packs** (`packs/<pack>/armies/*.json`), data model, validation, build/publish script |
| `packages/core` | Pure TypeScript logic: army validation, points, share codes (no UI, fully tested) |
| `apps/mobile` | Expo (React Native) app for Android / iOS / web |
| `docs/adr` | Architecture decision records |

## Getting started

Fastest: open the repo in **GitHub Codespaces** (the dev container installs everything).

Locally (Node >= 22.18, pnpm):

```sh
pnpm install
pnpm data:build      # regenerate packages/data/src/bundled.generated.ts after editing packs/*
pnpm test
pnpm typecheck
cd apps/mobile && npx expo install --fix && pnpm start   # first run aligns Expo package versions
```

## Data packs

Use the web version at https://wmr.byte-guild.com/ (production releases). The staging build of `main` is at https://byte-guild.github.io/wmr-app/ (rebuilt automatically, or run the workflow "Publish web app and data packs" in the Actions tab).

Data is delivered as packs published to GitHub Pages (`index.json` + `packs/*.json`), in two types: **rules**
(`wmr-rules`, from the rulebook) and **armies** (`wmr-armies`, from the army book). The app ships with both (works
offline) and can install others (e.g. `wmr-armies-experimental`) on demand; each saved army records its creation date
and the rules and armies packs it was built with, and stays pinned to them.
Details: [ADR 0004](docs/adr/0004-data-packs.md), [ADR 0005](docs/adr/0005-rules-and-armies-packs.md).

## Contributing army data

Official army data lives in `packages/data/packs/armies/armies/<army>.json` (Regiments of Renown in
`packs/armies/regiments.json`); experimental changes go to `packages/data/packs/armies-experimental/` (`armies/` for new or replaced armies,
`patches/` for additions to official armies; currently the experimental units and armies from warmaster.info).
Each army file also carries the army's spell list (`spells`, ids prefixed `spell-`) and its logo (`emblem`: simple shapes on a
64×64 grid using only the app's palette colours `ink`, `accent`, `gold` and `field`, so it works in both themes; see `Emblem` in
`packages/data/src/types.ts`). Logos are our own drawings from generic heraldic motifs; never copy Games Workshop symbols. Rulebook data lives in
`packages/data/packs/rules/`: general magic items in `items.json`, general rules for casting spells in `magic.json`. Every change must cite the
book version and page.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licensing

- Code: [MIT License](LICENSE).
- Rules/army data and artwork belong to the Warmaster Revolution project and its contributors; the data is
  used with the permission of the Warmaster Rules Committee (WMRC). The MIT License covers the code only, not the game data.
  Do not add the book PDFs or artwork to this repository.
