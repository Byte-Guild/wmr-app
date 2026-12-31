/**
 * Datový model Warmaster Revolution a datových balíčků (packs). Balíčky jsou dvou typů:
 * - rules: vše ze základní knihy pravidel (Warmaster Revolution Rulebook), teď obecné magické předměty,
 *   obecná pravidla pro jejich nošení, obecná pravidla magie a materiály ke hře (přehled, tabulky). Co je v obou knihách, patří sem.
 * - armies: vše z knihy armád (Warmaster Revolution Armies): armády (včetně kouzel), Regiments of Renown, pravidla výběru armády.
 * Zdroj dat: packs/<pack>/pack.json + items.json a volitelně magic.json a aids.json (rules) nebo armies/*.json a regiments.json (armies).
 * Skript scripts/build.ts je zkontroluje, sloučí (extends) a vygeneruje balíčky přibalené v appce
 * a soubory pro publikaci (index.json + packs/*.json), které si appka stahuje za běhu.
 */

/** troop = samostatná jednotka, character = postava, mount = nosič postavy, addon = přídavek k jednotce (např. skirmishers) */
export type UnitKind = "troop" | "character" | "mount" | "addon";

export interface AttachRule {
  /** Konkrétní jednotky, na které lze přívěsek přidat. */
  units?: string[];
  /** Typy jednotek (např. "infantry"), na které lze přívěsek přidat. */
  types?: string[];
  /** Výjimky (id jednotek). */
  excludeUnits?: string[];
}

export interface Unit {
  id: string;
  name: string;
  kind: UnitKind;
  /** Typ z tabulky: infantry, cavalry, artillery, machine, general, hero, wizard, ... */
  type: string;
  /** Útoky tak, jak jsou v knize: "3", "3/1" (boj/střelba), "+2" (postavy). */
  attacks: string;
  /**
   * Pohyb plným tempem v cm: "20", u Pump Wagon "1D6x10". U nosiče pohyb, který dá jezdci (létající 100, War Altar 30);
   * chybí, když ho nosič nemění, a u přídavků (pohybují se s jednotkou). Starší balíčky pole nemají.
   */
  move?: string;
  /** Největší dostřel v cm; jen jednotky a přídavky se střeleckým útokem ("3/1"). */
  range?: number;
  hits: number | null;
  /** Hodnota zbroje N+ (např. 6 = 6+). null = bez zbroje. */
  armour: number | null;
  /**
   * Druhá hodnota zbroje u stojanů, které se přidávají k jiné jednotce a v knize mají "0 or 6+"
   * (Skirmishers, Warhounds, Wardancers). Zobrazuje se jako "-/6+" (viz formatArmour v @wmr/core).
   */
  armourAlt?: number | null;
  command: number | null;
  /** Počet stojanů: "3", případně "+1" u přídavků. */
  unitSize: string;
  /** U jednotek a postav cena; u mount/addon příplatek. */
  points: number;
  /** Min/max na každých celých 1000 bodů armády. null = bez omezení. */
  min: number | null;
  max: number | null;
  attach?: AttachRule;
  /** Nosič (mount), jehož jezdec/jednotka působí hrůzu ("causes terror") – potřebuje se u Regiments of Renown (Asarnil). */
  terror?: boolean;
  /** Jednotka létá (podle jejího speciálního pravidla). Potřebuje se u Regiments of Renown (Birdmen of Catrazza). */
  flying?: boolean;
  /** Jednotka nesmí nést magické předměty (např. Rat Swarms, Daemon Swarm, Temple Daemons). */
  noItems?: boolean;
  /**
   * Role navíc, podle kterých postava smí nést předměty omezené na roli. Základní role plyne z `type`
   * (general, hero, wizard); tady se přidává např. "wizard" u Slann Mage, Vampire Lord, Grey Seer nebo "antimagic" u Dwarf Runesmith a Nippon Shugenja (kdo se chová jako Runesmith: smí předměty pro "Wizard or Runesmith").
   */
  itemRoles?: string[];
  /** Odkazy na id speciálních pravidel armády (ArmyDefinition.rules). */
  rules?: string[];
  notes?: string;
}

