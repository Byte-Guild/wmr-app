import type { AnalyticsBackend } from "./tracker.ts";
import type { EventParams } from "./events.ts";

/**
 * Google Analytics 4. Android jde přes nativní Firebase, web přes skript gtag.js. Implementace se
 * načítají líně, takže bez souhlasu se kód Googlu vůbec nespustí (na Androidu je sběr navíc
 * vypnutý v manifestu, viz firebase.json).
 */
export type GaParams = Record<string, string | number>;

/** GA4 neumí logické hodnoty a prázdné údaje; texty delší než 100 znaků by zahodilo. */
export function gaParams(params: EventParams): GaParams {
  const out: GaParams = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    out[k] = typeof v === "number" ? v : String(v).slice(0, 100);
  }
  return out;
}

/** Hodnota vlastnosti uživatele smí mít v GA4 nejvýš 36 znaků. */
export const gaUserProperties = (props: Record<string, string>): Record<string, string> =>
  Object.fromEntries(Object.entries(props).map(([k, v]) => [k, v.slice(0, 36)]));

/** Backend, který svou implementaci načte až při prvním použití. */
export function lazyBackend(load: () => AnalyticsBackend): AnalyticsBackend {
  let impl: AnalyticsBackend | null = null;
  const get = () => (impl ??= load());
  return {
    start: () => get().start(),
    event: (name, params) => get().event(name, params),
    userProperties: (props) => get().userProperties(props),
    stop: () => get().stop(),
  };
}
