import type { ArmyDefinition, CountsAsEntry, RegimentUnit, Unit, UnitCategory } from "@wmr/data";
import { entryItemPoints, findItem, isGeneralItem, itemFit, uniqueGeneralItems } from "./items.ts";
import type { PackExtras } from "./items.ts";
import type { ArmyEntry, ArmyList, Issue } from "./types.ts";

/**
 * Kolik "tisícovek" se používá pro min/max.
 * Pravidla (Armies, Selecting the Army): velikost se zaokrouhlí dolů na celé tisíce; pod 1000 se použijí
 * maxima pro 1000 a minima se ignorují. Velikost "tisícovky" dává balíček armád (selection.tierPoints).
 */
export function armyTiers(size: number, tierPoints = 1000): { tiers: number; ignoreMinimums: boolean } {
  if (size < tierPoints) return { tiers: 1, ignoreMinimums: true };
  return { tiers: Math.floor(size / tierPoints), ignoreMinimums: false };
}

function unitMap(def: ArmyDefinition): Map<string, Unit> {
  return new Map(def.units.map((u) => [u.id, u]));
}

/** Body záznamu: jednotka + nosič/přídavky + předměty (obecné předměty potřebují `ctx`, armádní stačí definice armády). */
export function entryPoints(def: ArmyDefinition, entry: ArmyEntry, ctx?: PackExtras): number {
  const units = unitMap(def);
  let sum = units.get(entry.unit)?.points ?? 0;
  for (const x of entry.extras ?? []) sum += units.get(x)?.points ?? 0;
  return sum + entryItemPoints(def, ctx, entry);
}

/** Body armády včetně předmětů a najatých Regiments of Renown (jejich body jsou v jejich profilu). */
export function armyPoints(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): number {
  const own = list.entries.reduce((s, e) => s + entryPoints(def, e, ctx), 0);
  const hired = (list.regiments ?? []).reduce((s, id) => s + (ctx?.regiments?.units.find((u) => u.id === id)?.points ?? 0), 0);
  return own + hired;
}

/** Smí být přívěsek `extra` přidán k jednotce `host`? */
export function canAttach(extra: Unit, host: Unit): boolean {
  const a = extra.attach;
  if (!a) return false;
  if (a.excludeUnits?.includes(host.id)) return false;
  if (a.units?.includes(host.id)) return true;
  if (a.types?.includes(host.type)) return true;
  return false;
}

/** Spočítá výskyty jednotek včetně přívěsků a předmětů. */
export function countUnits(def: ArmyDefinition, list: ArmyList): Map<string, number> {
  const counts = new Map<string, number>();
  const bump = (id: string) => counts.set(id, (counts.get(id) ?? 0) + 1);
  for (const e of list.entries) {
    bump(e.unit);
    for (const x of e.extras ?? []) bump(x);
    for (const x of e.items ?? []) bump(x);
  }
  return counts;
}

/** Jednotky armády, které patří do kategorie z pravidel "counts as". */
function categoryUnits(def: ArmyDefinition, category: UnitCategory): Unit[] {
  const troop = (type: string[]) => def.units.filter((u) => u.kind === "troop" && type.includes(u.type));
  switch (category) {
    case "infantry":
      return troop(["infantry"]);
    case "shootingInfantry":
      return troop(["infantry"]).filter((u) => u.attacks.includes("/"));
    case "cavalryOrChariot":
      return troop(["cavalry", "chariot"]);
    case "artillery":
      return troop(["artillery"]);
    case "monster":
      return troop(["monster"]);
    case "hero":
      return def.units.filter((u) => u.kind === "character" && u.type === "hero");
    case "monstrousMountTerror":
      return def.units.filter((u) => u.kind === "mount" && u.type === "monstrous-mount" && u.terror === true);
    case "flyingOfThree":
      return def.units.filter((u) => u.kind === "troop" && u.flying === true && u.unitSize === "3");
  }
}

/** Které záznamy "counts as" platí pro danou armádu (záznam s `armies` nahrazuje obecné, `additional` se přidává). */
export function effectiveCountsAs(regiment: RegimentUnit, armyId: string): CountsAsEntry[] {
  const general = regiment.countsAs.filter((e) => !e.armies);
  const scoped = regiment.countsAs.filter((e) => e.armies?.includes(armyId));
  const replacing = scoped.filter((e) => !e.additional);
  const additional = scoped.filter((e) => e.additional);
  return [...(replacing.length ? replacing : general), ...additional];
}

/** Omezené jednotky a nosiče, jejichž místo zabírají najaté Regiments of Renown: id → regimenty, které ho berou. */
export function regimentSlots(def: ArmyDefinition, hired: RegimentUnit[]): Map<string, RegimentUnit[]> {
  const slots = new Map<string, RegimentUnit[]>();
  const take = (id: string, r: RegimentUnit) => slots.set(id, [...(slots.get(id) ?? []), r]);
  for (const r of hired) {
    for (const e of effectiveCountsAs(r, def.id)) {
      if (e.rule === "unit" && e.unit && def.units.some((u) => u.id === e.unit)) take(e.unit, r);
      else if (e.rule === "highestLimited" && e.category) {
        const limited = categoryUnits(def, e.category).filter((u) => u.max !== null);
        const best = limited.reduce<Unit | undefined>((b, u) => (!b || u.points > b.points ? u : b), undefined);
        if (best) take(best.id, r);
      }
    }
  }
  return slots;
}

