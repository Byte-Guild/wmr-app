import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import type { ArmyDefinition } from "@wmr/data";
import { armyPoints, armyReference, decodeArmy, eligibleItems, encodeArmy, entryPoints, findItem, itemFit, offeredItems, packContext, validateArmy } from "../src/index.ts";
import type { ArmyEntry, ArmyList } from "../src/index.ts";

const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
const army = (id: string) => findArmy(BUNDLED_ARMIES, id)!;
const mk = (armyId: string, entries: ArmyEntry[], size = 1000): ArmyList => ({ armyId, rules: "wmr-rules@2.1.0", armies: "wmr-armies@2.26", createdAt: "2026-12-07T07:41:55Z", size, name: "T", entries });
const codes2 = (def: ArmyDefinition, entries: ArmyEntry[], size = 1000) => validateArmy(def, mk(def.id, entries, size), ctx).map((i) => i.code);
const codes = (armyId: string, entries: ArmyEntry[], size = 1000) => validateArmy(army(armyId), mk(armyId, entries, size), ctx).map((i) => i.code);
/** Může jednotka/postava `unit` v armádě `armyId` nést předmět `item` a za kolik (a v jakém stupni)? */
const fit = (armyId: string, unit: string, item: string, others: string[] = []) => {
  const def = army(armyId);
  const host = def.units.find((u) => u.id === unit)!;
  assert.ok(host, `${armyId}/${unit}`);
  const it = findItem(def, ctx, item)!;
  assert.ok(it, item);
  return itemFit(def, it, host, { unit, items: [item, ...others] });
};

test("general items: 18 items from the rulebook, all prefixed item-, with a printed page", () => {
  const items = BUNDLED_RULES.items;
  assert.equal(items.items.length, 18);
  assert.equal(items.source.page, 77);
  for (const i of items.items) {
    assert.ok(i.id.startsWith("item-"));
    assert.ok(i.page === 77 || i.page === 78, i.id);
    assert.ok(i.summary && i.summary.length > 0, i.id);
  }
});

test("standards: only infantry, cavalry and chariot units; grade and price follow the unit's stats", () => {
  // Empire Halberdiers: 3 Attacks, 3 Hits, 6+ Armour
  assert.deepEqual(fit("empire", "unit-halberdiers", "item-banner-of-fortitude"), { ok: true, points: 30 }); // 3 Hits
  assert.deepEqual(fit("empire", "unit-halberdiers", "item-battle-banner"), { ok: true, points: 20, variant: "major" }); // 3 Attacks
  assert.deepEqual(fit("empire", "unit-halberdiers", "item-banner-of-steadfastness"), { ok: true, points: 5, variant: "minor" }); // 6+
  assert.deepEqual(fit("empire", "unit-halberdiers", "item-banner-of-shielding"), { ok: true, points: 20, variant: "minor" });
  // Knights: 4+ Armour -> only Steadfastness (superior); Shielding is for 5+ and worse
  assert.deepEqual(fit("empire", "unit-knights", "item-banner-of-steadfastness"), { ok: true, points: 15, variant: "superior" });
  assert.equal(fit("empire", "unit-knights", "item-banner-of-shielding").ok, false);
  // Crossbowmen have no armour: counts as "6+ or 0"
  assert.deepEqual(fit("empire", "unit-crossbowmen", "item-banner-of-steadfastness"), { ok: true, points: 5, variant: "minor" });
  // Statistics always mean the printed, unmodified value: a chariot with 3 Attacks gets no bonus for its charge
  assert.deepEqual(fit("high-elves", "unit-chariots", "item-battle-banner"), { ok: true, points: 20, variant: "major" });
  assert.deepEqual(fit("high-elves", "unit-chariots", "item-banner-of-fortune"), { ok: true, points: 10, variant: "major" });
  // Units with 4 Attacks fall between "5 or more" and "3 only": no grade (decided, docs/import-questions.md A1)
  assert.equal(fit("chaos", "unit-chaos-warriors", "item-battle-banner").ok, false);
  assert.equal(fit("chaos", "unit-chaos-warriors", "item-banner-of-fortune").ok, false);
  assert.deepEqual(fit("chaos", "unit-chaos-warriors", "item-banner-of-steadfastness"), { ok: true, points: 15, variant: "superior" }); // 4+ Armour
  // A random-attack unit (Pump Wagon, D6 Attacks) has no printed value either
  assert.equal(fit("goblins", "unit-pump-wagon", "item-battle-banner").ok, false);
  // Flagellants: 5 Attacks -> superior Battle Banner and Banner of Fortune
  assert.deepEqual(fit("empire", "unit-flagellants", "item-battle-banner"), { ok: true, points: 30, variant: "superior" });
  assert.deepEqual(fit("empire", "unit-flagellants", "item-banner-of-fortune"), { ok: true, points: 15, variant: "superior" });
  // Artillery, machines and characters cannot carry standards
  assert.equal(fit("empire", "unit-cannon", "item-battle-banner").ok, false);
  assert.equal(fit("empire", "unit-steam-tank", "item-banner-of-fortune").ok, false);
  assert.equal(fit("empire", "char-general", "item-battle-banner").ok, false);
});