export interface SpecialRule {
  id: string;
  /** Číslo pravidla ze sloupce Special (např. 8 = "*8"); armádní pravidla bez čísla ho nemají. */
  number?: number;
  /** Název pravidla; některá pravidla v knize název nemají. */
  title?: string;
  /** Stručné shrnutí vlastními slovy; plné znění je v knize. */
  summary: string;
  /** Tištěné číslo strany v knize, kde pravidlo je (ne číslo strany v PDF). */
  page?: number;
}

/** Armádní omezení nad rámec min/max. */
export type Constraint =
  | { kind: "requires"; unit: string; anyOf: string[] }
  | { kind: "absoluteMax"; unit: string; max: number }
  /** Součet výskytů všech uvedených jednotek smí být nejvýše perThousand na celých 1000 bodů (např. Earthshaker + Death Rocket). */
  | { kind: "combinedMax"; units: string[]; perThousand: number };

/** Jednotka X se může započítat do minima jednotky Y (např. Handgunners místo Crossbowmen). */
export interface MinCredit {
  unit: string;
  countsTowardMinOf: string;
  /** Kolik jednotek na celých 1000 bodů se smí započítat; null = libovolný počet. */
  perThousand: number | null;
}

/** Druh předmětu: standard (jednotky), weapon (jednotky i postavy), device (postavy), upgrade (armádní vylepšení postavy, např. Oathstone). */
export type ItemKind = "standard" | "weapon" | "device" | "upgrade";

/**
 * Podmínka, kterou musí splnit nositel předmětu (jednotka nebo postava). Všechna uvedená pole musí platit zároveň.
 * Co není uvedeno, se nekontroluje.
 */
export interface HostCondition {
  kind?: "troop" | "character";
  /** Jeden z typů jednotky (Unit.type), např. infantry, cavalry, chariot. */
  types?: string[];
  /** Postava musí mít jednu z rolí (general, hero, wizard + Unit.itemRoles + role z vylepšení). */
  roles?: string[];
  /** Jedno z těchto id nositelů. */
  units?: string[];
  /** Nositel není žádné z těchto id. */
  excludeUnits?: string[];
  /** Přesný počet zásahů (Hits) jednotky. */
  hits?: number[];
  /** Hodnota zbroje jednotky (6 = 6+); null = bez zbroje. */
  armour?: (number | null)[];
  /** Přesná výchozí hodnota útoků v boji zblízka (první číslo ve sloupci Attacks, bez jakýchkoli bonusů, např. za zteč). */
  attacks?: number[];
  /** Výchozí hodnota útoků v boji zblízka aspoň tolik (bez bonusů). */
  attacksMin?: number;
}

/** Stupeň předmětu (superior / major / minor): platí první varianta, jejíž podmínka nositele sedí. */
export interface ItemVariant {
  label: string;
  points: number;
  requires: HostCondition;
}

/**
 * Předmět. Obecné magické předměty jsou v balíčku pravidel (RulesPack.items) a platí pro všechny armády,
 * armádně specifické předměty (např. Dwarf Oathstone) jsou v ArmyDefinition.items.
 * Id vždy začíná "item-".
 */
