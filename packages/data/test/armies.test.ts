import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, findArmy, orderArmies, validatePack } from "../src/index.ts";
import type { ArmyDefinition } from "../src/index.ts";

const army = (id: string) => {
  const a = findArmy(BUNDLED_ARMIES, id);
  assert.ok(a, `army ${id} exists`);
  return a;
};
const unit = (armyId: string, unitId: string) => {
  const u = army(armyId).units.find((x) => x.id === unitId);
  assert.ok(u, `${armyId}/${unitId} exists`);
  return u;
};

test("all 25 armies are present and the pack validates", () => {
  assert.equal(BUNDLED_ARMIES.armies.length, 25);
  assert.deepEqual(validatePack(BUNDLED_ARMIES), []);
});

test("every army has exactly one General, non-negative costs and prefixed ids", () => {
  const prefixes: Record<string, string[]> = { troop: ["unit-"], character: ["char-"], mount: ["mount-"], addon: ["unit-"] };
  for (const a of BUNDLED_ARMIES.armies) {
    assert.equal(a.units.filter((u) => u.type === "general").length, 1, a.id);
    for (const u of a.units) {
      assert.ok(u.points >= 0, `${a.id}/${u.id}`);
      assert.ok(prefixes[u.kind]!.some((p) => u.id.startsWith(p)), `${a.id}/${u.id} has a wrong id prefix`);
    }
  }
  assert.equal(unit("albion", "unit-fenbeast").points, 0); // optional memory aid for the player
  for (const a of BUNDLED_ARMIES.armies) for (const i of a.items ?? []) assert.ok(i.id.startsWith("item-"), `${a.id}/${i.id}`);
});

test("army upgrades of characters are army-specific items (item-), not units", () => {
  const ids = (a: string) => (army(a).items ?? []).map((i) => i.id).sort();
  assert.deepEqual(ids("dwarfs"), ["item-anvil", "item-oathstone"]);
  assert.deepEqual(ids("daemons"), ["item-daemonic-wings", "item-favour-of-the-gods", "item-wizard-powers"]);
  assert.deepEqual(ids("kislev"), ["item-tzarina"]);
  assert.deepEqual(ids("nippon"), ["item-shrine"]);
  assert.deepEqual(ids("chaos-dwarfs"), ["item-sorcerer-lord"]);
  assert.ok(!army("dwarfs").units.some((u) => u.id.includes("anvil")));
  // Tzarina / Sorcerer Lord / Wizard Powers turn the General into a Wizard for item purposes
  for (const [a, id] of [["kislev", "item-tzarina"], ["chaos-dwarfs", "item-sorcerer-lord"], ["daemons", "item-wizard-powers"]] as const)
    assert.deepEqual(army(a).items!.find((i) => i.id === id)!.grantsRoles, ["wizard"]);
});

test("special rules mark units that cannot carry magic items, extra item roles and flying units", () => {
  const noItems = BUNDLED_ARMIES.armies.flatMap((a) => a.units.filter((u) => u.noItems).map((u) => `${a.id}/${u.id}`)).sort();
  assert.deepEqual(noItems, [
    "daemons/unit-daemon-swarm",
    "nippon/unit-komainu",
    "nippon/unit-oni",
    "nippon/unit-tengu",
    "norse/unit-ulfwerener",
    "ogre-kingdoms/unit-gnoblars",
    "skaven/unit-rat-swarms",
    "vampire-counts/unit-dire-wolves",
    "vampire-counts/unit-ethereal-host",
    "wood-elves/char-branchwraith",
    "wood-elves/char-treeman-ancient",
  ]);
  assert.deepEqual(unit("dwarfs", "char-runesmith").itemRoles, ["antimagic"]);
  assert.deepEqual(unit("nippon", "char-shugenja").itemRoles, ["antimagic"]);
  assert.deepEqual(unit("lizardmen", "char-slann-mage-palanquin").itemRoles, ["wizard"]);
  assert.equal(unit("dogs-of-war", "unit-birdmen").flying, true);
  assert.equal(unit("high-elves", "unit-giant-eagles").flying, true);
  assert.equal(unit("empire", "unit-knights").flying, undefined);
  // flying troop units of three stands are the candidates for Birdmen of Catrazza
  const candidates = BUNDLED_ARMIES.armies.flatMap((a) => a.units.filter((u) => u.kind === "troop" && u.flying && u.unitSize === "3").map((u) => `${a.id}/${u.id}`));
  assert.ok(candidates.includes("norse/unit-valkyries") && candidates.includes("bretonnia/unit-pegasus-knights"));
  assert.ok(!candidates.includes("high-elves/unit-dragon-rider"));
});

