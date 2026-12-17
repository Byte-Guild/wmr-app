import { useState } from "react";
import { Pressable } from "react-native";
import { VARIANT_BRAND } from "../../variants.ts";
import { APP_VARIANT } from "../config.ts";
import { appVersionLabel, buildInfoText } from "../buildInfo.ts";
import { copyText, TextBox } from "../army/Export.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { Button, Sheet, Txt } from "./kit.tsx";

/**
 * Tenký pruh pod stavovým řádkem v neprodukčních verzích (Dev, Staging), v barvě ikony varianty.
 * Nejde zavřít, ať je vždy jasné, ve které verzi člověk je. Klepnutím ukáže údaje o buildu.
 * V produkci se nevykreslí nic.
 */
export function VariantBanner() {
  const { t } = useSettings();
  const { notify } = useAppData();
  const [open, setOpen] = useState(false);
  if (APP_VARIANT === "production") return null;
  const { background, label } = VARIANT_BRAND[APP_VARIANT];
  const text = buildInfoText();
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("variant.infoTitle")}
        onPress={() => setOpen(true)}
        style={{ backgroundColor: background, paddingHorizontal: 12, paddingVertical: 3, flexDirection: "row", alignItems: "center", gap: 8 }}
      >
        <Txt v="smallBold" color="#FFFFFF" numberOfLines={1} style={{ flex: 1 }}>
          {`${label} · ${t(APP_VARIANT === "staging" ? "variant.staging" : "variant.development")} · ${appVersionLabel(false)}`}
        </Txt>
        <Txt v="small" color="#FFFFFF">
          ⓘ
        </Txt>
      </Pressable>
      <Sheet visible={open} onClose={() => setOpen(false)} title={t("variant.infoTitle")}>
        <Txt>{t("variant.infoHint")}</Txt>
        <TextBox value={text} />
        <Button label={t("variant.copy")} icon="copy" onPress={() => copyText(text, notify, t)} />
        <Button label={t("common.close")} variant="secondary" onPress={() => setOpen(false)} />
      </Sheet>
    </>
  );
}
