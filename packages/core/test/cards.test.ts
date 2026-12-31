import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { armyLibrary, armyReference, armyRoster, formatArmour, packContext, ruleView, unitCard } from "../src/index.ts";
import type { ArmyList } from "../src/index.ts";

const army = (id: string) => findArmy(BUNDLED_ARMIES, id)!;
const mk = (armyId: string, entries: ArmyList["entries"], regiments?: string[]): ArmyList => ({
  armyId,
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size: 1000,
  name: "T",
  entries,
  ...(regiments ? { regiments } : {}),
});

test("armour is shown as in the book, incl. -/5+ and -/6+ for add-ons", () => {
  assert.equal(formatArmour({ armour: 5, armourAlt: undefined }), "5+");
  assert.equal(formatArmour({ armour: null, armourAlt: undefined }), "-");
  assert.equal(formatArmour({ armour: null, armourAlt: 5 }), "-/5+");
  assert.equal(formatArmour({ armour: null, armourAlt: 6 }), "-/6+");
  const wardancers = army("wood-elves").units.find((u) => u.id === "unit-wardancers")!;
  assert.equal(unitCard(wardancers, army("wood-elves").rules).armour, "-/5+");
  const skirmishers = army("empire").units.find((u) => u.id === "unit-skirmishers")!;
  assert.equal(unitCard(skirmishers, army("empire").rules).armour, "-/6+");
});

test("rule labels: number + optional title, printed page", () => {
  assert.equal(ruleView({ id: "a", number: 8, title: "Wyvern", summary: "x", page: 7 }).label, "*8 Wyvern");
  assert.equal(ruleView({ id: "a", number: 8, summary: "x" }).label, "*8");
  assert.equal(ruleView({ id: "a", title: "Army rule", summary: "x", page: 7 }).pageLabel, "p. 7");
  assert.equal(ruleView({ id: "a", title: "Army rule", summary: "x" }).pageLabel, undefined);
});

test("reference lists every used unit once with count, extras and their rules", () => {
  const e = army("empire");
  const ref = armyReference(e, mk("empire", [{ unit: "char-general", extras: ["mount-griffon"] }, { unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }]));
  assert.deepEqual(ref.cards.map((c) => [c.id, c.count]), [["char-general", 1], ["mount-griffon", 1], ["unit-halberdiers", 2]]);
  const griffon = ref.cards[1]!;
  assert.equal(griffon.points, 80);
  assert.ok(griffon.rules.length > 0);
  for (const r of griffon.rules) assert.ok(r.summary.length > 0 && r.pageLabel, r.id);
});

test("reference includes hired regiments with their own rules first, then the general regiment rules", () => {
  const e = army("empire");
    const ref = armyReference(e, mk("empire", [{ unit: "char-general" }]), packContext(BUNDLED_RULES, BUNDLED_ARMIES));
  assert.equal(ref.cards.some((c) => c.regiment), false);
  const hired = armyReference(e, mk("empire", [{ unit: "char-general" }], ["unit-pirazzos-lost-legion"]), packContext(BUNDLED_RULES, BUNDLED_ARMIES));
  const pirazzo = hired.cards.find((c) => c.id === "unit-pirazzos-lost-legion")!;
  assert.equal(pirazzo.regiment, true);
  assert.equal(pirazzo.rules[0]!.label, "*1 Pikemen");
  assert.equal(pirazzo.rules[0]!.pageLabel, "p. 85");
  assert.deepEqual(pirazzo.rules.map((r) => r.id), ["pikemen", "for-hire", "led-by-the-hero", "independent-and-exclusive"]);
  assert.deepEqual(hired.armyRules, ref.armyRules);
});

test("unknown ids are skipped instead of throwing", () => {
  const ref = armyReference(army("empire"), mk("empire", [{ unit: "unit-nope" }], ["unit-nope"]), packContext(BUNDLED_RULES, BUNDLED_ARMIES));
  assert.deepEqual(ref.cards, []);
});

test("library: whole army without a roster", () => {
  const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
  const empire = army("empire");
  const lib = armyLibrary(empire, ctx);
  assert.equal(lib.cards.length, empire.units.length);
  assert.ok(lib.cards.every((c) => c.count === 0));
  assert.ok(lib.generalItems.length > 0);
  assert.ok(lib.generalItems.every((i) => i.rulebook === true));
  assert.equal(lib.magic.spells.length, 4);
  assert.deepEqual(lib.magic.casters, [{ id: "char-wizard", name: "Wizard" }]);
  assert.ok(lib.magic.rules.length > 0);
  assert.equal(lib.magic.rulesPage, 76);
});

