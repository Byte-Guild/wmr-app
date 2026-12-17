import type { ConfigContext, ExpoConfig } from "expo/config";
import { parseVariant, variantConfig } from "./variants.ts";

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
  return {
    ...config,
    name: v.name,
    slug: config.slug ?? "warmaster-revolution-app",
    android: { ...config.android, package: v.android.package },
    ios: { ...config.ios, bundleIdentifier: v.ios.bundleIdentifier },
    extra: { ...config.extra, ...v.extra },
  };
};
