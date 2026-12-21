import type { ArmyList, Issue } from "@wmr/core";
import type { Route } from "../nav.tsx";

/**
 * Události měření a jejich údaje. Popis pro lidi: docs/analytics.md (při změně upravit obojí).
 * Nikdy sem nepatří názvy armád, sdílecí kódy, hledaný text, e-mail ani nic, co uživatel napsal.
 * Limity GA4: název události i údaje 40 znaků, hodnota 100 znaků, 25 údajů na událost.
 */
export interface Events {
  screen_view: { screen_name: string; content_id?: string };
  army_created: ArmyParams & { method: "new" | "copy" };
  army_imported: { method: "import"; added: number; updated: number; invalid: number };
  army_deleted: ArmyParams;
  army_resized: ArmyParams & { previous_size: number };
  army_data_updated: ArmyParams;
  army_completed: ArmyStatus;
  army_invalid: ArmyStatus & { issue_code: string; unit_id?: string };
  army_shared: ArmyParams & { content: "code" | "text"; method: "copy" | "share" };
  unit_added: ArmyParams & { unit_id: string };
  unit_removed: ArmyParams & { unit_id: string };
  extra_added: ArmyParams & { unit_id: string; extra_id: string };
  extra_removed: ArmyParams & { unit_id: string; extra_id: string };
  item_added: ArmyParams & { unit_id: string; magic_item_id: string };
  item_removed: ArmyParams & { unit_id: string; magic_item_id: string };
  regiment_added: ArmyParams & { unit_id: string };
  regiment_removed: ArmyParams & { unit_id: string };
  play_opened: ArmyParams;
  library_part_opened: { army_id: string; part: string };
  backup_saved: { method: "file" | "text" };
  sync_enabled: Record<string, never>;
  sync_disabled: { delete_remote: boolean };
  sync_failed: { reason: string };
  packs_checked: { available: number };
  pack_installed: { pack: string };
  pack_activated: { pack: string };
  setting_changed: { setting: string; value: string };
}

export type EventName = keyof Events;
export type EventParams = Record<string, string | number | boolean | undefined>;

export interface ArmyParams {
  army_id: string;
  army_size: number;
  pack: string;
}

export interface ArmyStatus extends ArmyParams {
  points: number;
  /** Kolik procent bodů je využito. */
  fill_percent: number;
  unit_count: number;
}

const OFFICIAL_PACK = /^wmr-(rules|armies|armies-experimental)@[\w.-]{1,40}$/;
const SAFE_ID = /^[a-z0-9][a-z0-9-]{0,79}$/;

/** Balíček k odeslání: vlastní (importované) balíčky se neposílají jménem, jen jako "custom". */
export const safePack = (ref: string): string => (OFFICIAL_PACK.test(ref) ? ref : "custom");

/** Id z herních dat; u vlastních balíčků by mohlo obsahovat text uživatele, proto jen "custom". */
export const safeId = (id: string, packRef: string): string => (OFFICIAL_PACK.test(packRef) && SAFE_ID.test(id) ? id : "custom");

export const armyParams = (l: ArmyList): ArmyParams => ({ army_id: safeId(l.armyId, l.armies), army_size: l.size, pack: safePack(l.armies) });

/** Údaje obrazovky; id armády v zařízení se neposílá. */
export function screenParams(route: Route, packs: { rules: string; armies: string }): Events["screen_view"] {
  if (route.name === "libraryArmy") return { screen_name: route.name, content_id: safeId(route.armyId, packs.armies) };
  if (route.name === "gameTable") return { screen_name: route.name, content_id: safeId(route.id, packs.rules) };
  return { screen_name: route.name };
}

export type ArmyEvent = { [K in EventName]: { name: K; params: Events[K] } }[EventName];

/** Co je v `a` navíc oproti `b` (s ohledem na počet kusů). */
function extraOf(a: string[], b: string[]): string[] {
  const rest = [...b];
  return a.filter((x) => {
    const i = rest.indexOf(x);
    if (i < 0) return true;
    rest.splice(i, 1);
    return false;
  });
}

const SEP = "\n";
const pairs = (l: ArmyList, key: "items" | "extras") => l.entries.flatMap((e) => (e[key] ?? []).map((x) => `${e.unit}${SEP}${x}`));

