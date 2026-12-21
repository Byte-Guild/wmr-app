import Constants from "expo-constants";
import type { AppVariant } from "../variants.ts";

const extra = (Constants.expoConfig?.extra ?? {}) as { appVariant?: AppVariant; packIndexUrl?: string; privacyUrl?: string; measurementId?: string };

/** Varianta appky (prostředí), kterou nastavil app.config.ts podle APP_VARIANT. */
export const APP_VARIANT: AppVariant = extra.appVariant ?? "production";

/**
 * Adresa index.json s datovými balíčky; podle varianty ji nastavuje app.config.ts (variants.ts).
 * Na GitHub Pages ji publikuje workflow .github/workflows/publish-data.yml.
 */
export const PACK_INDEX_URL = extra.packIndexUrl ?? "https://wmr.byte-guild.com/data/index.json";

/** Zásady ochrany soukromí (zdroj: public/privacy.html a docs/privacy-policy.md). */
export const PRIVACY_URL = extra.privacyUrl ?? "https://wmr.byte-guild.com/privacy.html";

/** ID webového streamu Google Analytics; undefined = varianta analytiku nemá. */
export const GA_MEASUREMENT_ID = extra.measurementId;

/**
 * OAuth klient typu Web z Google Cloud projektu appky (Google Auth Platform → Clients).
 * Není tajný. Web ho používá přímo, Android jako webClientId; Android klient (balíček + SHA-1
 * podpisového klíče) musí v projektu existovat také. Návod: docs/google-sync-setup.md.
 */
export const GOOGLE_WEB_CLIENT_ID = "696041560340-bhne3g5h80jidcgmhio4uqfvjblvlt74.apps.googleusercontent.com";