test("A1: Battle Banner and Banner of Fortune grade follows the printed close-combat Attacks of every unit", () => {
  // superior = 5 or more, major = exactly 3, minor = exactly 2; 4 and 1 Attacks have no grade, random Attacks neither
  const expected = (attacks: string): string | undefined => {
    const n = parseInt(attacks, 10);
    if (n >= 5) return "superior";
    if (n === 3) return "major";
    if (n === 2) return "minor";
    return undefined;
  };
  let fourAttackUnits = 0;
  for (const def of BUNDLED_ARMIES.armies) {
    for (const host of def.units) {
      if (host.kind !== "troop" || !["infantry", "cavalry", "chariot"].includes(host.type) || host.flying || host.noItems) continue;
      if (parseInt(host.attacks, 10) === 4) fourAttackUnits++;
      for (const id of ["item-battle-banner", "item-banner-of-fortune"]) {
        const item = findItem(def, ctx, id);
        if (!item || item.excludeArmies?.includes(def.id)) continue;
        const f = itemFit(def, item, host, { unit: host.id, items: [id] }, ctx);
        assert.equal(f.ok ? f.variant : undefined, expected(host.attacks), `${def.id}/${host.id} (${host.attacks}) ${id}`);
      }
    }
  }
  assert.ok(fourAttackUnits > 0);
  // Wood Elf Waywatchers (1/2): the first number counts, so no grade
  assert.equal(fit("wood-elves", "unit-waywatchers", "item-battle-banner").ok, false);
  // a 4-Attack unit is neither offered the banner nor accepted with it in a list
  const entries: ArmyEntry[] = [{ unit: "char-general" }, { unit: "unit-chaos-warriors", items: ["item-battle-banner"] }];
  assert.ok(!offeredItems(army("chaos"), ctx, mk("chaos", entries), 1).some((e) => e.item.id === "item-battle-banner"));
  assert.ok(codes("chaos", entries).includes("ITEM_NOT_ALLOWED"));
});

test("weapons: infantry, cavalry, chariots and characters, but not artillery", () => {
  assert.equal(fit("empire", "unit-knights", "item-sword-of-might").points, 10);
  assert.equal(fit("empire", "char-hero", "item-sword-of-fate").points, 5);
  assert.equal(fit("empire", "char-wizard", "item-sword-of-cleaving").ok, true);
  assert.equal(fit("empire", "unit-cannon", "item-sword-of-might").ok, false);
});

test("devices: General only / Wizard only, Wizard or Runesmith, Orb and Sceptre not for Dark and High Elves", () => {
  assert.equal(fit("empire", "char-general", "item-crown-of-command").points, 70);
  assert.equal(fit("empire", "char-hero", "item-crown-of-command").ok, false);
  assert.equal(fit("empire", "char-wizard", "item-ring-of-magic").points, 30);
  assert.equal(fit("empire", "char-general", "item-ring-of-magic").ok, false);
  assert.equal(fit("empire", "unit-knights", "item-wand-of-power").ok, false);
  assert.equal(fit("empire", "char-general", "item-orb-of-majesty").ok, true);
  assert.equal(fit("high-elves", "char-general", "item-orb-of-majesty").ok, false);
  assert.equal(fit("dark-elves", "char-general", "item-sceptre-of-sovereignty").ok, false);
  assert.equal(fit("dark-elves", "char-general", "item-crown-of-command").ok, true);
  // Dwarf Runesmith may carry Wizard-or-Runesmith items, a Dwarf Hero may not
  assert.equal(fit("dwarfs", "char-runesmith", "item-staff-of-spellbinding").ok, true);
  assert.equal(fit("dwarfs", "char-hero", "item-staff-of-spellbinding").ok, false);
  assert.equal(fit("dwarfs", "char-runesmith", "item-wand-of-power").ok, false);
});

