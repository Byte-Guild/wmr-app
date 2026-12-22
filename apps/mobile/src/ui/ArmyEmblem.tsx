import type { ReactElement } from "react";
import { Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import type { Emblem, EmblemColor, EmblemPlacement, EmblemShape } from "@wmr/data";
import { useSettings } from "../settings.tsx";
import { FONTS } from "../theme.ts";

/** Obrys štítu v poli 64×64 (stejný pro všechny armády). */
const SHIELD = "M10 7H54V31C54 45.5 44 53.5 32 59C20 53.5 10 45.5 10 31Z";
/** Výchozí umístění kresby ve štítu, když ho logo v balíčku neuvádí (starší balíčky). */
const INSIDE_SHIELD = "translate(32 32) scale(0.72) translate(-32 -31)";
const placement = (p: EmblemPlacement) => `translate(${p.x} ${p.y}) scale(${p.scale})`;

/**
 * Logo armády z datového balíčku (ArmyDefinition.emblem). Barvy bere z palety appky, takže funguje v Pergamenu i v Noci.
 * shield: logo ve štítu (detail, seznamy); bez štítu jen symbol (malé velikosti). Armáda bez loga dostane štít s iniciálou.
 * background: barva plochy pod symbolem bez štítu (na "vyřezané" detaily kresby).
 */
export function ArmyEmblem({ emblem, name, size = 40, shield = true, background }: { emblem?: Emblem; name: string; size?: number; shield?: boolean; background?: string }) {
  const { colors } = useSettings();
  const field = shield ? colors.subtle : (background ?? colors.card);
  const paint: Record<EmblemColor, string> = { ink: colors.text, accent: colors.accent, gold: colors.gold, field, none: "none" };
  const color = (c: EmblemColor | undefined) => (c ? paint[c] : undefined);

  const draw = (s: EmblemShape, key: number): ReactElement => {
    const common = {
      fill: color(s.fill) ?? (s.el === "g" ? undefined : "none"),
      stroke: color(s.stroke),
      strokeWidth: s.strokeWidth,
      strokeLinecap: s.strokeLinecap,
      strokeLinejoin: s.strokeLinejoin,
      strokeDasharray: s.strokeDasharray,
      opacity: s.opacity,
      transform: s.transform,
    };
    switch (s.el) {
      case "g":
        return <G key={key} {...common}>{(s.children ?? []).map(draw)}</G>;
      case "path":
        return <Path key={key} {...common} d={s.d ?? ""} />;
      case "circle":
        return <Circle key={key} {...common} cx={s.cx} cy={s.cy} r={s.r} />;
      case "ellipse":
        return <Ellipse key={key} {...common} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} />;
      case "rect":
        return <Rect key={key} {...common} x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} ry={s.ry} />;
    }
  };

  const shapes = emblem?.shapes.map(draw);
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size} viewBox="0 0 64 64">
        {shield || !shapes ? <Path d={SHIELD} fill={colors.subtle} stroke={colors.gold} strokeWidth={2.2} /> : null}
        {shapes && emblem ? shield ? (
          <G transform={emblem.shield ? placement(emblem.shield) : INSIDE_SHIELD}>{shapes}</G>
        ) : emblem.symbol ? (
          <G transform={placement(emblem.symbol)}>{shapes}</G>
        ) : shapes : null}
      </Svg>
      {shapes ? null : (
        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: size * 0.12, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ fontFamily: FONTS.display, fontSize: size * 0.4, color: colors.text }}>{name.charAt(0)}</Text>
        </View>
      )}
    </View>
  );
}

/** Prázdný čárkovaný štít: místo pro logo, dokud není armáda vybraná. */
export function EmptyShield({ size }: { size: number }) {
  const { colors } = useSettings();
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path d={SHIELD} fill="none" stroke={colors.gold} strokeWidth={1.6} strokeDasharray="4 3" />
    </Svg>
  );
}