/** Události, které odpovídají jedné úpravě armády (rozdíl před a po). Změna názvu se neměří. */
export function armyChanges(prev: ArmyList, next: ArmyList): ArmyEvent[] {
  const base = armyParams(next);
  const ref = next.armies;
  // Obecné předměty jsou v balíčku pravidel, armádní v balíčku armád: oba musí být oficiální.
  const itemId = (id: string) => (safePack(next.rules) === "custom" ? "custom" : safeId(id, ref));
  const out: ArmyEvent[] = [];
  const units = (l: ArmyList) => l.entries.map((e) => e.unit);
  const added = extraOf(units(next), units(prev));
  const removed = extraOf(units(prev), units(next));
  for (const id of added) out.push({ name: "unit_added", params: { ...base, unit_id: safeId(id, ref) } });
  for (const id of removed) out.push({ name: "unit_removed", params: { ...base, unit_id: safeId(id, ref) } });
  // S odebranou jednotkou zmizí i její výbava; to není samostatná akce uživatele.
  if (!added.length && !removed.length) {
    const each = (key: "items" | "extras", a: ArmyList, b: ArmyList, push: (unit: string, id: string) => void) =>
      extraOf(pairs(a, key), pairs(b, key)).forEach((p) => {
        const [unit, id] = p.split(SEP) as [string, string];
        push(safeId(unit, ref), id);
      });
    each("items", next, prev, (unit_id, id) => out.push({ name: "item_added", params: { ...base, unit_id, magic_item_id: itemId(id) } }));
    each("items", prev, next, (unit_id, id) => out.push({ name: "item_removed", params: { ...base, unit_id, magic_item_id: itemId(id) } }));
    each("extras", next, prev, (unit_id, id) => out.push({ name: "extra_added", params: { ...base, unit_id, extra_id: safeId(id, ref) } }));
    each("extras", prev, next, (unit_id, id) => out.push({ name: "extra_removed", params: { ...base, unit_id, extra_id: safeId(id, ref) } }));
  }
  for (const id of extraOf(next.regiments ?? [], prev.regiments ?? [])) out.push({ name: "regiment_added", params: { ...base, unit_id: safeId(id, ref) } });
  for (const id of extraOf(prev.regiments ?? [], next.regiments ?? [])) out.push({ name: "regiment_removed", params: { ...base, unit_id: safeId(id, ref) } });
  if (prev.size !== next.size) out.push({ name: "army_resized", params: { ...base, previous_size: prev.size } });
  if (prev.armies !== next.armies || prev.rules !== next.rules) out.push({ name: "army_data_updated", params: base });
  return out;
}

export interface ArmySnapshot {
  list: ArmyList;
  points: number;
  issues: Issue[];
}

const unitCount = (l: ArmyList) => l.entries.length + (l.regiments?.length ?? 0);
const fill = (s: ArmySnapshot) => (s.list.size > 0 ? Math.round((s.points / s.list.size) * 100) : 0);

/** Hotová armáda: bez chyb a aspoň z 90 % využité body. */
export const isComplete = (s: ArmySnapshot): boolean => unitCount(s.list) > 0 && s.issues.length === 0 && fill(s) >= 90;

/**
 * Události při odchodu z armády: poprvé hotová, nebo upravená s chybami (každý druh chyby jednou).
 * Když se armáda od otevření nezměnila, neposílá se nic.
 */
export function armyLeft(opened: ArmySnapshot, left: ArmySnapshot): ArmyEvent[] {
  const l = left.list;
  if (opened.list === l || unitCount(l) === 0) return [];
  const status: ArmyStatus = { ...armyParams(l), points: left.points, fill_percent: fill(left), unit_count: unitCount(l) };
  if (isComplete(left)) return isComplete(opened) ? [] : [{ name: "army_completed", params: status }];
  const byCode = new Map(left.issues.map((i) => [i.code, i]));
  return [...byCode.values()].map((i) => ({
    name: "army_invalid" as const,
    params: { ...status, issue_code: i.code, ...(i.unitId ? { unit_id: safeId(i.unitId, l.armies) } : {}) },
  }));
}

/** Počet armád jen po skupinách. */
export const armiesBucket = (n: number): string => (n === 0 ? "0" : n <= 3 ? "1-3" : n <= 10 ? "4-10" : "11+");