test("library magic: cast and range labels, casters from upgrades, armies without spells", () => {
  const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
  const empire = armyLibrary(army("empire"), ctx).magic;
  const ball = empire.spells.find((s) => s.id === "spell-ball-of-flame")!;
  assert.equal(ball.castLabel, "5+");
  assert.equal(ball.rangeLabel, "30 cm");
  assert.equal(empire.spells.find((s) => s.id === "spell-teleport")!.rangeLabel, null);
  assert.ok(armyLibrary(army("kislev"), ctx).magic.casters.some((c) => c.id === "item-tzarina"));
  const dwarfs = armyLibrary(army("dwarfs"), ctx).magic;
  assert.deepEqual(dwarfs.spells, []);
  assert.deepEqual(dwarfs.casters, []);
  // bez balíčku pravidel nejsou obecná pravidla magie, kouzla armády ano
  const noRules = armyLibrary(army("empire")).magic;
  assert.deepEqual(noRules.rules, []);
  assert.equal(noRules.rulesPage, undefined);
});

test("armyRoster: copies of a unit with their own equipment, grouped into loadouts", () => {
  const e = army("empire");
  const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
  const list = mk("empire", [
    { unit: "unit-halberdiers" },
    { unit: "char-hero", extras: ["mount-griffon"] },
    { unit: "char-hero" },
    { unit: "unit-halberdiers" },
    { unit: "char-hero" },
  ]);
  const roster = armyRoster(e, list, ctx);
  const ids = roster.map((r) => r.card.id);
  // pořadí podle knihy armád, ne podle přidání
  assert.deepEqual(ids, e.units.filter((u) => ids.includes(u.id)).map((u) => u.id));
  const hero = roster.find((r) => r.card.id === "char-hero")!;
  assert.equal(hero.card.count, 3);
  assert.deepEqual(hero.copies.map((c) => c.index), [1, 2, 4]);
  assert.equal(hero.copies[0]!.extras[0]!.name, "Griffon");
  assert.deepEqual(hero.loadouts, [{ names: ["Griffon"], count: 1 }, { names: [], count: 2 }]);
  assert.equal(hero.extraCards[0]!.id, "mount-griffon");
  assert.equal(hero.points, hero.copies.reduce((s, c) => s + c.points, 0));
  assert.ok(hero.copies[0]!.points > hero.copies[1]!.points);
  const halb = roster.find((r) => r.card.id === "unit-halberdiers")!;
  assert.deepEqual(halb.loadouts, [{ names: [], count: 2 }]);
});

test("move and range: shown with units, mounts and upgrades change the move of characters", () => {
  const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
  const move = (id: string, entries: ArmyList["entries"]) => armyRoster(army(id), mk(id, entries), ctx)[0]!.card.move;
  const squires = armyRoster(army("bretonnia"), mk("bretonnia", [{ unit: "unit-squires" }]), ctx)[0]!.card;
  assert.deepEqual([squires.move, squires.range], ["30 cm", "30 cm"]);
  const knights = armyRoster(army("empire"), mk("empire", [{ unit: "unit-knights" }]), ctx)[0]!.card;
  assert.equal(knights.range, undefined);
  assert.equal(move("goblins", [{ unit: "unit-pump-wagon" }]), "1D6×10 cm");
  assert.equal(move("empire", [{ unit: "char-hero" }]), "60 cm");
  assert.equal(move("empire", [{ unit: "char-hero", extras: ["mount-griffon"] }, { unit: "char-hero" }]), "60/100 cm");
  assert.equal(move("empire", [{ unit: "char-wizard", extras: ["mount-war-altar"] }]), "30 cm");
  assert.equal(move("daemons", [{ unit: "char-daemon-sorcerer", items: ["item-daemonic-wings"] }]), "100 cm");
  // starší stažený balíček bez pohybu
  const { move: _m, ...old } = army("empire").units.find((u) => u.id === "unit-knights")!;
  assert.equal(unitCard(old, []).move, undefined);
});
