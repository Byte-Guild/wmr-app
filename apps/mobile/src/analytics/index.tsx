import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { APP_VARIANT, GA_MEASUREMENT_ID } from "../config.ts";
import { CONSENT_KEY, CONSENT_VERSION, mayMeasure, parseConsent, shouldAsk } from "./consent.ts";
import type { Consent } from "./consent.ts";
import { lazyBackend } from "./ga.ts";
import { consoleBackend, createTracker } from "./tracker.ts";
import type { AnalyticsBackend } from "./tracker.ts";

/**
 * Měření používání (docs/analytics.md). Vývoj události jen vypisuje do konzole. Varianta s nastavenou
 * Google Analytics (variants.ts) je po souhlasu odesílá; ostatní neměří a na souhlas se neptají.
 * iOS zatím projekt Firebase nemá.
 */
function createBackend(): AnalyticsBackend | null {
  if (APP_VARIANT === "development") return consoleBackend();
  const id = GA_MEASUREMENT_ID;
  if (!id) return null;
  if (Platform.OS === "web") return lazyBackend(() => (require("./gaWeb.ts") as typeof import("./gaWeb.ts")).webBackend(id));
  if (Platform.OS === "android") return lazyBackend(() => (require("./gaNative.ts") as typeof import("./gaNative.ts")).nativeBackend());
  return null;
}

const backend = createBackend();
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
        tracker.setAllowed(mayMeasure(c, new Date()), c?.granted);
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
