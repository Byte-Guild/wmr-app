import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { armyRoster } from "@wmr/core";
import type { RosterUnit } from "@wmr/core";
import { typeLabel } from "../labels.ts";
import { useSettings } from "../settings.tsx";
import type { ArmyView } from "../state.tsx";
import { Icon } from "../ui/Icon.tsx";
import { UnitTypeIcon } from "../ui/UnitTypeIcon.tsx";
import { Body, Card, Row, SectionTitle, Sheet, Stepper, Txt } from "../ui/kit.tsx";
import { addEntry, removeOneOf, toggleRegiment } from "./edits.ts";
import { AddUnitFab, ArmyFooter, CopyList, loadoutLabel, StatChips, UnitRules, useHired, useKeepAwake, useLimitText, useSections } from "./shared.tsx";
import type { Update } from "./shared.tsx";

/** Spodní panel s detailem jednotky: počet, statistiky, pravidla a kusy s výbavou (regiment je jen jeden a výbavu nemá). */
function UnitSheet({ view, r, onClose, update }: { view: ArmyView; r: RosterUnit | undefined; onClose: () => void; update: Update }) {
  const { t } = useSettings();
  const limit = useLimitText(view, r?.card.id ?? "");
  if (!r) return <Sheet visible={false} onClose={onClose}>{null}</Sheet>;
  const { id, regiment } = r.card;
  const unit = view.def.units.find((u) => u.id === id);
  const toggle = () => update((l) => toggleRegiment(l, id));
  return (
    <Sheet visible onClose={onClose} title={r.card.name}>
      <Row style={{ flexWrap: "nowrap" }}>
        <UnitTypeIcon icon={r.card.icon} flying={r.flying} size={22} />
        <Txt v="muted" style={{ flex: 1 }}>
          {[typeLabel(t, r.card.type), r.flying ? t("unit.flying") : "", `${r.card.points} ${t("common.pointsShort")}`, regiment ? t("army.max", { n: 1 }) : limit.text].filter(Boolean).join(" · ")}
        </Txt>
        <Stepper
          value={r.card.count}
          onMinus={regiment ? toggle : () => update((l) => removeOneOf(l, id))}
          onPlus={() => unit && update((l) => addEntry(l, unit))}
          minusLabel={t("army.remove", { name: r.card.name })}
          plusLabel={t("army.add", { name: r.card.name })}
          plusDisabled={regiment || !limit.canAdd}
        />
      </Row>
      <Row gap={4}>
        <StatChips card={r.card} detail />
      </Row>
      <UnitRules r={r} />
      {!regiment && (
        <>
          <SectionTitle title={t("army.copies", { count: r.copies.length })} />
          <CopyList view={view} r={r} update={update} framed />
        </>
      )}
    </Sheet>
  );
}

interface Column {
  label: string;
  w: number;
  bold?: boolean;
  value: (r: RosterUnit) => string;
}

/** Vzhled C: kompaktní tabulka statistik po sekcích; klepnutí na řádek otevře detail jednotky. */
export function TableView({ id, view, update, header }: { id: string; view: ArmyView; update: Update; header: React.ReactNode }) {
  const { t, colors } = useSettings();
  useKeepAwake();
  const roster = useMemo(() => armyRoster(view.def, view.list, view.ctx), [view]);
  const sections = useSections(roster);
  const [openId, setOpenId] = useState<string | null>(null);
  const hired = useHired(view);
  const openUnit = [...roster, ...hired].find((r) => r.card.id === openId);
  const attacks: Column = { label: t("statShort.attacks"), w: 44, value: (r) => r.card.attacks };
  const count: Column = { label: t("stat.count"), w: 30, bold: true, value: (r) => String(r.card.count) };
  // Postavy nemají zásahy ani zbroj, místo nich mají jen velení.
  const characterCols: Column[] = [attacks, { label: t("statShort.command"), w: 52, value: (r) => r.card.command }, count];
  const unitCols: Column[] = [
    attacks,
    { label: t("statShort.hits"), w: 38, value: (r) => r.card.hits },
    { label: t("statShort.armour"), w: 52, value: (r) => r.card.armour },
    count,
  ];
  // Najatí hrdinové mají jiné sloupce než jednotky, proto vlastní tabulku.
  const hiredHeroes = hired.filter((r) => r.card.kind === "character");
  const hiredTroops = hired.filter((r) => r.card.kind !== "character");
  const table = (characters: boolean, units: RosterUnit[]) => {
    const cols = characters ? characterCols : unitCols;
    return (
      <Card style={{ padding: 0, gap: 0 }}>
        <View style={{ flexDirection: "row", paddingHorizontal: 10, paddingTop: 6 }}>
          <Txt v="label" style={{ flex: 1 }}>
            {t("stat.unit")}
          </Txt>
          {cols.map((c) => (
            <Txt key={c.label} v="label" style={{ width: c.w, textAlign: "center" }}>
              {c.label}
            </Txt>
          ))}
          <View style={{ width: 18 }} />
        </View>
        {units.map((r, k) => {
          const gear = r.loadouts.filter((l) => l.names.length);
          const nums = [...new Set(r.card.rules.flatMap((x) => (x.number !== undefined ? [`*${x.number}`] : [])))];
          const sub = gear.map((l) => loadoutLabel(t, l, true)).join(" · ");
          return (
            <Pressable
              key={r.card.id}
              accessibilityRole="button"
              accessibilityLabel={r.card.name}
              onPress={() => setOpenId(r.card.id)}
              style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: k ? colors.subtle : colors.border }}
            >
              <View style={{ width: 30 }}>
                <UnitTypeIcon icon={r.card.icon} flying={r.flying} size={18} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Txt v="bold" style={{ fontSize: 16 }}>
                  {/* Pevná mezera: číslo pravidla nezůstane samo na dalším řádku. */}
                  {r.card.name}
                  {nums.length > 0 && (
                    <Txt v="small" color={colors.warnText}>
                      {`\u00a0${nums.join(" · ")}`}
                    </Txt>
                  )}
                </Txt>
                {sub ? (
                  <Txt v="small" color={colors.warnText}>
                    {sub}
                  </Txt>
                ) : null}
              </View>
              {cols.map((c) => (
                <Txt key={c.label} v={c.bold ? "bold" : "medium"} style={{ width: c.w, textAlign: "center", fontSize: 15 }}>
                  {c.value(r)}
                </Txt>
              ))}
              <Icon name="chevronRight" size={18} color={colors.muted} />
            </Pressable>
          );
        })}
      </Card>
    );
  };
  return (
    <View style={{ flex: 1 }}>
      <Body bottom={96}>
        {header}
        {view.list.entries.length === 0 && !view.list.regiments?.length && <Txt v="muted">{t("army.empty")}</Txt>}
        {sections.map(({ section, units, points }) => (
          <View key={section} style={{ gap: 6 }}>
            <SectionTitle title={t(`section.${section}` as const)} right={`${points} ${t("common.pointsShort")}`} />
            {table(section === "characters", units)}
          </View>
        ))}
        {hired.length > 0 && (
          <View style={{ gap: 6 }}>
            <SectionTitle title={t("section.regiments")} right={`${hired.reduce((n, r) => n + r.points, 0)} ${t("common.pointsShort")}`} />
            {hiredHeroes.length > 0 && table(true, hiredHeroes)}
            {hiredTroops.length > 0 && table(false, hiredTroops)}
          </View>
        )}
        <ArmyFooter view={view} />
      </Body>
      <AddUnitFab id={id} />
      <UnitSheet view={view} r={openUnit} onClose={() => setOpenId(null)} update={update} />
    </View>
  );
}
