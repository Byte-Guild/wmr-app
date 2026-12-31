import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { aidRowLabel, gameAids, packRef, searchMatcher } from "@wmr/core";
import type { AidLine, AidTable } from "@wmr/data";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { FONTS } from "../theme.ts";
import { Icon } from "../ui/Icon.tsx";
import { Badge, BigHeader, Body, Card, Field, Screen, SectionTitle, TopBar, Txt } from "../ui/kit.tsx";

// Záložka Ke hře: stručný přehled hry a tabulky z knihy pravidel (data z balíčku pravidel, RulesPack.aids).

function useAids() {
  const { packs } = useAppData();
  const rules = packs.active.rules;
  return { rules, aids: useMemo(() => gameAids(rules), [rules]) };
}

function Chevron() {
  const { colors } = useSettings();
  return (
    <View style={{ transform: [{ rotate: "-90deg" }] }}>
      <Icon name="chevronDown" color={colors.muted} size={20} />
    </View>
  );
}

/** Odrážky přehledu nebo poznámky pod tabulkou. */
function Lines({ lines }: { lines: AidLine[] }) {
  const { colors } = useSettings();
  return (
    <View style={{ gap: 6 }}>
      {lines.map((l) => (
        <View key={l.id} style={{ flexDirection: "row", gap: 8 }}>
          <Txt color={colors.gold}>•</Txt>
          <Txt style={{ flex: 1 }}>{l.text}</Txt>
        </View>
      ))}
    </View>
  );
}

/** Hlavní obrazovka záložky: první část přehledu a seznam tabulek. */
export function GameScreen() {
  const { t, colors } = useSettings();
  const nav = useNav();
  const { rules, aids } = useAids();
  const [query, setQuery] = useState("");
  const match = searchMatcher(query);
  const tables = aids.tables.filter((tb) => match(tb.title, tb.when));
  const first = aids.overview[0];
  return (
    <Screen>
      <BigHeader title={t("game.title")} kicker={packRef(rules)} />
      <Body bottom={24} gap={8}>
        {!aids.tables.length && !aids.overview.length ? (
          <Txt v="muted">{t("game.missing")}</Txt>
        ) : (
          <>
            <Field value={query} onChange={setQuery} placeholder={t("game.search")} search />
            {first && !query.trim() ? (
              <>
                <SectionTitle title={t("game.overview")} />
                <Card style={{ gap: 6 }}>
                  <Txt v="title" style={{ fontSize: 17 }}>
                    {first.title}
                  </Txt>
                  {first.page !== undefined ? (
                    <Txt v="smallBold" color={colors.accent}>
                      {t("common.rulebookPage", { page: first.page })}
                    </Txt>
                  ) : null}
                  <Lines lines={first.lines} />
                  {aids.overview.length > 1 ? (
                    <Pressable accessibilityRole="button" onPress={() => nav.push({ name: "gameOverview" })} style={{ minHeight: 44, flexDirection: "row", alignItems: "center", gap: 4 }}>
                      <Txt v="bold" color={colors.accent}>
                        {t("game.fullOverview")}
                      </Txt>
                      <Chevron />
                    </Pressable>
                  ) : null}
                </Card>
              </>
            ) : null}
            <SectionTitle title={t("game.tables")} />
            {tables.length === 0 ? <Txt v="muted">{t("game.noMatch")}</Txt> : null}
            {tables.map((tb) => (
              <Card key={tb.id} label={tb.title} onPress={() => nav.push({ name: "gameTable", id: tb.id })} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 }}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt v="bold">{tb.title}</Txt>
                  <Txt v="smallBold" color={colors.accent}>
                    {t("common.rulebookPage", { page: tb.page })}
                  </Txt>
                  {tb.when ? (
                    <Txt v="small" numberOfLines={2} style={{ fontSize: 14 }}>
                      {tb.when}
                    </Txt>
                  ) : null}
                </View>
                {tb.dice ? <Badge label={t("game.d6")} /> : null}
                <Chevron />
              </Card>
            ))}
            <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
              {t("common.summaryNote")}
            </Txt>
          </>
        )}
      </Body>
    </Screen>
  );
}

/** Celý stručný přehled hry po fázích. */
export function GameOverviewScreen() {
  const { t } = useSettings();
  const { rules, aids } = useAids();
  return (
    <Screen>
      <TopBar title={t("game.overview")} subtitle={packRef(rules)} />
      <Body bottom={32} gap={8}>
        {aids.overview.map((s) => (
          <View key={s.id} style={{ gap: 6 }}>
            <SectionTitle title={s.title} right={s.page !== undefined ? t("common.rulebookPage", { page: s.page }) : undefined} />
            <Card>
              <Lines lines={s.lines} />
            </Card>
          </View>
        ))}
        <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
          {t("common.summaryNote")}
        </Txt>
      </Body>
    </Screen>
  );
}

function TableView({ table }: { table: AidTable }) {
  const { t, colors } = useSettings();
  const head = table.dice ? t("game.d6") : (table.valueLabel ?? "");
  return (
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <View style={{ flexDirection: "row", paddingHorizontal: 12, paddingVertical: 6, gap: 10 }}>
        <Txt v="label" style={{ width: 52 }}>
          {head}
        </Txt>
        <Txt v="label">{t("game.result")}</Txt>
      </View>
      {table.rows.map((r) => (
        <View key={r.id} style={{ flexDirection: "row", gap: 10, paddingHorizontal: 12, paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.subtle }}>
          <Txt color={colors.accent} style={{ width: 52, fontFamily: FONTS.display, fontSize: 18 }}>
            {aidRowLabel(r)}
          </Txt>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt v="bold">{r.title}</Txt>
            <Txt>{r.text}</Txt>
          </View>
        </View>
      ))}
    </Card>
  );
}

/** Jedna tabulka: kdy se použije, řádky, úprava hodu a poznámky. */
export function GameTableScreen({ id }: { id: string }) {
  const { t } = useSettings();
  const { aids } = useAids();
  const table = aids.tables.find((tb) => tb.id === id);
  if (!table) return null;
  const step = table.modifier ? `${table.modifier.step > 0 ? "+" : "−"}${Math.abs(table.modifier.step)}` : "";
  return (
    <Screen>
      <TopBar title={table.title} subtitle={t("common.rulebookPage", { page: table.page })} />
      <Body bottom={32} gap={8}>
        {table.when ? (
          <Card>
            <Txt>{table.when}</Txt>
          </Card>
        ) : null}
        {table.modifier ? (
          <Card style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Badge label={t("game.modifier")} tone="warn" />
            <Txt style={{ flex: 1 }}>{t("game.modifierText", { step, label: table.modifier.label })}</Txt>
          </Card>
        ) : null}
        <TableView table={table} />
        {table.notes?.length ? (
          <Card>
            <Lines lines={table.notes} />
          </Card>
        ) : null}
        <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
          {t("common.summaryNote")}
        </Txt>
      </Body>
    </Screen>
  );
}
