import type { AidTable, ArmiesPack, ArmyDefinition, DataPack, GameAids, Item, ItemsDefinition, MagicDefinition, RegimentsDefinition, RulesPack } from "./types.ts";
import { translationsErrors } from "./translations.ts";

/** Nejvyšší verze formátu balíčků, kterou tahle verze kódu umí číst. */
export const PACK_SCHEMA = 3;

const KINDS = ["troop", "character", "mount", "addon"];
const CATEGORIES = ["infantry", "shootingInfantry", "cavalryOrChariot", "artillery", "hero", "monster", "monstrousMountTerror", "flyingOfThree"];
const ITEM_KINDS = ["standard", "weapon", "device", "upgrade"];
/** Povinný prefix id podle druhu: jednotky a jejich přídavky unit-, postavy char-, nosiče mount-; předměty a vylepšení postav item-. */
const PREFIXES: Record<string, string[]> = { troop: ["unit-"], character: ["char-"], mount: ["mount-"], addon: ["unit-"] };
const ITEM_PREFIX = "item-";
const SPELL_PREFIX = "spell-";
const AID_PREFIX = "aid-";
const CHANNELS = ["stable", "experimental", "custom"];
const PACK_TYPES = ["rules", "armies"];
export const ID_RE = /^[a-z0-9-]+$/;
export const VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9.+-]*$/;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isNumOrNull = (v: unknown): boolean => v === null || isNum(v);
/** Pohyb v cm: "20" nebo náhodný "1D6x10". */
const isMove = (v: unknown): boolean => isStr(v) && /^([1-9]\d*D\d+x)?[1-9]\d*$/.test(v);
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);

/** Tvar podmínky nositele předmětu. */
function hostConditionErrors(c: unknown, path: string): string[] {
  if (!isObj(c)) return [`${path} is not an object`];
  const e: string[] = [];
  if (c.kind !== undefined && c.kind !== "troop" && c.kind !== "character") e.push(`${path}.kind invalid`);
  for (const k of ["types", "roles", "units", "excludeUnits"]) if (c[k] !== undefined && !isStrArr(c[k])) e.push(`${path}.${k} must be string[]`);
  for (const k of ["hits", "attacks"]) if (c[k] !== undefined && !(Array.isArray(c[k]) && (c[k] as unknown[]).every(isNum))) e.push(`${path}.${k} must be number[]`);
  if (c.armour !== undefined && !(Array.isArray(c.armour) && (c.armour as unknown[]).every(isNumOrNull))) e.push(`${path}.armour must be (number|null)[]`);
  if (c.attacksMin !== undefined && !isNum(c.attacksMin)) e.push(`${path}.attacksMin must be a number`);
  return e;
}

/** Tvar jednoho předmětu (obecného i armádního). */
function itemShapeErrors(it: unknown, path: string): string[] {
  if (!isObj(it)) return [`${path} is not an object`];
  const e: string[] = [];
  for (const k of ["id", "name"]) if (!isStr(it[k])) e.push(`${path}.${k} must be a string`);
  if (!isStr(it.kind) || !ITEM_KINDS.includes(it.kind)) e.push(`${path}.kind invalid`);
  const hasPoints = it.points !== undefined;
  const hasVariants = it.variants !== undefined;
  if (hasPoints === hasVariants) e.push(`${path} needs exactly one of points or variants`);
  if (hasPoints && !(isNum(it.points) && it.points >= 0)) e.push(`${path}.points must be a number >= 0`);
  if (hasVariants) {
    if (!Array.isArray(it.variants) || it.variants.length === 0) e.push(`${path}.variants must be a non-empty array`);
    else
      (it.variants as unknown[]).forEach((v, i) => {
        if (!isObj(v) || !isStr(v.label) || !isNum(v.points) || v.points < 0) e.push(`${path}.variants[${i}] needs label and points >= 0`);
        else e.push(...hostConditionErrors(v.requires, `${path}.variants[${i}].requires`));
      });
  }
  if (!Array.isArray(it.host) || it.host.length === 0) e.push(`${path}.host must be a non-empty array`);
  else (it.host as unknown[]).forEach((h, i) => e.push(...hostConditionErrors(h, `${path}.host[${i}]`)));
  for (const k of ["excludeArmies", "grantsRoles", "rules"]) if (it[k] !== undefined && !isStrArr(it[k])) e.push(`${path}.${k} must be string[]`);
  for (const k of ["min", "max"]) if (it[k] !== undefined && !isNumOrNull(it[k])) e.push(`${path}.${k} must be a number or null`);
  for (const k of ["attacks", "summary"]) if (it[k] !== undefined && !isStr(it[k])) e.push(`${path}.${k} must be a string`);
  if (it.move !== undefined && !isMove(it.move)) e.push(`${path}.move must be a distance like "20" or "1D6x10"`);
  if (it.page !== undefined && !isNum(it.page)) e.push(`${path}.page must be a number`);
  return e;
}

