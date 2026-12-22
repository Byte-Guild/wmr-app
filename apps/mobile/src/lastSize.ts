import type { ArmyList } from "@wmr/core";

/** Velikost hry nabídnutá pro novou armádu: jako u naposledy vytvořené (importované se nepočítají), jinak 2000. */
export function lastSize(lists: readonly Pick<ArmyList, "size" | "createdAt" | "importedAt">[]): number {
  let last: (typeof lists)[number] | undefined;
  for (const l of lists) if (!l.importedAt && l.size > 0 && (!last || l.createdAt > last.createdAt)) last = l;
  return last?.size ?? 2000;
}
