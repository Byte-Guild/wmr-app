import type { ArmyDefinition, Item, RegimentsDefinition, RegimentUnit, SpecialRule, Spell, Unit } from "@wmr/data";
import { findItem, isGeneralItem, itemFit } from "./items.ts";
import type { PackExtras } from "./items.ts";
import { entryPoints } from "./validate.ts";
import { unitIcon } from "./unitIcon.ts";
import type { UnitIcon } from "./unitIcon.ts";
import type { ArmyList } from "./types.ts";

/**
 * Podklady pro rychlý náhled během hry: statistiky vybraných jednotek a jejich speciální pravidla.
 * Čistě datová vrstva (žádné UI) – appka na webu i v mobilu jen vykresluje to, co vrátí.
 */

export interface RuleView {
  id: string;
  /** Číslo ze sloupce Special (bez hvězdičky); chybí u armádních pravidel. */
  number?: number;
  title?: string;
  /** Hotový text k zobrazení: "*8 Wyvern", "*8" (pravidlo bez názvu), "Led by the Hero". */
  label: string;
  /** Shrnutí vlastními slovy. */
  summary: string;
  /** Tištěné číslo strany v knize. */
  page?: number;
  /** Hotový text strany: "p. 7". */
  pageLabel?: string;
}

export interface UnitCard {
  id: string;
  name: string;
  kind: Unit["kind"];
  type: string;
  /** Kolikrát je jednotka v armádě. */
  count: number;
  points: number;
  /** "20 cm", "1D6×10 cm"; v soupisce i s nosiči kusů ("60/100 cm"). Chybí, když ho balíček neuvádí. */
  move?: string;
  attacks: string;
  /** Dostřel "30 cm"; jen u střeleckých jednotek. */
  range?: string;
  hits: string;
  /** "5+", "-" (bez zbroje), "-/5+" (stojan přidaný k jednotce: bez zbroje / se zbrojí 5+). */
  armour: string;
  command: string;
  unitSize: string;
  rules: RuleView[];
  /** true u najatého Regiment of Renown. */
  regiment?: boolean;
  /** Ikona typu jednotky (viz unitIcon). */
  icon: UnitIcon;
  /** Jednotka sama létá (Unit.flying). */
  flying: boolean;
}

export interface ItemCard {
  id: string;
  name: string;
  kind: "standard" | "weapon" | "device" | "upgrade";
  /** Stupeň předmětu (superior / major / minor), pokud ho předmět má. */
  grade?: string;
  /** Cena pro nositele. */
  points: number;
  /** Bonus k útokům u armádního vylepšení ("+1"). */
  attacks?: string;
  /** Shrnutí vlastními slovy: u obecných předmětů text předmětu, u armádních pravidla armády. */
  summary?: string;
  rules: RuleView[];
  /** "Rulebook p. 77" u obecných předmětů, "p. 22" u armádních. */
  pageLabel?: string;
  /** Tištěná strana (bez textu, aby si ji UI mohlo přeložit). */
  page?: number;
  /** true = strana je v knize pravidel (obecný předmět), jinak v knize armád. */
  rulebook?: boolean;
  /** Kdo předmět nese (názvy jednotek/postav, ve více výskytech opakovaně). */
  carriedBy: string[];
}

export interface ArmyReference {
  cards: UnitCard[];
  /** Předměty a vylepšení použité v armádě. */
  items: ItemCard[];
  /** Pravidla celé armády (bez čísla). Obecná pravidla Regiments of Renown jsou na kartách regimentů. */
  armyRules: RuleView[];
}

/** "5+" / "-"; u hodnot "0" z knihy (žádná zbroj) i null vrací "-". */
function armourValue(n: number | null | undefined): string {
  return n === null || n === undefined || n === 0 ? "-" : `${n}+`;
}

/** Zbroj tak, jak se tiskne v knize: "5+", "-", nebo "-/5+" u stojanů, které se přidávají k jiné jednotce. */
export function formatArmour(unit: Pick<Unit, "armour" | "armourAlt">): string {
  if (unit.armourAlt === undefined) return armourValue(unit.armour);
  return `${armourValue(unit.armour)}/${armourValue(unit.armourAlt)}`;
}