/** Tvar kouzla. */
function spellShapeErrors(sp: unknown, path: string): string[] {
  if (!isObj(sp)) return [`${path} is not an object`];
  const e: string[] = [];
  for (const k of ["id", "name", "summary"]) if (!isStr(sp[k]) || (sp[k] as string).length === 0) e.push(`${path}.${k} must be a non-empty string`);
  if (!isNum(sp.cast) || !Number.isInteger(sp.cast) || sp.cast < 1 || sp.cast > 6) e.push(`${path}.cast must be a whole number 1-6`);
  if (!(sp.range === null || (isNum(sp.range) && sp.range > 0))) e.push(`${path}.range must be a positive number (cm) or null`);
  if (!isNum(sp.page)) e.push(`${path}.page must be a number`);
  return e;
}

/** Tvar dat (typy polí). Data z internetu jsou nedůvěryhodná, proto nic nepředpokládáme. */
function armyShapeErrors(a: unknown): string[] {
  if (!isObj(a)) return ["army is not an object"];
  const e: string[] = [];
  if (!isStr(a.id)) e.push("army.id must be a string");
  if (!isStr(a.name)) e.push("army.name must be a string");
  const src = a.source;
  if (!isObj(src) || !isStr(src.book) || !isStr(src.version) || !isNum(src.page)) e.push("army.source needs book, version, page");
  if (!Array.isArray(a.units) || a.units.length === 0 || a.units.length > 200) e.push("army.units must be a non-empty array (max 200)");
  else {
    a.units.forEach((u: unknown, i: number) => {
      const p = `units[${i}]`;
      if (!isObj(u)) return void e.push(`${p} is not an object`);
      for (const k of ["id", "name", "type", "attacks", "unitSize"]) if (!isStr(u[k])) e.push(`${p}.${k} must be a string`);
      if (!isStr(u.kind) || !KINDS.includes(u.kind)) e.push(`${p}.kind invalid`);
      for (const k of ["hits", "armour", "command", "min", "max"]) if (!isNumOrNull(u[k])) e.push(`${p}.${k} must be a number or null`);
      if (u.armourAlt !== undefined && !isNumOrNull(u.armourAlt)) e.push(`${p}.armourAlt must be a number or null`);
      if (u.move !== undefined && !isMove(u.move)) e.push(`${p}.move must be a distance like "20" or "1D6x10"`);
      if (u.range !== undefined && !(isNum(u.range) && u.range > 0)) e.push(`${p}.range must be a positive number (cm)`);
      for (const k of ["terror", "flying", "noItems"]) if (u[k] !== undefined && typeof u[k] !== "boolean") e.push(`${p}.${k} must be a boolean`);
      if (u.itemRoles !== undefined && !isStrArr(u.itemRoles)) e.push(`${p}.itemRoles must be string[]`);
      if (!isNum(u.points)) e.push(`${p}.points must be a number`);
      if (u.rules !== undefined && !isStrArr(u.rules)) e.push(`${p}.rules must be string[]`);
      if (u.notes !== undefined && !isStr(u.notes)) e.push(`${p}.notes must be a string`);
      if (u.attach !== undefined) {
        const at = u.attach;
        if (!isObj(at) || (["units", "types", "excludeUnits"] as const).some((k) => at[k] !== undefined && !isStrArr(at[k]))) e.push(`${p}.attach invalid`);
      }
    });
  }
  if (
    !Array.isArray(a.rules) ||
    !a.rules.every(
      (r: unknown) =>
        isObj(r) && isStr(r.id) && isStr(r.summary) && (r.title === undefined || isStr(r.title)) && (r.number === undefined || isNum(r.number)) && (r.page === undefined || isNum(r.page)),
    )
  )
    e.push("army.rules must be [{id, summary, title?, number?, page?}]");
  if (a.items !== undefined) {
    if (!Array.isArray(a.items) || a.items.length > 100) e.push("army.items must be an array (max 100)");
    else (a.items as unknown[]).forEach((it, i) => e.push(...itemShapeErrors(it, `items[${i}]`)));
  }
  if (a.spells !== undefined) {
    if (!Array.isArray(a.spells) || a.spells.length > 50) e.push("army.spells must be an array (max 50)");
    else (a.spells as unknown[]).forEach((sp, i) => e.push(...spellShapeErrors(sp, `spells[${i}]`)));
  }
  if (a.constraints !== undefined) {
    if (!Array.isArray(a.constraints)) e.push("army.constraints must be an array");
    else
      for (const c of a.constraints as unknown[]) {
        const ok =
          isObj(c) &&
          ((c.kind === "requires" && isStr(c.unit) && isStrArr(c.anyOf)) ||
            (c.kind === "absoluteMax" && isStr(c.unit) && isNum(c.max)) ||
            (c.kind === "combinedMax" && isStrArr(c.units) && isNum(c.perThousand)));
        if (!ok) e.push("army.constraints entry invalid");
      }
  }
  if (a.minCredits !== undefined) {
    if (!Array.isArray(a.minCredits) || !a.minCredits.every((m: unknown) => isObj(m) && isStr(m.unit) && isStr(m.countsTowardMinOf) && isNumOrNull(m.perThousand)))
      e.push("army.minCredits invalid");
  }
  if (a.withdrawal !== undefined) {
    const w = a.withdrawal;
    if (
      !isObj(w) ||
      !isStr(w.rule) ||
      (w.countOnly !== undefined && !isStrArr(w.countOnly)) ||
      (w.exclude !== undefined && !isStrArr(w.exclude)) ||
      (w.extraLosses !== undefined && !(isNum(w.extraLosses) && Number.isInteger(w.extraLosses) && w.extraLosses >= 0 && w.extraLosses <= 10))
    )
      e.push("army.withdrawal must be {rule, countOnly?, exclude?, extraLosses?}");
  }
  if (a.emblem !== undefined) e.push(...emblemErrors(a.emblem));
  return e;
}

