import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { useSettings } from "../settings.tsx";
import { FONTS, RADIUS, TOUCH } from "../theme.ts";
import { SIZES } from "../util.ts";
import { Txt } from "./kit.tsx";

/** Velikost hry v jedné řadě: obvyklé velikosti a "Jiná", která se po klepnutí změní v pole na číslo. */
export function SizePicker({ value, onChange }: { value: number; onChange: (size: number) => void }) {
  const { t, colors } = useSettings();
  const [custom, setCustom] = useState<string | null>(SIZES.includes(value) ? null : String(value));
  const [typing, setTyping] = useState(false);
  /** Velikost, na kterou se vrátíme, když vlastní zůstane prázdná. */
  const [preset, setPreset] = useState(SIZES.includes(value) ? value : 2000);

  const spoken = (option: string) => `${t("new.size")}: ${option}`;
  const cell = { flex: 1, minHeight: TOUCH, alignItems: "center", justifyContent: "center" } as const;
  const text = { fontFamily: FONTS.bodyBold, fontSize: 16 } as const;
  return (
    <View style={{ flexDirection: "row", borderWidth: 1, borderColor: colors.border, borderRadius: RADIUS, overflow: "hidden", backgroundColor: colors.card }}>
      {SIZES.map((s) => {
        const active = custom === null && s === value;
        return (
          <Pressable
            key={s}
            accessibilityRole="button"
            accessibilityLabel={spoken(String(s))}
            accessibilityState={{ selected: active }}
            onPress={() => {
              setCustom(null);
              setPreset(s);
              onChange(s);
            }}
            style={{ ...cell, backgroundColor: active ? colors.text : "transparent" }}
          >
            <Txt v="bold" color={active ? colors.bg : colors.text} style={text}>
              {String(s)}
            </Txt>
          </Pressable>
        );
      })}
      {custom === null ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={spoken(t("new.other"))}
          onPress={() => {
            setCustom("");
            setTyping(true);
          }}
          style={cell}
        >
          <Txt v="bold" style={text}>
            {t("new.other")}
          </Txt>
        </Pressable>
      ) : (
        <TextInput
          value={custom}
          onChangeText={(v) => {
            const digits = v.replace(/[^0-9]/g, "");
            setCustom(digits);
            onChange(Number.parseInt(digits, 10) || preset);
          }}
          onBlur={() => {
            if (!Number.parseInt(custom, 10)) setCustom(null);
          }}
          autoFocus={typing}
          selectTextOnFocus
          placeholder={String(preset)}
          placeholderTextColor={colors.disabled}
          keyboardType="number-pad"
          returnKeyType="done"
          maxLength={5}
          accessibilityLabel={spoken(t("new.other"))}
          cursorColor={colors.bg}
          style={{ ...cell, ...text, minWidth: 0, textAlign: "center", textAlignVertical: "center", paddingVertical: 0, paddingHorizontal: 4, backgroundColor: colors.text, color: colors.bg, outlineStyle: "solid", outlineWidth: 0 }}
        />
      )}
    </View>
  );
}