test("units that are added to another unit are add-ons with an attach rule", () => {
  assert.equal(unit("wood-elves", "unit-wardancers").kind, "addon");
  assert.deepEqual(unit("wood-elves", "unit-wardancers").attach?.units, ["unit-glade-guard", "unit-eternal-guard"]);
  assert.deepEqual(unit("lizardmen", "unit-salamander").attach?.units, ["unit-skinks"]);
  assert.deepEqual(unit("witch-hunters", "unit-warhounds").attach?.types, ["infantry"]);
});

test("add-ons with a second armour value (printed as -/5+ or -/6+)", () => {
  assert.equal(unit("wood-elves", "unit-wardancers").armour, null);
  assert.equal(unit("wood-elves", "unit-wardancers").armourAlt, 5);
  assert.equal(unit("empire", "unit-skirmishers").armourAlt, 6);
  assert.equal(unit("witch-hunters", "unit-warhounds").armourAlt, 6);
});

test("mount restrictions come from the special rules in the army book", () => {
  assert.deepEqual(unit("bretonnia", "mount-unicorn").attach?.units, ["char-enchantress"]);
  assert.deepEqual(unit("cathay", "mount-tiger").attach?.units, ["char-general", "char-hero"]); // not Sorcerers
  assert.deepEqual(unit("dark-elves", "mount-cauldron-of-blood").attach?.units, ["char-sorceress"]);
});

test("army-wide limits and requirements", () => {
  const dark = army("dark-elves");
  assert.ok(dark.constraints?.some((c) => c.kind === "requires" && c.unit === "mount-cauldron-of-blood" && c.anyOf.includes("unit-witch-elves")));
  assert.ok(army("skaven").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "unit-screaming-bell" && c.max === 1));
  assert.ok(army("dwarfs").minCredits?.some((m) => m.unit === "unit-handgunners" && m.countsTowardMinOf === "unit-warriors"));
  assert.ok(army("chaos-dwarfs").constraints?.some((c) => c.kind === "combinedMax" && c.units.includes("unit-earthshaker-cannon") && c.units.includes("unit-death-rocket")));
  assert.ok(army("dwarfs").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "item-oathstone" && c.max === 1)); // "One Hero in the army"
  assert.ok(army("nippon").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "item-shrine" && c.max === 1)); // "only a single Shrine"
  assert.ok(army("cathay").minCredits?.some((m) => m.unit === "unit-handguns" && m.perThousand === null));
});

test("special rules carry a printed page, a number from the Special column and an optional title", () => {
  const e = army("empire");
  assert.equal(e.source.page, 7); // printed page of the Army Selector (PDF page - 1)
  const withNumber = e.rules.filter((r) => r.number !== undefined);
  assert.ok(withNumber.length > 0);
  for (const a of BUNDLED_ARMIES.armies) for (const r of a.rules) assert.ok(r.summary.length > 0, `${a.id}/${r.id}`);
  // every rule referenced by a unit exists
  for (const a of BUNDLED_ARMIES.armies) {
    const ids = new Set(a.rules.map((r) => r.id));
    for (const u of a.units) for (const r of u.rules ?? []) assert.ok(ids.has(r), `${a.id}/${u.id} -> ${r}`);
  }
});

test("Regiments of Renown: 24 units, allies table and exclusions", () => {
  const reg = BUNDLED_ARMIES.regiments;
  assert.ok(reg);
  assert.equal(reg.units.length, 24);
  const r = (id: string) => reg.units.find((u) => u.id === id)!;
  assert.ok(!r("unit-pirazzos-lost-legion").alliedWith.includes("lizardmen"));
  assert.ok(r("unit-alcatani-fellowship").alliedWith.includes("dogs-of-war"));
  assert.ok(r("unit-the-cursed-company").incompatibleWith.includes("char-the-witch-hunters"));
  assert.ok(r("char-the-witch-hunters").incompatibleWith.includes("unit-the-cursed-company")); // symmetric
  assert.equal(r("char-gotrek-and-felix").kind, "character");
  // as printed: Gotrek and Felix exclude four regiments; those four also exclude the Dwarfs unit in a Dogs of War army
  assert.deepEqual(r("char-gotrek-and-felix").incompatibleWith.sort(), ["char-asarnil-the-dragonlord", "unit-mengils-manflyers", "unit-oglah-khans-wolfboyz", "unit-rugluds-armoured-orcs"]);
  assert.deepEqual(r("unit-mengils-manflyers").incompatibleArmyUnits, [{ army: "dogs-of-war", unit: "unit-dwarfs" }]);
  assert.ok(r("char-asarnil-the-dragonlord").countsAs.some((c) => c.rule === "highestLimited" && c.category === "monstrousMountTerror"));
  // 600 cells of the Allies Table were checked against the printed page: 441 "+" and 159 "/"
  const plus = reg.units.reduce((s, u) => s + u.alliedWith.length, 0);
  assert.equal(plus, 441);
});