const EMBLEM_ELS = ["path", "circle", "ellipse", "rect", "g"];
const EMBLEM_COLORS = ["ink", "accent", "gold", "field", "none"];
const EMBLEM_NUMS = ["cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "strokeWidth", "opacity"];
const EMBLEM_KEYS = new Set(["el", "d", "transform", "fill", "stroke", "strokeLinecap", "strokeLinejoin", "strokeDasharray", "children", ...EMBLEM_NUMS]);
const PATH_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9 ,.eE+-]{1,4000}$/;
const TRANSFORM_RE = /^((translate|scale|rotate)\([-0-9. ,]{1,60}\)\s*){1,6}$/;

/** Kontrola loga armády: jen povolené tvary, atributy a barvy z palety, rozumná velikost. */
export function emblemErrors(input: unknown): string[] {
  if (!isObj(input) || !Array.isArray(input.shapes)) return ["army.emblem must be {shapes: [...]}"];
  const e: string[] = [];
  let count = 0;
  const walk = (list: unknown[], path: string, depth: number) => {
    if (depth > 4) return void e.push(`${path}: nested too deep`);
    list.forEach((s, i) => {
      const p = `${path}[${i}]`;
      if (++count > 200) return;
      if (!isObj(s) || !EMBLEM_ELS.includes(s.el as string)) return void e.push(`${p}: el must be one of ${EMBLEM_ELS.join(", ")}`);
      for (const k of Object.keys(s)) if (!EMBLEM_KEYS.has(k)) e.push(`${p}: attribute ${k} is not allowed`);
      for (const k of EMBLEM_NUMS) if (s[k] !== undefined && !(isNum(s[k]) && Number.isFinite(s[k]) && Math.abs(s[k] as number) <= 1000)) e.push(`${p}.${k} must be a number`);
      for (const k of ["fill", "stroke"]) if (s[k] !== undefined && !EMBLEM_COLORS.includes(s[k] as string)) e.push(`${p}.${k} must be one of ${EMBLEM_COLORS.join(", ")}`);
      if (s.d !== undefined && !(isStr(s.d) && PATH_RE.test(s.d))) e.push(`${p}.d is not a valid path`);
      if (s.el === "path" && s.d === undefined) e.push(`${p}: path needs d`);
      if (s.transform !== undefined && !(isStr(s.transform) && TRANSFORM_RE.test(s.transform))) e.push(`${p}.transform may only use translate, scale and rotate`);
      if (s.strokeLinecap !== undefined && !["round", "butt", "square"].includes(s.strokeLinecap as string)) e.push(`${p}.strokeLinecap invalid`);
      if (s.strokeLinejoin !== undefined && !["round", "miter", "bevel"].includes(s.strokeLinejoin as string)) e.push(`${p}.strokeLinejoin invalid`);
      if (s.strokeDasharray !== undefined && !(isStr(s.strokeDasharray) && /^[0-9. ,]{1,30}$/.test(s.strokeDasharray))) e.push(`${p}.strokeDasharray invalid`);
      if (s.children !== undefined) {
        if (s.el !== "g" || !Array.isArray(s.children)) e.push(`${p}: only g may have children`);
        else walk(s.children, `${p}.children`, depth + 1);
      }
    });
  };
  walk(input.shapes, "army.emblem.shapes", 0);
  if (count > 200) e.push("army.emblem has too many shapes (max 200)");
  for (const k of Object.keys(input)) if (!["shapes", "shield", "symbol"].includes(k)) e.push(`army.emblem.${k} is not allowed`);
  for (const k of ["shield", "symbol"]) {
    const v = input[k];
    if (v === undefined) continue;
    const ok = isObj(v) && Object.keys(v).every((x) => ["scale", "x", "y"].includes(x)) &&
      isNum(v.scale) && v.scale >= 0.1 && v.scale <= 4 && isNum(v.x) && Math.abs(v.x) <= 200 && isNum(v.y) && Math.abs(v.y) <= 200;
    if (!ok) e.push(`army.emblem.${k} must be {scale: 0.1–4, x, y}`);
  }
  return e;
}

