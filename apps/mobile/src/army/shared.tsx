import { useEffect, useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { armyReference, breakPoint, offeredExtras, offeredItems, unitAllowance } from "@wmr/core";
import type { ArmyReference, EquipmentBlock, RosterCopy, RosterLoadout, RosterUnit, UnitCard } from "@wmr/core";
import { blockText, gradeLabel, issueText, SECTION_ORDER, sectionOf } from "../labels.ts";
import type { SectionKey } from "../labels.ts";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { ArmyView } from "../state.tsx";
import { RADIUS } from "../theme.ts";
import { Icon } from "../ui/Icon.tsx";
import { Accordion, ItemBody, itemMeta, RuleText } from "../ui/rules.tsx";
import { Badge, Button, Card, IconButton, Pill, Row, SectionTitle, Sheet, Txt } from "../ui/kit.tsx";
import { removeEntry, toggleExtra, toggleItem } from "./edits.ts";

// Společné části detailu armády pro všechny tři vzhledy (karty, hra/úpravy, tabulka).

export type Update = (patch: Parameters<ReturnType<typeof useAppData>["update"]>[1]) => void;

/** Obrazovka nezhasíná (během hry); v prohlížeči bez Wake Lock se tiše nic nestane. */
export function useKeepAwake(active = true) {
  useEffect(() => {
    if (!active) return;
    const tag = "wmr-army";
    activateKeepAwakeAsync(tag).catch(() => {});
    return () => {
      Promise.resolve()
        .then(() => deactivateKeepAwake(tag))
        .catch(() => {});
    };
  }, [active]);
}

/** Jednotky soupisky po sekcích (velitelé, pěchota, …). */
export function useSections(roster: RosterUnit[]) {
  return useMemo(() => {
    const by = new Map<SectionKey, RosterUnit[]>();
    for (const r of roster) by.set(sectionOf(r.card), [...(by.get(sectionOf(r.card)) ?? []), r]);
    return SECTION_ORDER.filter((s) => by.has(s)).map((s) => ({ section: s, units: by.get(s)!, points: by.get(s)!.reduce((n, u) => n + u.points, 0) }));
  }, [roster]);
}

export function useReference(view: ArmyView): ArmyReference {
  return useMemo(() => armyReference(view.def, view.list, view.ctx), [view]);
}

/** Body, ukazatel zaplnění, platnost a chyby armády. `right` = např. přepínač Hra / Úpravy. */
export function Summary({ view, right }: { view: ArmyView; right?: React.ReactNode }) {
  const { t, colors } = useSettings();
  const { list, def, points, issues } = view;
  const [all, setAll] = useState(false);
  const [why, setWhy] = useState(false);
  const bp = useMemo(() => breakPoint(def, list, view.ctx), [def, list, view.ctx]);
  const left = list.size - points;
  const fill = Math.min(1, points / Math.max(1, list.size));
  const shown = all ? issues : issues.slice(0, 3);
  const hasUnits = list.entries.length > 0;
  return (
    <Card style={{ gap: 8 }}>
      <Row style={{ flexWrap: "nowrap" }}>
        <Txt v="display" style={{ fontSize: 22 }} color={left < 0 ? colors.badText : colors.text}>
          {points}
          <Txt v="muted"> / {list.size} {t("common.pointsShort")}</Txt>
        </Txt>
        <View style={{ flex: 1 }} />
        {hasUnits && (issues.length === 0 ? <Badge tone="ok" label={`✓ ${t("army.valid")}`} /> : <Badge tone="bad" label={`! ${t("army.invalid", { count: issues.length })}`} />)}
      </Row>
      <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.subtle, overflow: "hidden" }}>
        <View style={{ width: `${fill * 100}%`, height: "100%", backgroundColor: left < 0 ? colors.badText : colors.gold }} />
      </View>
      <Row style={{ justifyContent: "space-between" }}>
        <Txt v="muted">{left >= 0 ? t("army.remaining", { left }) : t("army.over", { over: -left })}</Txt>
        {bp && (
          <Pressable accessibilityRole="button" accessibilityLabel={t("army.breakHint", { n: bp.breakPoint, count: bp.units })} onPress={() => setWhy(true)}>
            <Row gap={6}>
              <StatChip label={t("army.units")} value={String(bp.units)} />
              <StatChip label={t("army.breakPoint")} value={String(bp.breakPoint)} />
            </Row>
          </Pressable>
        )}
      </Row>
      {right ? <View style={{ alignItems: "flex-end" }}>{right}</View> : null}
      {bp && (
        <Sheet visible={why} onClose={() => setWhy(false)} title={bp.rule.title}>
          <Txt v="bold">{t("army.breakHint", { n: bp.breakPoint, count: bp.units })}</Txt>
          <RuleText rule={{ id: "withdrawal", label: bp.rule.title, summary: bp.rule.summary, page: bp.rule.page }} />
          {bp.armyRule && <RuleText rule={bp.armyRule} />}
        </Sheet>
      )}
      {hasUnits &&
        shown.map((i, k) => (
          <Row key={k} gap={6} style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
            <Icon name="alert" size={16} color={colors.badText} />
            <Txt color={colors.badText} style={{ flex: 1, fontSize: 15 }}>
              {issueText(t, i, def, list)}
            </Txt>
          </Row>
        ))}
      {hasUnits && issues.length > 3 && <Button small variant="ghost" label={all ? "▲" : `+${issues.length - 3}`} onPress={() => setAll(!all)} />}
    </Card>
  );
}

