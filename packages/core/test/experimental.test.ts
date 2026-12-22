import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { BUNDLED_RULES, findArmy } from "@wmr/data";
import type { ArmiesPack, PackIndex } from "@wmr/data";
import { packContext, requiredEntries, validateArmy } from "../src/index.ts";
import type { ArmyEntry, ArmyList } from "../src/index.ts";

// experimentální balíček z @wmr/data (není přibalený v appce, proto se postaví stejně jako pro publikaci)
const dataDir = dirname(dirname(fileURLToPath(import.meta.resolve("@wmr/data"))));
const out = mkdtempSync(join(tmpdir(), "wmr-exp-core-"));
execFileSync("node", [join(dataDir, "scripts", "build.ts"), "--publish", out], { stdio: "pipe" });
const index = JSON.parse(readFileSync(join(out, "index.json"), "utf8")) as PackIndex;
const exp = JSON.parse(readFileSync(join(out, index.packs.find((p) => p.id === "wmr-armies-experimental")!.url), "utf8")) as ArmiesPack;
const ctx = packContext(BUNDLED_RULES, exp);

const list = (armyId: string, size: number, entries: ArmyEntry[]): ArmyList => ({
  armyId,
  rules: `${BUNDLED_RULES.id}@${BUNDLED_RULES.version}`,
  armies: `${exp.id}@${exp.version}`,
  createdAt: "2026-12-07T10:00:00Z",
  size,
  name: "Test",
  entries,
});
const rep = (unit: string, n: number): ArmyEntry[] => Array.from({ length: n }, () => ({ unit }));
const codes = (armyId: string, size: number, entries: ArmyEntry[]) => validateArmy(findArmy(exp, armyId)!, list(armyId, size, entries), ctx).map((i) => i.code);

test("experimental Empire: Outriders share the Pistoliers limit, Warrior Priest the Wizard's", () => {
  const core = [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)];
  assert.deepEqual(codes("empire", 1000, [...core, ...rep("unit-pistoliers", 2), ...rep("unit-outriders", 2), { unit: "char-warrior-priest" }]), []);
  assert.ok(codes("empire", 1000, [...core, ...rep("unit-pistoliers", 3), ...rep("unit-outriders", 2)]).includes("COMBINED_MAX"));
  assert.ok(codes("empire", 1000, [...core, { unit: "char-wizard" }, { unit: "char-warrior-priest" }]).includes("COMBINED_MAX"));
  // Greatswords nepřijmou šiky střelců
  assert.ok(codes("empire", 1000, [...core, { unit: "unit-greatswords", extras: ["unit-skirmishers"] }]).includes("EXTRA_NOT_ALLOWED"));
});

test("experimental Skaven: Doom Wheel or Hellpit Abomination per 1000, Verminlord on the Grey Seer, Weapon Team on Clanrats", () => {
  const core = [{ unit: "char-grey-seer", items: ["item-verminlord"] }, { unit: "unit-clanrats", extras: ["unit-weapon-team"] }, { unit: "unit-clanrats" }, ...rep("unit-rat-swarms", 2)];
  assert.deepEqual(codes("skaven", 1000, [...core, { unit: "unit-hellpit-abomination" }]), []);
  assert.ok(codes("skaven", 1000, [...core, { unit: "unit-hellpit-abomination" }, { unit: "unit-doom-wheel" }]).includes("COMBINED_MAX"));
  assert.ok(codes("skaven", 1000, [...core, { unit: "char-hero", items: ["item-verminlord"] }]).includes("ITEM_NOT_ALLOWED"));
  assert.ok(codes("skaven", 1000, [...core, { unit: "unit-stormvermin", extras: ["unit-weapon-team"] }]).includes("EXTRA_NOT_ALLOWED"));
});

test("experimental Tomb Kings: Ushabti and Tomb Guard take Skeletal Chariot slots", () => {
  const core = [{ unit: "char-tomb-king" }, ...rep("unit-skeletons", 2), ...rep("unit-skeleton-bowmen", 2)];
  assert.deepEqual(codes("tomb-kings", 1000, [...core, { unit: "unit-ushabti" }, { unit: "unit-tomb-guard" }, { unit: "unit-skeletal-chariots" }]), []);
  assert.ok(codes("tomb-kings", 1000, [...core, { unit: "unit-ushabti" }, { unit: "unit-tomb-guard" }, ...rep("unit-skeletal-chariots", 2)]).includes("COMBINED_MAX"));
});

test("experimental Dwarfs: Clansmen replace Warriors as the required unit, Hammerers once per army", () => {
  assert.deepEqual(codes("dwarfs", 1000, [{ unit: "char-general" }, ...rep("unit-clansmen", 2)]), []);
  assert.deepEqual(codes("dwarfs", 1000, [{ unit: "char-general" }, { unit: "unit-clansmen" }, { unit: "unit-handgunners" }]), []);
  assert.ok(codes("dwarfs", 1000, [{ unit: "char-general" }, ...rep("unit-warriors", 2)]).includes("BELOW_MIN"));
  assert.ok(codes("dwarfs", 2000, [{ unit: "char-general" }, ...rep("unit-clansmen", 4), ...rep("unit-hammerers", 2)]).includes("ABSOLUTE_MAX"));
});

test("new armies are valid to build", () => {
  assert.deepEqual(codes("kingdoms-of-ind", 1000, [{ unit: "char-maharajah", extras: ["mount-elephant"] }, ...rep("unit-archers", 2), { unit: "unit-nobles" }, { unit: "unit-elephants" }]), []);
  assert.deepEqual(codes("weihnachtsmann", 1000, [{ unit: "char-nikolaus" }, ...rep("unit-elfen", 2), { unit: "unit-wichtel" }, { unit: "unit-ghost" }]), []);
});

test("experimental: every army starts valid with its required units", () => {
  for (const def of exp.armies) {
    for (const size of [500, 1000, 1500, 2000, 3000]) {
      const base: ArmyList = { armyId: def.id, rules: "wmr-rules@2.1.0", armies: "wmr-armies-experimental@2.26", createdAt: "2026-12-07T07:41:55Z", size, name: "Test", entries: [] };
      assert.deepEqual(validateArmy(def, { ...base, entries: requiredEntries(def, base, ctx) }, ctx), [], `${def.id} ${size}`);
    }
  }
});