/** Úplná kontrola jedné armády (tvar + odkazy + pravidla knihy). Vrací seznam chyb; prázdný = OK. */
export function validateArmyDefinition(input: unknown, opts: { requireGeneral?: boolean } = {}): string[] {
  const shape = armyShapeErrors(input);
  if (shape.length) return shape.map((m) => `${isObj(input) && isStr(input.id) ? input.id : "?"}: ${m}`);

  const a = input as ArmyDefinition;
  const errors: string[] = [];
  const fail = (msg: string) => errors.push(`${a.id}: ${msg}`);

  if (!ID_RE.test(a.id)) fail("army id must match [a-z0-9-]+");

  const ids = new Set<string>();
  for (const u of a.units) {
    if (ids.has(u.id)) fail(`duplicate unit id ${u.id}`);
    ids.add(u.id);
    if (!ID_RE.test(u.id)) fail(`unit id ${u.id} must match [a-z0-9-]+ (used in share codes)`);
    if (!(u.points >= 0)) fail(`${u.id}: points must be >= 0`);
    if (!(PREFIXES[u.kind] ?? []).some((p) => u.id.startsWith(p))) fail(`${u.id}: id of a ${u.kind} must start with ${(PREFIXES[u.kind] ?? []).join(" or ")}`);
    if (u.min !== null && u.max !== null && u.min > u.max) fail(`${u.id}: min > max`);
    if ((u.kind === "mount" || u.kind === "addon") && !u.attach) fail(`${u.id}: mount/addon needs attach`);
  }
  const items: Item[] = a.items ?? [];
  const itemIds = new Set<string>();
  for (const it of items) {
    if (ids.has(it.id) || itemIds.has(it.id)) fail(`duplicate id ${it.id}`);
    itemIds.add(it.id);
    if (!ID_RE.test(it.id)) fail(`item id ${it.id} must match [a-z0-9-]+ (used in share codes)`);
    if (!it.id.startsWith(ITEM_PREFIX)) fail(`${it.id}: item id must start with ${ITEM_PREFIX}`);
    if (it.min != null && it.max != null && it.min > it.max) fail(`${it.id}: min > max`);
    if (!it.summary && !(it.rules && it.rules.length)) fail(`${it.id}: needs a summary or rules`);
    for (const h of it.host) for (const x of [...(h.units ?? []), ...(h.excludeUnits ?? [])]) if (!ids.has(x)) fail(`${it.id}: host references unknown unit ${x}`);
  }
  const spellIds = new Set<string>();
  for (const sp of a.spells ?? []) {
    if (spellIds.has(sp.id)) fail(`duplicate spell id ${sp.id}`);
    spellIds.add(sp.id);
    if (!ID_RE.test(sp.id) || !sp.id.startsWith(SPELL_PREFIX)) fail(`${sp.id}: spell id must match [a-z0-9-]+ and start with ${SPELL_PREFIX}`);
  }
  const ruleIds = new Set(a.rules.map((r) => r.id));
  for (const it of items) for (const r of it.rules ?? []) if (!ruleIds.has(r)) fail(`${it.id}: unknown rule ${r}`);
  for (const u of a.units) {
    for (const r of u.rules ?? []) if (!ruleIds.has(r)) fail(`${u.id}: unknown rule ${r}`);
    for (const t of [...(u.attach?.units ?? []), ...(u.attach?.excludeUnits ?? [])])
      if (!ids.has(t)) fail(`${u.id}: attach references unknown unit ${t}`);
  }
  for (const c of a.constraints ?? []) {
    const refs = c.kind === "requires" ? [c.unit, ...c.anyOf] : c.kind === "combinedMax" ? c.units : [c.unit];
    for (const r of refs) if (!ids.has(r) && !itemIds.has(r)) fail(`constraint references unknown unit ${r}`);
  }
  for (const m of a.minCredits ?? [])
    for (const r of [m.unit, m.countsTowardMinOf]) if (!ids.has(r)) fail(`minCredit references unknown unit ${r}`);
  if (a.withdrawal) {
    for (const r of [...(a.withdrawal.countOnly ?? []), ...(a.withdrawal.exclude ?? [])]) if (!ids.has(r)) fail(`withdrawal references unknown unit ${r}`);
    if (!ruleIds.has(a.withdrawal.rule)) fail(`withdrawal references unknown rule ${a.withdrawal.rule}`);
  }
  const generals = a.units.filter((u) => u.type === "general");
  if ((opts.requireGeneral ?? true) && generals.length !== 1) fail(`expected exactly one General entry, found ${generals.length}`);
  return errors;
}