export function ruleView(rule: SpecialRule): RuleView {
  const label = rule.number !== undefined ? (rule.title ? `*${rule.number} ${rule.title}` : `*${rule.number}`) : (rule.title ?? "");
  return {
    id: rule.id,
    ...(rule.number !== undefined ? { number: rule.number } : {}),
    ...(rule.title !== undefined ? { title: rule.title } : {}),
    label,
    summary: rule.summary,
    ...(rule.page !== undefined ? { page: rule.page, pageLabel: `p. ${rule.page}` } : {}),
  };
}

/** Pohyb k zobrazení; víc různých hodnot (kusy s různými nosiči) od nejmenší: "60/100 cm". */
function moveLabel(moves: string[]): string {
  const sorted = [...new Set(moves)].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  return `${sorted.join("/").replaceAll("x", "×")} cm`;
}

export function unitCard(unit: Unit, rules: SpecialRule[], count = 1): UnitCard {
  const byId = new Map(rules.map((r) => [r.id, r]));
  return {
    id: unit.id,
    name: unit.name,
    kind: unit.kind,
    type: unit.type,
    count,
    points: unit.points,
    ...(unit.move !== undefined ? { move: moveLabel([unit.move]) } : {}),
    attacks: unit.attacks,
    ...(unit.range !== undefined ? { range: `${unit.range} cm` } : {}),
    hits: unit.hits === null ? "-" : String(unit.hits),
    armour: formatArmour(unit),
    command: unit.command === null ? "-" : String(unit.command),
    unitSize: unit.unitSize,
    icon: unitIcon(unit),
    flying: unit.flying === true,
    rules: (unit.rules ?? []).flatMap((id) => {
      const r = byId.get(id);
      return r ? [ruleView(r)] : [];
    }),
  };
}

/** Id pravidel regimentu: nejdřív jeho vlastní, za nimi obecná pravidla všech Regiments of Renown (bez čísla). */
export function regimentRuleIds(regiment: RegimentUnit, regiments: RegimentsDefinition): string[] {
  return [...new Set([...(regiment.rules ?? []), ...regiments.rules.filter((r) => r.number === undefined).map((r) => r.id)])];
}

/**
 * Náhled všech jednotek, které jsou v armádě (včetně nosičů, přídavků a najatých Regiments), bez duplicit,
 * v pořadí, v jakém se poprvé objevily.
 */
export function armyReference(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): ArmyReference {
  const regimentsDef = ctx?.regiments;
  const units = new Map(def.units.map((u) => [u.id, u]));
  const counts = new Map<string, number>();
  const order: string[] = [];
  const bump = (id: string) => {
    if (!counts.has(id)) order.push(id);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  };
  for (const e of list.entries) {
    bump(e.unit);
    for (const x of e.extras ?? []) bump(x);
  }
  const cards: UnitCard[] = order.flatMap((id) => {
    const u = units.get(id);
    return u ? [unitCard(u, def.rules, counts.get(id))] : [];
  });

  const hired: RegimentUnit[] = (list.regiments ?? []).flatMap((id) => {
    const r = regimentsDef?.units.find((x) => x.id === id);
    return r ? [r] : [];
  });
  for (const r of hired) cards.push({ ...unitCard({ ...r, rules: regimentRuleIds(r, regimentsDef!) }, regimentsDef!.rules), regiment: true });

  const itemCards = new Map<string, ItemCard>();
  for (const e of list.entries) {
    const host = units.get(e.unit);
    for (const id of e.items ?? []) {
      const item = findItem(def, ctx, id);
      if (!item) continue;
      const fit = host ? itemFit(def, item, host, e, ctx) : { ok: false, points: item.points ?? 0 };
      const existing = itemCards.get(id);
      if (existing) {
        existing.carriedBy.push(host?.name ?? e.unit);
        continue;
      }
      const general = isGeneralItem(def, item);
      const rules = (item.rules ?? []).flatMap((rid) => {
        const r = def.rules.find((x) => x.id === rid);
        return r ? [ruleView(r)] : [];
      });
      const page = general ? item.page : (rules[0]?.page ?? undefined);
      itemCards.set(id, {
        id,
        name: item.name,
        kind: item.kind,
        ...("variant" in fit && fit.variant ? { grade: fit.variant } : {}),
        points: fit.points,
        ...(item.attacks ? { attacks: item.attacks } : {}),
        ...(item.summary ? { summary: item.summary } : {}),
        rules,
        ...(page !== undefined ? { pageLabel: general ? `Rulebook p. ${page}` : `p. ${page}`, page, rulebook: general } : {}),
        carriedBy: [host?.name ?? e.unit],
      });
    }
  }

  const armyRules = def.rules.filter((r) => r.number === undefined).map(ruleView);
  return { cards, items: [...itemCards.values()], armyRules };
}