/** Malá dlaždice se statistikou ("ÚT. 3"); `light` = světlé pozadí jako karty. */
export function StatChip({ label, value, light }: { label: string; value: string; light?: boolean }) {
  const { colors } = useSettings();
  return (
    <View style={{ minWidth: 40, alignItems: "center", backgroundColor: light ? colors.card : colors.bg, borderWidth: 1, borderColor: light ? colors.border : colors.subtle, borderRadius: 6, paddingHorizontal: 5, paddingVertical: 1 }}>
      <Txt v="label" color={colors.muted} style={{ fontSize: 10 }}>
        {label.toUpperCase()}
      </Txt>
      <Txt v="bold" style={{ fontSize: 15 }}>
        {value}
      </Txt>
    </View>
  );
}

/** Statistiky jednotky jako dlaždice: postavy velení a útok, ostatní útok / zásahy / zbroj. `detail` přidá pohyb (první), u střeleckých dostřel (za útokem) a velikost v počtu stojanů (poslední). */
export function statChips(t: ReturnType<typeof useSettings>["t"], c: UnitCard, detail = false): { label: string; value: string }[] {
  const move = detail && c.move ? [{ label: t("statShort.move"), value: c.move }] : [];
  const size = detail ? [{ label: t("statShort.size"), value: c.unitSize }] : [];
  if (c.kind === "character") return [...move, { label: t("statShort.command"), value: c.command }, { label: t("statShort.attacks"), value: c.attacks }, ...size];
  return [
    ...move,
    { label: t("statShort.attacks"), value: c.attacks },
    ...(detail && c.range ? [{ label: t("statShort.range"), value: c.range }] : []),
    { label: t("statShort.hits"), value: c.hits },
    { label: t("statShort.armour"), value: c.armour },
    ...size,
  ];
}

/** `detail` = panel s detailem jednotky v tabulkovém vzhledu: světlé dlaždice, navíc pohyb a dostřel. */
export function StatChips({ card, detail }: { card: UnitCard; detail?: boolean }) {
  const { t } = useSettings();
  return (
    <>
      {statChips(t, card, detail).map((s) => (
        <StatChip key={s.label} label={s.label} value={s.value} light={detail} />
      ))}
    </>
  );
}

/** Číslo speciálního pravidla ("*3") jako štítek. */
export function RuleNumber({ n }: { n: number }) {
  const { colors } = useSettings();
  return (
    <View style={{ borderWidth: 1, borderColor: colors.badText, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1, alignSelf: "center" }}>
      <Txt v="smallBold" color={colors.badText}>{`*${n}`}</Txt>
    </View>
  );
}

/** "Griffon, Sword of Might ×2" – skupina kusů se stejnou výbavou. */
export function loadoutLabel(t: ReturnType<typeof useSettings>["t"], l: RosterLoadout, withCount: boolean): string {
  const names = l.names.length ? l.names.join(", ") : t("army.noEquipment");
  return withCount && l.count > 1 ? `${names} ×${l.count}` : names;
}