/** Kontrola Regiments of Renown (tvar jednotek jako u armády + odkazy na armády a jednotky). */
export function validateRegiments(input: unknown, armies: ArmyDefinition[]): string[] {
  if (!isObj(input)) return ["regiments is not an object"];
  const r = input as Partial<RegimentsDefinition> & Record<string, unknown>;
  const errors: string[] = [];
  if (!isNum(r.maxPerThousand) || r.maxPerThousand < 1 || r.maxPerThousand > 10) errors.push("regiments.maxPerThousand must be 1-10");
  const pseudo = { id: "regiments-of-renown", name: "Regiments of Renown", source: r.source, units: r.units, rules: r.rules };
  const base = validateArmyDefinition(pseudo, { requireGeneral: false });
  errors.push(...base.map((m) => m.replace(/^regiments-of-renown: /, "regiments: ")));
  if (base.length || !Array.isArray(r.units)) return errors;
  const armyIds = new Set(armies.map((a) => a.id));
  const unitIds = new Set(r.units.map((u) => u.id));
  for (const u of r.units as unknown as Record<string, unknown>[]) {
    const id = String(u.id);
    if (!isStrArr(u.alliedWith) || !isStrArr(u.incompatibleWith) || !isStr(u.countsAsText) || !Array.isArray(u.countsAs)) {
      errors.push(`regiments: ${id}: alliedWith, incompatibleWith, countsAs (array) and countsAsText are required`);
      continue;
    }
    for (const c of u.countsAs as Record<string, unknown>[]) {
      const ok =
        isObj(c) &&
        (c.rule === "highestLimited" || c.rule === "anyOf"
          ? isStr(c.category) && CATEGORIES.includes(c.category)
          : c.rule === "unit" && isStr(c.unit) && Array.isArray(c.armies)) &&
        (c.armies === undefined || isStrArr(c.armies)) &&
        (c.additional === undefined || typeof c.additional === "boolean");
      if (!ok) errors.push(`regiments: ${id}: countsAs entry invalid`);
      else if (c.rule === "unit") {
        const armyIds2 = (c.armies as string[]).filter((a2) => armies.some((x) => x.id === a2));
        if (armyIds2.length !== (c.armies as string[]).length) errors.push(`regiments: ${id}: countsAs references unknown army`);
        for (const a2 of armyIds2) if (!armies.find((x) => x.id === a2)!.units.some((x) => x.id === c.unit)) errors.push(`regiments: ${id}: countsAs unit ${String(c.unit)} not in ${a2}`);
      }
    }
    for (const a of u.alliedWith) if (!armyIds.has(a)) errors.push(`regiments: ${id}: alliedWith references unknown army ${a}`);
    for (const x of u.incompatibleWith) if (!unitIds.has(x)) errors.push(`regiments: ${id}: incompatibleWith references unknown unit ${x}`);
    for (const x of (Array.isArray(u.incompatibleArmyUnits) ? u.incompatibleArmyUnits : []) as { army?: unknown; unit?: unknown }[]) {
      const army = armies.find((a) => a.id === x.army);
      if (!army || !army.units.some((v) => v.id === x.unit)) errors.push(`regiments: ${id}: incompatibleArmyUnits references unknown ${String(x.army)}/${String(x.unit)}`);
    }
  }
  return errors;
}

/**
 * Kontrola obecných magických předmětů (balíček pravidel). Odkazy na armády a jednotky (excludeArmies, host.units)
 * se kontrolují jen tehdy, když jsou zadané armády (viz validatePackPair); balíček pravidel sám armády nezná.
 */