/** Karta předmětu bez nositele (pro knihovnu): cena základní, u předmětů se stupni nejnižší. */
function libraryItemCard(def: ArmyDefinition, item: Item, rulebook: boolean): ItemCard {
  const rules = (item.rules ?? []).flatMap((rid) => {
    const r = def.rules.find((x) => x.id === rid);
    return r ? [ruleView(r)] : [];
  });
  const page = rulebook ? item.page : (rules[0]?.page ?? item.page);
  const points = item.points ?? Math.min(...(item.variants ?? []).map((v) => v.points));
  return {
    id: item.id,
    name: item.name,
    kind: item.kind,
    points: Number.isFinite(points) ? points : 0,
    ...(item.attacks ? { attacks: item.attacks } : {}),
    ...(item.summary ? { summary: item.summary } : {}),
    rules,
    ...(page !== undefined ? { pageLabel: rulebook ? `Rulebook p. ${page}` : `p. ${page}`, page, rulebook } : {}),
    carriedBy: [],
  };
}

export interface ArmyLibrary {
  /** Všechny jednotky, postavy, nosiči a přídavky armády v pořadí z knihy. */
  cards: UnitCard[];
  /** Armádní předměty a vylepšení. */
  items: ItemCard[];
  /** Obecné magické předměty z knihy pravidel, které armáda smí použít. */
  generalItems: ItemCard[];
  /** Pravidla celé armády (bez čísla). */
  armyRules: RuleView[];
  magic: ArmyMagic;
}

export interface SpellView extends Spell {
  /** Hotový text hodnoty seslání: "5+". */
  castLabel: string;
  /** Hotový text dosahu: "30 cm", nebo null u kouzel bez dosahu (v knize "N/A"). */
  rangeLabel: string | null;
}

/** Magie armády pro knihovnu: kdo kouzlí, kouzla armády a obecná pravidla sesílání z knihy pravidel. */
export interface ArmyMagic {
  /**
   * Kdo sesílá kouzla, v pořadí z knihy: postavy typu wizard nebo s rolí wizard a armádní vylepšení,
   * která roli wizard dávají (např. Tzarina); id je id postavy nebo předmětu.
   */
  casters: { id: string; name: string }[];
  spells: SpellView[];
  /** Obecná pravidla magie z knihy pravidel (prázdné, pokud je balíček pravidel nemá). */
  rules: RuleView[];
  /** Tištěná strana obecných pravidel magie v knize pravidel. */
  rulesPage?: number;
}

export function spellView(spell: Spell): SpellView {
  return { ...spell, castLabel: `${spell.cast}+`, rangeLabel: spell.range === null ? null : `${spell.range} cm` };
}

/** Magie armády (kouzla + obecná pravidla). */
export function armyMagic(def: ArmyDefinition, ctx?: PackExtras): ArmyMagic {
  return {
    casters: [
      ...def.units.filter((u) => u.kind === "character" && (u.type === "wizard" || u.itemRoles?.includes("wizard"))),
      ...(def.items ?? []).filter((i) => i.grantsRoles?.includes("wizard")),
    ].map((x) => ({ id: x.id, name: x.name })),
    spells: (def.spells ?? []).map(spellView),
    rules: (ctx?.magic?.rules ?? []).map(ruleView),
    ...(ctx?.magic ? { rulesPage: ctx.magic.source.page } : {}),
  };
}

