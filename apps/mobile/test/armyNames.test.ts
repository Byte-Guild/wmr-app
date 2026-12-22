import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ARMY_NAMES, armyNames } from "../src/i18n/armyNames.ts";
import { LANGUAGES } from "../src/i18n/types.ts";

const armyIds = ["armies", "armies-experimental"].flatMap((pack) =>
  readdirSync(fileURLToPath(import.meta.url).replace(/apps\Wmobile\Wtest\W.*$/, `packages/data/packs/${pack}/armies`))
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(".json", "")),
);

test("every army has at least 20 different names in every UI language", () => {
  for (const lang of LANGUAGES) {
    assert.deepEqual(Object.keys(ARMY_NAMES[lang]).sort(), [...armyIds].sort(), lang);
    for (const id of armyIds) {
      const names = armyNames(lang, id);
      assert.ok(new Set(names.map((n) => n.toLowerCase())).size >= 20, `${lang} ${id}`);
      for (const n of names) assert.ok(n === n.trim() && n.length > 0 && n.length <= 40, `${lang} ${id}: ${n}`);
    }
  }
});

test("unknown army has no names", () => {
  assert.deepEqual(armyNames("cs", "unknown"), []);
});
