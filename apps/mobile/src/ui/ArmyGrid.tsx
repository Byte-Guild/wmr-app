import { useMemo, useState } from "react";
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";
import type { ArmyDefinition } from "@wmr/data";
import { useSettings } from "../settings.tsx";
import { RADIUS } from "../theme.ts";
import { ArmyEmblem } from "./ArmyEmblem.tsx";
import { armyGridLayout, GRID_PADDING } from "./armyGridLayout.ts";
import { Txt } from "./kit.tsx";

/** Větší písmo z nastavení telefonu by názvy v políčkách lámalo uprostřed slova. */
const MAX_FONT_SCALE = 1.15;

/** Výběr armády: štíty všech armád s názvem, velké tak, aby se pokud možno vešly na plochu bez posouvání. */
export function ArmyGrid({ armies, value, onPick, hidden }: { armies: readonly ArmyDefinition[]; value: string | null; onPick: (id: string) => void; hidden: boolean }) {
  const { colors } = useSettings();
  const fontScale = Math.min(useWindowDimensions().fontScale, MAX_FONT_SCALE);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const g = useMemo(() => armyGridLayout(armies.map((a) => a.name), Math.min(area.width, 720) - 16, area.height, fontScale), [armies, area, fontScale]);
  return (
    <View
      style={{ flex: 1, display: hidden ? "none" : "flex" }}
      // Klávesnice plochu dočasně zmenší a skryté štíty mají nulovou, kvůli tomu se nepřerovnávají.
      onLayout={({ nativeEvent: { layout } }) => setArea((a) => (!layout.width || (a.width === layout.width && a.height >= layout.height) ? a : { width: layout.width, height: layout.height }))}
    >
      {area.width > 0 && (
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingVertical: GRID_PADDING / 2 }} keyboardShouldPersistTaps="handled">
          <View style={{ width: g.tile * g.cols, alignSelf: "center", flexDirection: "row", flexWrap: "wrap" }}>
            {armies.map((a) => {
              const active = a.id === value;
              return (
                <View key={a.id} style={{ width: g.tile, padding: 1 }}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => onPick(a.id)}
                    style={({ pressed }) => ({
                      flexGrow: 1,
                      alignItems: "center",
                      gap: 2,
                      paddingTop: 3,
                      paddingBottom: 1,
                      borderWidth: 2,
                      borderRadius: RADIUS,
                      borderColor: active ? colors.accent : "transparent",
                      backgroundColor: active ? colors.badBg : "transparent",
                      opacity: pressed ? 0.7 : 1,
                    })}
                  >
                    <ArmyEmblem emblem={a.emblem} name={a.name} size={g.shield} />
                    <Txt v={active ? "bold" : "medium"} numberOfLines={2} maxScale={MAX_FONT_SCALE} style={{ fontSize: g.fontSize, lineHeight: g.lineHeight, textAlign: "center" }}>
                      {a.name}
                    </Txt>
                  </Pressable>
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
