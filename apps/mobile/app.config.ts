import type { ConfigContext, ExpoConfig } from "expo/config";
import { parseVariant, variantConfig, variantIcons } from "./variants.ts";

/**
 * Základ konfigurace je v app.json (produkce). Tady se podle APP_VARIANT doplní jméno, ID appky
 * a adresa dat pro vývoj a staging. Popis prostředí: docs/environments.md.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const variant = parseVariant(process.env.APP_VARIANT);
  const name = config.name ?? "Warmaster Revolution App";
  const androidPackage = config.android?.package;
  const iosBundleId = config.ios?.bundleIdentifier;
  if (!androidPackage || !iosBundleId) throw new Error("app.json must set expo.android.package and expo.ios.bundleIdentifier");
  const v = variantConfig(variant, { name, androidPackage, iosBundleId }, process.env.PACK_INDEX_URL);
  // Ikony podle varianty (motiv Prapor; zdroj a vykreslení v tools/brand). Ikona je nativní:
  // změna se projeví až v novém buildu, OTA update ji nezmění.
  const icons = variantIcons(variant);
  // Úvodní obrazovka při startu. Bez pluginu zůstane v buildu zástupný obrázek ze šablony Expa.
  // Android 12+ ukáže jen kruh o průměru 192 dp uprostřed, prapor se do něj při šířce 180 vejde.
  const splash: [string, unknown] = ["expo-splash-screen", { image: icons.splash, imageWidth: 180, backgroundColor: icons.splashBackground }];
  // Nativní Firebase potřebuje google-services.json pro přesné ID appky; bez něj by build spadl.
  const firebase = v.googleServicesFile ? ["@react-native-firebase/app", "@react-native-firebase/analytics"] : [];
  return {
    ...config,
    name: v.name,
    slug: config.slug ?? "warmaster-revolution-app",
    icon: icons.icon,
    android: {
      ...config.android,
      package: v.android.package,
      ...(v.googleServicesFile ? { googleServicesFile: v.googleServicesFile } : {}),
      adaptiveIcon: { foregroundImage: icons.adaptiveForeground, backgroundColor: icons.adaptiveBackground, monochromeImage: icons.monochrome },
    },
    ios: { ...config.ios, bundleIdentifier: v.ios.bundleIdentifier, icon: icons.icon },
    plugins: [...(config.plugins ?? []), splash, ...firebase],
    web: { ...config.web, favicon: icons.favicon },
    extra: { ...config.extra, ...v.extra },
  };
};
