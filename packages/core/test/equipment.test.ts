import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { offeredExtras, offeredItems, packContext } from "../src/index.ts";
import type { ArmyEntry, ArmyList } from "../src/index.ts";

const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
const mk = (armyId: string, entries: ArmyEntry[], size = 1000, regiments: string[] = []): ArmyList => ({ armyId, rules: "wmr-rules@2.1.0", armies: "wmr-armies@2.26", createdAt: "2026-12-07T07:41:55Z", size, name: "T", entries, regiments });
const items = (l: ArmyList, index: number) => new Map(offeredItems(findArmy(BUNDLED_ARMIES, l.armyId)!, ctx, l, index).map((o) => [o.item.id, o.block]));
const extras = (l: ArmyList, index: number) => new Map(offeredExtras(findArmy(BUNDLED_ARMIES, l.armyId)!, ctx, l, index).map((o) => [o.extra.id, o.block]));
const taken = (entries: number[], max = 1, regiments: string[] = []) => ({ reason: "taken", entries, regiments, max });

test("a general item carried elsewhere stays offered but blocked, with its carrier", () => {
  const l = mk("empire", [{ unit: "char-general" }, { unit: "unit-knights", items: ["item-sword-of-might"] }, { unit: "unit-knights" }, { unit: "unit-cannon" }]);
  assert.deepEqual(items(l, 2).get("item-sword-of-might"), taken([1]));
  assert.equal(items(l, 2).get("item-battle-banner"), undefined);
  assert.ok(items(l, 2).has("item-battle-banner"));
  // the carrier can still take it off
  assert.ok(items(l, 1).has("item-sword-of-might"));
  assert.equal(items(l, 1).get("item-sword-of-might"), undefined);
  // what a unit may never carry is still not shown, even when someone else has it
  assert.ok(!items(l, 3).has("item-sword-of-might"));
});

test("a carrier of a general item sees the others: free ones replace it, used ones stay blocked", () => {
  const empire = findArmy(BUNDLED_ARMIES, "empire")!;
  const l = mk("empire", [{ unit: "char-general", items: ["item-crown-of-command"] }, { unit: "unit-knights", items: ["item-sword-of-might"] }]);
  const offered = new Map(offeredItems(empire, ctx, l, 0).map((o) => [o.item.id, o]));
  assert.equal(offered.get("item-crown-of-command")!.replaces, undefined);
  assert.deepEqual(offered.get("item-sword-of-destruction")!.replaces, ["item-crown-of-command"]);
  assert.deepEqual(offered.get("item-sword-of-might")!.block, taken([1]));
  // army items do not take the general item's place, and general items do not replace army items
  const hero = mk("dwarfs", [{ unit: "char-hero", items: ["item-oathstone", "item-sword-of-might"] }, { unit: "char-hero", items: ["item-sword-of-destruction"] }], 2000);
  const dwarf = new Map(offeredItems(findArmy(BUNDLED_ARMIES, "dwarfs")!, ctx, hero, 0).map((o) => [o.item.id, o.replaces]));
  assert.deepEqual(dwarf.get("item-sword-of-fate"), ["item-sword-of-might"]);
  assert.equal(offeredItems(findArmy(BUNDLED_ARMIES, "dwarfs")!, ctx, mk("dwarfs", [{ unit: "char-hero", items: ["item-sword-of-might"] }]), 0).find((o) => o.item.id === "item-oathstone")!.replaces, undefined);
});

test("an army item at its limit is blocked for the others", () => {
  const l = mk("dwarfs", [{ unit: "char-hero", items: ["item-oathstone"] }, { unit: "char-hero" }], 3000);
  assert.deepEqual(items(l, 1).get("item-oathstone"), taken([0]));
  assert.equal(items(l, 0).get("item-oathstone"), undefined);
});

test("a character with a mount has the other mounts blocked, its own stays free", () => {
  const l = mk("high-elves", [{ unit: "char-general", extras: ["mount-dragon"] }]);
  const own = { reason: "mounted", entry: 0, mount: "mount-dragon" };
  assert.deepEqual(Object.fromEntries(extras(l, 0)), { "mount-dragon": undefined, "mount-giant-eagle": own, "mount-chariot": own });
});

test("a mount at its army limit is blocked for the others; the limit grows with army size", () => {
  const entries = [{ unit: "char-general", extras: ["mount-griffon"] }, { unit: "char-hero" }, { unit: "char-hero", extras: ["mount-griffon"] }];
  assert.deepEqual(extras(mk("empire", entries.slice(0, 2)), 1).get("mount-griffon"), taken([0]));
  assert.equal(extras(mk("empire", entries.slice(0, 2), 2000), 1).get("mount-griffon"), undefined);
  assert.deepEqual(extras(mk("empire", entries, 2000), 1).get("mount-griffon"), taken([0, 2], 2));
  // one per army whatever the size
  const altar = [{ unit: "char-wizard", extras: ["mount-war-altar"] }, { unit: "char-wizard" }];
  assert.deepEqual(extras(mk("empire", altar, 3000), 1).get("mount-war-altar"), taken([0]));
});

test("a mount slot can be taken by a hired regiment", () => {
  const l = mk("high-elves", [{ unit: "char-general" }], 1000, ["char-asarnil-the-dragonlord"]);
  assert.deepEqual(extras(l, 0).get("mount-dragon"), taken([], 1, ["char-asarnil-the-dragonlord"]));
  assert.equal(extras(l, 0).get("mount-giant-eagle"), undefined);
});

test("add-ons do not compete with each other or with mounts, only with their own limit", () => {
  const l = mk("lizardmen", [{ unit: "unit-skinks", extras: ["unit-salamander"] }, { unit: "unit-skinks", extras: ["unit-salamander"] }, { unit: "unit-skinks" }]);
  assert.deepEqual(extras(l, 2).get("unit-salamander"), taken([0, 1], 2));
  assert.equal(extras(l, 0).get("unit-salamander"), undefined);
});
