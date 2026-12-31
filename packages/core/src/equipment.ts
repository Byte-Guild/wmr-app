import type { ArmyDefinition, Item, Unit } from "@wmr/data";
import { eligibleItems, findItem, isGeneralItem, uniqueGeneralItems } from "./items.ts";
import type { ItemFit, PackExtras } from "./items.ts";
import { newLimitIssue } from "./limits.ts";
import type { ArmyEntry, ArmyList } from "./types.ts";
import { canAttach, regimentSlots } from "./validate.ts";

/** Proč výbava, kterou by záznam jinak nést směl, teď nejde vybrat. */
export type EquipmentBlock =
  /** Všechna místa v armádě (`max`) už mají jiné záznamy (`entries` = indexy) nebo najaté Regiments of Renown. */
  | { reason: "taken"; entries: number[]; regiments: string[]; max: number }
  /** Záznam `entry` už má jiný nosič (`mount`); postava smí mít jen jeden. */
  | { reason: "mounted"; entry: number; mount: string };

export interface OfferedItem {
  item: Item;
  fit: ItemFit;
  /** Nesené obecné předměty, které výběr tohoto předmětu nahradí (nositel jich víc mít nesmí). */
  replaces?: string[];
  block?: EquipmentBlock;
}

export interface OfferedExtra {
  extra: Unit;
  block?: EquipmentBlock;
}

/**
 * Je limit výbavy `id` (na 1000 bodů nebo na armádu) vyčerpaný tím, co mají ostatní? `add` ji přidá záznamu `index`.
 * Limit, který nevyčerpal nikdo jiný, výbavu neblokuje; případnou chybu nahlásí validateArmy.
 */
function takenByOthers(def: ArmyDefinition, ctx: PackExtras | undefined, list: ArmyList, index: number, id: string, add: (e: ArmyEntry) => ArmyEntry): EquipmentBlock | undefined {
  const issue = newLimitIssue(def, list, { ...list, entries: list.entries.map((e, j) => (j === index ? add(e) : e)) }, ctx);
  if (!issue) return undefined;
  const entries = list.entries.flatMap((e, j) => (j !== index && (e.extras?.includes(id) || e.items?.includes(id)) ? [j] : []));
  const hired = (ctx?.regiments?.units ?? []).filter((r) => list.regiments?.includes(r.id));
  const regiments = (regimentSlots(def, hired).get(id) ?? []).map((r) => r.id);
  return entries.length || regiments.length ? { reason: "taken", entries, regiments, max: issue.required ?? 1 } : undefined;
}

/**
 * Předměty, které UI ukáže k výběru záznamu `index` (eligibleItems). Předmět, který už používá někdo jiný a víckrát
 * v armádě být nesmí, má `block`. Nese-li nositel tolik obecných předmětů, kolik smí (maxPerHost), další volný
 * obecný předmět má `replaces`: výběrem se vymění za nejdéle nesený.
 * Předměty, které záznam už nese, jsou vždy volné, aby šly odebrat.
 */
export function offeredItems(def: ArmyDefinition, ctx: PackExtras | undefined, list: ArmyList, index: number): OfferedItem[] {
  const entry = list.entries[index];
  if (!entry) return [];
  const maxPerHost = ctx?.items?.maxPerHost ?? 1;
  const carried = entry.items ?? [];
  const generalCarried = carried.filter((id) => {
    const item = findItem(def, ctx, id);
    return item !== undefined && isGeneralItem(def, item);
  });
  const over = generalCarried.length + 1 - maxPerHost;
  const replaces = over > 0 ? generalCarried.slice(0, over) : undefined;
  return eligibleItems(def, ctx, entry).map(({ item, fit }): OfferedItem => {
    if (carried.includes(item.id)) return { item, fit };
    let block: EquipmentBlock | undefined;
    if (isGeneralItem(def, item)) {
      const entries = list.entries.flatMap((e, j) => (j !== index && e.items?.includes(item.id) ? [j] : []));
      if (uniqueGeneralItems(ctx) && entries.length) block = { reason: "taken", entries, regiments: [], max: 1 };
      else if (replaces) return { item, fit, replaces };
    } else {
      block = takenByOthers(def, ctx, list, index, item.id, (e) => ({ ...e, items: [...(e.items ?? []), item.id] }));
    }
    return { item, fit, ...(block ? { block } : {}) };
  });
}

/**
 * Nosiče a přídavky, které UI ukáže k výběru záznamu `index`. `block` mají ty, jejichž limit vyčerpali ostatní,
 * a u postavy s nosičem všechny další nosiče. Co záznam už má, je vždy volné, aby šlo odebrat.
 */
export function offeredExtras(def: ArmyDefinition, ctx: PackExtras | undefined, list: ArmyList, index: number): OfferedExtra[] {
  const entry = list.entries[index];
  const host = def.units.find((u) => u.id === entry?.unit);
  if (!entry || !host) return [];
  const mount = def.units.find((u) => u.kind === "mount" && entry.extras?.includes(u.id));
  return def.units
    .filter((u) => (u.kind === "mount" || u.kind === "addon") && canAttach(u, host))
    .map((extra): OfferedExtra => {
      if (entry.extras?.includes(extra.id)) return { extra };
      const block =
        takenByOthers(def, ctx, list, index, extra.id, (e) => ({ ...e, extras: [...(e.extras ?? []), extra.id] })) ??
        (mount && extra.kind === "mount" ? { reason: "mounted" as const, entry: index, mount: mount.id } : undefined);
      return { extra, ...(block ? { block } : {}) };
    });
}