test("army rules grant item roles: Slann, Grey Seer, Vampire Lord, Tzarina, Sorcerer Lord, Wizard Powers, Shugenja as Runesmith", () => {
  assert.equal(fit("lizardmen", "char-slann-mage-palanquin", "item-ring-of-magic").ok, true);
  assert.equal(fit("lizardmen", "char-slann-mage-palanquin", "item-crown-of-command").ok, true); // still a General
  assert.equal(fit("skaven", "char-grey-seer", "item-wand-of-power").ok, true);
  assert.equal(fit("vampire-counts", "char-vampire-lord", "item-rod-of-repetition").ok, true);
  // the Kislev General is a Wizard only as a Tzarina
  assert.equal(fit("kislev", "char-general", "item-ring-of-magic").ok, false);
  assert.equal(fit("kislev", "char-general", "item-ring-of-magic", ["item-tzarina"]).ok, true);
  assert.equal(fit("chaos-dwarfs", "char-general", "item-wand-of-power", ["item-sorcerer-lord"]).ok, true);
  assert.equal(fit("daemons", "char-daemon-overlord", "item-ring-of-magic").ok, false);
  assert.equal(fit("daemons", "char-daemon-overlord", "item-ring-of-magic", ["item-wizard-powers"]).ok, true);
  // the Nippon Shugenja (anti-magic) behaves exactly like the Dwarf Runesmith: Wizard-or-Runesmith items, but no Wizard-only items
  assert.equal(fit("nippon", "char-shugenja", "item-scroll-of-dispelling").ok, true);
  assert.equal(fit("nippon", "char-shugenja", "item-staff-of-spellbinding").ok, true);
  assert.equal(fit("nippon", "char-shugenja", "item-ring-of-magic").ok, false);
  assert.equal(fit("nippon", "char-shugenja", "item-wand-of-power").ok, false);
  assert.equal(fit("nippon", "char-shugenja", "item-sword-of-might").ok, true);
});

test("units that cannot carry magic items", () => {
  assert.equal(fit("skaven", "unit-rat-swarms", "item-sword-of-might").ok, false);
  assert.equal(fit("nippon", "unit-oni", "item-battle-banner").ok, false);
  assert.equal(fit("ogre-kingdoms", "unit-gnoblars", "item-sword-of-might").ok, false);
  assert.equal(fit("wood-elves", "char-treeman-ancient", "item-sword-of-might").ok, false);
  assert.equal(fit("vampire-counts", "unit-dire-wolves", "item-sword-of-might").ok, false);
  assert.match(fit("skaven", "unit-rat-swarms", "item-sword-of-might").reason ?? "", /cannot carry magic items/);
  // "Magic items cannot be given to monsters, war machines or flying units"
  assert.match(fit("araby", "unit-magic-carpets", "item-sword-of-might").reason ?? "", /flying unit/); // cavalry, but flying
  assert.match(fit("bretonnia", "unit-pegasus-knights", "item-sword-of-might").reason ?? "", /cannot carry|flying/);
  assert.equal(fit("bretonnia", "unit-knights", "item-sword-of-might").ok, true); // ground cavalry is fine
});

test("validateArmy: points, one magic item per host, each general item once per army", () => {
  const base: ArmyEntry[] = [...Array.from({ length: 2 }, () => ({ unit: "unit-halberdiers" })), ...Array.from({ length: 2 }, () => ({ unit: "unit-crossbowmen" }))];
  const ok = mk("empire", [{ unit: "char-general", items: ["item-crown-of-command"] }, ...base]);
  assert.deepEqual(validateArmy(army("empire"), ok, ctx), []);
  assert.equal(armyPoints(army("empire"), ok, ctx), 125 + 70 + 90 + 110);
  assert.equal(entryPoints(army("empire"), ok.entries[0]!, ctx), 195);

  // two magic items on one host
  assert.ok(codes("empire", [{ unit: "char-general", items: ["item-crown-of-command", "item-sword-of-might"] }, ...base]).includes("ITEM_LIMIT"));
  // the same item twice in an army
  assert.ok(codes("empire", [{ unit: "char-general" }, { unit: "unit-halberdiers", items: ["item-sword-of-might"] }, { unit: "unit-halberdiers", items: ["item-sword-of-might"] }, ...base.slice(2)]).includes("ITEM_DUPLICATE"));
  // not allowed host and unknown item
  assert.ok(codes("empire", [{ unit: "char-general" }, { unit: "unit-cannon", items: ["item-battle-banner"] }, ...base]).includes("ITEM_NOT_ALLOWED"));
  assert.ok(codes("empire", [{ unit: "char-general", items: ["item-nonexistent"] }, ...base]).includes("ITEM_UNKNOWN"));
  // items count toward the army's points
  const over = mk("empire", [{ unit: "char-general", items: ["item-crown-of-command"] }, ...base], 390);
  assert.ok(validateArmy(army("empire"), over, ctx).some((i) => i.code === "OVER_POINTS"));
});

