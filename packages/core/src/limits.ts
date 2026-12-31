import type { ArmyDefinition } from "@wmr/data";
import type { PackExtras } from "./items.ts";
import type { ArmyEntry, ArmyList, Issue, IssueCode } from "./types.ts";
import { armyTiers, countUnits, validateArmy } from "./validate.ts";

/** Chyby, které znamenají, že další kus jednotky už se do armády nevejde (bez ohledu na body). */
const LIMIT_CODES: ReadonlySet<IssueCode> = new Set(["ABOVE_MAX", "ABSOLUTE_MAX", "COMBINED_MAX", "GENERAL_COUNT"]);
const limitKey = (i: Issue) => `${i.code}:${i.unitId ?? ""}`;

/** Limit, který změnou armády nově vznikne nebo se zhorší (už překročené maximum se dál zvyšuje). */
export function newLimitIssue(def: ArmyDefinition, list: ArmyList, changed: ArmyList, ctx?: PackExtras): Issue | undefined {
  const before = new Map(validateArmy(def, list, ctx).filter((i) => LIMIT_CODES.has(i.code)).map((i) => [limitKey(i), i.actual ?? 0]));
  return validateArmy(def, changed, ctx).find((i) => LIMIT_CODES.has(i.code) && (i.actual ?? 0) > (before.get(limitKey(i)) ?? -1));
}

export interface UnitAllowance {
  /** Kolik kusů jednotky armáda má. */
  count: number;
  /** Minimum pro velikost armády (null = bez minima nebo se minima ignorují). */
  min: number | null;
  /** Maximum pro velikost armády (null = bez omezení). */
  max: number | null;
  /** Smí se přidat další kus? Body se nekontrolují: překročení bodů hlásí validateArmy. */
  canAdd: boolean;
  /** Proč další kus nejde přidat (kód chyby, kterou by přidání způsobilo). */
  blockedBy?: IssueCode;
}

/**
 * Počet, min/max a možnost přidat další kus jednotky (pro výběr jednotek v UI).
 * "Nejde přidat" znamená, že přidání by způsobilo novou chybu limitu (max, absolutní max, společné max, počet generálů).
 */
export function unitAllowance(def: ArmyDefinition, list: ArmyList, unitId: string, ctx?: PackExtras): UnitAllowance {
  const unit = def.units.find((u) => u.id === unitId);
  const { tiers, ignoreMinimums } = armyTiers(list.size, ctx?.selection?.tierPoints);
  const count = countUnits(def, list).get(unitId) ?? 0;
  const generals = ctx?.selection?.generals ?? 1;
  const isGeneral = unit?.type === "general";
  const min = isGeneral ? generals : unit?.min != null && !ignoreMinimums ? unit.min * tiers : null;
  const max = isGeneral ? generals : unit?.max != null ? unit.max * tiers : null;

  const fresh = newLimitIssue(def, list, { ...list, entries: [...list.entries, { unit: unitId }] }, ctx);
  return { count, min, max, canAdd: !fresh, ...(fresh ? { blockedBy: fresh.code } : {}) };
}

/**
 * Povinné jednotky a postavy pro velikost armády: generál a minima z armádního seznamu (postavy první).
 * Pod 1000 bodů se minima ignorují, takže zbude jen generál. Vychází z chyb, které hlásí validateArmy u prázdné armády.
 */
export function requiredEntries(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): ArmyEntry[] {
  const missing = new Map<string, number>();
  for (const i of validateArmy(def, { ...list, entries: [], regiments: [] }, ctx)) {
    if ((i.code === "GENERAL_COUNT" || i.code === "BELOW_MIN") && i.unitId) missing.set(i.unitId, (i.required ?? 0) - (i.actual ?? 0));
  }
  const units = [...def.units.filter((u) => u.kind === "character"), ...def.units.filter((u) => u.kind === "troop")];
  return units.flatMap((u) => Array.from({ length: missing.get(u.id) ?? 0 }, () => ({ unit: u.id })));
}
