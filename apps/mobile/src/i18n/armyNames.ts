import { armyNamesCs } from "./armyNames.cs.ts";
import { armyNamesEn } from "./armyNames.en.ts";
import type { Language } from "./types.ts";

export const ARMY_NAMES: Record<Language, Record<string, readonly string[]>> = { cs: armyNamesCs, en: armyNamesEn };

/** Názvy pro armádu v jazyce appky; armáda bez vlastních názvů (nový balíček) vrátí prázdný seznam. */
export const armyNames = (lang: Language, armyId: string): readonly string[] => ARMY_NAMES[lang][armyId] ?? [];
