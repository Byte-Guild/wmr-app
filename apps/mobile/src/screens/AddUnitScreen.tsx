import { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import type { SpecialRule, Unit } from "@wmr/data";
import { armyTiers, formatArmour, regimentRuleIds, unitAllowance, unitIcon } from "@wmr/core";
import { addEntry, toggleRegiment } from "../army/edits.ts";
import { SECTION_ORDER, sectionOf, typeLabel } from "../labels.ts";
import type { SectionKey } from "../labels.ts";
import { useSettings } from "../settings.tsx";
import { useAppData, useArmyView } from "../state.tsx";
import { Icon } from "../ui/Icon.tsx";
import { RuleList } from "../ui/rules.tsx";
import { UnitTypeIcon } from "../ui/UnitTypeIcon.tsx";
import { Badge, Body, Card, Field, Pill, Row, Screen, TopBar, Txt } from "../ui/kit.tsx";

type Filter = "all" | SectionKey | "regiments";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: "center", minWidth: 42 }}>
      <Txt v="small" style={{ fontSize: 12 }}>
        {label}
      </Txt>
      <Txt v="bold" style={{ fontSize: 16 }}>
        {value}
      </Txt>
    </View>
  );
}

/** Řádek jednotky nebo regimentu: typ, statistiky, limity, tlačítko + a na rozklik speciální pravidla. */
function UnitRow({ unit: u, rules, count, min, max, canAdd, open, onToggle, onAdd }: { unit: Unit; rules: SpecialRule[]; count: number; min: number | null; max: number | null; canAdd: boolean; open: boolean; onToggle: () => void; onAdd: () => void }) {
  const { t, colors } = useSettings();
  return (
    <Card style={{ padding: 0, opacity: canAdd ? 1 : 0.6 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 10, paddingLeft: 12 }}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={onToggle} style={{ flex: 1, minWidth: 0, gap: 6 }}>
          <Row gap={6}>
            <UnitTypeIcon icon={unitIcon(u)} flying={u.flying} />
            <Txt v="bold">{u.name}</Txt>
            <Txt v="muted" style={{ fontSize: 14 }}>
              {typeLabel(t, u.type)}
            </Txt>
            {count > 0 && <Badge label={t("add.inArmy", { n: count })} />}
            {(u.rules?.length ?? 0) > 0 && <Icon name={open ? "chevronUp" : "chevronDown"} size={16} color={colors.muted} />}
          </Row>
          <Row gap={2} style={{ flexWrap: "nowrap" }}>
            <Stat label={t("statShort.attacks")} value={u.attacks} />
            {u.kind === "character" ? <Stat label={t("statShort.command")} value={String(u.command ?? "-")} /> : <Stat label={t("statShort.hits")} value={String(u.hits ?? "-")} />}
            {u.kind !== "character" && <Stat label={t("statShort.armour")} value={formatArmour(u)} />}
            <Stat label={t("stat.points")} value={String(u.points)} />
            <Stat label={t("stat.minMax")} value={t("army.minMax", { min: min ?? "–", max: max ?? "–" })} />
          </Row>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("army.add", { name: u.name })}
          disabled={!canAdd}
          onPress={onAdd}
          style={({ pressed }) => ({ width: 48, height: 48, borderRadius: 10, backgroundColor: canAdd ? colors.accent : colors.disabled, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.8 : 1 })}
        >
          <Icon name="plus" color={colors.onAccent} strokeWidth={2.6} />
        </Pressable>
      </View>
      {open && (u.rules?.length ?? 0) > 0 && (
        <View style={{ borderTopWidth: 1, borderTopColor: colors.border, padding: 12 }}>
          <RuleList ids={u.rules ?? []} rules={rules} />
        </View>
      )}
    </Card>
  );
}