/** Přehled celé armády bez sestavy (záložka Knihovna). */
export function armyLibrary(def: ArmyDefinition, ctx?: PackExtras): ArmyLibrary {
  return {
    cards: def.units.map((u) => unitCard(u, def.rules, 0)),
    items: (def.items ?? []).map((i) => libraryItemCard(def, i, false)),
    generalItems: (ctx?.items?.items ?? []).filter((i) => !i.excludeArmies?.includes(def.id)).map((i) => libraryItemCard(def, i, true)),
    armyRules: def.rules.filter((r) => r.number === undefined).map(ruleView),
    magic: armyMagic(def, ctx),
  };
}

/** Jeden kus jednotky v soupisce: index v `list.entries`, cena kusu a jeho výbava. */
export interface RosterCopy {
  index: number;
  points: number;
  /** Kus létá: jednotka létá sama, nebo má létající nosič. */
  flying: boolean;
  extras: { id: string; name: string }[];
  items: { id: string; name: string }[];
}

/** Skupina kusů se stejnou výbavou (pro přehled ve hře): názvy výbavy (prázdné = bez výbavy) a počet kusů. */
export interface RosterLoadout {
  names: string[];
  count: number;
}

/** Jednotka v soupisce se statistikami, pravidly, kusy a rozpisem podle výbavy. */
export interface RosterUnit {
  card: UnitCard;
  /** Body za všechny kusy včetně výbavy. */
  points: number;
  copies: RosterCopy[];
  /** Kusy seskupené podle stejné výbavy; kusy s výbavou první, v pořadí prvního výskytu. */
  loadouts: RosterLoadout[];
  /** Jízdní zvířata a přídavky použité u kusů (statistiky a pravidla k zobrazení u jednotky). */
  extraCards: UnitCard[];
  /** Létá jednotka sama, nebo aspoň jeden kus (postava na létajícím nosiči)? */
  flying: boolean;
}

/**
 * Sloučený pohled na armádu (sestava + přehled pro hru): jednotky v pořadí z knihy armád, každá s kartou
 * statistik, jednotlivými kusy a jejich výbavou. Najaté Regiments of Renown sem nepatří (jsou v armyReference).
 */
export function armyRoster(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): RosterUnit[] {
  const units = new Map(def.units.map((u) => [u.id, u]));
  const itemName = (id: string) => findItem(def, ctx, id)?.name ?? id;
  const out: RosterUnit[] = [];
  for (const u of def.units) {
    const copies: RosterCopy[] = [];
    const moves: string[] = [];
    list.entries.forEach((e, index) => {
      if (e.unit !== u.id) return;
      // Nosič nebo vylepšení může pohyb postavy změnit (létající 100 cm, War Altar 30 cm).
      const changed = [...(e.extras ?? []).map((id) => units.get(id)?.move), ...(e.items ?? []).map((id) => findItem(def, ctx, id)?.move)];
      const move = changed.find((m) => m !== undefined) ?? u.move;
      if (move !== undefined) moves.push(move);
      copies.push({
        index,
        points: entryPoints(def, e, ctx),
        flying: u.flying === true || (e.extras ?? []).some((id) => units.get(id)?.flying === true),
        extras: (e.extras ?? []).map((id) => ({ id, name: units.get(id)?.name ?? id })),
        items: (e.items ?? []).map((id) => ({ id, name: itemName(id) })),
      });
    });
    if (!copies.length) continue;
    const groups = new Map<string, RosterLoadout>();
    for (const c of copies) {
      const names = [...c.extras.map((x) => x.name), ...c.items.map((x) => x.name)];
      const key = names.join("\u0000");
      const g = groups.get(key);
      if (g) g.count++;
      else groups.set(key, { names, count: 1 });
    }
    const loadouts = [...groups.values()].sort((a, b) => Number(a.names.length === 0) - Number(b.names.length === 0));
    const extraIds = [...new Set(copies.flatMap((c) => c.extras.map((x) => x.id)))];
    out.push({
      card: { ...unitCard(u, def.rules, copies.length), ...(moves.length ? { move: moveLabel(moves) } : {}) },
      points: copies.reduce((s, c) => s + c.points, 0),
      copies,
      loadouts,
      flying: copies.some((c) => c.flying),
      extraCards: extraIds.flatMap((id) => {
        const x = units.get(id);
        return x ? [unitCard(x, def.rules, copies.filter((c) => c.extras.some((y) => y.id === id)).length)] : [];
      }),
    });
  }
  return out;
}