test("army-specific items: Dwarf Oathstone is a Hero upgrade, once per army, not a magic item", () => {
  const dwarfs = army("dwarfs");
  assert.ok(dwarfs.items?.some((i) => i.id === "item-oathstone" && i.kind === "upgrade"));
  assert.equal(fit("dwarfs", "char-hero", "item-oathstone").points, 15);
  assert.equal(fit("dwarfs", "char-runesmith", "item-oathstone").ok, false);
  const base: ArmyEntry[] = [{ unit: "char-general" }, ...Array.from({ length: 4 }, () => ({ unit: "unit-warriors" }))];
  // the upgrade does not use the Hero's single magic item slot
  assert.deepEqual(codes("dwarfs", [...base, { unit: "char-hero", items: ["item-oathstone", "item-sword-of-might"] }]), []);
  // one Oathstone in the whole army, even at 2000 points
  const two = [...base, { unit: "char-hero", items: ["item-oathstone"] }, { unit: "char-runesmith", items: ["item-oathstone"] }];
  assert.ok(codes("dwarfs", two, 2000).includes("ABSOLUTE_MAX"));
  // general items are not army-specific
  assert.ok(!dwarfs.items?.some((i) => i.id === "item-battle-banner"));
});

test("a pack can add an army-specific magic item next to the general ones", () => {
  const empire = structuredClone(army("empire")) as ArmyDefinition;
  empire.items = [{ id: "item-test-rune", name: "Test Rune", kind: "weapon", points: 7, host: [{ kind: "character" }], summary: "x", max: 1 }];
  // the one-item-per-host limit is for general items: an army item and one general item can share a host
  assert.deepEqual(codes2(empire, [{ unit: "char-general" }, ...Array.from({ length: 4 }, (_, i) => ({ unit: i < 2 ? "unit-halberdiers" : "unit-crossbowmen" })), { unit: "char-hero", items: ["item-test-rune", "item-sword-of-might"] }]), []);
  assert.ok(codes2(empire, [{ unit: "char-general", items: ["item-sword-of-might", "item-crown-of-command"] }]).includes("ITEM_LIMIT"));
  const hero = { unit: "char-hero", items: ["item-test-rune"] };
  const l = mk("empire", [{ unit: "char-general" }, ...Array.from({ length: 4 }, (_, i) => ({ unit: i < 2 ? "unit-halberdiers" : "unit-crossbowmen" })), hero, { unit: "char-hero", items: ["item-test-rune"] }]);
  const issues = validateArmy(empire, l, ctx);
  assert.deepEqual(issues.map((i) => i.code).sort(), ["ABOVE_MAX"]); // max 1 per 1000 points
  assert.equal(eligibleItems(empire, ctx, { unit: "char-hero" }).some((e) => e.item.id === "item-test-rune"), true);
  assert.equal(eligibleItems(empire, ctx, { unit: "unit-cannon" }).length, 0);
});

test("eligibleItems lists what a record may carry, with the price for that host", () => {
  const list = eligibleItems(army("empire"), ctx, { unit: "unit-knights" });
  const ids = list.map((e) => e.item.id);
  assert.ok(ids.includes("item-banner-of-steadfastness") && ids.includes("item-battle-banner") && ids.includes("item-sword-of-might"));
  assert.ok(!ids.includes("item-banner-of-shielding") && !ids.includes("item-crown-of-command"));
  assert.equal(list.find((e) => e.item.id === "item-banner-of-steadfastness")!.fit.points, 15);
  // Orb and Sceptre are not offered to High Elf Generals
  const he = eligibleItems(army("high-elves"), ctx, { unit: "char-general" }).map((e) => e.item.id);
  assert.ok(he.includes("item-crown-of-command") && !he.includes("item-orb-of-majesty") && !he.includes("item-sceptre-of-sovereignty"));
});

