# Překlady herních dat

Texty UI (tlačítka, nadpisy, hlášky) jsou přímo v aplikaci. Texty z knih (jména armád a jednotek,
speciální pravidla, předměty) nese každý datový balíček sám: Rules své, Armies své.

## Pravidla

- Angličtina je výchozí a povinná. Je přímo v datech (`armies/*.json`, `regiments.json`, `items.json`).
- Každý další jazyk je jeden soubor `packages/data/packs/<balíček>/i18n/<jazyk>.json`, například
  `packs/armies/i18n/cs.json`. Kód jazyka je `cs`, `de`, `pt-BR` a musí sedět s názvem souboru.
- Překlad je klíčovaný podle id a kopíruje strukturu dat. Id jednotek a pravidel platí jen v rámci armády.
- Každý text může chybět. Appka místo něj ukáže anglický, takže se dá překládat postupně.
- Build (`node scripts/build.ts`) zastaví překlad, který odkazuje na neexistující id nebo pole nebo má prázdný
  text, a vypíše pokrytí (kolik textů je přeložených).
- Přidání nebo oprava překladu je změna dat: zvyš verzi balíčku (např. `2.26-r2`). Id se nikdy nemění.
- Pevné výrazy (typy jednotek, stupně předmětů superior/major/minor, kódy chyb validace) překládá UI.
- Shrnutí pravidel vlastními slovy jako u angličtiny. "Charge" překládáme jako "zteč".
  Armáda Beastmen je česky "Bestie" (2. pád "bestií").

## Formát

Balíček armád (`packs/armies/i18n/cs.json`):

```json
{
  "language": "cs",
  "languageName": "Čeština",
  "name": "Warmaster Revolution – Armády",
  "armies": {
    "empire": {
      "name": "…",
      "units": { "unit-halberdiers": { "name": "…", "notes": "…" } },
      "rules": { "r1": { "title": "…", "summary": "…" } },
      "items": { "item-…": { "name": "…", "summary": "…" } },
      "spells": { "spell-ball-of-flame": { "name": "…", "summary": "…" } }
    }
  },
  "regiments": {
    "units": { "unit-pirazzos-lost-legion": { "name": "…", "notes": "…", "countsAsText": "…" } },
    "rules": { "for-hire": { "title": "…", "summary": "…" } }
  }
}
```

Balíček pravidel (`packs/rules/i18n/cs.json`):

```json
{
  "language": "cs",
  "languageName": "Čeština",
  "items": { "item-battle-banner": { "name": "…", "summary": "…" } },
  "aids": {
    "overview": { "aid-command": { "title": "…", "lines": { "order-roll": "…" } } },
    "tables": {
      "aid-blunder": { "title": "…", "when": "…", "rows": { "crazy": { "title": "…", "text": "…" } }, "notes": { "general": "…" } }
    }
  },
  "magic": { "rules": { "casting-roll": { "title": "…", "summary": "…" } } }
}
```

Balíček s `extends` převezme překlady základního balíčku kromě armád, které sám přepisuje, a kromě Regiments,
pokud má vlastní. Vlastní soubor `i18n/<jazyk>.json` je doplní nebo nahradí po celých armádách; u armády upravené
doplňkem (`patches/`) se vlastní texty přidají k převzatým po jednotlivých jednotkách, pravidlech, předmětech a kouzlech
(texty kouzel, která doplněk odebral, se zahodí).

## Jak to používá appka

- Build vloží překlady do hotového balíčku jako `translations` a do `index.json` zapíše `languages`
  (vždy začíná `en`) a `languageNames`, takže appka zná jazyky ještě před stažením.
- Uživatel volí zvlášť jazyk appky, jazyk pravidel a jazyk armád; nabízí se jen jazyky načtených balíčků.
- `@wmr/core`: `packLanguages(pack)`, `packLanguageNames(pack)` a `localizePack(pack, jazyk)`. Ta vrátí balíček
  stejného typu se stejnými id a přeloženými texty (chybějící zůstanou anglicky; pro angličtinu nebo neznámý
  jazyk vrátí přímo vstup). Výsledek jde rovnou do `validateArmy`, `armyReference` atd.
- Uložené armády a share kódy obsahují jen id (a jméno, které armádě dal uživatel), takže jazyk existující
  armády se dá kdykoli změnit.