export interface Item {
  id: string;
  name: string;
  kind: ItemKind;
  /** Cena; u předmětů s `variants` se cena bere z varianty. */
  points?: number;
  variants?: ItemVariant[];
  /** Nositel musí vyhovět aspoň jedné z těchto podmínek. */
  host: HostCondition[];
  /** Armády, které předmět nesmí použít (např. Orb of Majesty u Dark Elves a High Elves). */
  excludeArmies?: string[];
  /** Jen armádně specifické předměty: min/max na každých celých 1000 bodů (null = bez omezení). */
  min?: number | null;
  max?: number | null;
  /** Bonus k útokům tak, jak je v knize ("+1"); jen informativní. */
  attacks?: string;
  /** Pohyb nositele v cm, pokud ho předmět mění (např. "100" u Daemonic Wings). */
  move?: string;
  /** Role, které nositel získá (např. "wizard" u Tzariny), takže smí nést předměty pro Wizardy. */
  grantsRoles?: string[];
  /** Obecné předměty: shrnutí vlastními slovy. */
  summary?: string;
  /** Armádně specifické předměty: odkazy na pravidla armády (ArmyDefinition.rules). */
  rules?: string[];
  /** Tištěná strana v knize (u obecných předmětů v základní knize pravidel). */
  page?: number;
}

/** Obecné magické předměty (společné pro všechny armády) a obecná pravidla jejich nošení (Rulebook str. 76–77). */
export interface ItemsDefinition {
  source: { book: string; version: string; page: number };
  /** Kolik magických předmětů smí nést jedna jednotka nebo postava (v knize 1). Armádní vylepšení (kind "upgrade") se nepočítají. */
  maxPerHost: number;
  /** Každý obecný předmět smí být v armádě jen jednou. */
  uniquePerArmy: boolean;
  /** Typy jednotek (ne postav), které smějí nést obecné předměty (v knize pěchota, jízda, vozy); postavy smějí vždy. */
  troopTypes: string[];
  /** Smějí létající jednotky nést obecné předměty? (v knize ne) */
  flyingAllowed: boolean;
  items: Item[];
}

/**
 * Kouzlo ze seznamu kouzel armády (kniha armád). Id začíná "spell-" a platí jen v rámci armády
 * (stejné kouzlo dvou armád, např. Ball of Flame, má v každé armádě vlastní záznam).
 */
export interface Spell {
  id: string;
  name: string;
  /** Hodnota seslání: nejnižší hod K6, se kterým kouzlo uspěje (5 = 5+). */
  cast: number;
  /** Dosah v cm; null = bez dosahu (v knize "N/A", např. kouzla na vlastní jednotku čaroděje). */
  range: number | null;
  /** Shrnutí vlastními slovy; plné znění je v knize. */
  summary: string;
  /** Tištěné číslo strany v knize; 0 = zdroj bez stran (např. experimentální seznamy z webu). */
  page: number;
}

/** Jeden bod přehledu nebo poznámka k tabulce. Id platí v rámci sekce nebo tabulky. */
export interface AidLine {
  id: string;
  text: string;
}

/** Sekce stručného přehledu hry (např. fáze velení). Id začíná "aid-". */
export interface AidSection {
  id: string;
  title: string;
  lines: AidLine[];
  /** Tištěná strana knihy pravidel. */
  page?: number;
}

/**
 * Řádek tabulky. U tabulek s hodem (`dice`) určují `min`/`max` rozsah výsledku hodu po úpravě
 * (chybějící `min` = "a méně", chybějící `max` = "a více"). U ostatních tabulek je v prvním sloupci `value`.
 */
export interface AidRow {
  id: string;
  min?: number;
  max?: number;
  value?: string;
  title: string;
  text: string;
}

/** Úprava hodu, kterou hráč zadá (např. -1 za každý ztracený stojan). */
export interface AidModifier {
  label: string;
  /** O kolik se hod změní za každý krok (např. -1). */
  step: number;
  /** Nejvíc kroků, které appka nabídne. */
  max: number;
}

/** Tabulka z knihy pravidel (přehmat, průzkum…). Id začíná "aid-". Shrnutí vlastními slovy. */
export interface AidTable {
  id: string;
  title: string;
  /** Tištěná strana knihy pravidel. */
  page: number;
  /** Kdy se tabulka použije. */
  when?: string;
  /** Hod na tabulku; bez něj je to tabulka k nahlédnutí. */
  dice?: "D6";
  modifier?: AidModifier;
  /** Nadpis prvního sloupce u tabulek bez hodu (např. "Points"). */
  valueLabel?: string;
  rows: AidRow[];
  /** Postup a výjimky pod tabulkou. */
  notes?: AidLine[];
}

