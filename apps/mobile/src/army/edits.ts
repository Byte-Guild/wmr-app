import type { Unit } from "@wmr/data";
import type { ArmyList } from "@wmr/core";

// Úpravy rozpracované armády. Každá funkce vrací jen změněná pole (patch) pro update().

export const addEntry = (list: ArmyList, unit: Unit): Partial<ArmyList> => ({ entries: [...list.entries, { unit: unit.id }] });

export const removeEntry = (list: ArmyList, index: number): Partial<ArmyList> => ({ entries: list.entries.filter((_, j) => j !== index) });

export const toggleExtra = (list: ArmyList, index: number, extra: Unit): Partial<ArmyList> => ({
  entries: list.entries.map((e, j) => {
    if (j !== index) return e;
    const has = e.extras?.includes(extra.id);
    const extras = has ? e.extras!.filter((x) => x !== extra.id) : [...(e.extras ?? []), extra.id];
    return { ...e, extras };
  }),
});

/** Přidá nebo odebere předmět; `replaces` = nesené předměty, které přidávaný předmět nahradí. */
export const toggleItem = (list: ArmyList, index: number, itemId: string, replaces: string[] = []): Partial<ArmyList> => ({
  entries: list.entries.map((e, j) => {
    if (j !== index) return e;
    const has = e.items?.includes(itemId);
    const items = has ? e.items!.filter((x) => x !== itemId) : [...(e.items ?? []).filter((x) => !replaces.includes(x)), itemId];
    const { items: _old, ...rest } = e;
    return items.length ? { ...rest, items } : rest;
  }),
});

export const toggleRegiment = (list: ArmyList, id: string): Partial<ArmyList> => {
  const has = list.regiments?.includes(id);
  return { regiments: has ? list.regiments!.filter((x) => x !== id) : [...(list.regiments ?? []), id] };
};

/** Ubere jeden kus jednotky: přednostně ten bez nosiče a předmětů, jinak poslední. */
export const removeOneOf = (list: ArmyList, unitId: string): Partial<ArmyList> => {
  const idx = list.entries.map((e, i) => ({ e, i })).filter(({ e }) => e.unit === unitId);
  const plain = [...idx].reverse().find(({ e }) => !e.extras?.length && !e.items?.length);
  const pick = plain ?? idx[idx.length - 1];
  return pick ? removeEntry(list, pick.i) : {};
};
