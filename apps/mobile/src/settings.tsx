import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Language } from "./i18n/types.ts";
import { LANGUAGES } from "./i18n/types.ts";
import { languageFromLocale, translate } from "./i18n/translate.ts";
import type { Params } from "./i18n/translate.ts";
import type { MessageKey } from "./i18n/en.ts";
import { track } from "./analytics/index.tsx";
import { PALETTES } from "./theme.ts";
import type { Palette } from "./theme.ts";

/** Uživatelská nastavení appky (v zařízení). "system" = podle nastavení telefonu. */
export interface AppSettings {
  language: Language | "system";
  theme: "parchment" | "night" | "system";
  /** Jazyk balíčku pravidel (kód jazyka, výchozí "en"; když ho balíček nemá, použije se angličtina). */
  rulesLanguage: string;
  /** Jazyk balíčku armád (stejně jako rulesLanguage). */
  armiesLanguage: string;
  /** Řazení seznamu armád: podle pořadí v knize armád (balíček) nebo abecedně podle zobrazených názvů. */
  armyOrder: "book" | "alpha";
  /** Vzhled detailu armády: karty jednotek (A), přepínač Hra / Úpravy (B), tabulka s detailem jednotky (C). */
  armyView: "cards" | "modes" | "table";
}

const KEY = "wmr.settings.v1";
// Výchozí jazyk je vždy angličtina (rozhodl HrochVeliky); čeština a "podle systému" jsou volitelné.
const DEFAULTS: AppSettings = { language: "en", theme: "parchment", rulesLanguage: "en", armiesLanguage: "en", armyOrder: "book", armyView: "cards" };
const langCode = (v: unknown) => (typeof v === "string" && /^[a-z]{2,3}(-[A-Za-z0-9]+)?$/.test(v) ? v : "en");

function deviceLocale(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  } catch {
    return undefined;
  }
}

export interface Settings {
  settings: AppSettings;
  setSettings: (patch: Partial<AppSettings>) => void;
  lang: Language;
  t: (key: MessageKey, params?: Params) => string;
  /** "2026-12-07T07:41:55Z" → datum v jazyce appky. */
  formatDate: (iso: string) => string;
  /** Datum a čas (bez sekund) v jazyce appky. */
  formatDateTime: (iso: string) => string;
  colors: Palette;
}

const Ctx = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setState] = useState<AppSettings>(DEFAULTS);
  const scheme = useColorScheme();

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!raw) return;
        const s = JSON.parse(raw) as Partial<AppSettings>;
        setState({
          language: s.language && (s.language === "system" || LANGUAGES.includes(s.language)) ? s.language : DEFAULTS.language,
          theme: s.theme === "night" || s.theme === "system" || s.theme === "parchment" ? s.theme : DEFAULTS.theme,
          rulesLanguage: langCode(s.rulesLanguage),
          armiesLanguage: langCode(s.armiesLanguage),
          armyOrder: s.armyOrder === "alpha" ? "alpha" : "book",
          armyView: s.armyView === "modes" || s.armyView === "table" ? s.armyView : "cards",
        });
      })
      .catch(() => {});
  }, []);

  const setSettings = useCallback((patch: Partial<AppSettings>) => {
    for (const [setting, value] of Object.entries(patch)) track("setting_changed", { setting, value });
    setState((s) => {
      const next = { ...s, ...patch };
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Settings>(() => {
    const lang = settings.language === "system" ? languageFromLocale(deviceLocale()) : settings.language;
    const night = settings.theme === "night" || (settings.theme === "system" && scheme === "dark");
    const locale = lang === "cs" ? "cs-CZ" : "en-GB";
    return {
      settings,
      setSettings,
      lang,
      t: (key, params) => translate(lang, key, params),
      formatDate: (iso) => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return iso;
        try {
          return d.toLocaleDateString(locale, { day: "numeric", month: "numeric", year: "numeric" });
        } catch {
          return d.toISOString().slice(0, 10);
        }
      },
      formatDateTime: (iso) => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return iso;
        try {
          return d.toLocaleString(locale, { day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
        } catch {
          return d.toISOString().slice(0, 16).replace("T", " ");
        }
      },
      colors: night ? PALETTES.night : PALETTES.parchment,
    };
  }, [settings, setSettings, scheme]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings(): Settings {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSettings outside SettingsProvider");
  return v;
}