/** Materiály ke hře z knihy pravidel: stručný přehled a tabulky. */
export interface GameAids {
  source: { book: string; version: string };
  overview: AidSection[];
  tables: AidTable[];
}

/** Obecná pravidla magie ze základní knihy (sesílání kouzel). Kouzla samotná jsou u armád. */
export interface MagicDefinition {
  source: { book: string; version: string; page: number };
  rules: SpecialRule[];
}

export interface ArmyDefinition {
  id: string;
  name: string;
  /** page 0 = zdroj bez stran (např. experimentální seznamy z webu). */
  source: { book: string; version: string; page: number };
  units: Unit[];
  rules: SpecialRule[];
  /** Armádně specifické předměty a vylepšení postav. */
  items?: Item[];
  /** Seznam kouzel armády; armáda bez kouzel (např. Dwarfs) ho nemá. */
  spells?: Spell[];
  constraints?: Constraint[];
  minCredits?: MinCredit[];
  /** Výjimky armády z výpočtu ústupu (break point); obecné pravidlo je v balíčku pravidel (RulesPack.withdrawal). */
  withdrawal?: ArmyWithdrawal;
  /** Logo armády (vlastní kresba, ne znak Games Workshop). Appka ho kreslí ve štítu nebo samostatně; bez loga ukáže obecný štít. */
  emblem?: Emblem;
}

/**
 * Logo armády jako jednoduchá vektorová kresba v poli 64×64 (souřadnice jako SVG viewBox "0 0 64 64").
 * Barvy jsou jen jména z palety appky, aby logo fungovalo v režimu Pergamen i Noc:
 * ink (inkoust, v Noci světlý), accent (karmín), gold (stará zlatá), field (barva podkladu, na "vyřezané" detaily), none.
 */
export interface Emblem {
  shapes: EmblemShape[];
  /** Umístění kresby ve štítu (co největší a vystředěné, nikde nečouhá). Chybí-li, appka použije výchozí zmenšení. */
  shield?: EmblemPlacement;
  /** Umístění kresby bez štítu (samotný symbol v poli 64×64). Chybí-li, kreslí se tvary tak, jak jsou. */
  symbol?: EmblemPlacement;
}

/** Posun a zvětšení kresby: SVG transform "translate(x y) scale(scale)". */
export interface EmblemPlacement {
  scale: number;
  x: number;
  y: number;
}

export type EmblemColor = "ink" | "accent" | "gold" | "field" | "none";

/** Jeden tvar loga; povolené jsou jen tyto prvky a atributy (kontroluje validateArmyDefinition). */
export interface EmblemShape {
  el: "path" | "circle" | "ellipse" | "rect" | "g";
  /** path */
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  rx?: number;
  ry?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  /** SVG transform: jen translate, scale a rotate. */
  transform?: string;
  fill?: EmblemColor;
  stroke?: EmblemColor;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  strokeLinejoin?: "round" | "miter" | "bevel";
  strokeDasharray?: string;
  opacity?: number;
  /** Jen g: vnořené tvary. */
  children?: EmblemShape[];
}

/** Výjimka armády z obecného pravidla ústupu. Výpočet je v @wmr/core (breakPoint). */
export interface ArmyWithdrawal {
  /** Počítají se jen tyto jednotky (Bretonnia: rytíři). */
  countOnly?: string[];
  /** Tyto jednotky se nepočítají vůbec (Goblin Pump Wagon). */
  exclude?: string[];
  /** Kolik jednotek musí armáda ztratit navíc, než ustoupí (Nippon +1). */
  extraLosses?: number;
  /** Id armádního nebo speciálního pravidla, které výjimku popisuje. */
  rule: string;
}

