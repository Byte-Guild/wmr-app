/** Výška políčka kromě štítu a názvu: rámeček a mezery. */
export const TILE_EXTRA = 12;
/** Mezera nad a pod mřížkou dohromady. */
export const GRID_PADDING = 10;

export interface ArmyGridLayout {
  cols: number;
  /** Šířka políčka. */
  tile: number;
  /** Velikost štítu. */
  shield: number;
  fontSize: number;
  lineHeight: number;
}

/** Odhad šířky textu v násobcích velikosti písma (Alegreya Sans); konstanty sedí na zalomení názvů armád na telefonech. */
const textWidth = (text: string) => [...text].reduce((w, c) => w + ("fijlrstíI ".includes(c) ? 0.22 : "mwMW".includes(c) ? 0.84 : 0.5), 0);

/**
 * Počet sloupců a velikost štítů pro výběr armády: co největší štíty, se kterými se na zadanou plochu vejdou
 * všechny armády bez posouvání. Když to ani s malými štíty nejde, mřížka se posouvá a poslední viditelná řada
 * je naříznutá, aby bylo poznat, že pokračuje. `fontScale` = zvětšení písma v telefonu.
 */
export function armyGridLayout(names: readonly string[], width: number, height: number, fontScale = 1): ArmyGridLayout {
  const candidates: (ArmyGridLayout & { rows: number[] })[] = [];
  for (let cols = 3; cols <= 8; cols++) {
    const tile = Math.floor(width / cols);
    // Pět sloupců se vejde na každý běžný telefon, víc jich dává smysl jen na širokém displeji.
    if (candidates.length && tile < (cols > 5 ? 88 : 64)) break;
    const fontSize = tile >= 110 ? 17 : 14;
    const lineHeight = fontSize + 1;
    /** Výška názvů v jednotlivých řadách. */
    const rows: number[] = [];
    for (let i = 0; i < names.length; i += cols) {
      const wraps = names.slice(i, i + cols).some((n) => textWidth(n) * fontSize * fontScale > tile - 6);
      rows.push((wraps ? 2 : 1) * lineHeight * fontScale);
    }
    const spare = height - GRID_PADDING - rows.reduce((a, b) => a + b, 0);
    candidates.push({ cols, tile, shield: Math.floor(Math.min(104, tile - 12, spare / rows.length - TILE_EXTRA)), fontSize, lineHeight, rows });
  }
  const best = candidates.reduce((a, b) => (b.shield > a.shield ? b : a));
  if (best.shield >= 38) return best;

  const g = candidates.at(-1)!;
  const largest = Math.min(54, g.tile - 12);
  for (let shield = largest; shield >= 40; shield--) {
    let rest = height - GRID_PADDING / 2;
    for (const text of g.rows) {
      if (rest < shield + TILE_EXTRA + text) break;
      rest -= shield + TILE_EXTRA + text;
    }
    if (rest > shield * 0.4 && rest < shield + g.lineHeight) return { ...g, shield };
  }
  return { ...g, shield: largest };
}
