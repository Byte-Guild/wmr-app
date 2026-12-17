import * as Application from "expo-application";
import Constants from "expo-constants";
import * as Updates from "expo-updates";
import { APP_VARIANT, PACK_INDEX_URL } from "./config.ts";

/**
 * Verze a číslo buildu nainstalované appky (Android/iOS: z binárky, číslo buildu zvyšuje EAS při každém buildu);
 * na webu verze z app.json a číslo buildu z workflow (EXPO_PUBLIC_BUILD). Mimo produkci s variantou.
 */
export function appVersionLabel(withVariant = true): string {
  const version = Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? "";
  const build = Application.nativeBuildVersion ?? process.env.EXPO_PUBLIC_BUILD;
  const label = build ? `${version} (${build})` : version;
  return APP_VARIANT === "production" || !withVariant ? label : `${label} · ${APP_VARIANT}`;
}

/** Podrobnosti o buildu pro hlášení chyb (pruh neprodukční verze a O aplikaci). */
export function buildInfoLines(): [string, string][] {
  const lines: [string, string][] = [
    ["variant", APP_VARIANT],
    ["version", appVersionLabel()],
  ];
  if (Application.applicationId) lines.push(["app id", Application.applicationId]);
  if (Updates.isEnabled) {
    lines.push(["channel", Updates.channel ?? "-"]);
    lines.push(["runtime", Updates.runtimeVersion ?? "-"]);
    lines.push(["update", Updates.isEmbeddedLaunch ? "embedded" : (Updates.updateId ?? "-")]);
    if (Updates.createdAt) lines.push(["update created", Updates.createdAt.toISOString()]);
  }
  lines.push(["data", PACK_INDEX_URL]);
  return lines;
}

export const buildInfoText = (): string => buildInfoLines().map(([k, v]) => `${k}: ${v}`).join("\n");
