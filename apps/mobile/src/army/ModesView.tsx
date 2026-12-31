import { useMemo, useState } from "react";
import { Pressable, useWindowDimensions, View } from "react-native";
import { armyRoster } from "@wmr/core";
import type { UnitCard } from "@wmr/core";
import { typeLabel } from "../labels.ts";
import { track } from "../analytics/index.tsx";
import { armyParams } from "../analytics/events.ts";
import { useSettings } from "../settings.tsx";
import type { ArmyView } from "../state.tsx";
import { Body, Card, Row, SectionTitle, Txt } from "../ui/kit.tsx";
import { UnitTypeIcon } from "../ui/UnitTypeIcon.tsx";
import { UnitCardList } from "./CardsView.tsx";
import { AddUnitFab, ArmyFooter, loadoutLabel, useKeepAwake, useReference, useSections } from "./shared.tsx";
import type { Update } from "./shared.tsx";

export type PlayMode = "play" | "edit";

/** Malý přepínač dvou režimů v souhrnu armády. */
export function ModeSwitch({ value, onChange }: { value: PlayMode; onChange: (m: PlayMode) => void }) {
  const { t, colors } = useSettings();
  return (
    <View style={{ flexDirection: "row", backgroundColor: colors.subtle, borderRadius: 10, padding: 3 }}>
      {(["play", "edit"] as const).map((m) => {
        const on = m === value;
        return (
          <Pressable key={m} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => onChange(m)} style={{ minHeight: 36, paddingHorizontal: 14, borderRadius: 8, justifyContent: "center", backgroundColor: on ? colors.accent : "transparent" }}>
            <Txt v="bold" color={on ? colors.onAccent : colors.text} style={{ fontSize: 15 }}>
              {t(m === "play" ? "army.mode.play" : "army.mode.edit")}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Nejvyšší zvětšení písma v číselných sloupcích, aby vedle nich zbylo místo na jméno. */
const MAX_CELL_SCALE = 1.3;

/** Tabulka statistik; vždy se vejde na šířku displeje (dlouhá jména se zalomí). Pod jednotkou rozpis kusů podle výbavy (stejné kusy sečtené). */
export function StatsTable({ view }: { view: ArmyView }) {
  const { t, colors } = useSettings();
  const roster = useMemo(() => armyRoster(view.def, view.list, view.ctx), [view]);
  const sections = useSections(roster);
  const ref = useReference(view);
  const hired = ref.cards.filter((c) => c.regiment);
  const cols = [
    { label: t("statShort.attacks"), w: 46 },
    { label: t("statShort.hits"), w: 32 },
    { label: t("statShort.armour"), w: 32 },
    { label: t("statShort.command"), w: 32 },
    { label: t("stat.count"), w: 24 },
  ];
  const scale = Math.max(1, Math.min(useWindowDimensions().fontScale, MAX_CELL_SCALE));
  const cell = (i: number) => ({ width: cols[i]!.w * scale, textAlign: "center" as const });
  const line = (c: UnitCard, sub: string | undefined, top: boolean, flying = c.flying) => (
    <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 7, borderTopWidth: top ? 1 : 0, borderTopColor: colors.subtle }}>
      <View style={{ width: 30 }}>
        <UnitTypeIcon icon={c.icon} flying={flying} size={18} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt v="bold" style={{ fontSize: 16 }}>
          {c.name}
        </Txt>
        {sub ? <Txt v="small">{sub}</Txt> : null}
      </View>
      {[c.attacks, c.hits, c.armour, c.command, String(c.count)].map((v, i) => (
        <Txt key={i} maxScale={MAX_CELL_SCALE} v={i === 4 ? "bold" : "medium"} style={[cell(i), { fontSize: 15 }]}>
          {v}
        </Txt>
      ))}
    </View>
  );
  return (
    <Card style={{ padding: 0, gap: 0 }}>
      <View style={{ flexDirection: "row", paddingHorizontal: 8, paddingVertical: 6 }}>
        <Txt v="label" style={{ flex: 1 }}>
          {t("stat.unit")}
        </Txt>
        {cols.map((c, i) => (
          <Txt key={i} maxScale={MAX_CELL_SCALE} v="label" style={cell(i)}>
            {c.label}
          </Txt>
        ))}
      </View>
      {sections.flatMap(({ units }) =>
        units.map((r) => {
          const split = r.loadouts.length > 1 || r.loadouts.some((l) => l.names.length);
          return (
            <View key={r.card.id}>
              {line(r.card, split ? undefined : typeLabel(t, r.card.type), true, r.flying)}
              {split &&
                r.loadouts.map((l, k) => (
                  <View key={k} style={{ flexDirection: "row", alignItems: "center", paddingLeft: 42, paddingRight: 8, paddingBottom: 4 }}>
                    <Txt v="small" color={l.names.length ? colors.warnText : colors.muted} style={{ flex: 1 }}>
                      {`└ ${loadoutLabel(t, l, false)}`}
                    </Txt>
                    <Txt v="small" maxScale={MAX_CELL_SCALE} style={cell(4)}>{`×${l.count}`}</Txt>
                  </View>
                ))}
            </View>
          );
        }),
      )}
      {hired.map((c) => (
        <View key={c.id}>{line(c, t("play.regiment"), true)}</View>
      ))}
    </Card>
  );
}

/** Vzhled B: režim Hra (čistý přehled) a Úpravy (karty se steppery) na jedné obrazovce. */
export function ModesView({ id, view, update, header }: { id: string; view: ArmyView; update: Update; header: (right: React.ReactNode) => React.ReactNode }) {
  const { t } = useSettings();
  const empty = view.list.entries.length === 0 && !view.list.regiments?.length;
  const [mode, setMode] = useState<PlayMode>(empty ? "edit" : "play");
  useKeepAwake(mode === "play");
  const change = (m: PlayMode) => {
    if (m === "play" && mode !== "play") track("play_opened", armyParams(view.list));
    setMode(m);
  };
  const sw = <ModeSwitch value={mode} onChange={change} />;
  return (
    <View style={{ flex: 1 }}>
      <Body bottom={mode === "edit" ? 96 : 32}>
        {header(sw)}
        {empty && <Txt v="muted">{mode === "edit" ? t("army.empty") : t("play.empty")}</Txt>}
        {mode === "play" ? (
          <>
            {!empty && (
              <>
                <Row gap={6}>
                  <Txt v="small">{t("play.awake")}</Txt>
                </Row>
                <SectionTitle title={t("play.stats")} />
                <StatsTable view={view} />
              </>
            )}
            <ArmyFooter view={view} showUnitRules />
          </>
        ) : (
          <>
            <UnitCardList view={view} update={update} showRules={false} />
            <ArmyFooter view={view} />
          </>
        )}
      </Body>
      {mode === "edit" && <AddUnitFab id={id} />}
    </View>
  );
}
