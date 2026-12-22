import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { packContext, requiredEntries, unitAllowance, validateArmy } from "../src/index.ts";
import type { ArmyEntry, ArmyList } from "../src/index.ts";

const empire = findArmy(BUNDLED_ARMIES, "empire")!;
const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
const list = (size: number, entries: ArmyEntry[]): ArmyList => ({
  armyId: "empire",
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size,
  name: "Test",
  entries,
});
const rep = (unit: string, n: number): ArmyEntry[] => Array.from({ length: n }, () => ({ unit }));

test("allowance: limits scale with army size", () => {
  const a = unitAllowance(empire, list(2000, rep("unit-halberdiers", 1)), "unit-halberdiers", ctx);
  assert.deepEqual(a, { count: 1, min: 4, max: null, canAdd: true });
  const h = unitAllowance(empire, list(2000, []), "unit-handgunners", ctx);
  assert.equal(h.max, 6);
});

test("allowance: unit at its maximum cannot be added", () => {
  const a = unitAllowance(empire, list(1000, rep("unit-handgunners", 3)), "unit-handgunners", ctx);
  assert.equal(a.canAdd, false);
  assert.equal(a.blockedBy, "ABOVE_MAX");
});

test("allowance: only one General", () => {
  assert.equal(unitAllowance(empire, list(1000, []), "char-general", ctx).canAdd, true);
  const a = unitAllowance(empire, list(1000, [{ unit: "char-general" }]), "char-general", ctx);
  assert.deepEqual([a.canAdd, a.blockedBy, a.max], [false, "GENERAL_COUNT", 1]);
});

test("allowance: points are not a limit, other units' errors do not block", () => {
  const l = list(1000, [...rep("unit-steam-tank", 2), ...rep("unit-knights", 9)]);
  assert.equal(unitAllowance(empire, l, "unit-knights", ctx).canAdd, true);
  assert.equal(unitAllowance(empire, l, "unit-steam-tank", ctx).canAdd, false);
});

test("allowance: minimums are ignored below 1000 points", () => {
  assert.equal(unitAllowance(empire, list(500, []), "unit-halberdiers", ctx).min, null);
});

test("required: General first, minimums scale with army size", () => {
  assert.deepEqual(requiredEntries(empire, list(2000, []), ctx), [{ unit: "char-general" }, ...rep("unit-halberdiers", 4), ...rep("unit-crossbowmen", 4)]);
  assert.deepEqual(requiredEntries(empire, list(1500, []), ctx), [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)]);
});

test("required: only the General below 1000 points", () => {
  assert.deepEqual(requiredEntries(empire, list(500, []), ctx), [{ unit: "char-general" }]);
});

test("required: every army starts valid and within its points", () => {
  for (const def of BUNDLED_ARMIES.armies) {
    for (const size of [500, 1000, 1500, 2000, 3000]) {
      const base: ArmyList = { ...list(size, []), armyId: def.id };
      const l = { ...base, entries: requiredEntries(def, base, ctx) };
      assert.deepEqual(validateArmy(def, l, ctx), [], `${def.id} ${size}`);
    }
  }
});
