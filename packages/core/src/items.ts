import type { ArmiesPack, ArmyDefinition, ArmySelection, HostCondition, Item, ItemsDefinition, MagicDefinition, RegimentsDefinition, RulesPack, Unit, WithdrawalRules } from "@wmr/data";
import type { ArmyEntry } from "./types.ts";

/**
 * Co kontroly potřebují navíc k definici armády: obecné magické předměty a jejich pravidla (z balíčku pravidel),
 * Regiments of Renown a pravidla výběru armády (z balíčku armád). Sestaví se přes packContext.
 */
export interface PackExtras {
  items?: ItemsDefinition;
  /** Obecná pravidla magie (jen pro zobrazení). */
  magic?: MagicDefinition;
  regiments?: RegimentsDefinition;
  selection?: ArmySelection;
  /** Pravidlo ústupu (break point) z balíčku pravidel. */
  withdrawal?: WithdrawalRules;
}

/** Kontext pro kontroly z dvojice balíčků pravidel a armád. */
export function packContext(rules: RulesPack | undefined, armies: ArmiesPack | undefined): PackExtras {
  return {
    ...(rules ? { items: rules.items } : {}),
    ...(rules?.magic ? { magic: rules.magic } : {}),
    ...(rules?.withdrawal ? { withdrawal: rules.withdrawal } : {}),
    ...(armies?.regiments ? { regiments: armies.regiments } : {}),
    ...(armies ? { selection: armies.selection } : {}),
  };
}

/** Smí být každý obecný předmět v armádě jen jednou? (pravidla; výchozí ano) */
export const uniqueGeneralItems = (ctx: PackExtras | undefined): boolean => ctx?.items?.uniquePerArmy ?? true;

/** Najde předmět: nejdřív armádně specifický, pak obecný. */
export function findItem(def: ArmyDefinition, ctx: PackExtras | undefined, id: string): Item | undefined {
  return def.items?.find((i) => i.id === id) ?? ctx?.items?.items.find((i) => i.id === id);
}

/** Všechny předměty dostupné armádě (armádní + obecné, bez těch, které armáda nesmí). */
export function availableItems(def: ArmyDefinition, ctx: PackExtras | undefined): Item[] {
  const general = (ctx?.items?.items ?? []).filter((i) => !i.excludeArmies?.includes(def.id));
  return [...(def.items ?? []), ...general];
}

/**
 * Obecné předměty (z balíčku) platí pro všechny armády. Platí pro ně obecná pravidla: nositel smí nést jen
 * jeden, každý smí být v armádě jen jednou a nesmí je mít jednotky, které magické předměty nést nesmějí.
 * Armádně specifické předměty se řídí jen vlastními pravidly (podmínky nositele, min/max, omezení armády).
 */
export function isGeneralItem(def: ArmyDefinition, item: Item): boolean {
  return !def.items?.some((i) => i.id === item.id);
}

function baseAttacks(unit: Unit): number {
  const n = parseInt(unit.attacks, 10);
  return Number.isNaN(n) ? NaN : n;
}

/** Role postavy pro předměty omezené na roli: základní z typu + role navíc + role získané vylepšením. */
export function hostRoles(def: ArmyDefinition, host: Unit, entry: ArmyEntry): Set<string> {
  const roles = new Set<string>();
  if (host.kind === "character") {
    roles.add(host.type);
    for (const r of host.itemRoles ?? []) roles.add(r);
    for (const id of entry.items ?? []) for (const r of def.items?.find((i) => i.id === id)?.grantsRoles ?? []) roles.add(r);
  }
  return roles;
}

