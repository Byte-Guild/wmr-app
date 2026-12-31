import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ComponentRef, ReactNode, RefObject } from "react";
import { Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from "react-native";
import type { ScrollViewInstance, StyleProp, TextStyle, ViewStyle } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useNav } from "../nav.tsx";
import type { RootTab } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { FONTS, RADIUS, TOUCH } from "../theme.ts";
import { Icon } from "./Icon.tsx";
import type { IconName } from "./Icon.tsx";
import { VariantBanner } from "./VariantBanner.tsx";

// Základní stavebnice obrazovek: text, lišty, tlačítka, karty, štítky, stepper, přepínače, dialogy.

type TxtVariant = "body" | "bold" | "medium" | "muted" | "small" | "smallBold" | "display" | "title" | "section" | "label";
const TXT: Record<TxtVariant, TextStyle> = {
  body: { fontFamily: FONTS.body, fontSize: 16, lineHeight: 22 },
  medium: { fontFamily: FONTS.bodyMedium, fontSize: 16 },
  bold: { fontFamily: FONTS.bodyBold, fontSize: 17 },
  muted: { fontFamily: FONTS.body, fontSize: 15, lineHeight: 20 },
  small: { fontFamily: FONTS.body, fontSize: 13 },
  smallBold: { fontFamily: FONTS.bodyBold, fontSize: 13 },
  display: { fontFamily: FONTS.display, fontSize: 26 },
  title: { fontFamily: FONTS.display, fontSize: 20 },
  section: { fontFamily: FONTS.display, fontSize: 14, letterSpacing: 1 },
  label: { fontFamily: FONTS.bodyBold, fontSize: 12 },
};

export function Txt({
  v = "body",
  color,
  style,
  children,
  numberOfLines,
  accessibilityRole,
  selectable,
  onPress,
  maxScale,
}: {
  v?: TxtVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
  children: ReactNode;
  numberOfLines?: number;
  accessibilityRole?: "header" | "link";
  selectable?: boolean;
  onPress?: () => void;
  /** Nejvyšší násobek velikosti písma z nastavení telefonu (výchozí bez omezení). */
  maxScale?: number;
}) {
  const { colors } = useSettings();
  const c = color ?? (v === "muted" || v === "small" || v === "label" ? colors.muted : colors.text);
  return (
    <Text numberOfLines={numberOfLines} maxFontSizeMultiplier={maxScale} accessibilityRole={accessibilityRole} selectable={selectable} onPress={onPress} style={[TXT[v], { color: c }, style]}>
      {children}
    </Text>
  );
}

/** Obrazovka: horní bezpečná zóna v barvě lišty, pozadí a spodní záložky (vidět vždy, i v podobrazovkách). */
export function Screen({ children }: { children: ReactNode }) {
  const { colors } = useSettings();
  const keyboard = useKeyboardOpen();
  // Android okno kvůli klávesnici nezmenšuje (edge-to-edge), obrazovka se proto musí zkrátit sama.
  // Spodní záložky se při psaní schovají, ať na malém displeji zbude místo na obsah.
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.bar }}>
      <StatusBar style="light" />
      <View style={{ flex: 1 }}>
        <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1 }}>
          <VariantBanner />
          <View style={{ flex: 1, backgroundColor: colors.bg }}>{children}</View>
        </SafeAreaView>
        {!keyboard && <TabBar />}
        <Toast bottom={keyboard ? 16 : undefined} />
      </View>
    </KeyboardAvoidingView>
  );
}

/** Je vysunutá softwarová klávesnice? */
export function useKeyboardOpen(): boolean {
  const { height } = useWindowDimensions();
  const [open, setOpen] = useState(() => Keyboard.isVisible());
  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () => setOpen(true));
    const hide = Keyboard.addListener("keyboardDidHide", () => setOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  // Prohlížeč klávesnici nehlásí, jen o ni zmenší viditelnou část stránky; menší rozdíl dělá jeho vlastní lišta.
  return Platform.OS === "web" ? document.documentElement.clientHeight - height > 150 : open;
}