/**
 * Obecné pravidlo ústupu kvůli ztrátám (Rulebook, End of the Battle – Casualties): na začátku hry se spočítají
 * jednotky armády (bez druhů v excludeKinds) a armáda ustoupí, jakmile ztratí lossShare z nich, zaokrouhleno nahoru.
 */
export interface WithdrawalRules {
  /** Druhy jednotek, které se nepočítají (v knize postavy, i když jedou na monstru nebo voze). */
  excludeKinds: UnitKind[];
  /** Podíl ztracených jednotek, při kterém armáda ustoupí (v knize 0.5). */
  lossShare: number;
  title: string;
  /** Shrnutí vlastními slovy. */
  summary: string;
  page: number;
}

/**
 * Doplněk armády ze základního balíčku (packs/<pack>/patches/<armáda>.json, jen balíčky s `extends`).
 * Přidá k armádě nové jednotky, pravidla, předměty, kouzla a omezení, nebo nahradí jednotky se stejným id,
 * aniž by se musela kopírovat celá armáda. Existující id se nemění (share kódy). Výsledkem je běžná armáda.
 */
export interface ArmyPatch {
  /** Id armády v základním balíčku. */
  army: string;
  /** Nové jednotky; každá se zařadí za poslední jednotku stejného druhu (kind). */
  units?: Unit[];
  /** Jednotky, které celé nahradí jednotku se stejným id (např. nová výjimka v attach). */
  replaceUnits?: Unit[];
  rules?: SpecialRule[];
  /** Pravidla, která celá nahradí pravidlo se stejným id (změněné znění). */
  replaceRules?: SpecialRule[];
  items?: Item[];
  spells?: Spell[];
  /** Kouzla, která celá nahradí kouzlo se stejným id (např. jiný dosah). */
  replaceSpells?: Spell[];
  /** Id kouzel, která se odeberou (kouzla nejsou v share kódech). */
  removeSpells?: string[];
  constraints?: Constraint[];
  minCredits?: MinCredit[];
}

/** Regiment of Renown = najímaná jednotka (žoldáci), kterou smí najmout jen některé armády. */
export interface RegimentUnit extends Unit {
  /** Id armád, které smí tuto jednotku najmout (tabulka Allies Table). */
  alliedWith: string[];
  /** Id jiných Regiments of Renown, s nimiž ji nelze najmout společně (vztah je symetrický). */
  incompatibleWith: string[];
  /** Zakázané jednotky konkrétních armád (např. Dwarfs v armádě Dogs of War). */
  incompatibleArmyUnits?: { army: string; unit: string }[];
  /** Do jakého limitu armády se jednotka započítává (strojově, vynucuje se ve validateArmy). */
  countsAs: CountsAsEntry[];
  /** Totéž vlastními slovy pro zobrazení. */
  countsAsText: string;
}

export type UnitCategory =
  | "infantry"
  | "shootingInfantry"
  | "cavalryOrChariot"
  | "artillery"
  | "hero"
  | "monster"
  | "monstrousMountTerror"
  /** Létající jednotka o velikosti 3 stojanů (podle sloupce Unit size a pravidla letu). */
  | "flyingOfThree";

/**
 * Jedno pravidlo "counts as":
 * - highestLimited: zabere místo u omezené jednotky s nejvyšší cenou v dané kategorii (žádná omezená = nic neomezuje),
 * - anyOf: zabere místo u libovolné omezené jednotky kategorie podle volby hráče,
 * - unit: zabere místo u konkrétní jednotky.
 * Záznam s `armies` platí jen pro tyto armády a nahrazuje obecné záznamy; s `additional` je navíc k nim.
 */
export interface CountsAsEntry {
  rule: "highestLimited" | "anyOf" | "unit";
  category?: UnitCategory;
  unit?: string;
  armies?: string[];
  additional?: boolean;
}

