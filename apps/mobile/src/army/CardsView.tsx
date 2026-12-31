import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { armyRoster } from "@wmr/core";
import type { RosterUnit } from "@wmr/core";
import { useSettings } from "../settings.tsx";
import type { ArmyView } from "../state.tsx";
import { Icon } from "../ui/Icon.tsx";
import { UnitTypeIcon } from "../ui/UnitTypeIcon.tsx";
import { Badge, Body, Card, Row, SectionTitle, Stepper, Txt } from "../ui/kit.tsx";
import { addEntry, removeOneOf, toggleRegiment } from "./edits.ts";
import { AddUnitFab, ArmyFooter, CopyList, loadoutLabel, RuleNumber, StatChips, UnitRules, useHired, useKeepAwake, useLimitText, useSections } from "./shared.tsx";
import type { Update } from "./shared.tsx";

/** Společný rám karty jednotky i regimentu: název, cena, statistiky, čísla pravidel, výbava, limit a stepper. Bez `onToggle` se karta nerozbaluje. */
function CardFrame({ r, count, limit, canAdd, open, onToggle, onMinus, onPlus, children }: { r: RosterUnit; count: number; limit: string; canAdd: boolean; open: boolean; onToggle?: () => void; onMinus: () => void; onPlus: () => void; children: React.ReactNode }) {
  const { t, colors } = useSettings();
  const gear = r.loadouts.filter((l) => l.names.length);
  const ruleNumbers = [...new Set([...r.card.rules, ...r.extraCards.flatMap((x) => x.rules)].flatMap((x) => (x.number !== undefined ? [x.number] : [])))];
  return (
    <Card style={{ padding: 0, gap: 0 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, padding: 10, paddingLeft: 12 }}>
        <Pressable accessibilityRole={onToggle ? "button" : undefined} accessibilityState={onToggle ? { expanded: open } : undefined} disabled={!onToggle} onPress={onToggle} style={{ flex: 1, minWidth: 0, gap: 4 }}>
          <Row gap={6} style={{ flexWrap: "nowrap" }}>
            <UnitTypeIcon icon={r.card.icon} flying={r.flying} />
            <Txt v="bold" numberOfLines={2} style={{ flexShrink: 1 }}>
              {r.card.name}
            </Txt>
            <Txt v="small" style={{ flexShrink: 0 }}>
              {r.card.points} {t("common.pointsShort")}
            </Txt>
            {onToggle && <Icon name={open ? "chevronUp" : "chevronDown"} size={18} color={colors.muted} />}
          </Row>
          <Row gap={4}>
            <StatChips card={r.card} />
            {ruleNumbers.map((n) => (
              <RuleNumber key={n} n={n} />
            ))}
          </Row>
          {(gear.length > 0 || limit) && (
            <Row gap={4}>
              {gear.map((l, k) => (
                <Badge key={k} tone="warn" label={loadoutLabel(t, l, true)} />
              ))}
              {limit ? <Txt v="small">{limit}</Txt> : null}
            </Row>
          )}
        </Pressable>
        <Stepper value={count} onMinus={onMinus} onPlus={onPlus} minusLabel={t("army.remove", { name: r.card.name })} plusLabel={t("army.add", { name: r.card.name })} plusDisabled={!canAdd} />
      </View>
      {open && <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 12, paddingVertical: 10, gap: 8 }}>{children}</View>}
    </Card>
  );
}

/** Jedna karta jednotky; rozbalí pravidla a kusy. */
export function UnitCardRow({ view, r, open, onToggle, update, showRules = true }: { view: ArmyView; r: RosterUnit; open: boolean; onToggle: () => void; update: Update; showRules?: boolean }) {
  const { t } = useSettings();
  const unit = view.def.units.find((u) => u.id === r.card.id)!;
  const limit = useLimitText(view, r.card.id);
  return (
    <CardFrame r={r} count={r.copies.length} limit={limit.text} canAdd={limit.canAdd} open={open} onToggle={onToggle} onMinus={() => update((l) => removeOneOf(l, r.card.id))} onPlus={() => update((l) => addEntry(l, unit))}>
      {showRules && <UnitRules r={r} />}
      <CopyList view={view} r={r} update={update} />
      <Txt v="small">{t("army.optionsHint")}</Txt>
    </CardFrame>
  );
}

/** Karta najatého regimentu: v armádě smí být jen jednou a bez výbavy, rozbalí proto jen pravidla. */
function RegimentCardRow({ r, open, onToggle, update }: { r: RosterUnit; open: boolean; onToggle: () => void; update: Update }) {
  const { t } = useSettings();
  const toggle = () => update((l) => toggleRegiment(l, r.card.id));
  return (
    <CardFrame r={r} count={1} limit={t("army.max", { n: 1 })} canAdd={false} open={open} onToggle={r.card.rules.length ? onToggle : undefined} onMinus={toggle} onPlus={toggle}>
      <UnitRules r={r} />
    </CardFrame>
  );
}

/** Seznam jednotek po sekcích a najatých regimentů jako karty (vzhled A, a režim Úpravy ve vzhledu B). */
export function UnitCardList({ view, update, showRules = true }: { view: ArmyView; update: Update; showRules?: boolean }) {
  const { t } = useSettings();
  const roster = useMemo(() => armyRoster(view.def, view.list, view.ctx), [view]);
  const sections = useSections(roster);
  const hired = useHired(view);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      {sections.map(({ section, units, points }) => (
        <View key={section} style={{ gap: 8 }}>
          <SectionTitle title={t(`section.${section}` as const)} right={`${points} ${t("common.pointsShort")}`} />
          {units.map((r) => (
            <UnitCardRow key={r.card.id} view={view} r={r} open={open === r.card.id} onToggle={() => setOpen(open === r.card.id ? null : r.card.id)} update={update} showRules={showRules} />
          ))}
        </View>
      ))}
      {hired.length > 0 && (
        <View style={{ gap: 8 }}>
          <SectionTitle title={t("section.regiments")} right={`${hired.reduce((n, r) => n + r.points, 0)} ${t("common.pointsShort")}`} />
          {hired.map((r) => (
            <RegimentCardRow key={r.card.id} r={r} open={open === r.card.id} onToggle={() => setOpen(open === r.card.id ? null : r.card.id)} update={update} />
          ))}
        </View>
      )}
    </>
  );
}

/** Vzhled A: jeden svitek karet jednotek, úpravy i pravidla na jednom místě. */
export function CardsView({ id, view, update, header }: { id: string; view: ArmyView; update: Update; header: React.ReactNode }) {
  const { t } = useSettings();
  useKeepAwake();
  return (
    <View style={{ flex: 1 }}>
      <Body bottom={96}>
        {header}
        {view.list.entries.length === 0 && !view.list.regiments?.length && <Txt v="muted">{t("army.empty")}</Txt>}
        <UnitCardList view={view} update={update} />
        <ArmyFooter view={view} />
      </Body>
      <AddUnitFab id={id} />
    </View>
  );
}