test("offeredItems: a general item only once per army, one general item per host, army items by their own rules", () => {
  const dwarfs = army("dwarfs");
  const offered = (entries: ArmyEntry[], index: number) => offeredItems(dwarfs, ctx, mk("dwarfs", entries), index).map((e) => e.item.id);
  // an empty Hero is offered both general items and the Oathstone
  const empty = offered([{ unit: "char-hero" }], 0);
  assert.ok(empty.includes("item-sword-of-might") && empty.includes("item-oathstone"));
  assert.deepEqual(empty, eligibleItems(dwarfs, ctx, { unit: "char-hero" }).map((e) => e.item.id));
  // a Hero with a general item keeps it (to remove it) but is offered no other general item; the Oathstone stays
  const one = offered([{ unit: "char-hero", items: ["item-sword-of-might"] }], 0);
  assert.ok(one.includes("item-sword-of-might") && one.includes("item-oathstone"));
  assert.ok(one.every((id) => id === "item-sword-of-might" || !findItem(dwarfs, ctx, id) || dwarfs.items?.some((i) => i.id === id)));
  // the army upgrade does not take the magic item slot
  assert.ok(offered([{ unit: "char-hero", items: ["item-oathstone"] }], 0).includes("item-sword-of-might"));
  // a general item carried elsewhere in the army is not offered again
  const two = offered([{ unit: "char-hero", items: ["item-sword-of-might"] }, { unit: "char-hero" }], 1);
  assert.ok(!two.includes("item-sword-of-might") && two.length > 0);
  // out-of-range index
  assert.deepEqual(offeredItems(dwarfs, ctx, mk("dwarfs", []), 0), []);
});

test("share code carries items separately from mounts and add-ons", () => {
  const l = mk("empire", [{ unit: "char-general", extras: ["mount-griffon"], items: ["item-crown-of-command"] }, { unit: "unit-knights", items: ["item-battle-banner"] }, { unit: "unit-knights" }]);
  const code = encodeArmy(l);
  assert.ok(code.includes("char-general+mount-griffon+item-crown-of-command"));
  const back = decodeArmy(code);
  assert.deepEqual(back.entries[0], { unit: "char-general", extras: ["mount-griffon"], items: ["item-crown-of-command"] });
  assert.deepEqual(back.entries[1], { unit: "unit-knights", items: ["item-battle-banner"] });
  assert.deepEqual(back.entries[2], { unit: "unit-knights" });
});

test("quick reference lists the items with grade, price, carrier and the book page", () => {
  const l = mk("empire", [{ unit: "char-general", items: ["item-crown-of-command"] }, { unit: "unit-knights", items: ["item-banner-of-steadfastness"] }]);
  const ref = armyReference(army("empire"), l, ctx);
  const crown = ref.items.find((i) => i.id === "item-crown-of-command")!;
  assert.equal(crown.pageLabel, "Rulebook p. 78");
  assert.deepEqual(crown.carriedBy, ["General"]);
  assert.ok(crown.summary);
  const banner = ref.items.find((i) => i.id === "item-banner-of-steadfastness")!;
  assert.equal(banner.grade, "superior");
  assert.equal(banner.points, 15);
  // army-specific upgrade points to the army book
  const dw = armyReference(army("dwarfs"), mk("dwarfs", [{ unit: "char-hero", items: ["item-oathstone"] }]), ctx);
  assert.equal(dw.items[0]!.pageLabel, "p. 23");
  assert.equal(dw.items[0]!.rules[0]!.label, "*7 Hero");
});

