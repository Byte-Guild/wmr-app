/**
 * Varianty appky (prostředí): každá je v telefonu samostatná appka s vlastním ID a jménem,
 * takže se dají mít nainstalované vedle sebe. Vybírá se proměnnou APP_VARIANT
 * (eas.json → build.<profil>.env, lokálně `APP_VARIANT=staging npx expo start`).
 * Bez ní se staví produkce. Návrh prostředí: docs/environments.md.
 */
export type AppVariant = "development" | "staging" | "production";

export const APP_VARIANTS: readonly AppVariant[] = ["development", "staging", "production"];

/** Index datových balíčků na GitHub Pages (staging, z main). */
const GITHUB_PAGES_INDEX = "https://byte-guild.github.io/wmr-app/data/index.json";
/** Index datových balíčků produkce na vlastní doméně (Cloudflare Pages, workflow release.yml). */
const PRODUCTION_INDEX = "https://wmr.byte-guild.com/data/index.json";

/** Zásady ochrany soukromí u webu dané varianty: staging popisuje i to, co ještě není v produkci. */
const GITHUB_PAGES_PRIVACY = "https://byte-guild.github.io/wmr-app/privacy.html";
const PRODUCTION_PRIVACY = "https://wmr.byte-guild.com/privacy.html";

/**
 * Google Analytics 4 varianty (docs/analytics.md). Každá má vlastní projekt Firebase, aby se
 * zkoušení nemíchalo s daty uživatelů. Hodnoty nejsou tajné, jsou i v hotové appce a na webu.
 */
export interface VariantAnalytics {
  /** Konfigurace Firebase pro Android (relativně k apps/mobile); platí jen pro balíček této varianty. */
  googleServicesFile: string;
  /** ID webového streamu GA4. */
  measurementId: string;
}

interface VariantSettings {
  /** Připojí se k application ID / bundle ID produkce. */
  idSuffix: string;
  /** Jméno appky pod ikonou. */
  name: string | undefined;
  /** Výchozí adresa index.json s datovými balíčky. */
  packIndexUrl: string;
  privacyUrl: string;
  /** Bez něj se nic neposílá: vývoj události jen vypisuje, produkce čeká na svůj projekt Firebase. */
  analytics?: VariantAnalytics;
}

const SETTINGS: Record<AppVariant, VariantSettings> = {
  development: { idSuffix: ".dev", name: "WMR Dev", packIndexUrl: GITHUB_PAGES_INDEX, privacyUrl: GITHUB_PAGES_PRIVACY },
  staging: {
    idSuffix: ".staging",
    name: "WMR Staging",
    packIndexUrl: GITHUB_PAGES_INDEX,
    privacyUrl: GITHUB_PAGES_PRIVACY,
    analytics: { googleServicesFile: "./firebase/google-services.staging.json", measurementId: "G-ST1SDQY1VB" },
  },
  production: { idSuffix: "", name: undefined, packIndexUrl: PRODUCTION_INDEX, privacyUrl: PRODUCTION_PRIVACY },
};

/**
 * Barvy a štítek ikony varianty (tools/brand, ikony v assets/brand/<varianta>/) a pruhu
 * s upozorněním uvnitř appky. Produkce je bez štítku a bez pruhu.
 */
export const VARIANT_BRAND: Record<AppVariant, { background: string; label?: string }> = {
  development: { background: "#2E5A7A", label: "DEV" },
  staging: { background: "#C9731E", label: "STAGING" },
  production: { background: "#F4ECDC" },
};

/** Cesty k ikonám varianty (relativně k apps/mobile), jak je čte Expo config. */
export function variantIcons(variant: AppVariant) {
  const dir = `./assets/brand/${variant}`;
  return {
    icon: `${dir}/icon.png`,
    adaptiveForeground: `${dir}/adaptive-foreground.png`,
    adaptiveBackground: VARIANT_BRAND[variant].background,
    monochrome: "./assets/brand/monochrome.png",
    favicon: `${dir}/favicon.png`,
    splash: `${dir}/splash.png`,
    splashBackground: VARIANT_BRAND[variant].background,
  };
}

export function parseVariant(value: string | undefined): AppVariant {
  if (value === undefined || value === "") return "production";
  if ((APP_VARIANTS as readonly string[]).includes(value)) return value as AppVariant;
  throw new Error(`Unknown APP_VARIANT "${value}", expected one of: ${APP_VARIANTS.join(", ")}`);
}

/** Část Expo konfigurace, kterou varianta mění (zbytek zůstává z app.json). */
export interface VariantConfig {
  name: string;
  android: { package: string };
  ios: { bundleIdentifier: string };
  /** Jen varianty s Google Analytics; podle něj app.config.ts přidá nativní Firebase. */
  googleServicesFile?: string;
  extra: { appVariant: AppVariant; packIndexUrl: string; privacyUrl: string; measurementId?: string };
}

/**
 * Hodnoty pro danou variantu. `base` = produkční jméno a ID z app.json.
 * `packIndexUrl` přepíše výchozí adresu dat (proměnná PACK_INDEX_URL, např. pro test proti lokálnímu serveru).
 */
export function variantConfig(
  variant: AppVariant,
  base: { name: string; androidPackage: string; iosBundleId: string },
  packIndexUrl?: string,
): VariantConfig {
  const s = SETTINGS[variant];
  return {
    name: s.name ?? base.name,
    android: { package: base.androidPackage + s.idSuffix },
    ios: { bundleIdentifier: base.iosBundleId + s.idSuffix },
    ...(s.analytics ? { googleServicesFile: s.analytics.googleServicesFile } : {}),
    extra: {
      appVariant: variant,
      packIndexUrl: packIndexUrl || s.packIndexUrl,
      privacyUrl: s.privacyUrl,
      ...(s.analytics ? { measurementId: s.analytics.measurementId } : {}),
    },
  };
}