export function validateItems(input: unknown, armies?: ArmyDefinition[]): string[] {
  if (!isObj(input)) return ["items is not an object"];
  const r = input as Partial<ItemsDefinition> & Record<string, unknown>;
  const e: string[] = [];
  const src = r.source;
  if (!isObj(src) || !isStr(src.book) || !isStr(src.version) || !isNum(src.page)) e.push("items.source needs book, version, page");
  if (!isNum(r.maxPerHost) || r.maxPerHost < 1 || r.maxPerHost > 10) e.push("items.maxPerHost must be 1-10");
  if (typeof r.uniquePerArmy !== "boolean") e.push("items.uniquePerArmy must be a boolean");
  if (!isStrArr(r.troopTypes)) e.push("items.troopTypes must be string[]");
  if (typeof r.flyingAllowed !== "boolean") e.push("items.flyingAllowed must be a boolean");
  if (!Array.isArray(r.items) || r.items.length === 0 || r.items.length > 200) return [...e, "items.items must be a non-empty array (max 200)"];
  const armyIds = armies && new Set(armies.map((a) => a.id));
  const unitIds = armies && new Set(armies.flatMap((a) => a.units.map((u) => u.id)));
  const seen = new Set<string>((armies ?? []).flatMap((a) => (a.items ?? []).map((i) => i.id)));
  (r.items as unknown[]).forEach((it, i) => {
    const shape = itemShapeErrors(it, `items.items[${i}]`);
    e.push(...shape);
    if (shape.length) return;
    const item = it as Item;
    if (!ID_RE.test(item.id) || !item.id.startsWith(ITEM_PREFIX)) e.push(`items: ${item.id}: id must match [a-z0-9-]+ and start with ${ITEM_PREFIX}`);
    if (seen.has(item.id)) e.push(`items: duplicate id ${item.id}${armies ? " (or also used by an army-specific item)" : ""}`);
    seen.add(item.id);
    if (!item.summary) e.push(`items: ${item.id}: needs a summary`);
    if (item.kind === "upgrade") e.push(`items: ${item.id}: general items cannot be upgrades (use army items)`);
    if (armyIds) for (const a of item.excludeArmies ?? []) if (!armyIds.has(a)) e.push(`items: ${item.id}: excludeArmies references unknown army ${a}`);
    if (unitIds) for (const h of item.host) for (const x of [...(h.units ?? []), ...(h.excludeUnits ?? [])]) if (!unitIds.has(x)) e.push(`items: ${item.id}: host references unknown unit ${x}`);
  });
  return e;
}

/** Společná hlavička balíčku. */
function headerErrors(input: Record<string, unknown>): string[] {
  const e: string[] = [];
  if (!isNum(input.schema)) e.push("pack.schema must be a number");
  if (!isStr(input.type) || !PACK_TYPES.includes(input.type)) e.push("pack.type must be rules or armies");
  if (!isStr(input.id) || !ID_RE.test(input.id) || input.id.length > 40) e.push("pack.id must match [a-z0-9-]+ (max 40)");
  if (!isStr(input.name) || input.name.length === 0 || input.name.length > 120) e.push("pack.name must be 1-120 characters");
  if (!isStr(input.channel) || !CHANNELS.includes(input.channel)) e.push("pack.channel invalid");
  if (!isStr(input.version) || !VERSION_RE.test(input.version) || input.version.length > 40) e.push("pack.version invalid");
  if (input.source !== undefined && !(isObj(input.source) && isStr(input.source.book) && isStr(input.source.version))) e.push("pack.source needs book and version");
  if ("extends" in input) e.push("built packs must not contain 'extends'");
  return e;
}

function rulesPackErrors(input: Record<string, unknown>): string[] {
  if ("armies" in input || "regiments" in input) return ["rules pack must not contain armies or regiments"];
  return [
    ...validateItems(input.items),
    ...(input.magic !== undefined ? validateMagic(input.magic) : []),
    ...(input.aids !== undefined ? validateAids(input.aids) : []),
    ...(input.withdrawal !== undefined ? validateWithdrawal(input.withdrawal) : []),
  ];
}

const UNIT_KINDS = ["troop", "character", "mount", "addon"];

/** Kontrola obecného pravidla ústupu (break point) v balíčku pravidel. */
export function validateWithdrawal(input: unknown): string[] {
  if (!isObj(input)) return ["withdrawal is not an object"];
  const e: string[] = [];
  if (!Array.isArray(input.excludeKinds) || !input.excludeKinds.every((k) => UNIT_KINDS.includes(k as string))) e.push(`withdrawal.excludeKinds must list unit kinds (${UNIT_KINDS.join(", ")})`);
  if (!isNum(input.lossShare) || input.lossShare <= 0 || input.lossShare > 1) e.push("withdrawal.lossShare must be in (0, 1]");
  if (!isStr(input.title) || !isStr(input.summary) || !isNum(input.page)) e.push("withdrawal needs title, summary and page");
  return e;
}

const nonEmpty = (v: unknown): v is string => isStr(v) && v.trim().length > 0;