/** Velká hlavička hlavních záložek. */
export function BigHeader({ title, kicker, right }: { title: string; kicker?: string; right?: ReactNode }) {
  const { colors } = useSettings();
  return (
    <View style={{ backgroundColor: colors.bar, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 14, borderBottomWidth: 3, borderBottomColor: colors.gold, flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
      <View style={{ flex: 1 }}>
        {kicker ? (
          <Txt v="label" color={colors.barActive} style={{ fontFamily: FONTS.displaySemi, letterSpacing: 2 }}>
            {kicker.toUpperCase()}
          </Txt>
        ) : null}
        <Txt v="display" color={colors.onBar} style={{ fontSize: 28 }}>
          {title}
        </Txt>
      </View>
      {right}
    </View>
  );
}

/** Lišta podobrazovky se šipkou zpět. */
export function TopBar({ title, subtitle, right, flat, icon }: { title: string; subtitle?: string; right?: ReactNode; flat?: boolean; icon?: ReactNode }) {
  const { colors, t } = useSettings();
  const nav = useNav();
  return (
    <View style={{ backgroundColor: colors.bar, paddingVertical: 6, paddingRight: 8, flexDirection: "row", alignItems: "center", borderBottomWidth: flat ? 0 : 3, borderBottomColor: colors.gold }}>
      <IconButton icon="back" label={t("common.back")} onPress={nav.back} color={colors.onBar} />
      {icon ? <View style={{ marginRight: 10 }}>{icon}</View> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt v="title" color={colors.onBar} numberOfLines={1}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt v="small" color={colors.onBarMuted} numberOfLines={1} style={{ fontSize: 14 }}>
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {right}
    </View>
  );
}

const TABS: { tab: RootTab; icon: IconName; key: "tab.armies" | "tab.library" | "tab.game" | "tab.settings" }[] = [
  { tab: "armies", icon: "banner", key: "tab.armies" },
  { tab: "library", icon: "book", key: "tab.library" },
  { tab: "game", icon: "dice", key: "tab.game" },
  { tab: "settings", icon: "gear", key: "tab.settings" },
];

export function TabBar() {
  const { colors, t } = useSettings();
  const nav = useNav();
  return (
    <View style={{ backgroundColor: colors.bar, borderTopWidth: 2, borderTopColor: colors.gold }}>
      <SafeAreaView edges={["bottom", "left", "right"]} style={{ flexDirection: "row" }}>
        {TABS.map(({ tab, icon, key }) => {
          const active = nav.root === tab;
          const c = active ? colors.barActive : colors.onBarMuted;
          return (
            <Pressable
              key={tab}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => nav.switchTab(tab)}
              style={{ flex: 1, minHeight: 60, alignItems: "center", justifyContent: "center", gap: 2 }}
            >
              <Icon name={icon} color={c} />
              <Txt v={active ? "smallBold" : "small"} color={c}>
                {t(key)}
              </Txt>
            </Pressable>
          );
        })}
      </SafeAreaView>
    </View>
  );
}

/** Záložky uvnitř obrazovky (např. Sestava / Pro hru / Sdílet). */
export function SubTabs<K extends string>({ tabs, value, onChange }: { tabs: { key: K; label: string }[]; value: K; onChange: (k: K) => void }) {
  const { colors } = useSettings();
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: "row", backgroundColor: colors.bar, paddingHorizontal: 8, borderBottomWidth: 3, borderBottomColor: colors.gold }}>
      {tabs.map((tb) => {
        const active = tb.key === value;
        return (
          <Pressable
            key={tb.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(tb.key)}
            style={{ flex: 1, height: TOUCH, alignItems: "center", justifyContent: "center", borderBottomWidth: 3, borderBottomColor: active ? colors.barActive : "transparent", marginBottom: -3 }}
          >
            <Txt v="bold" color={active ? colors.barActive : colors.onBarMuted} style={{ fontSize: 16 }}>
              {tb.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function IconButton({ icon, label, onPress, color, size = 24 }: { icon: IconName; label: string; onPress: () => void; color: string; size?: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={4} style={{ width: TOUCH, height: TOUCH, alignItems: "center", justifyContent: "center" }}>
      <Icon name={icon} color={color} size={size} />
    </Pressable>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export function Button({
  label,
  onPress,
  variant = "secondary",
  icon,
  disabled,
  style,
  small,
}: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
}) {
  const { colors } = useSettings();
  const bg = disabled ? colors.disabled : variant === "primary" ? colors.accent : variant === "secondary" ? colors.card : "transparent";
  const fg = disabled ? colors.card : variant === "primary" ? colors.onAccent : variant === "danger" ? colors.badText : variant === "ghost" ? colors.accent : colors.text;
  const border = variant === "secondary" ? colors.border : variant === "danger" ? colors.badText : variant === "ghost" ? colors.accent : bg;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        { minHeight: small ? 36 : variant === "primary" ? 52 : TOUCH, paddingHorizontal: small ? 12 : 16, borderRadius: RADIUS, backgroundColor: bg, borderWidth: 1, borderColor: border, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      {icon ? <Icon name={icon} color={fg} size={small ? 18 : 20} strokeWidth={2.4} /> : null}
      <Txt v="bold" color={fg} style={{ fontSize: small ? 15 : variant === "primary" ? 18 : 16 }}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function Card({ children, onPress, onLongPress, style, label }: { children: ReactNode; onPress?: () => void; onLongPress?: () => void; style?: StyleProp<ViewStyle>; label?: string }) {
  const { colors } = useSettings();
  const base: ViewStyle = { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: RADIUS + 2, padding: 12 };
  if (!onPress && !onLongPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} onLongPress={onLongPress} style={({ pressed }) => [base, { opacity: pressed ? 0.85 : 1 }, style]}>
      {children}
    </Pressable>
  );
}

export function Badge({ label, tone = "neutral" }: { label: string; tone?: "ok" | "bad" | "warn" | "neutral" }) {
  const { colors } = useSettings();
  const [fg, bg] = tone === "ok" ? [colors.okText, colors.okBg] : tone === "bad" ? [colors.badText, colors.badBg] : tone === "warn" ? [colors.warnText, colors.warnBg] : [colors.text, colors.subtle];
  return (
    <View style={{ backgroundColor: bg, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, alignSelf: "flex-start" }}>
      <Txt v="smallBold" color={fg}>
        {label}
      </Txt>
    </View>
  );
}

export function Stepper({ value, onMinus, onPlus, minusLabel, plusLabel, plusDisabled }: { value: number; onMinus: () => void; onPlus: () => void; minusLabel: string; plusLabel: string; plusDisabled?: boolean }) {
  const { colors } = useSettings();
  const btn = (icon: IconName, label: string, onPress: () => void, disabled?: boolean) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={{ width: 42, height: TOUCH, alignItems: "center", justifyContent: "center", backgroundColor: colors.subtle }}>
      <Icon name={icon} color={disabled ? colors.disabled : colors.text} strokeWidth={2.6} />
    </Pressable>
  );
  return (
    <View style={{ flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.border, borderRadius: RADIUS, overflow: "hidden" }}>
      {btn("minus", minusLabel, onMinus, value === 0)}
      <Txt v="bold" style={{ width: 32, textAlign: "center", fontSize: 18 }}>
        {value}
      </Txt>
      {btn("plus", plusLabel, onPlus, plusDisabled)}
    </View>
  );
}

export function Segmented<V extends string>({ options, value, onChange }: { options: { value: V; label: string }[]; value: V; onChange: (v: V) => void }) {
  const { colors } = useSettings();
  return (
    <View style={{ flexDirection: "row", borderWidth: 1, borderColor: colors.border, borderRadius: RADIUS, overflow: "hidden" }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={{ flex: 1, minHeight: TOUCH, alignItems: "center", justifyContent: "center", paddingHorizontal: 6, backgroundColor: active ? colors.text : colors.card }}
          >
            <Txt v="bold" color={active ? colors.bg : colors.text} style={{ fontSize: 15, textAlign: "center" }}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/** `blocked` = proč volba teď nejde vybrat: štítek zešedne, ale dá se na něj klepnout (onPress ukáže důvod) a čtečka důvod přečte. */
export function Pill({ label, active, blocked, onPress }: { label: string; active?: boolean; blocked?: string; onPress: () => void }) {
  const { colors } = useSettings();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={blocked ? `${label}. ${blocked}` : undefined}
      accessibilityState={{ selected: !!active }}
      onPress={onPress}
      style={{ minHeight: 36, paddingHorizontal: 14, borderRadius: 18, justifyContent: "center", borderWidth: 1, borderColor: active ? colors.text : blocked ? colors.subtle : colors.border, backgroundColor: active ? colors.text : blocked ? colors.subtle : colors.card, opacity: blocked ? 0.6 : 1 }}
    >
      <Txt v="bold" color={active ? colors.bg : blocked ? colors.muted : colors.text} style={{ fontSize: 15 }}>
        {label}
      </Txt>
    </Pressable>
  );
}

export interface PillOption {
  key: string;
  label: string;
  active?: boolean;
  /** Proč volba nejde vybrat (viz Pill). */
  blocked?: string;
  onPress: () => void;
}

const TIP_MS = 4000;

/** Která zašedlá volba právě ukazuje bublinu s důvodem (`key` volby); po chvíli zmizí sama. */
export function usePillTip() {
  const [tip, setTip] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = useCallback((key: string | null) => {
    clearTimeout(timer.current);
    setTip(key);
    if (key !== null) timer.current = setTimeout(() => setTip(null), TIP_MS);
  }, []);
  return { tip, show };
}

/** Skupina voleb; klepnutí na zašedlou ukáže důvod v bublině nad ní. Víc skupin vedle sebe sdílí jeden `tip`, aby svítila jen jedna bublina. */
export function PillGroup({ options, tip }: { options: PillOption[]; tip: ReturnType<typeof usePillTip> }) {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [places, setPlaces] = useState<Record<string, { x: number; y: number; width: number }>>({});
  const open = options.find((o) => o.blocked && o.key === tip.tip);
  const place = open && places[open.key];
  return (
    <View
      style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}
      onLayout={(e) => {
        setWidth(e.nativeEvent.layout.width);
        setHeight(e.nativeEvent.layout.height);
      }}
    >
      {options.map((o) => (
        <View
          key={o.key}
          onLayout={(e) => {
            const { x, y, width: w } = e.nativeEvent.layout;
            setPlaces((p) => ({ ...p, [o.key]: { x, y, width: w } }));
          }}
        >
          <Pill
            label={o.label}
            active={o.active}
            blocked={o.blocked}
            onPress={() => {
              tip.show(o.blocked ? o.key : null);
              if (!o.blocked) o.onPress();
            }}
          />
        </View>
      ))}
      {open && place ? <Bubble key={open.key} text={open.blocked!} center={place.x + place.width / 2} bottom={height - place.y + 2} areaWidth={width} /> : null}
    </View>
  );
}

const ARROW = 7;
/** Zlatý lem bubliny; zatím vypnutý, zapne se přepnutím na true. */
const BUBBLE_BORDER: boolean = false;

/** Bublina se šipkou dolů na `center`; do stran nepřesáhne `areaWidth`. Je-li nad horním okrajem posuvného obsahu, obsah se k ní posune. */
function Bubble({ text, center, bottom, areaWidth }: { text: string; center: number; bottom: number; areaWidth: number }) {
  const { colors } = useSettings();
  const reveal = useContext(RevealContext);
  const node = useRef<ComponentRef<typeof View>>(null);
  const [w, setW] = useState(0);
  const left = Math.max(0, Math.min(center - w / 2, areaWidth - w));
  return (
    <View
      ref={node}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      onLayout={() => reveal?.(node)}
      // Do změření šířky je průhledná, aby neposkočila.
      style={{ position: "absolute", left: 0, right: 0, bottom, alignItems: "flex-start", opacity: w ? 1 : 0 }}
    >
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginLeft: left, marginRight: w ? -left : 0, maxWidth: Math.min(360, areaWidth), backgroundColor: colors.text, borderWidth: BUBBLE_BORDER ? 1 : 0, borderColor: colors.gold, borderRadius: RADIUS, paddingHorizontal: 12, paddingVertical: 8 }}>
        <Txt v="medium" color={colors.bg} style={{ fontSize: 15 }}>
          {text}
        </Txt>
      </View>
      <View style={{ marginLeft: center - ARROW, width: 0, height: 0, borderLeftWidth: ARROW, borderRightWidth: ARROW, borderTopWidth: ARROW, borderLeftColor: "transparent", borderRightColor: "transparent", borderTopColor: colors.text }} />
    </View>
  );
}

/** Textové pole; `label` = nadpis nad polem, `spokenLabel` = název jen pro čtečku, `hint` = popisek pod polem, `right` = tlačítko uvnitř pole vpravo, `selectOnFocus` = psaní rovnou přepíše celý předvyplněný text, `numeric` = číselná klávesnice. */
export function Field({ value, onChange, placeholder, label, spokenLabel, hint, multiline, search, autoFocus, selectOnFocus, numeric, right }: { value: string; onChange: (s: string) => void; placeholder?: string; label?: string; spokenLabel?: string; hint?: string; multiline?: boolean; search?: boolean; autoFocus?: boolean; selectOnFocus?: boolean; numeric?: boolean; right?: ReactNode }) {
  const { colors } = useSettings();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      {label ? <SectionTitle title={label} /> : null}
      {/* Aktivní pole zvýrazní zlatý rámeček celého pole; záporný okraj vyrovná jeho tloušťku, aby se obsah neposunul.
          Obrys prohlížeče se vypíná přes "solid" + 0, protože u výchozího "auto" Chrome šířku ignoruje. */}
      <View style={{ flexDirection: "row", alignItems: multiline ? "flex-start" : "center", gap: right ? 0 : 8, backgroundColor: colors.card, borderWidth: focused ? 2 : 1, margin: focused ? -1 : 0, borderColor: focused ? colors.gold : colors.border, borderRadius: RADIUS, paddingLeft: 12, paddingRight: right ? 0 : 12, minHeight: (multiline ? 96 : 46) + (focused ? 2 : 0) }}>
        {search ? <Icon name="search" color={colors.muted} size={18} /> : null}
        <TextInput
          value={value}
          onChangeText={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          accessibilityLabel={label ?? spokenLabel ?? placeholder}
          multiline={multiline}
          autoFocus={autoFocus}
          selectTextOnFocus={selectOnFocus}
          keyboardType={numeric ? "number-pad" : undefined}
          returnKeyType={multiline || search ? undefined : "done"}
          accessibilityHint={hint}
          style={{ flex: 1, minWidth: 0, outlineStyle: "solid", outlineWidth: 0, fontFamily: FONTS.body, fontSize: 17, color: colors.text, paddingVertical: 10, minHeight: multiline ? 96 : undefined, textAlignVertical: multiline ? "top" : "center" }}
        />
        {right}
      </View>
      {hint ? <Txt v="muted">{hint}</Txt> : null}
    </View>
  );
}

export function SectionTitle({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginTop: 8, gap: 8 }}>
      <Txt v="section" accessibilityRole="header">
        {title.toUpperCase()}
      </Txt>
      {typeof right === "string" ? <Txt v="muted">{right}</Txt> : right}
    </View>
  );
}

type Reveal = (node: RefObject<ComponentRef<typeof View> | null>) => void;

/** Posune nejbližší posuvný obsah tak, aby prvek nebyl schovaný za jeho horním okrajem. */
const RevealContext = createContext<Reveal | null>(null);

function useReveal(scroll: RefObject<ScrollViewInstance | null>, offset: () => number): Reveal {
  return (node) =>
    node.current?.measureInWindow((_x, y) =>
      scroll.current?.getNativeScrollRef()?.measureInWindow((_sx, top) => {
        if (y < top + 4) scroll.current?.scrollTo({ y: Math.max(0, offset() - (top - y) - 8), animated: true });
      }),
    );
}

/** Obsah obrazovky s posunem; `bottom` = místo pro plovoucí tlačítko nebo spodní lištu. */
export function Body({ children, bottom = 24, gap = 10 }: { children: ReactNode; bottom?: number; gap?: number }) {
  const scroll = useRef<ScrollViewInstance>(null);
  const offset = useRef(0);
  const reveal = useReveal(scroll, () => offset.current);
  return (
    <ScrollView ref={scroll} scrollEventThrottle={16} onScroll={(e) => void (offset.current = e.nativeEvent.contentOffset.y)} contentContainerStyle={{ padding: 16, paddingBottom: bottom, gap, width: "100%", maxWidth: 720, alignSelf: "center" }} keyboardShouldPersistTaps="handled">
      <RevealContext.Provider value={reveal}>{children}</RevealContext.Provider>
    </ScrollView>
  );
}

/** Spodní panel s hlavní akcí. */
export function BottomAction({ children }: { children: ReactNode }) {
  const { colors } = useSettings();
  return (
    <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg }}>
      <View style={{ width: "100%", maxWidth: 720, alignSelf: "center", flexDirection: "row", gap: 8 }}>{children}</View>
    </View>
  );
}

/** Nad spodními záložkami (62) a plovoucím tlačítkem nebo spodním panelem obrazovky (do 72). */
const TOAST_BOTTOM = 144;

/** Krátké hlášení dole na obrazovce; uvnitř dialogu (`inSheet`) vedle jeho panelu, jinak by zůstalo schované pod ním. */
export function Toast({ inSheet, bottom }: { inSheet?: boolean; bottom?: number }) {
  const { toast } = useAppData();
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  if (!toast) return null;
  const place: ViewStyle = inSheet ? { marginHorizontal: 16, marginVertical: 12 } : { position: "absolute", left: 16, right: 16, bottom: bottom ?? TOAST_BOTTOM + insets.bottom };
  return (
    <View pointerEvents="none" accessibilityLiveRegion="polite" style={[{ alignItems: "center" }, place]}>
      <View style={{ backgroundColor: colors.text, borderRadius: RADIUS, paddingHorizontal: 16, paddingVertical: 10, maxWidth: 560 }}>
        <Txt v="medium" color={colors.bg}>
          {toast}
        </Txt>
      </View>
    </View>
  );
}

/** Zbývá-li pod okrajem méně než tohle, je to jen prázdné odsazení na konci obsahu. */
const MORE_BELOW_MIN = 16;

/**
 * Posuvný obsah dialogu. Dokud pod okrajem něco zbývá, obsah se dole ztrácí do pozadí a je tam šipka;
 * jinak by useknutý řádek vypadal, že ho zakrývá systémová lišta telefonu.
 */
function SheetScroll({ children, bottomPadding }: { children: ReactNode; bottomPadding: number }) {
  const { colors, t } = useSettings();
  const scroll = useRef<ScrollViewInstance>(null);
  const size = useRef({ view: 0, content: 0, offset: 0 });
  const reveal = useReveal(scroll, () => size.current.offset);
  const [more, setMore] = useState(false);
  const update = (change: Partial<typeof size.current>) => {
    const s = Object.assign(size.current, change);
    setMore(s.view > 0 && s.content - s.view - s.offset > MORE_BELOW_MIN);
  };
  return (
    <View style={{ flexShrink: 1 }}>
      <ScrollView
        ref={scroll}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottomPadding, gap: 10 }}
        keyboardShouldPersistTaps="handled"
        // Od 17 ms výš Android zahazuje i poslední událost posunu a šipka by na konci zůstala viset.
        scrollEventThrottle={16}
        onLayout={(e) => update({ view: e.nativeEvent.layout.height })}
        onContentSizeChange={(_, content) => update({ content })}
        onScroll={(e) => update({ offset: e.nativeEvent.contentOffset.y })}
        onScrollEndDrag={(e) => update({ offset: e.nativeEvent.contentOffset.y })}
        onMomentumScrollEnd={(e) => update({ offset: e.nativeEvent.contentOffset.y })}
      >
        <RevealContext.Provider value={reveal}>{children}</RevealContext.Provider>
      </ScrollView>
      {more && (
        <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, alignItems: "center", justifyContent: "flex-end" }}>
          <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
            <Svg width="100%" height="100%">
              <Defs>
                <LinearGradient id="sheetFade" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={colors.bg} stopOpacity={0} />
                  <Stop offset="0.75" stopColor={colors.bg} stopOpacity={1} />
                </LinearGradient>
              </Defs>
              <Rect width="100%" height="100%" fill="url(#sheetFade)" />
            </Svg>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("common.scrollDown")}
            onPress={() => scroll.current?.scrollTo({ y: size.current.offset + size.current.view * 0.8, animated: true })}
            style={{ width: TOUCH, height: TOUCH, alignItems: "center", justifyContent: "center" }}
          >
            <Icon name="chevronDown" color={colors.gold} size={28} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

/**
 * Dialog / nabídka přes obrazovku, vysunutá zdola. S textovým polem (`hasInput`) je nahoře,
 * aby ji nezakryla klávesnice: Modal má na Androidu vlastní okno, které se klávesnici nepřizpůsobí
 * a události o ní v něm nejsou zaručené, takže na ně nespoléháme.
 */
export function Sheet({ visible, onClose, title, children, hasInput }: { visible: boolean; onClose: () => void; title?: string; children: ReactNode; hasInput?: boolean }) {
  const { colors, t } = useSettings();
  // Modal sahá na Androidu až pod systémové lišty, obsah proto musí končit před nimi.
  const insets = useSafeAreaInsets();
  const place: ViewStyle = hasInput
    ? { borderRadius: 16 }
    : { borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: insets.bottom };
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.45)" }}>
        {/* Plocha na zavření musí ležet vedle panelu, ne kolem něj: Pressable nad ScrollView si na Androidu vezme tah prstem a obsah nejde posunout. */}
        <Pressable accessibilityRole="button" accessibilityLabel={t("common.close")} onPress={onClose} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} />
        <View
          pointerEvents="box-none"
          style={{ flex: 1, justifyContent: hasInput ? "flex-start" : "flex-end", paddingTop: hasInput ? insets.top + 8 : 0, paddingLeft: insets.left + (hasInput ? 8 : 0), paddingRight: insets.right + (hasInput ? 8 : 0) }}
        >
          {!hasInput && <Toast inSheet />}
          <View style={[{ backgroundColor: colors.bg, paddingTop: 16, gap: 10, width: "100%", maxWidth: 720, maxHeight: "88%", flexShrink: 1, alignSelf: "center", borderTopWidth: 3, borderColor: colors.gold }, place]}>
            {title ? (
              <Txt v="title" style={{ paddingHorizontal: 16 }}>
                {title}
              </Txt>
            ) : null}
            <SheetScroll bottomPadding={hasInput ? 16 : 28}>{children}</SheetScroll>
          </View>
          {hasInput && <Toast inSheet />}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function Row({ children, style, gap = 8 }: { children: ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  return <View style={[{ flexDirection: "row", alignItems: "center", gap, flexWrap: "wrap" }, style]}>{children}</View>;
}