/** Rozšíření Regiments of Renown: pravidla najímání + jednotky. */
export interface RegimentsDefinition {
  source: { book: string; version: string; page: number };
  /** Kolik Regiments smí armáda najmout na každých celých 1000 bodů. */
  maxPerThousand: number;
  units: RegimentUnit[];
  rules: SpecialRule[];
}

/**
 * stable = oficiální schválená data, experimental = vývojová/testovací,
 * custom = ručně naimportovaný balíček od uživatele (nikdy není v indexu).
 */
export type PackChannel = "stable" | "experimental" | "custom";

/** rules = základní pravidla, armies = armádní listy. */
export type PackType = "rules" | "armies";

/** Kniha, ze které balíček vychází. */
export interface PackBook {
  book: string;
  version: string;
}

/** Společná hlavička obou typů balíčků. */
export interface PackHeader {
  /** Verze formátu balíčku; appka umí jen schémata do své podporované hodnoty. */
  schema: number;
  type: PackType;
  /** [a-z0-9-]+, oficiální balíčky začínají "wmr-". */
  id: string;
  name: string;
  channel: PackChannel;
  /** Např. "2.26" nebo "2.26-exp.3". Společně s id tvoří odkaz "id@version". */
  version: string;
  source?: PackBook;
}

/** Balíček základních pravidel. */
export interface RulesPack extends PackHeader {
  type: "rules";
  /** Obecné magické předměty a pravidla jejich nošení. */
  items: ItemsDefinition;
  /** Obecná pravidla magie (sesílání kouzel). Starší balíčky je nemají. */
  magic?: MagicDefinition;
  /** Materiály ke hře: stručný přehled a tabulky (záložka Ke hře). Starší balíčky je nemají. */
  aids?: GameAids;
  /** Pravidlo ústupu kvůli ztrátám (break point). Starší balíčky ho nemají. */
  withdrawal?: WithdrawalRules;
  /** Překlady podle kódu jazyka (bez "en"). */
  translations?: Record<LanguageCode, RulesTranslation>;
}

/** S jakými Rules balíčky jsou armády sestavené (pro budoucí migrace a upozornění). */
export interface RulesCompat {
  id: string;
  versions: string[];
}

/** Pravidla výběru armády (Armies, Picking the Army). Minima pod jednou "tisícovkou" se ignorují (logika v @wmr/core). */
export interface ArmySelection {
  /** Min/max jednotek platí na každých celých tolik bodů (v knize 1000). */
  tierPoints: number;
  /** Kolik generálů musí armáda mít (v knize přesně 1). */
  generals: number;
}

/** Balíček armád. */
export interface ArmiesPack extends PackHeader {
  type: "armies";
  rulesCompat: RulesCompat;
  selection: ArmySelection;
  armies: ArmyDefinition[];
  /** Volitelné rozšíření Regiments of Renown. */
  regiments?: RegimentsDefinition;
  /** Překlady podle kódu jazyka (bez "en"). */
  translations?: Record<LanguageCode, ArmiesTranslation>;
}

/** Hotový (sloučený) balíček dat – to, co se stahuje, ukládá a používá. */
export type DataPack = RulesPack | ArmiesPack;

/**
 * Zdrojový pack.json v repozitáři (před sloučením). Balíček armád s `extends` převezme armády, Regiments,
 * rulesCompat a selection z jiného balíčku armád; vlastní armády je přepíšou (podle id) nebo doplní.
 */
export interface PackSource extends PackHeader {
  extends?: string;
  /** Pořadí armád podle knihy (id armád). Armády mimo seznam následují v pořadí souborů. Jen ve zdroji, hotový balíček nese armády už seřazené. */
  order?: string[];
  rulesCompat?: RulesCompat;
  selection?: ArmySelection;
}