/** Body přehledu nebo poznámky: [{id, text}], id jedinečná. */
function linesErrors(v: unknown, path: string): string[] {
  if (!Array.isArray(v) || v.length > 50) return [`${path} must be an array (max 50)`];
  const e: string[] = [];
  const seen = new Set<string>();
  v.forEach((l, i) => {
    if (!isObj(l) || !isStr(l.id) || !ID_RE.test(l.id) || !nonEmpty(l.text)) return void e.push(`${path}[${i}] must be {id, text}`);
    if (seen.has(l.id)) e.push(`${path}: duplicate id ${l.id}`);
    seen.add(l.id);
  });
  return e;
}

/** Hodnoty hodu, které tabulka musí pokrýt: K6 (1–6) zmenšené o nejvyšší úpravu. */
function rollRange(t: AidTable): [number, number] {
  const shift = (t.modifier?.step ?? 0) * (t.modifier?.max ?? 0);
  return [Math.min(1, 1 + shift), Math.max(6, 6 + shift)];
}

function aidTableErrors(t: unknown, path: string): string[] {
  if (!isObj(t)) return [`${path} is not an object`];
  const e: string[] = [];
  if (!nonEmpty(t.title)) e.push(`${path}.title must be a non-empty string`);
  if (!isNum(t.page)) e.push(`${path}.page must be a number`);
  for (const k of ["when", "valueLabel"]) if (t[k] !== undefined && !nonEmpty(t[k])) e.push(`${path}.${k} must be a non-empty string`);
  if (t.dice !== undefined && t.dice !== "D6") e.push(`${path}.dice must be "D6"`);
  const m = t.modifier;
  if (m !== undefined) {
    if (t.dice === undefined) e.push(`${path}.modifier needs dice`);
    if (!isObj(m) || !nonEmpty(m.label) || !isNum(m.step) || m.step === 0 || !isNum(m.max) || !Number.isInteger(m.max) || m.max < 1 || m.max > 10) e.push(`${path}.modifier must be {label, step (non-zero), max (1-10)}`);
  }
  if (t.notes !== undefined) e.push(...linesErrors(t.notes, `${path}.notes`));
  if (!Array.isArray(t.rows) || t.rows.length === 0 || t.rows.length > 30) return [...e, `${path}.rows must be a non-empty array (max 30)`];
  const seen = new Set<string>();
  (t.rows as unknown[]).forEach((r, i) => {
    const rp = `${path}.rows[${i}]`;
    if (!isObj(r) || !isStr(r.id) || !ID_RE.test(r.id) || !nonEmpty(r.title) || !nonEmpty(r.text)) return void e.push(`${rp} must be {id, title, text, min?, max?, value?}`);
    if (seen.has(r.id)) e.push(`${path}: duplicate row id ${r.id}`);
    seen.add(r.id);
    for (const k of ["min", "max"]) if (r[k] !== undefined && (!isNum(r[k]) || !Number.isInteger(r[k]))) e.push(`${rp}.${k} must be a whole number`);
    if (r.value !== undefined && !nonEmpty(r.value)) e.push(`${rp}.value must be a non-empty string`);
    if (t.dice === undefined && r.value === undefined) e.push(`${rp} needs value (table without dice)`);
    if (t.dice !== undefined && r.min === undefined && r.max === undefined) e.push(`${rp} needs min or max (table with dice)`);
  });
  if (e.length || t.dice === undefined) return e;
  // každý možný výsledek hodu (po úpravě) patří právě jednomu řádku
  const table = t as unknown as AidTable;
  const [lo, hi] = rollRange(table);
  for (let v = lo; v <= hi; v++) {
    const hits = table.rows.filter((r) => (r.min === undefined || v >= r.min) && (r.max === undefined || v <= r.max));
    if (hits.length !== 1) e.push(`${path}: roll ${v} matches ${hits.length} rows (must be exactly 1)`);
  }
  return e;
}

