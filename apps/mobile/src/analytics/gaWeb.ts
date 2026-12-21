import { CONSENT_VALID_MONTHS } from "./consent.ts";
import { gaParams, gaUserProperties } from "./ga.ts";
import type { AnalyticsBackend } from "./tracker.ts";

/**
 * Web: Google tag (gtag.js). Skript se do stránky vloží až po souhlasu; bez něj prohlížeč Googlu
 * nic nepošle a nevznikne žádná cookie.
 */
const SCRIPT = "https://www.googletagmanager.com/gtag/js?id=";

const SETTINGS = {
  // Obrazovky posílá appka sama jako screen_view.
  send_page_view: false,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  // Cookie jen pro tuto adresu a nejdéle na dobu platnosti souhlasu, neprodlužuje se.
  cookie_domain: "none",
  cookie_expires: CONSENT_VALID_MONTHS * 30 * 24 * 60 * 60,
  cookie_update: false,
};

/** Smaže cookie na této adrese i na nadřazených doménách, kam ji značka Googlu dává ve výchozím stavu. */
function deleteCookie(name: string): void {
  const labels = location.hostname.split(".");
  const domains = labels.slice(0, -1).map((_, i) => `; domain=.${labels.slice(i).join(".")}`);
  for (const domain of ["", ...domains]) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
}

type GtagWindow = { dataLayer?: unknown[] } & Record<string, unknown>;

export function webBackend(measurementId: string): AnalyticsBackend {
  const w = globalThis as unknown as GtagWindow;
  // Vypínač, který Google tag kontroluje před každým odesláním i zápisem cookie.
  const disabled = `ga-disable-${measurementId}`;
  let loaded = false;

  // gtag.js rozeznává příkazy podle objektu `arguments`, obyčejné pole by ignoroval.
  const gtag: (...args: unknown[]) => void = function () {
    (w.dataLayer ??= []).push(arguments);
  };

  return {
    start() {
      w[disabled] = false;
      if (loaded) return;
      loaded = true;
      gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      // Nastavení jde dvakrát schválně. Novější značky Googlu příkaz `config` ze stránky ignorují a spustí
      // se hned po načtení, takže musí být předem v `set`. Starší značky na `config` naopak čekají.
      for (const [k, v] of Object.entries(SETTINGS)) gtag("set", k, v);
      gtag("js", new Date());
      gtag("config", measurementId, SETTINGS);
      const s = document.createElement("script");
      s.src = SCRIPT + encodeURIComponent(measurementId);
      s.async = true;
      document.head.appendChild(s);
    },
    event(name, params) {
      // Přehledy GA4 berou na webu název obrazovky z titulku stránky, a ten je v appce pořád stejný.
      // Nastavený titulek platí i pro další události, takže je vidět, na které obrazovce vznikly.
      if (typeof params.screen_name === "string") gtag("set", "page_title", params.screen_name);
      gtag("event", name, gaParams(params));
    },
    userProperties: (props) => gtag("set", "user_properties", gaUserProperties(props)),
    stop() {
      w[disabled] = true;
      for (const c of document.cookie.split(";")) {
        const name = c.split("=")[0]!.trim();
        if (name === "_ga" || name.startsWith("_ga_")) deleteCookie(name);
      }
    },
  };
}
