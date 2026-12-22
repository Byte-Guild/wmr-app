import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { packContext, packRef, pickArmyName, requiredEntries } from "@wmr/core";
import { armyNames } from "../i18n/armyNames.ts";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { RADIUS } from "../theme.ts";
import { ArmyEmblem } from "../ui/ArmyEmblem.tsx";
import { BottomAction, Body, Button, Field, Pill, Row, Screen, SectionTitle, TopBar, Txt } from "../ui/kit.tsx";
import { newList, SIZES, sortArmies } from "../util.ts";

/**
 * Nová armáda: název, velikost hry a výběr armády z aktivního balíčku armád. Povinné jednotky se přidají samy.
 * Bez vlastního názvu dostane armáda náhodný název pro svou armádu; po výběru armády je vidět v poli názvu.
 */
export function NewArmyScreen() {
  const { t, lang, colors, settings } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const { armies, rules } = app.packs.active;
  const [name, setName] = useState("");
  const [size, setSize] = useState(2000);
  const [custom, setCustom] = useState("");
  const [armyId, setArmyId] = useState<string | null>(null);
  const [suggested, setSuggested] = useState("");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortArmies(armies.armies, settings.armyOrder, settings.armiesLanguage).filter((a) => !q || a.name.toLowerCase().includes(q));
  }, [armies, query, settings.armyOrder, settings.armiesLanguage]);

  const customSize = Number.parseInt(custom, 10);
  const finalSize = custom ? customSize : size;
  const valid = armyId !== null && Number.isFinite(finalSize) && finalSize > 0;

  const selectArmy = (id: string) => {
    if (id === armyId) return;
    setArmyId(id);
    setSuggested(pickArmyName(armyNames(lang, id), app.armies.map((a) => a.list.name)) ?? t("new.defaultName"));
  };

  const create = () => {
    if (!valid) return;
    const def = armies.armies.find((a) => a.id === armyId);
    if (!def) return;
    const base = newList(rules, armies, armyId, finalSize);
    const id = app.create({ ...base, name: name.trim() || suggested, entries: requiredEntries(def, base, packContext(rules, armies)) });
    nav.replace({ name: "army", id });
  };

  return (
    <Screen>
      <TopBar title={t("new.title")} />
      <Body bottom={24} gap={14}>
        <Field label={t("new.name")} value={name} onChange={setName} placeholder={suggested || t("new.namePlaceholder")} hint={t(!suggested ? "new.nameHint" : name.trim() ? "new.nameHintOwn" : "new.nameHintSuggested")} />
        <View style={{ gap: 6 }}>
          <SectionTitle title={t("new.size")} />
          <Row>
            {SIZES.map((s) => (
              <Pill
                key={s}
                label={String(s)}
                active={!custom && size === s}
                onPress={() => {
                  setSize(s);
                  setCustom("");
                }}
              />
            ))}
          </Row>
          <Field value={custom} onChange={(v) => setCustom(v.replace(/[^0-9]/g, ""))} placeholder={t("new.other")} />
        </View>
        <View style={{ gap: 8 }}>
          <SectionTitle title={t("new.army")} right={t("new.armyCount", { count: armies.armies.length, pack: packRef(armies) })} />
          <Field value={query} onChange={setQuery} placeholder={t("new.searchArmy")} search />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {list.map((a) => {
              const active = a.id === armyId;
              return (
                <Pressable
                  key={a.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => selectArmy(a.id)}
                  style={{
                    flexBasis: "47%",
                    flexGrow: 1,
                    minHeight: 54,
                    borderRadius: RADIUS,
                    borderWidth: active ? 2 : 1,
                    borderColor: active ? colors.accent : colors.border,
                    backgroundColor: active ? colors.badBg : colors.card,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    paddingHorizontal: 10,
                  }}
                >
                  <ArmyEmblem emblem={a.emblem} name={a.name} size={32} shield={false} background={active ? colors.badBg : colors.card} />
                  <Txt v={active ? "bold" : "medium"} style={{ flex: 1 }}>
                    {a.name}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Body>
      <BottomAction>
        <Button label={t("new.create")} variant="primary" onPress={create} disabled={!valid} style={{ flex: 1 }} />
      </BottomAction>
    </Screen>
  );
}
