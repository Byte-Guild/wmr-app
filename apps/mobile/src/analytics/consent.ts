/**
 * Souhlas s měřením používání (opt-in). Bez platného souhlasu se nic neměří ani neodesílá.
 * Čisté funkce bez React Native, aby šly testovat v Node.
 */
export const CONSENT_KEY = "wmr.analytics.v1";

/**
 * Verze textu souhlasu. Zvýšit, když se změní účel, rozsah měření nebo zpracovatel:
 * dřívější souhlas pak přestane platit a appka se zeptá znovu.
 */
export const CONSENT_VERSION = 1;

/** Po odmítnutí se appka zeptá znovu nejdřív za 6 měsíců, udělený souhlas platí 12 měsíců. */
export const ASK_AGAIN_MONTHS = 6;
export const CONSENT_VALID_MONTHS = 12;

export interface Consent {
  granted: boolean;
  /** Kdy uživatel volbu udělal (ISO). */
  at: string;
  version: number;
}

function olderThan(at: string, months: number, now: Date): boolean {
  const limit = new Date(at);
  limit.setUTCMonth(limit.getUTCMonth() + months);
  return now >= limit;
}

/** Načte uloženou volbu; poškozený záznam = žádná volba. */
export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Partial<Consent> | null;
    if (!c || typeof c.granted !== "boolean" || typeof c.version !== "number" || typeof c.at !== "string" || Number.isNaN(Date.parse(c.at))) return null;
    return { granted: c.granted, at: c.at, version: c.version };
  } catch {
    return null;
  }
}

/** Smí se teď měřit? */
export function mayMeasure(c: Consent | null, now: Date): boolean {
  return !!c && c.granted && c.version === CONSENT_VERSION && !olderThan(c.at, CONSENT_VALID_MONTHS, now);
}

/** Má se ukázat karta s dotazem? */
export function shouldAsk(c: Consent | null, now: Date): boolean {
  if (!c) return true;
  return c.granted ? !mayMeasure(c, now) : olderThan(c.at, ASK_AGAIN_MONTHS, now);
}
