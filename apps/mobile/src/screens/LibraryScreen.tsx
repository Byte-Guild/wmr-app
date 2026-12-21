import { useMemo, useState } from "react";
import { View } from "react-native";
import { armyLibrary, packContext, packRef } from "@wmr/core";
import { track } from "../analytics/index.tsx";
import { safeId } from "../analytics/events.ts";
import { useNav } from "../nav.tsx";
import { sortArmies } from "../util.ts";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { ArmyEmblem } from "../ui/ArmyEmblem.tsx";
import { Icon } from "../ui/Icon.tsx";
import { Accordion, ItemBody, itemMeta, UnitCardView } from "../ui/rules.tsx";
import { BigHeader, Body, Card, Field, Pill, Row, Screen, SectionTitle, TopBar, Txt } from "../ui/kit.tsx";

/** Knihovna: seznam armád z aktivního balíčku. */
export function LibraryScreen() {
  const { t, colors, settings } = useSettings();
  const nav = useNav();
  const { packs } = useAppData();
  const [query, setQuery] = useState("");
  const armies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortArmies(packs.active.armies.armies, settings.armyOrder, settings.armiesLanguage).filter((a) => !q || a.name.toLowerCase().includes(q));
  }, [packs.active.armies, query, settings.armyOrder, settings.armiesLanguage]);
  return (
    <Screen>
      <BigHeader title={t("library.title")} kicker={packRef(packs.active.armies)} />
      <Body bottom={24} gap={8}>
        <Txt v="muted">{t("library.hint")}</Txt>
        <Field value={query} onChange={setQuery} placeholder={t("new.searchArmy")} search />
        {armies.map((a) => (
          <Card key={a.id} label={a.name} onPress={() => nav.push({ name: "libraryArmy", armyId: a.id })} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 }}>
            <ArmyEmblem emblem={a.emblem} name={a.name} size={44} />
            <View style={{ flex: 1 }}>
              <Txt v="bold">{a.name}</Txt>
              <Txt v="small">{t("common.units", { count: a.units.length })}</Txt>
            </View>
            <View style={{ transform: [{ rotate: "-90deg" }] }}>
              <Icon name="chevronDown" color={colors.muted} size={20} />
            </View>
          </Card>
        ))}
      </Body>
    </Screen>
  );
}

type Part = "units" | "rules" | "items" | "magic";

/** Knihovna: jednotky, pravidla, předměty a magie jedné armády bez skládání soupisky. */
export function LibraryArmyScreen({ armyId }: { armyId: string }) {
  const { t } = useSettings();
  const { packs } = useAppData();
  const { rules, armies } = packs.active;
  const def = armies.armies.find((a) => a.id === armyId);
  const lib = useMemo(() => (def ? armyLibrary(def, packContext(rules, armies)) : undefined), [def, rules, armies]);
  const [part, setPart] = useState<Part>("units");
  const [query, setQuery] = useState("");
  if (!def || !lib) return null;
  const openPart = (p: Part) => {
    if (p !== part) track("library_part_opened", { army_id: safeId(def.id, packRef(armies)), part: p });
    setPart(p);
  };
  const q = query.trim().toLowerCase();
  const match = (s: string) => !q || s.toLowerCase().includes(q);

  return (
    <Screen>
      <TopBar icon={<ArmyEmblem emblem={def.emblem} name={def.name} size={40} />} title={def.name} subtitle={def.source.page > 0 ? `${packRef(armies)} · ${t("common.page", { page: def.source.page })}` : packRef(armies)} />
      <Body bottom={32} gap={8}>
        <Row gap={6}>
          <Pill label={t("library.units")} active={part === "units"} onPress={() => openPart("units")} />
          <Pill label={t("play.armyRules")} active={part === "rules"} onPress={() => openPart("rules")} />
          <Pill label={t("play.items")} active={part === "items"} onPress={() => openPart("items")} />
          <Pill label={t("library.magic")} active={part === "magic"} onPress={() => openPart("magic")} />
        </Row>
        <Field value={query} onChange={setQuery} placeholder={t("common.search")} search />
        {part === "units" && lib.cards.filter((c) => match(c.name)).map((c) => <UnitCardView key={c.id} card={c} />)}
        {part === "rules" &&
          lib.armyRules
            .filter((r) => match(r.label))
            .map((r) => (
              <Accordion key={r.id} title={r.label} meta={r.page !== undefined ? t("common.page", { page: r.page }) : undefined} initiallyOpen={!!q}>
                <Txt>{r.summary}</Txt>
              </Accordion>
            ))}
        {part === "items" && (
          <>
            {lib.items.length > 0 && <SectionTitle title={t("library.armyItems")} />}
            {lib.items
              .filter((i) => match(i.name))
              .map((i) => (
                <Accordion key={i.id} title={i.name} meta={itemMeta(t, i)}>
                  <ItemBody item={i} />
                </Accordion>
              ))}
            <SectionTitle title={t("library.generalItems")} />
            {lib.generalItems
              .filter((i) => match(i.name))
              .map((i) => (
                <Accordion key={i.id} title={i.name} meta={itemMeta(t, i)}>
                  <ItemBody item={i} />
                </Accordion>
              ))}
          </>
        )}
        {part === "magic" && (
          <>
            {lib.magic.casters.length > 0 && <Txt v="muted">{t("library.casters", { names: lib.magic.casters.map((c) => c.name).join(", ") })}</Txt>}
            <SectionTitle title={t("library.spells")} />
            {lib.magic.spells.length === 0 && <Txt v="muted">{t("library.noSpells")}</Txt>}
            {lib.magic.spells
              .filter((s) => match(s.name))
              .map((s) => (
                <Accordion
                  key={s.id}
                  title={s.name}
                  meta={[t("library.castValue", { cast: s.castLabel }), s.rangeLabel ? t("library.range", { range: s.rangeLabel }) : t("library.noRange"), ...(s.page > 0 ? [t("common.page", { page: s.page })] : [])].join(" · ")}
                  initiallyOpen={!!q}
                >
                  <Txt>{s.summary}</Txt>
                </Accordion>
              ))}
            {lib.magic.rules.length > 0 && <SectionTitle title={t("library.magicRules")} />}
            {lib.magic.rules
              .filter((r) => match(r.label))
              .map((r) => (
                <Accordion key={r.id} title={r.label} meta={r.page !== undefined ? t("common.rulebookPage", { page: r.page }) : undefined} initiallyOpen={!!q}>
                  <Txt>{r.summary}</Txt>
                </Accordion>
              ))}
          </>
        )}
        <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
          {t("common.summaryNote")}
        </Txt>
      </Body>
    </Screen>
  );
}
