import type { EventName, EventParams, Events } from "./events.ts";

/** Kam se měření posílá (konzole, nebo Google Analytics v ga*.ts); obrazovky o tom nevědí. */
export interface AnalyticsBackend {
  /** Zapnout sběr (jen po souhlasu). */
  start: () => void;
  event: (name: string, params: EventParams) => void;
  userProperties: (props: Record<string, string>) => void;
  /** Zastavit sběr a smazat identifikátor v zařízení (odvolání souhlasu). */
  stop: () => void;
}

/** Vývoj a testování: události jen vypíše do konzole, nic neodesílá. */
export const consoleBackend = (log: (...args: unknown[]) => void = console.log): AnalyticsBackend => ({
  start: () => log("[analytics] start"),
  event: (name, params) => log("[analytics]", name, params),
  userProperties: (props) => log("[analytics] user", props),
  stop: () => log("[analytics] stop"),
});

const MAX_QUEUE = 50;

/**
 * Jediné místo, přes které měření prochází. Než se načte uložená volba, události čekají v paměti;
 * bez souhlasu se zahodí a backend se vůbec nespustí. Chyba měření nesmí shodit appku.
 */
export function createTracker(backend: AnalyticsBackend | null) {
  let allowed: boolean | null = null;
  let queue: (() => void)[] = [];
  let props: Record<string, string> = {};
  const safely = (fn: () => void) => {
    try {
      fn();
    } catch {
      // měření je vedlejší, appka musí běžet dál
    }
  };

  return {
    track<K extends EventName>(name: K, params: Events[K]): void {
      if (!backend || allowed === false) return;
      const send = () => backend.event(name, params as EventParams);
      if (allowed) safely(send);
      else if (queue.length < MAX_QUEUE) queue.push(send);
    },
    setUserProperties(next: Record<string, string>): void {
      const changed = Object.fromEntries(Object.entries(next).filter(([k, v]) => props[k] !== v));
      props = { ...props, ...next };
      if (backend && allowed && Object.keys(changed).length) safely(() => backend.userProperties(changed));
    },
    /**
     * Nastaví platnou volbu uživatele (po načtení a po každé změně). `measuredBefore` = dřív se měřilo,
     * ale souhlas už neplatí: nativní sběr zůstává zapnutý i po restartu appky, takže se musí vypnout.
     */
    setAllowed(next: boolean, measuredBefore = false): void {
      const before = allowed;
      allowed = next;
      const waiting = queue;
      queue = [];
      if (!backend || before === next) return;
      if (next) {
        safely(() => backend.start());
        if (Object.keys(props).length) safely(() => backend.userProperties(props));
        waiting.forEach(safely);
      } else if (before || measuredBefore) {
        safely(() => backend.stop());
      }
    },
  };
}