test("Birdmen of Catrazza take the place of one limited flying unit of three stands", () => {
  const birdmen = "unit-birdmen-of-catrazza";
  const he = (extra: ArmyEntry[]): ArmyList => ({ ...mk("high-elves", [{ unit: "char-general" }, ...extra]), regiments: [birdmen] });
  // High Elves: Giant Eagles (flying, 3 stands, max 1 per 1000) are the candidates
  assert.ok(!validateArmy(army("high-elves"), he([]), ctx).some((i) => i.code === "REGIMENT_NO_SLOT"));
  assert.ok(validateArmy(army("high-elves"), he([{ unit: "unit-giant-eagles" }]), ctx).some((i) => i.code === "REGIMENT_NO_SLOT"));
  // Dogs of War: their own Birdmen are the candidate
  const dow = { ...mk("dogs-of-war", [{ unit: "char-general" }, { unit: "unit-birdmen" }]), regiments: [birdmen] };
  assert.ok(validateArmy(army("dogs-of-war"), dow, ctx).some((i) => i.code === "REGIMENT_NO_SLOT"));
  // armies that cannot hire them
  const empire = { ...mk("empire", [{ unit: "char-general" }]), regiments: [birdmen] };
  assert.ok(validateArmy(army("empire"), empire, ctx).some((i) => i.code === "REGIMENT_NOT_ALLOWED"));
  // the flag really marks flying units with the book's rule
  assert.equal(army("high-elves").units.find((u) => u.id === "unit-giant-eagles")!.flying, true);
  assert.equal(army("high-elves").units.find((u) => u.id === "unit-dragon-rider")!.unitSize, "1");
});

test("hired Regiments of Renown cannot carry items: no items in a regiment token, none on their ids", () => {
  const code = encodeArmy({ ...mk("empire", [{ unit: "char-general" }]), regiments: ["unit-birdmen-of-catrazza"] });
  assert.ok(code.endsWith("@unit-birdmen-of-catrazza"));
  assert.throws(() => decodeArmy(code.replace("@unit-birdmen-of-catrazza", "@unit-birdmen-of-catrazza+item-battle-banner")), /Invalid regiment id/);
  // a regiment id used as an ordinary entry (to attach an item) is an unknown unit
  const bad = mk("dogs-of-war", [{ unit: "char-general" }, { unit: "unit-birdmen-of-catrazza", items: ["item-sword-of-might"] }]);
  assert.ok(validateArmy(army("dogs-of-war"), bad, ctx).some((i) => i.code === "UNKNOWN_UNIT"));
  // the rule is visible in the quick reference for hired regiments
  const ref = armyReference(army("dogs-of-war"), { ...mk("dogs-of-war", [{ unit: "char-general" }]), regiments: ["unit-birdmen-of-catrazza"] }, ctx);
  assert.ok(ref.cards.find((c) => c.regiment)!.rules.some((r) => /cannot carry magic items/.test(r.summary)));
});

test("general carrying rules come from the rules pack", () => {
  const araby = army("araby");
  const carpets = araby.units.find((u) => u.id === "unit-magic-carpets")!;
  const sword = findItem(araby, ctx, "item-sword-of-might")!;
  const entry = { unit: carpets.id, items: [sword.id] };
  assert.equal(itemFit(araby, sword, carpets, entry, ctx).ok, false);
  const flyersAllowed = { ...ctx, items: { ...ctx.items!, flyingAllowed: true } };
  assert.equal(itemFit(araby, sword, carpets, entry, flyersAllowed).ok, true);

  const empire = army("empire");
  const knights = empire.units.find((u) => u.id === "unit-knights")!;
  assert.equal(itemFit(empire, sword, knights, { unit: knights.id }, ctx).ok, true);
  const infantryOnly = { ...ctx, items: { ...ctx.items!, troopTypes: ["infantry"] } };
  assert.match(itemFit(empire, sword, knights, { unit: knights.id }, infantryOnly).reason ?? "", /cannot carry magic items/);
  // postavy smějí vždy
  const hero = empire.units.find((u) => u.id === "char-hero")!;
  assert.equal(itemFit(empire, sword, hero, { unit: hero.id }, infantryOnly).ok, true);
});

test("uniquePerArmy from the rules pack controls duplicate general items", () => {
  const twice = mk("empire", [
    { unit: "char-general" },
    { unit: "unit-halberdiers", items: ["item-sword-of-might"] },
    { unit: "unit-halberdiers", items: ["item-sword-of-might"] },
    { unit: "unit-crossbowmen" },
    { unit: "unit-crossbowmen" },
  ]);
  assert.ok(validateArmy(army("empire"), twice, ctx).some((i) => i.code === "ITEM_DUPLICATE"));
  const relaxed = { ...ctx, items: { ...ctx.items!, uniquePerArmy: false } };
  assert.ok(!validateArmy(army("empire"), twice, relaxed).some((i) => i.code === "ITEM_DUPLICATE"));
  assert.ok(offeredItems(army("empire"), relaxed, twice, 2).some((e) => e.item.id === "item-sword-of-might"));
});
