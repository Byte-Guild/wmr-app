import { useEffect, useMemo, useState } from "react";
import { Keyboard, Platform, ScrollView, useWindowDimensions, View } from "react-native";
import type { ViewStyle } from "react-native";
import { packContext, pickArmyName, requiredEntries } from "@wmr/core";
import { armyNames } from "../i18n/armyNames.ts";
import { lastSize } from "../lastSize.ts";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { RADIUS } from "../theme.ts";
import { ArmyEmblem, EmptyShield } from "../ui/ArmyEmblem.tsx";
import { ArmyGrid } from "../ui/ArmyGrid.tsx";
import { Button, Field, IconButton, Screen, TopBar, Txt, useKeyboardOpen } from "../ui/kit.tsx";
import { SizePicker } from "../ui/SizePicker.tsx";
import { newList, sortArmies } from "../util.ts";

/**
 * Nová armáda na jedné obrazovce: nahoře štíty všech armád z aktivního balíčku, dole pevný panel s názvem,
 * velikostí a tlačítkem, takže navržený název nikam neodjede. Povinné jednotky se přidají samy.
 * Při psaní se panel v appce drží nad klávesnicí; v prohlížeči by ho zakryla, štíty se tam proto schovají a panel je nahoře.
 * Bez vlastního názvu dostane armáda náhodný název; po výběru armády je vidět v poli a kostka hodí jiný.
 */
export function NewArmyScreen() {
  const { t, lang, colors, settings } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const window = useWindowDimensions();
  /** V prohlížeči je vysunutá klávesnice (v appce se kvůli ní rozložení nemění). */
  const typing = useKeyboardOpen() && Platform.OS === "web";
  const { armies, rules } = app.packs.active;
  const [name, setName] = useState("");
  const [size, setSize] = useState(() => lastSize(app.armies.map((a) => a.list)));
  const [armyId, setArmyId] = useState<string | null>(null);
  /** Názvy už nabídnuté pro vybranou armádu (poslední je v poli), ať kostka neopakuje stejné. */
  const [offered, setOffered] = useState<string[]>([]);

  const list = useMemo(() => sortArmies(armies.armies, settings.armyOrder, settings.armiesLanguage), [armies, settings.armyOrder, settings.armiesLanguage]);
  const def = armies.armies.find((a) => a.id === armyId);
  const suggested = offered.at(-1) ?? "";
  const names = def ? armyNames(lang, def.id) : [];

  const offer = (id: string, before: string[]) =>
    setOffered([...before, pickArmyName(armyNames(lang, id), [...app.armies.map((a) => a.list.name), ...before]) ?? t("new.defaultName")]);
  const pickArmy = (id: string) => {
    if (id === armyId) return;
    setArmyId(id);
    offer(id, []);
  };
  const reroll = () => {
    if (!def) return;
    setName("");
    offer(def.id, offered);
  };

  const create = () => {
    if (!def) return;
    const base = newList(rules, armies, def.id, size);
    const id = app.create({ ...base, name: name.trim() || suggested, entries: requiredEntries(def, base, packContext(rules, armies)) });
    nav.replace({ name: "army", id });
  };

  // Prohlížeč posune stránku k poli tam, kde bylo před otevřením klávesnice; panel je ale mezitím nahoře.
  useEffect(() => {
    if (typing) document.activeElement?.scrollIntoView({ block: "nearest" });
  }, [typing]);

  // Telefon naležato nemá na panel pod štíty výšku, panel je proto vedle nich.
  // (V prohlížeči ubírá výšku i klávesnice, telefon nastojato by pak vypadal jako naležato.)
  const beside = !typing && window.width > window.height && window.height < 560;
  const place: ViewStyle = typing
    ? { flex: 1 }
    : beside
      ? { flexGrow: 0, flexShrink: 0, width: Math.min(360, window.width / 2), borderLeftWidth: 3 }
      : { flexGrow: 0, flexShrink: 1, borderTopWidth: 3, borderTopLeftRadius: 16, borderTopRightRadius: 16 };

  return (
    <Screen>
      <TopBar title={t("new.title")} subtitle={typing ? undefined : t("new.pick")} />
      <View style={{ flex: 1, flexDirection: beside ? "row" : "column" }}>
        <ArmyGrid armies={list} value={armyId} onPick={pickArmy} hidden={typing} />
        <ScrollView
          style={[{ backgroundColor: colors.bg, borderColor: colors.gold }, place]}
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, gap: 10, width: "100%", maxWidth: 720, alignSelf: "center" }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            {/* Kresba štítu má po stranách prázdné místo, záporný okraj ho ořízne. */}
            <View style={{ marginHorizontal: -10 }}>{def ? <ArmyEmblem emblem={def.emblem} name={def.name} size={80} /> : <EmptyShield size={80} />}</View>
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <Txt v="title" accessibilityRole="header" numberOfLines={1} style={{ fontSize: 16, lineHeight: 20 }}>
                {def?.name ?? t("new.pickArmy")}
              </Txt>
              <Field
                value={name}
                onChange={setName}
                placeholder={suggested || t("new.namePlaceholder")}
                spokenLabel={t("new.namePlaceholder")}
                hint={t(name.trim() ? "new.nameHintOwn" : suggested ? "new.nameHintSuggested" : "new.nameHint")}
                right={names.length > 1 ? <IconButton icon="roll" label={t("new.roll")} onPress={reroll} color={colors.accent} size={28} /> : null}
              />
            </View>
          </View>
          <SizePicker value={size} onChange={setSize} />
          {def ? (
            <Button label={t("new.create")} variant="primary" onPress={create} />
          ) : typing ? (
            <Button label={t("new.toArmies")} variant="primary" onPress={Keyboard.dismiss} />
          ) : (
            <View accessible accessibilityRole="button" accessibilityState={{ disabled: true }} style={{ minHeight: 52, borderRadius: RADIUS, backgroundColor: colors.subtle, alignItems: "center", justifyContent: "center" }}>
              <Txt v="bold" color={colors.muted} style={{ fontSize: 18 }}>
                {t("new.pickFirst")}
              </Txt>
            </View>
          )}
        </ScrollView>
      </View>
    </Screen>
  );
}