/** Výběr jednotek k přidání: hledání, filtr podle sekce, statistiky, limity a Regiments of Renown. */
export function AddUnitScreen({ id }: { id: string }) {
  const { t } = useSettings();
  const app = useAppData();
  const saved = app.armies.find((a) => a.id === id);
  const view = useArmyView(saved?.list);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);

  const sections = useMemo(() => (view ? SECTION_ORDER.filter((s) => s !== "mounts" && view.def.units.some((u) => sectionOf(u) === s)) : []), [view]);
  if (!saved || !view) return null;
  const { list, def, ctx, points } = view;
  const hireable = (ctx.regiments?.units ?? []).filter((r) => r.alliedWith.includes(def.id));
  const q = query.trim().toLowerCase();
  // Postavy vždy první, jinak pořadí z knihy armád (data mají postavy až za jednotkami).
  const ordered = [...def.units.filter((u) => u.kind === "character"), ...def.units.filter((u) => u.kind === "troop")];
  const units = ordered.filter((u) => (filter === "all" || filter === sectionOf(u)) && (!q || u.name.toLowerCase().includes(q)));
  const regiments = filter === "all" || filter === "regiments" ? hireable.filter((r) => !q || r.name.toLowerCase().includes(q)) : [];
  const maxHired = (ctx.regiments?.maxPerThousand ?? 1) * armyTiers(list.size, ctx.selection?.tierPoints).tiers;

  const full = (list.regiments?.length ?? 0) >= maxHired;

  const add = (u: Unit) => {
    app.update(id, (l) => addEntry(l, u));
    app.notify(t("add.added", { name: u.name }));
  };

  const hire = (r: Unit) => {
    app.update(id, (l) => (l.regiments?.includes(r.id) ? {} : toggleRegiment(l, r.id)));
    app.notify(t("add.added", { name: r.name }));
  };

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t("section.all") },
    ...sections.map((s) => ({ key: s as Filter, label: t(`section.${s}` as const) })),
    ...(hireable.length ? [{ key: "regiments" as Filter, label: t("section.regiments") }] : []),
  ];

  return (
    <Screen>
      <TopBar title={t("add.title")} subtitle={t("add.subtitle", { name: list.name, left: list.size - points })} />
      <View style={{ paddingHorizontal: 16, paddingTop: 12, gap: 10, width: "100%", maxWidth: 720, alignSelf: "center" }}>
        <Field value={query} onChange={setQuery} placeholder={t("add.search")} search />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingBottom: 4 }}>
          {filters.map((f) => (
            <Pill key={f.key} label={f.label} active={filter === f.key} onPress={() => setFilter(f.key)} />
          ))}
        </ScrollView>
      </View>
      <Body bottom={32} gap={8}>
        {units.map((u) => {
          const a = unitAllowance(def, list, u.id, ctx);
          return (
            <UnitRow key={u.id} unit={u} rules={def.rules} count={a.count} min={a.min} max={a.max} canAdd={a.canAdd} open={open === u.id} onToggle={() => setOpen(open === u.id ? null : u.id)} onAdd={() => add(u)} />
          );
        })}
        {units.some((u) => !unitAllowance(def, list, u.id, ctx).canAdd) && (
          <Txt v="muted" style={{ textAlign: "center" }}>
            {t("add.blocked")}
          </Txt>
        )}

        {regiments.length > 0 && (
          <View style={{ gap: 8, marginTop: 8 }}>
            <Txt v="section">{t("section.regiments").toUpperCase()}</Txt>
            <Txt v="muted">{t("add.regimentsHint", { n: ctx.regiments?.maxPerThousand ?? 1 })}</Txt>
            {regiments.map((r) => {
              const hired = list.regiments?.includes(r.id) ?? false;
              return (
                <UnitRow
                  key={r.id}
                  unit={{ ...r, rules: ctx.regiments ? regimentRuleIds(r, ctx.regiments) : r.rules }}
                  rules={ctx.regiments?.rules ?? []}
                  count={hired ? 1 : 0}
                  min={null}
                  max={1}
                  canAdd={!hired && !full}
                  open={open === r.id}
                  onToggle={() => setOpen(open === r.id ? null : r.id)}
                  onAdd={() => hire(r)}
                />
              );
            })}
          </View>
        )}
        {filter === "regiments" && hireable.length === 0 && <Txt v="muted">{t("add.noRegiments")}</Txt>}
      </Body>
    </Screen>
  );
}