/** Záznam v publikovaném index.json. */
export interface PackIndexEntry {
  type: PackType;
  id: string;
  name: string;
  channel: PackChannel;
  version: string;
  schema: number;
  /** Relativní cesta k souboru balíčku vůči index.json. */
  url: string;
  /** SHA-256 (hex) přesného obsahu souboru balíčku. */
  sha256: string;
  bytes: number;
  /** Jen u armies: id armád v balíčku (pro rychlý náhled bez stažení). */
  armies?: string[];
  /** Jen u armies: kompatibilní Rules balíčky. */
  rulesCompat?: RulesCompat;
  /** Jazyky balíčku, vždy začínají "en" (starší indexy pole nemají = jen angličtina). */
  languages?: LanguageCode[];
  /** Jména jazyků v daném jazyce (např. { "en": "English", "cs": "Čeština" }). */
  languageNames?: Record<LanguageCode, string>;
}

export interface PackIndex {
  schema: number;
  generatedAt: string;
  packs: PackIndexEntry[];
}

/* ---------- Překlady ----------
 * Angličtina je přímo v datech (výchozí a povinná). Další jazyky jsou v packs/<pack>/i18n/<jazyk>.json
 * a build je vloží do hotového balíčku jako `translations`. Překlad je klíčovaný podle id a kopíruje strukturu dat;
 * každý text může chybět a appka pak ukáže anglický (localizePack v @wmr/core). Překládají se jen texty z knihy;
 * pevné výrazy (typy jednotek, stupně předmětů superior/major/minor) překládá UI.
 */

/** Kód jazyka: "cs", "de", "pt-BR"… Nikdy "en" (angličtina je v samotných datech). */
export type LanguageCode = string;

export interface UnitText {
  name?: string;
  notes?: string;
  /** Jen Regiments of Renown. */
  countsAsText?: string;
}

export interface RuleText {
  title?: string;
  summary?: string;
}

export interface ItemText {
  name?: string;
  summary?: string;
}

export interface SpellText {
  name?: string;
  summary?: string;
}

export interface ArmyText {
  name?: string;
  /** Podle id jednotky (unit-, char-, mount-) v rámci armády. */
  units?: Record<string, UnitText>;
  /** Podle id speciálního pravidla v rámci armády. */
  rules?: Record<string, RuleText>;
  /** Armádní předměty podle id. */
  items?: Record<string, ItemText>;
  /** Kouzla armády podle id. */
  spells?: Record<string, SpellText>;
}

interface TranslationHeader {
  language: LanguageCode;
  /** Jméno jazyka v tom jazyce (např. "Čeština"), pro výběr v Nastavení. */
  languageName: string;
  /** Přeložené jméno balíčku. */
  name?: string;
}

/** Soubor packs/<rules-pack>/i18n/<jazyk>.json. */
export interface RulesTranslation extends TranslationHeader {
  /** Obecné magické předměty podle id. */
  items?: Record<string, ItemText>;
  /** Obecná pravidla magie podle id. */
  magic?: { rules?: Record<string, RuleText> };
  /** Materiály ke hře podle id sekcí a tabulek. */
  aids?: { overview?: Record<string, AidSectionText>; tables?: Record<string, AidTableText> };
  /** Pravidlo ústupu (break point). */
  withdrawal?: { title?: string; summary?: string };
}

export interface AidSectionText {
  title?: string;
  /** Body přehledu podle id. */
  lines?: Record<string, string>;
}

export interface AidTableText {
  title?: string;
  when?: string;
  valueLabel?: string;
  modifier?: { label?: string };
  rows?: Record<string, { title?: string; text?: string; value?: string }>;
  notes?: Record<string, string>;
}

/** Soubor packs/<armies-pack>/i18n/<jazyk>.json. */
export interface ArmiesTranslation extends TranslationHeader {
  /** Podle id armády. */
  armies?: Record<string, ArmyText>;
  regiments?: { units?: Record<string, UnitText>; rules?: Record<string, RuleText> };
}