/** Kontrola materiálů ke hře (balíček pravidel): přehled a tabulky, id s prefixem aid-. */
export function validateAids(input: unknown): string[] {
  if (!isObj(input)) return ["aids is not an object"];
  const a = input as Partial<GameAids> & Record<string, unknown>;
  const e: string[] = [];
  const src = a.source;
  if (!isObj(src) || !isStr(src.book) || !isStr(src.version)) e.push("aids.source needs book and version");
  const ids = new Set<string>();
  const checkId = (id: unknown, path: string) => {
    if (!isStr(id) || !ID_RE.test(id) || !id.startsWith(AID_PREFIX)) return void e.push(`${path}.id must match [a-z0-9-]+ and start with ${AID_PREFIX}`);
    if (ids.has(id)) e.push(`aids: duplicate id ${id}`);
    ids.add(id);
  };
  if (!Array.isArray(a.overview) || a.overview.length > 30) e.push("aids.overview must be an array (max 30)");
  else
    (a.overview as unknown[]).forEach((s, i) => {
      const p = `aids.overview[${i}]`;
      if (!isObj(s)) return void e.push(`${p} is not an object`);
      checkId(s.id, p);
      if (!nonEmpty(s.title)) e.push(`${p}.title must be a non-empty string`);
      if (s.page !== undefined && !isNum(s.page)) e.push(`${p}.page must be a number`);
      e.push(...linesErrors(s.lines, `${p}.lines`));
    });
  if (!Array.isArray(a.tables) || a.tables.length > 50) e.push("aids.tables must be an array (max 50)");
  else
    (a.tables as unknown[]).forEach((t, i) => {
      const p = `aids.tables[${i}]`;
      if (isObj(t)) checkId(t.id, p);
      e.push(...aidTableErrors(t, p));
    });
  return e;
}

/** Kontrola obecných pravidel magie (balíček pravidel). */
export function validateMagic(input: unknown): string[] {
  if (!isObj(input)) return ["magic is not an object"];
  const m = input as Partial<MagicDefinition> & Record<string, unknown>;
  const e: string[] = [];
  const src = m.source;
  if (!isObj(src) || !isStr(src.book) || !isStr(src.version) || !isNum(src.page)) e.push("magic.source needs book, version, page");
  if (!Array.isArray(m.rules) || m.rules.length === 0 || m.rules.length > 100) return [...e, "magic.rules must be a non-empty array (max 100)"];
  const seen = new Set<string>();
  (m.rules as unknown[]).forEach((r, i) => {
    if (!isObj(r) || !isStr(r.id) || !isStr(r.summary) || (r.title !== undefined && !isStr(r.title)) || (r.page !== undefined && !isNum(r.page))) {
      e.push(`magic.rules[${i}] must be {id, summary, title?, page?}`);
      return;
    }
    if (!ID_RE.test(r.id)) e.push(`magic: rule id ${r.id} must match [a-z0-9-]+`);
    if (seen.has(r.id)) e.push(`magic: duplicate rule id ${r.id}`);
    seen.add(r.id);
  });
  return e;
}

function armiesPackErrors(input: Record<string, unknown>): string[] {
  const e: string[] = [];
  if ("items" in input) e.push("armies pack must not contain general items (they belong to the rules pack)");
  const rc = input.rulesCompat;
  if (!isObj(rc) || !isStr(rc.id) || !ID_RE.test(rc.id) || !isStrArr(rc.versions) || rc.versions.length === 0) e.push("pack.rulesCompat needs id and a non-empty versions array");
  const sel = input.selection;
  if (!isObj(sel) || !isNum(sel.tierPoints) || sel.tierPoints < 1 || !isNum(sel.generals) || sel.generals < 0) e.push("pack.selection needs tierPoints >= 1 and generals >= 0");
  if (!Array.isArray(input.armies) || input.armies.length === 0 || input.armies.length > 100) {
    e.push("pack.armies must be a non-empty array (max 100)");
    return e;
  }
  const seen = new Set<string>();
  for (const a of input.armies as unknown[]) {
    e.push(...validateArmyDefinition(a));
    if (isObj(a) && isStr(a.id)) {
      if (seen.has(a.id)) e.push(`duplicate army id ${a.id}`);
      seen.add(a.id);
    }
  }
  if (input.regiments !== undefined) e.push(...validateRegiments(input.regiments, input.armies as ArmyDefinition[]));
  return e;
}

/** Úplná kontrola hotového balíčku (i staženého z internetu) podle jeho typu. Prázdný seznam = OK. */
export function validatePack(input: unknown): string[] {
  if (!isObj(input)) return ["pack is not an object"];
  const e = headerErrors(input);
  if (input.type === "rules") e.push(...rulesPackErrors(input));
  else if (input.type === "armies") e.push(...armiesPackErrors(input));
  // překlady se kontrolují proti anglickým textům, takže až nad jinak platným balíčkem
  if (!e.length && input.translations !== undefined) e.push(...translationsErrors(input as unknown as DataPack));
  return e;
}

/**
 * Kontrola dvojice pravidla + armády (oba už samostatně validní): odkazy obecných předmětů na armády a jednotky
 * a kolize id obecných a armádních předmětů. Používá build; za běhu appka neznámé odkazy jen ignoruje.
 */
export function validatePackPair(rules: RulesPack, armies: ArmiesPack): string[] {
  return validateItems(rules.items, armies.armies).map((m) => `${rules.id} + ${armies.id}: ${m}`);
}