function matches(c: HostCondition, host: Unit, roles: Set<string>): boolean {
  if (c.kind !== undefined && c.kind !== host.kind) return false;
  if (c.types && !c.types.includes(host.type)) return false;
  if (c.roles && !c.roles.some((r) => roles.has(r))) return false;
  if (c.units && !c.units.includes(host.id)) return false;
  if (c.excludeUnits?.includes(host.id)) return false;
  if (c.hits && (host.hits === null || !c.hits.includes(host.hits))) return false;
  if (c.armour && !c.armour.some((a) => (a === null ? host.armour === null || host.armour === 0 : host.armour === a))) return false;
  if (c.attacks && !c.attacks.includes(baseAttacks(host))) return false;
  if (c.attacksMin !== undefined && !(baseAttacks(host) >= c.attacksMin)) return false;
  return true;
}

export interface ItemFit {
  ok: boolean;
  /** Cena předmětu pro tohoto nositele (u předmětů se stupni podle prvního vyhovujícího stupně). */
  points: number;
  /** Stupeň (superior / major / minor), pokud je předmět má. */
  variant?: string;
  /** Proč předmět nelze použít (anglicky, pro ladění; UI překládá podle kódu). */
  reason?: string;
}

/**
 * Smí tento nositel (jednotka nebo postava v záznamu armády) nést předmět a za kolik?
 * `ctx` dodá obecná pravidla nošení předmětů z balíčku pravidel (bez něj platí pravidla z knihy 2.1.0).
 */
export function itemFit(def: ArmyDefinition, item: Item, host: Unit, entry: ArmyEntry, ctx?: PackExtras): ItemFit {
  const cheapest = item.variants ? Math.min(...item.variants.map((v) => v.points)) : (item.points ?? 0);
  const fail = (reason: string): ItemFit => ({ ok: false, points: cheapest, reason });
  if (host.kind !== "troop" && host.kind !== "character") return fail(`${item.name} cannot be carried by ${host.name}`);
  if (item.excludeArmies?.includes(def.id)) return fail(`${item.name} cannot be used by this army`);
  if (isGeneralItem(def, item)) {
    if (host.noItems) return fail(`${host.name} cannot carry magic items`);
    // Pravidla (Rulebook str. 76): obecné předměty smí nést jen vyjmenované typy jednotek (ne monstra ani válečné stroje)
    // a postavy; létající jednotky ne.
    const rules = ctx?.items;
    if (host.kind === "troop" && host.flying && !(rules?.flyingAllowed ?? false)) return fail(`${host.name} is a flying unit and cannot carry magic items`);
    if (host.kind === "troop" && rules && !rules.troopTypes.includes(host.type)) return fail(`${host.name} (${host.type}) cannot carry magic items`);
  }
  const roles = hostRoles(def, host, entry);
  if (!item.host.some((c) => matches(c, host, roles))) return fail(`${host.name} cannot carry ${item.name}`);
  if (item.variants) {
    const v = item.variants.find((x) => matches(x.requires, host, roles));
    if (!v) return fail(`${host.name} does not qualify for any grade of ${item.name}`);
    return { ok: true, points: v.points, variant: v.label };
  }
  return { ok: true, points: item.points ?? 0 };
}

/** Předměty, které může daný záznam armády nést (pro výběr v UI). */
export function eligibleItems(def: ArmyDefinition, ctx: PackExtras | undefined, entry: ArmyEntry): { item: Item; fit: ItemFit }[] {
  const host = def.units.find((u) => u.id === entry.unit);
  if (!host) return [];
  return availableItems(def, ctx).flatMap((item) => {
    const fit = itemFit(def, item, host, entry, ctx);
    return fit.ok ? [{ item, fit }] : [];
  });
}

/** Body za předměty jednoho záznamu. */
export function entryItemPoints(def: ArmyDefinition, ctx: PackExtras | undefined, entry: ArmyEntry): number {
  const host = def.units.find((u) => u.id === entry.unit);
  let sum = 0;
  for (const id of entry.items ?? []) {
    const item = findItem(def, ctx, id);
    if (!item) continue;
    sum += host ? itemFit(def, item, host, entry, ctx).points : (item.points ?? 0);
  }
  return sum;
}
