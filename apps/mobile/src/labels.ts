import type { ArmyList, EquipmentBlock, Issue, PackExtras } from "@wmr/core";
import type { ArmyDefinition, Unit } from "@wmr/data";
import { en } from "./i18n/en.ts";
import type { MessageKey } from "./i18n/en.ts";
import type { Params } from "./i18n/translate.ts";

type T = (key: MessageKey, params?: Params) => string;
const has = (k: string): k is MessageKey => k in en;

/** Typ jednotky z dat ("infantry") → text v jazyce appky; neznámý typ zůstane, jak je. */
export function typeLabel(t: T, type: string): string {
  const k = `type.${type}`;
  return has(k) ? t(k) : type;
}

/** Zpráva o chybě armády v jazyce appky; kódy bez překladu použijí anglickou zprávu z core. */
export function issueText(t: T, issue: Issue, def: ArmyDefinition, list: ArmyList): string {
  const k = `issue.${issue.code}`;
  if (!has(k)) return issue.message;
  const id = issue.unitId ?? (issue.entry !== undefined ? list.entries[issue.entry]?.unit : undefined);
  const unit = def.units.find((u) => u.id === id)?.name ?? def.items?.find((i) => i.id === id)?.name ?? id ?? "";
  return t(k, { unit, required: issue.required ?? "", actual: issue.actual ?? "" });
}

/** Proč výbava `name` nejde vybrat: kdo z armády ji už má (u více kusů stejné jednotky i který), nebo že postava už má jiný nosič. */
export function blockText(t: T, block: EquipmentBlock, name: string, { def, list, ctx }: { def: ArmyDefinition; list: ArmyList; ctx?: PackExtras }): string {
  const unitName = (id: string) => def.units.find((u) => u.id === id)?.name ?? id;
  const holder = (index: number) => {
    const id = list.entries[index]!.unit;
    const copies = list.entries.flatMap((e, i) => (e.unit === id ? [i] : []));
    return copies.length > 1 ? t("army.holder", { name: unitName(id), n: copies.indexOf(index) + 1 }) : unitName(id);
  };
  if (block.reason === "mounted") return t("army.hasMount", { who: holder(block.entry), mount: unitName(block.mount) });
  const regiments = block.regiments.map((id) => ctx?.regiments?.units.find((r) => r.id === id)?.name ?? id);
  return t("army.takenBy", { item: name, who: [...block.entries.map(holder), ...regiments].join(", "), max: block.max });
}

/** Sekce sestavy, do které jednotka patří. */
export type SectionKey = "characters" | "infantry" | "cavalry" | "chariot" | "monster" | "artillery" | "machine" | "mounts";
export function sectionOf(u: Pick<Unit, "kind" | "type">): SectionKey {
  if (u.kind === "character") return "characters";
  if (u.kind === "mount" || u.kind === "addon") return "mounts";
  return (["infantry", "cavalry", "chariot", "monster", "artillery", "machine"] as const).find((s) => s === u.type) ?? "infantry";
}
export const SECTION_ORDER: SectionKey[] = ["characters", "infantry", "cavalry", "chariot", "monster", "artillery", "machine", "mounts"];

/** Stupeň předmětu (superior / major / minor) v jazyce appky. */
export function gradeLabel(t: T, grade: string): string {
  const k = `grade.${grade}`;
  return has(k) ? t(k) : grade;
}