export function validateArmy(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): Issue[] {
  const regimentsDef = ctx?.regiments;
  const issues: Issue[] = [];
  const units = unitMap(def);
  const nameOf = (id: string) => units.get(id)?.name ?? def.items?.find((i) => i.id === id)?.name ?? id;

  list.entries.forEach((e, i) => {
    const host = units.get(e.unit);
    if (!host) {
      issues.push({ code: "UNKNOWN_UNIT", unitId: e.unit, entry: i, message: `Unknown unit "${e.unit}"` });
      return;
    }
    const seen = new Set<string>();
    for (const x of e.extras ?? []) {
      const extra = units.get(x);
      if (!extra) {
        issues.push({ code: "UNKNOWN_UNIT", unitId: x, entry: i, message: `Unknown unit "${x}"` });
        continue;
      }
      if ((extra.kind !== "mount" && extra.kind !== "addon") || !canAttach(extra, host)) {
        issues.push({ code: "EXTRA_NOT_ALLOWED", unitId: x, entry: i, message: `${extra.name} cannot be attached to ${host.name}` });
      }
      // jeden nosič na postavu; přídavky se nesmí opakovat
      const slot = extra.kind === "mount" ? "mount" : extra.id;
      if (seen.has(slot)) {
        issues.push({ code: "EXTRA_DUPLICATE_KIND", unitId: x, entry: i, message: `${host.name} already has ${extra.kind === "mount" ? "a mount" : extra.name}` });
      }
      seen.add(slot);
    }
  });

  // --- předměty: nositel a podmínky; obecné předměty: jen jeden na nositele a každý jen jednou v armádě
  // (armádní předměty se řídí vlastními pravidly: podmínky nositele a min/max)
  const maxPerHost = ctx?.items?.maxPerHost ?? 1;
  const generalSeen = new Set<string>();
  list.entries.forEach((e, i) => {
    const host = units.get(e.unit);
    let general = 0;
    for (const id of e.items ?? []) {
      const item = findItem(def, ctx, id);
      if (!item) {
        issues.push({ code: "ITEM_UNKNOWN", unitId: id, entry: i, message: `Unknown item "${id}"` });
        continue;
      }
      if (host) {
        const fit = itemFit(def, item, host, e, ctx);
        if (!fit.ok) issues.push({ code: "ITEM_NOT_ALLOWED", unitId: id, entry: i, message: fit.reason ?? `${host.name} cannot carry ${item.name}` });
      }
      if (isGeneralItem(def, item)) {
        general++;
        if (general === maxPerHost + 1) issues.push({ code: "ITEM_LIMIT", entry: i, required: maxPerHost, actual: general, message: `${host?.name ?? e.unit} can carry only ${maxPerHost} magic item${maxPerHost > 1 ? "s" : ""}` });
        if (uniqueGeneralItems(ctx) && generalSeen.has(id)) issues.push({ code: "ITEM_DUPLICATE", unitId: id, entry: i, message: `${item.name} can appear only once in an army` });
        generalSeen.add(id);
      }
    }
  });

  const { tiers, ignoreMinimums } = armyTiers(list.size, ctx?.selection?.tierPoints);
  const generals = ctx?.selection?.generals ?? 1;
  const counts = countUnits(def, list);

  // --- Regiments of Renown
  const hired: RegimentUnit[] = [];
  const hiredIds = list.regiments ?? [];
  for (const id of hiredIds) {
    const r = regimentsDef?.units.find((u) => u.id === id);
    if (!r) {
      issues.push({ code: "REGIMENT_UNKNOWN", unitId: id, message: `Unknown Regiment of Renown "${id}"` });
      continue;
    }
    if (hired.some((h) => h.id === id)) {
      issues.push({ code: "REGIMENT_DUPLICATE", unitId: id, message: `${r.name} can be hired only once per army` });
      continue;
    }
    hired.push(r);
    if (!r.alliedWith.includes(def.id)) {
      issues.push({ code: "REGIMENT_NOT_ALLOWED", unitId: id, message: `${r.name} cannot be hired by this army` });
    }
  }
  const maxHired = (regimentsDef?.maxPerThousand ?? 1) * tiers;
  if (hired.length > maxHired) {
    issues.push({ code: "REGIMENT_LIMIT", required: maxHired, actual: hired.length, message: `At most ${maxHired} Regiments of Renown allowed (has ${hired.length})` });
  }
  for (const r of hired) {
    for (const other of hired) {
      if (r.id < other.id && (r.incompatibleWith.includes(other.id) || other.incompatibleWith.includes(r.id))) {
        issues.push({ code: "REGIMENT_EXCLUDED", unitId: other.id, message: `${r.name} and ${other.name} cannot be hired together` });
      }
    }
    for (const x of r.incompatibleArmyUnits ?? []) {
      if (x.army === def.id && (counts.get(x.unit) ?? 0) > 0) {
        issues.push({ code: "REGIMENT_EXCLUDED", unitId: r.id, message: `${r.name} cannot be hired together with ${units.get(x.unit)?.name ?? x.unit}` });
      }
    }
  }

  // "counts as": zabrané sloty omezených jednotek (jen pro kontrolu maxim)
  const slots = regimentSlots(def, hired);
  const anyOfDemand = new Map<UnitCategory, RegimentUnit[]>();
  for (const r of hired) {
    for (const e of effectiveCountsAs(r, def.id)) {
      if (e.rule === "anyOf" && e.category) anyOfDemand.set(e.category, [...(anyOfDemand.get(e.category) ?? []), r]);
    }
  }

  const points = armyPoints(def, list, ctx);
  if (points > list.size) {
    issues.push({ code: "OVER_POINTS", required: list.size, actual: points, message: `Army costs ${points} points, limit is ${list.size}` });
  }

  for (const u of def.units) {
    const n = counts.get(u.id) ?? 0;
    const taken = slots.get(u.id)?.length ?? 0;

    if (u.type === "general") {
      if (n !== generals) issues.push({ code: "GENERAL_COUNT", unitId: u.id, required: generals, actual: n, message: `Army needs exactly ${generals} General${generals === 1 ? "" : "s"} (has ${n})` });
      continue;
    }

    if (u.max !== null && n + taken > u.max * tiers) {
      const hint = taken ? ` (${taken} slot${taken > 1 ? "s" : ""} used by hired Regiments of Renown)` : "";
      issues.push({ code: "ABOVE_MAX", unitId: u.id, required: u.max * tiers, actual: n + taken, message: `${u.name}: at most ${u.max * tiers} allowed (has ${n + taken})${hint}` });
    }

    if (u.min !== null && !ignoreMinimums) {
      let credit = 0;
      for (const c of def.minCredits ?? []) {
        if (c.countsTowardMinOf === u.id) {
          const have = counts.get(c.unit) ?? 0;
          credit += c.perThousand === null ? have : Math.min(have, c.perThousand * tiers);
        }
      }
      if (n + credit < u.min * tiers) {
        issues.push({ code: "BELOW_MIN", unitId: u.id, required: u.min * tiers, actual: n + credit, message: `${u.name}: at least ${u.min * tiers} required (has ${n + credit})` });
      }
    }
  }

  // armádní předměty a vylepšení mají vlastní min/max na 1000 bodů
  for (const it of def.items ?? []) {
    const n = counts.get(it.id) ?? 0;
    if (it.max != null && n > it.max * tiers) {
      issues.push({ code: "ABOVE_MAX", unitId: it.id, required: it.max * tiers, actual: n, message: `${it.name}: at most ${it.max * tiers} allowed (has ${n})` });
    }
    if (it.min != null && !ignoreMinimums && n < it.min * tiers) {
      issues.push({ code: "BELOW_MIN", unitId: it.id, required: it.min * tiers, actual: n, message: `${it.name}: at least ${it.min * tiers} required (has ${n})` });
    }
  }

  // "any of": hrdina / monstrum podle volby hráče – stačí, aby zbývala volná místa u omezených jednotek
  for (const [category, who] of anyOfDemand) {
    const cands = categoryUnits(def, category);
    if (cands.some((u) => u.max === null)) continue;
    const free = cands.reduce((s, u) => s + Math.max(0, u.max! * tiers - (counts.get(u.id) ?? 0) - (slots.get(u.id)?.length ?? 0)), 0);
    if (cands.length && who.length > free) {
      issues.push({ code: "REGIMENT_NO_SLOT", unitId: who[free]?.id ?? who[0]!.id, required: free, actual: who.length, message: `${who.map((r) => r.name).join(", ")}: no free ${category} slot left in the army list` });
    }
  }

  for (const c of def.constraints ?? []) {
    if (c.kind === "combinedMax") {
      const total = c.units.reduce((s, id) => s + (counts.get(id) ?? 0), 0);
      if (total > c.perThousand * tiers) {
        const names = c.units.map((id) => nameOf(id)).join(" + ");
        issues.push({ code: "COMBINED_MAX", unitId: c.units[0], required: c.perThousand * tiers, actual: total, message: `${names}: at most ${c.perThousand * tiers} in total (has ${total})` });
      }
      continue;
    }
    const n = counts.get(c.unit) ?? 0;
    if (c.kind === "absoluteMax" && n > c.max) {
      issues.push({ code: "ABSOLUTE_MAX", unitId: c.unit, required: c.max, actual: n, message: `${nameOf(c.unit)}: at most ${c.max} per army` });
    }
    if (c.kind === "requires" && n > 0 && !c.anyOf.some((id) => (counts.get(id) ?? 0) > 0)) {
      const names = c.anyOf.map((id) => nameOf(id)).join(" / ");
      issues.push({ code: "REQUIRES", unitId: c.unit, message: `${nameOf(c.unit)} requires at least one of: ${names}` });
    }
  }

  return issues;
}