/** Limity jednotky ("min 4 · max 2"). */
export function useLimitText(view: ArmyView, unitId: string): { text: string; canAdd: boolean } {
  const { t } = useSettings();
  const a = unitAllowance(view.def, view.list, unitId, view.ctx);
  const text = [a.min !== null ? t("army.min", { n: a.min }) : "", a.max !== null ? t("army.max", { n: a.max }) : ""].filter(Boolean).join(" · ");
  return { text, canAdd: a.canAdd };
}

/** Řádek jednoho kusu: číslo, cena, výbava a koš. Klepnutím se rozbalí výběr výbavy. */
export function CopyRow({ unitName, copy, n, open, onToggle, update, editable = true }: { unitName: string; copy: RosterCopy; n: number; open?: boolean; onToggle?: () => void; update: Update; editable?: boolean }) {
  const { t, colors } = useSettings();
  const gear = [...copy.extras, ...copy.items];
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, minHeight: 44 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: !!open }}
        accessibilityLabel={`${unitName} ${t("army.instance", { n })}`}
        disabled={!onToggle}
        onPress={onToggle}
        style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap", paddingVertical: 4 }}
      >
        <Txt v="bold" style={{ fontSize: 16 }}>
          {t("army.instance", { n })}
        </Txt>
        <Txt v="small">
          {copy.points} {t("common.pointsShort")}
        </Txt>
        {gear.length ? gear.map((g) => <Badge key={g.id} tone="warn" label={g.name} />) : <Txt v="small">{t("army.noEquipment")}</Txt>}
        {onToggle && <Icon name={open ? "chevronUp" : "chevronDown"} size={16} color={colors.muted} />}
      </Pressable>
      {editable && <IconButton icon="trash" color={colors.badText} label={`${t("army.removeThis")} ${unitName} ${t("army.instance", { n })}`} onPress={() => update((l) => removeEntry(l, copy.index))} />}
    </View>
  );
}

/** Výběr jízdních zvířat, přídavků a předmětů pro jeden kus. Obsazená výbava je zašedlá a klepnutí řekne, kdo ji má. */
export function CopyEditor({ view, index, update }: { view: ArmyView; index: number; update: Update }) {
  const { t } = useSettings();
  const { notify } = useAppData();
  const { def, ctx, list } = view;
  const e = list.entries[index];
  if (!e) return null;
  const extras = offeredExtras(def, ctx, list, index);
  const items = offeredItems(def, ctx, list, index);
  const pick = (name: string, block: EquipmentBlock | undefined, toggle: () => void) => {
    const blocked = block && blockText(t, block, name, view);
    return { blocked, onPress: blocked ? () => notify(blocked) : toggle };
  };
  return (
    <View style={{ gap: 8 }}>
      {extras.length > 0 && (
        <>
          <Txt v="label">{t("army.mounts").toUpperCase()}</Txt>
          <Row gap={6}>
            {extras.map(({ extra: x, block }) => {
              const on = e.extras?.includes(x.id) ?? false;
              return <Pill key={x.id} label={`${on ? "✓ " : ""}${x.name} +${x.points}`} active={on} {...pick(x.name, block, () => update((l) => toggleExtra(l, index, x)))} />;
            })}
          </Row>
        </>
      )}
      {items.length > 0 && (
        <>
          <Txt v="label">{t("army.items").toUpperCase()}</Txt>
          <Row gap={6}>
            {items.map(({ item, fit, block, replaces }) => {
              const on = e.items?.includes(item.id) ?? false;
              return (
                <Pill
                  key={item.id}
                  label={`${on ? "✓ " : ""}${item.name} +${fit.points}${fit.variant ? ` (${gradeLabel(t, fit.variant)})` : ""}`}
                  active={on}
                  {...pick(item.name, block, () => update((l) => toggleItem(l, index, item.id, replaces)))}
                />
              );
            })}
          </Row>
        </>
      )}
      {extras.length === 0 && items.length === 0 && <Txt v="muted">{t("army.noItems")}</Txt>}
    </View>
  );
}

