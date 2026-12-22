/** Značka před názvem, který vybrala appka. Je součástí názvu, takže ji uživatel může smazat. */
export const AUTO_NAME_MARK = "⚑";

const normalize = (s: string) => s.replaceAll(AUTO_NAME_MARK, "").trim().toLowerCase();

/**
 * Náhodný název ze seznamu. Přednost mají názvy, které uložené armády ještě nemají;
 * když už jsou použité všechny, vybírá se z těch nejméně použitých. Prázdný seznam = undefined.
 * Vrácený název začíná značkou AUTO_NAME_MARK (na konci by se u dlouhých názvů ořízla); při hledání použitých názvů se značka nebere v úvahu.
 */
export function pickArmyName(names: readonly string[], used: readonly string[], random: () => number = Math.random): string | undefined {
  const counts = new Map<string, number>();
  for (const u of used) counts.set(normalize(u), (counts.get(normalize(u)) ?? 0) + 1);
  const count = (n: string) => counts.get(normalize(n)) ?? 0;
  const least = Math.min(...names.map(count));
  const free = names.filter((n) => count(n) === least);
  const name = free[Math.floor(random() * free.length)];
  return name && `${AUTO_NAME_MARK} ${name}`;
}
