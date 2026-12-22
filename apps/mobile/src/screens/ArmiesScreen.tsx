import { useMemo, useState } from "react";
import { Pressable, Share, View } from "react-native";
import { encodeArmy, packRef } from "@wmr/core";
import { track } from "../analytics/index.tsx";
import { armyParams } from "../analytics/events.ts";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { pickBackupFile } from "../backupFile.ts";
import { armyView, runImport, useAppData } from "../state.tsx";
import type { SavedArmy } from "../storage.ts";
import { ArmyEmblem } from "../ui/ArmyEmblem.tsx";
import { ConsentCard } from "../ui/ConsentCard.tsx";
import { Icon } from "../ui/Icon.tsx";
import { SyncIcon } from "../ui/SyncIcon.tsx";
import { Badge, BigHeader, Body, Button, Card, Field, IconButton, Row, Screen, Sheet, Txt } from "../ui/kit.tsx";

/** Seznam uložených armád: hledání, otevření, nová armáda, import a akce dlouhým stiskem. */
export function ArmiesScreen() {
  const { t, colors, formatDate } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<SavedArmy | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<SavedArmy | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const active = { armies: packRef(app.packs.active.armies), rules: packRef(app.packs.active.rules) };
    return app.armies
      .map((a) => ({ a, view: armyView(a.list, app.packs) }))
      .filter(({ a, view }) => !q || a.list.name.toLowerCase().includes(q) || view.def.name.toLowerCase().includes(q))
      .map((r) => ({ ...r, older: r.a.list.armies !== active.armies || r.a.list.rules !== active.rules }))
      .sort((x, y) => (y.a.list.updatedAt ?? y.a.list.createdAt).localeCompare(x.a.list.updatedAt ?? x.a.list.createdAt));
  }, [app.armies, app.packs, query]);

  const finishImport = (text: string) => {
    if (runImport(app, t, text)) {
      setImportText("");
      setImportOpen(false);
    }
  };
  const doImport = () => finishImport(importText);
  const importFile = () =>
    pickBackupFile().then(
      (text) => text !== null && finishImport(text),
      () => app.notify(t("import.badFile")),
    );

  return (
    <Screen>
      <BigHeader title={t("armies.title")} kicker={`${t("app.title")} · ${t("app.tagline")}`} right={<IconButton icon="import" label={t("armies.import")} onPress={() => setImportOpen(true)} color={colors.onBar} />} />
      <Body bottom={110}>
        <ConsentCard />
        {app.armies.length > 3 && <Field value={query} onChange={setQuery} placeholder={t("armies.search")} search />}
        {app.loaded && app.armies.length === 0 && (
          <Card style={{ gap: 12, alignItems: "center", paddingVertical: 24 }}>
            <Icon name="banner" color={colors.gold} size={40} />
            <Txt style={{ textAlign: "center" }}>{t("armies.empty")}</Txt>
            <Button label={t("armies.import")} icon="import" onPress={() => setImportOpen(true)} />
          </Card>
        )}
        {app.armies.length > 0 && rows.length === 0 && <Txt v="muted">{t("armies.noMatch")}</Txt>}
        {rows.map(({ a, view, older }) => {
          const l = a.list;
          const over = view.points > l.size;
          const when = l.updatedAt ? t("armies.edited", { date: formatDate(l.updatedAt) }) : l.importedAt ? t("armies.imported", { date: formatDate(l.importedAt) }) : t("armies.created", { date: formatDate(l.createdAt) });
          return (
            <Card key={a.id} label={l.name} onPress={() => nav.push({ name: "army", id: a.id })} onLongPress={() => setMenu(a)} style={{ flexDirection: "row", gap: 12 }}>
              <ArmyEmblem emblem={view.def.emblem} name={view.def.name} size={52} />
              <View style={{ flex: 1, gap: 3, minWidth: 0 }}>
                <Row style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
                  <Txt v="bold" numberOfLines={1} style={{ flexShrink: 1, fontSize: 18 }}>
                    {l.name}
                  </Txt>
                  <Txt v="bold" color={over ? colors.badText : colors.text} style={{ fontSize: 16 }}>
                    {view.points} / {l.size}
                  </Txt>
                </Row>
                <Txt v="muted" numberOfLines={1}>
                  {view.def.name} · {t("common.units", { count: l.entries.length + (l.regiments?.length ?? 0) })} · {when}
                </Txt>
                <Row gap={6}>
                  {l.entries.length > 0 && (view.issues.length === 0 ? <Badge tone="ok" label={`✓ ${t("armies.valid")}`} /> : <Badge tone="bad" label={`! ${t("armies.problems", { count: view.issues.length })}`} />)}
                  {older && <Badge tone="warn" label={t("armies.olderData")} />}
                  {app.sync.enabled ? (
                    <View style={{ marginLeft: "auto", marginVertical: -6 }}>
                      <SyncIcon army={a} size={17} color={colors.muted} />
                    </View>
                  ) : app.isBackedUp(a) && (
                    <View accessible accessibilityLabel={t("armies.backedUp")} style={{ marginLeft: "auto" }}>
                      <Icon name="saved" size={16} color={colors.muted} />
                    </View>
                  )}
                </Row>
              </View>
            </Card>
          );
        })}
        {app.armies.length > 0 && (
          <Txt v="muted" style={{ textAlign: "center" }}>
            {t("armies.longPressHint")}
          </Txt>
        )}
      </Body>

      <Pressable
        accessibilityRole="button"
        onPress={() => nav.push({ name: "newArmy" })}
        style={({ pressed }) => ({
          position: "absolute",
          right: 16,
          bottom: 16,
          height: 56,
          paddingHorizontal: 20,
          borderRadius: 28,
          backgroundColor: colors.accent,
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          opacity: pressed ? 0.85 : 1,
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 },
          elevation: 5,
        })}
      >
        <Icon name="plus" color={colors.onAccent} strokeWidth={2.6} />
        <Txt v="bold" color={colors.onAccent}>
          {t("armies.new")}
        </Txt>
      </Pressable>

      <Sheet visible={!!menu} onClose={() => setMenu(null)} title={menu?.list.name}>
        <Button
          label={t("armies.duplicate")}
          icon="copy"
          onPress={() => {
            if (!menu) return;
            const name = t("armies.copyName", { name: menu.list.name });
            app.duplicate(menu.id, name);
            app.notify(t("armies.duplicated", { name }));
            setMenu(null);
          }}
        />
        <Button
          label={t("armies.share")}
          icon="share"
          onPress={() => {
            if (menu) {
              track("army_shared", { ...armyParams(menu.list), content: "code", method: "share" });
              Share.share({ message: encodeArmy(menu.list) }).catch(() => {});
            }
            setMenu(null);
          }}
        />
        <Button
          label={t("common.delete")}
          icon="trash"
          variant="danger"
          onPress={() => {
            setConfirmDelete(menu);
            setMenu(null);
          }}
        />
      </Sheet>

      <Sheet visible={!!confirmDelete} onClose={() => setConfirmDelete(null)}>
        <Txt>{t("armies.deleteConfirm", { name: confirmDelete?.list.name ?? "" })}</Txt>
        <Row>
          <Button label={t("common.cancel")} onPress={() => setConfirmDelete(null)} style={{ flex: 1 }} />
          <Button
            label={t("common.delete")}
            variant="danger"
            onPress={() => {
              if (confirmDelete) {
                app.remove(confirmDelete.id);
                app.notify(t("armies.deleted", { name: confirmDelete.list.name }));
              }
              setConfirmDelete(null);
            }}
            style={{ flex: 1 }}
          />
        </Row>
      </Sheet>

      <Sheet visible={importOpen} onClose={() => setImportOpen(false)} title={t("import.title")} hasInput>
        <Txt v="muted">{t("import.hint")}</Txt>
        <Field value={importText} onChange={setImportText} placeholder={t("import.placeholder")} multiline />
        <Button label={t("import.action")} variant="primary" icon="import" onPress={doImport} disabled={!importText.trim()} />
        <Button label={t("import.fromFile")} icon="import" onPress={importFile} />
      </Sheet>
    </Screen>
  );
}