test("armies are in the order of the Armies book", () => {
  const ids = BUNDLED_ARMIES.armies.map((a) => a.id);
  assert.deepEqual(ids.slice(0, 6), ["empire", "tomb-kings", "chaos", "orcs", "high-elves", "dwarfs"]);
  assert.equal(ids.at(-1), "nippon");
  assert.equal(ids.length, 25);
});

test("orderArmies keeps armies missing from the order after the listed ones", () => {
  const mk = (id: string) => ({ id }) as unknown as ArmyDefinition;
  assert.deepEqual(orderArmies([mk("a"), mk("b"), mk("c")], ["c", "a"]).map((a) => a.id), ["c", "a", "b"]);
  assert.deepEqual(orderArmies([mk("a"), mk("b")], undefined).map((a) => a.id), ["a", "b"]);
});

test("spells: every army with Wizards has its spell list from the Armies book, Dwarfs and Nippon have none", () => {
  for (const a of BUNDLED_ARMIES.armies) {
    const spells = a.spells ?? [];
    if (a.id === "dwarfs" || a.id === "nippon") {
      assert.equal(spells.length, 0, `${a.id} has no spells`);
      continue;
    }
    assert.ok(spells.length === 4, `${a.id} has 4 spells (found ${spells.length})`);
    for (const s of spells) {
      assert.ok(s.id.startsWith("spell-"), `${a.id}/${s.id} prefix`);
      assert.ok(s.cast >= 2 && s.cast <= 6, `${a.id}/${s.id} cast`);
      assert.ok(s.range === null || s.range > 0, `${a.id}/${s.id} range`);
      assert.ok(s.page > a.source.page && s.page <= a.source.page + 3, `${a.id}/${s.id} page ${s.page} lies in the army's section`);
      assert.ok(s.summary.length > 20);
    }
  }
  const empire = army("empire").spells!;
  assert.deepEqual(
    empire.map((s) => [s.name, s.cast, s.range]),
    [
      ["Ball of Flame", 5, 30],
      ["Voice of Command", 5, 30],
      ["Weird Enchantment", 4, 30],
      ["Teleport", 2, null],
    ],
  );
});

test("spells: a broken spell is reported", () => {
  const withEmpire = (a: ArmyDefinition) => ({ ...BUNDLED_ARMIES, armies: BUNDLED_ARMIES.armies.map((x) => (x.id === "empire" ? a : x)) });
  const shape = structuredClone(army("empire")) as ArmyDefinition;
  shape.spells![0]!.cast = 7;
  assert.match(validatePack(withEmpire(shape)).join("\n"), /cast must be a whole number 1-6/);
  const refs = structuredClone(army("empire")) as ArmyDefinition;
  refs.spells![1]!.id = "voice";
  refs.spells!.push({ ...refs.spells![2]! });
  const errors = validatePack(withEmpire(refs)).join("\n");
  assert.match(errors, /voice: spell id must/);
  assert.match(errors, /duplicate spell id spell-weird-enchantment/);
});

test("every unit and character has its move, every shooting unit its range", () => {
  for (const a of BUNDLED_ARMIES.armies) {
    for (const u of a.units) {
      const where = `${a.id}/${u.id}`;
      if (u.kind === "troop" || u.kind === "character") assert.ok(u.move, `${where} move`);
      if (u.flying) assert.equal(u.move, "100", `${where} flies`);
      const shoots = (u.kind === "troop" || u.kind === "addon") && u.attacks.includes("/");
      assert.equal(u.range !== undefined, shoots, `${where} range`);
    }
  }
  for (const u of BUNDLED_ARMIES.regiments!.units) {
    assert.ok(u.move, `${u.id} move`);
    assert.equal(u.range !== undefined, u.attacks.includes("/"), `${u.id} range`);
  }
  const stats = (a: string, id: string) => [unit(a, id).move, unit(a, id).range];
  assert.deepEqual(stats("bretonnia", "unit-squires"), ["30", 30]);
  assert.deepEqual(stats("bretonnia", "unit-trebuchet"), ["10", 80]);
  assert.deepEqual(stats("empire", "unit-pistoliers"), ["30", 15]);
  assert.deepEqual(stats("dogs-of-war", "unit-galloper-guns"), ["20", 40]);
  assert.deepEqual(stats("goblins", "unit-pump-wagon"), ["1D6x10", undefined]);
  assert.deepEqual(stats("empire", "mount-war-altar"), ["30", undefined]);
});
