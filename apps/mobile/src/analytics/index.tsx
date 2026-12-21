import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { APP_VARIANT } from "../config.ts";
import { CONSENT_KEY, CONSENT_VERSION, mayMeasure, parseConsent, shouldAsk } from "./consent.ts";
import type { Consent } from "./consent.ts";
import { consoleBackend, createTracker } from "./tracker.ts";

/**
 * Měření používání (docs/analytics.md). Zatím nikam neodesílá: vývoj a staging jen vypisují
 * události do konzole, v produkci je měření vypnuté a appka se na souhlas neptá.
 */
const backend = APP_VARIANT === "production" ? null : consoleBackend();
export const ANALYTICS_AVAILABLE = backend !== null;

const tracker = createTracker(backend);
export const { track, setUserProperties } = tracker;

interface ConsentState {
  /** Uložená volba, nebo null. */
  consent: Consent | null;
  /** Měří se právě teď? */
  measuring: boolean;
  /** Ukázat kartu s dotazem? */
  ask: boolean;
  choose: (granted: boolean) => void;
}

const Ctx = createContext<ConsentState | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ANALYTICS_AVAILABLE) return;
    AsyncStorage.getItem(CONSENT_KEY)
      .catch(() => null)
      .then((raw) => {
        const c = parseConsent(raw);
        tracker.setAllowed(mayMeasure(c, new Date()));
        setConsent(c);
        setLoaded(true);
      });
  }, []);

  const choose = useCallback((granted: boolean) => {
    const c: Consent = { granted, at: new Date().toISOString(), version: CONSENT_VERSION };
    tracker.setAllowed(granted);
    setConsent(c);
    AsyncStorage.setItem(CONSENT_KEY, JSON.stringify(c)).catch(() => {});
  }, []);

  const value = useMemo<ConsentState>(() => {
    const now = new Date();
    return { consent, measuring: loaded && mayMeasure(consent, now), ask: ANALYTICS_AVAILABLE && loaded && shouldAsk(consent, now), choose };
  }, [consent, loaded, choose]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useConsent(): ConsentState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useConsent outside ConsentProvider");
  return v;
}