/** Kusy jednotky pod sebou; u každého koš a rozbalovací výběr výbavy (u jediného kusu rovnou otevřený). */
export function CopyList({ view, r, update, framed }: { view: ArmyView; r: RosterUnit; update: Update; framed?: boolean }) {
  const { colors } = useSettings();
  const [open, setOpen] = useState<number | null>(null);
  const single = r.copies.length === 1;
  return (
    <View style={{ gap: framed ? 8 : 0 }}>
      {r.copies.map((c, k) => {
        const isOpen = single || open === c.index;
        const body = (
          <>
            <CopyRow unitName={r.card.name} copy={c} n={k + 1} open={isOpen} onToggle={single ? undefined : () => setOpen(isOpen ? null : c.index)} update={update} />
            {isOpen && (
              <View style={{ paddingBottom: 8 }}>
                <CopyEditor view={view} index={c.index} update={update} />
              </View>
            )}
          </>
        );
        return framed ? (
          <Card key={c.index} style={{ paddingVertical: 4, gap: 0 }}>
            {body}
          </Card>
        ) : (
          <View key={c.index} style={{ borderTopWidth: k ? 1 : 0, borderTopColor: colors.subtle }}>
            {body}
          </View>
        );
      })}
    </View>
  );
}

/** Pravidla jednotky a jejích jízdních zvířat / přídavků. */
export function UnitRules({ r }: { r: RosterUnit }) {
  const rules = [...r.card.rules, ...r.extraCards.flatMap((x) => x.rules)];
  const seen = new Set<string>();
  const unique = rules.filter((x) => (seen.has(x.id) ? false : (seen.add(x.id), true)));
  if (!unique.length) return null;
  return (
    <View style={{ gap: 6 }}>
      {unique.map((x) => (
        <RuleText key={x.id} rule={x} />
      ))}
    </View>
  );
}

/** Najaté Regiments of Renown ve tvaru řádku soupisky: jeden kus bez výbavy. */
export function useHired(view: ArmyView): RosterUnit[] {
  const ref = useReference(view);
  return useMemo(() => ref.cards.filter((c) => c.regiment).map((card) => ({ card, points: card.points, copies: [], loadouts: [], extraCards: [], flying: card.flying })), [ref]);
}

/** Předměty v armádě a armádní pravidla (pod seznamem jednotek), v režimu Hra i pravidla jednotek. */
export function ArmyFooter({ view, showUnitRules }: { view: ArmyView; showUnitRules?: boolean }) {
  const { t } = useSettings();
  const ref = useReference(view);
  const ruled = showUnitRules ? ref.cards.filter((c) => c.rules.length) : [];
  return (
    <>
      {ruled.length > 0 && <SectionTitle title={t("play.rules")} />}
      {ruled.map((c) => (
        <Accordion key={c.id} title={c.name} meta={c.rules.flatMap((r) => (r.number !== undefined ? [`*${r.number}`] : [])).join(" ")}>
          {c.rules.map((r) => (
            <RuleText key={r.id} rule={r} />
          ))}
        </Accordion>
      ))}
      {ref.items.length > 0 && <SectionTitle title={t("play.items")} />}
      {ref.items.map((it) => (
        <Accordion key={it.id} title={it.name} meta={itemMeta(t, it)}>
          <ItemBody item={it} />
        </Accordion>
      ))}
      {ref.armyRules.length > 0 && <SectionTitle title={t("play.armyRules")} />}
      {ref.armyRules.map((r) => (
        <Accordion key={r.id} title={r.label} meta={r.page !== undefined ? t("common.page", { page: r.page }) : undefined}>
          <Txt>{r.summary}</Txt>
        </Accordion>
      ))}
      <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
        {t("common.summaryNote")}
      </Txt>
    </>
  );
}

/** Plovoucí tlačítko "Přidat jednotku" vpravo dole nad spodní lištou. */
export function AddUnitFab({ id }: { id: string }) {
  const { t, colors } = useSettings();
  const nav = useNav();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("army.addUnit")}
      onPress={() => nav.push({ name: "addUnit", id })}
      style={{
        position: "absolute",
        right: 16,
        bottom: 16,
        height: 52,
        paddingHorizontal: 18,
        borderRadius: 26,
        backgroundColor: colors.accent,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 5,
      }}
    >
      <Icon name="plus" color={colors.onAccent} strokeWidth={2.6} size={20} />
      <Txt v="bold" color={colors.onAccent}>
        {t("army.addUnit")}
      </Txt>
    </Pressable>
  );
}

export const cardRadius = RADIUS;
