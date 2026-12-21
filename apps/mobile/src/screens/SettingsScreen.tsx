import { useState } from "react";
import { Pressable, View } from "react-native";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack, PackType } from "@wmr/data";
import { packLanguageNames, packLanguages, packRef } from "@wmr/core";
import { ANALYTICS_AVAILABLE, track, useConsent } from "../analytics/index.tsx";
import { copyText, TextBox } from "../army/Export.tsx";
import { useSettings } from "../settings.tsx";
import type { AppSettings } from "../settings.tsx";
import { pickBackupFile, saveBackupFile } from "../backupFile.ts";
import { runImport, useAppData } from "../state.tsx";
import { backupFileName, backupText } from "../storage.ts";
import { PrivacyLink } from "../ui/ConsentCard.tsx";
import { Icon } from "../ui/Icon.tsx";
import { appVersionLabel, buildInfoText } from "../buildInfo.ts";
import { Accordion } from "../ui/rules.tsx";
import { Badge, BigHeader, Body, Button, Card, Field, Row, Screen, SectionTitle, Segmented, Sheet, Txt } from "../ui/kit.tsx";

// Názvy jazyků vždy v daném jazyce, aby je člověk našel i v cizím rozhraní.
const LANGUAGE_LABEL: Partial<Record<AppSettings["language"], string>> = { en: "English", cs: "Čeština" };

const BUNDLED_REFS = new Set([packRef(BUNDLED_RULES), packRef(BUNDLED_ARMIES)]);

/** Nastavení: jazyk, vzhled, datové balíčky, záloha armád a informace o appce. */
export function SettingsScreen() {
  const { t, settings, setSettings, colors, formatDateTime } = useSettings();
  const app = useAppData();
  const { consent, measuring, choose } = useConsent();
  const { packs } = app;
  const [packText, setPackText] = useState("");
  const [backup, setBackup] = useState("");
  const [buildInfo, setBuildInfo] = useState("");
  const saveFile = () =>
    saveBackupFile(backupFileName(), backupText(app.armies, appVersionLabel()), t("settings.backupShareTitle")).then(
      (ok) => {
        if (!ok) return app.notify(t("settings.backupNoShare"));
        track("backup_saved", { method: "file" });
        app.markBackedUp();
      },
      () => app.notify(t("settings.backupFailed")),
    );
  const [connecting, setConnecting] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);
  const connectSync = () => {
    setConnecting(true);
    app.sync
      .connect()
      .then((ok) => {
        if (!ok) return;
        track("sync_enabled", {});
        app.notify(t("sync.connected"));
      })
      .finally(() => setConnecting(false));
  };
  const disconnectSync = (deleteRemote: boolean) => {
    setDisconnectOpen(false);
    app.sync.disconnect(deleteRemote).then(
      () => {
        track("sync_disabled", { delete_remote: deleteRemote });
        app.notify(deleteRemote ? t("sync.disconnectedDeleted") : t("sync.disconnected"));
      },
      () => app.notify(t("sync.disconnectFailed")),
    );
  };
  const syncIcon = app.sync.status === "offline" || app.sync.status === "auth" || app.sync.status === "error" || app.sync.status === "newer" ? "cloudOff" : app.sync.status === "syncing" ? "cloudUp" : "cloudCheck";
  const syncLine =
    app.sync.status === "syncing"
      ? t("sync.syncing")
      : app.sync.status === "offline"
        ? t("sync.offline")
        : app.sync.status === "auth"
          ? t("sync.authNeeded")
          : app.sync.status === "newer"
            ? t("sync.newer")
            : app.sync.status === "error"
              ? t("sync.error")
              : app.sync.lastSyncAt
                ? t("sync.last", { date: formatDateTime(app.sync.lastSyncAt) })
                : t("sync.never");
  const openFile = () =>
    pickBackupFile().then(
      (text) => text !== null && runImport(app, t, text),
      () => app.notify(t("import.badFile")),
    );
  const [langSheet, setLangSheet] = useState<"app" | "rules" | "armies" | null>(null);

  // Jazyk appky je v appce; jazyky pravidel a armád nabízí aktivní balíčky (angličtina vždy).
  const packOptions = (p: DataPack) => {
    const names = packLanguageNames(p);
    return packLanguages(p).map((l) => ({ value: l, label: names[l] ?? l }));
  };
  const resolvedLang = (p: DataPack, l: string) => (packLanguages(p).includes(l) ? l : "en");
  const langRows = [
    {
      key: "app" as const,
      title: t("settings.language"),
      hint: t("settings.languageApp"),
      value: settings.language as string,
      options: (["en", "cs", "system"] as const).map((l) => ({ value: l as string, label: LANGUAGE_LABEL[l] ?? t("settings.system") })),
      set: (v: string) => setSettings({ language: v as AppSettings["language"] }),
    },
    {
      key: "rules" as const,
      title: t("settings.rulesLanguage"),
      hint: t("settings.rulesLanguageHint", { pack: packRef(packs.active.rules) }),
      value: resolvedLang(packs.active.rules, settings.rulesLanguage),
      options: packOptions(packs.active.rules),
      set: (v: string) => setSettings({ rulesLanguage: v }),
    },
    {
      key: "armies" as const,
      title: t("settings.armiesLanguage"),
      hint: t("settings.armiesLanguageHint", { pack: packRef(packs.active.armies) }),
      value: resolvedLang(packs.active.armies, settings.armiesLanguage),
      options: packOptions(packs.active.armies),
      set: (v: string) => setSettings({ armiesLanguage: v }),
    },
  ];
  const openRow = langRows.find((r) => r.key === langSheet);

  const contents = (p: DataPack) => (p.type === "armies" ? t("settings.packArmies", { count: p.armies.length }) : t("settings.packItems", { count: p.items.items.length }));
  const channel = (c: string) => (c === "stable" ? t("settings.channel.stable") : c === "experimental" ? t("settings.channel.experimental") : c);
  // Verze a číslo buildu nainstalované appky (Android/iOS: z binárky, číslo buildu zvyšuje EAS při každém buildu);
  // na webu verze z app.json a číslo buildu z workflow (EXPO_PUBLIC_BUILD).
  const version = appVersionLabel();

  const packList = (type: PackType) =>
    packs.installed
      .filter((p) => p.type === type)
      .map((p) => {
        const ref = packRef(p);
        const isActive = ref === packRef(packs.active[type]);
        const bundled = BUNDLED_REFS.has(ref);
        return (
          <Card key={ref} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {p.name}
              </Txt>
              <Txt v="small" style={{ fontSize: 14 }}>
                {[ref, channel(p.channel), bundled ? t("settings.bundled") : "", contents(p)].filter(Boolean).join(" · ")}
              </Txt>
            </View>
            <View style={{ gap: 6, alignItems: "flex-end" }}>
              {isActive ? <Badge tone="ok" label={t("settings.inUse")} /> : <Button small variant="ghost" label={t("settings.use")} onPress={() => packs.activate(p)} />}
              {!bundled && !isActive && <Button small variant="danger" label={t("settings.remove")} onPress={() => packs.remove(p)} />}
            </View>
          </Card>
        );
      });

  return (
    <Screen>
      <BigHeader title={t("settings.title")} />
      <Body bottom={32}>
        <SectionTitle title={t("settings.languages")} />
        <Card style={{ padding: 0 }}>
          {langRows.map((r, i) => (
            <Pressable
              key={r.key}
              accessibilityRole="button"
              onPress={() => setLangSheet(r.key)}
              style={{ minHeight: 56, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 12, paddingVertical: 8, borderTopWidth: i ? 1 : 0, borderTopColor: colors.subtle }}
            >
              <View style={{ flex: 1 }}>
                <Txt v="bold" style={{ fontSize: 16 }}>
                  {r.title}
                </Txt>
                <Txt v="small" style={{ fontSize: 14 }}>
                  {r.hint}
                </Txt>
              </View>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {r.options.find((o) => o.value === r.value)?.label ?? "English"}
              </Txt>
              <View style={{ transform: [{ rotate: "-90deg" }] }}>
                <Icon name="chevronDown" size={18} color={colors.muted} />
              </View>
            </Pressable>
          ))}
        </Card>
        <Txt v="muted">{t("settings.languageHint")}</Txt>

        <SectionTitle title={t("settings.armyOrder")} />
        <Segmented<AppSettings["armyOrder"]>
          options={[
            { value: "book", label: t("settings.armyOrder.book") },
            { value: "alpha", label: t("settings.armyOrder.alpha") },
          ]}
          value={settings.armyOrder}
          onChange={(armyOrder) => setSettings({ armyOrder })}
        />
        <Txt v="muted">{t("settings.armyOrderHint")}</Txt>

        <SectionTitle title={t("settings.armyView")} />
        <Segmented<AppSettings["armyView"]>
          options={[
            { value: "cards", label: t("settings.armyView.cards") },
            { value: "modes", label: t("settings.armyView.modes") },
            { value: "table", label: t("settings.armyView.table") },
          ]}
          value={settings.armyView}
          onChange={(armyView) => setSettings({ armyView })}
        />
        <Txt v="muted">{t(`settings.armyViewHint.${settings.armyView}` as const)}</Txt>

        <SectionTitle title={t("settings.theme")} />
        <Segmented<AppSettings["theme"]>
          options={[
            { value: "parchment", label: t("settings.theme.parchment") },
            { value: "night", label: t("settings.theme.night") },
            { value: "system", label: t("settings.system") },
          ]}
          value={settings.theme}
          onChange={(theme) => setSettings({ theme })}
        />

        <SectionTitle title={t("settings.rules")} />
        {packList("rules")}
        <SectionTitle title={t("settings.armies")} />
        {packList("armies")}
        <Txt v="muted">{t("settings.packsHint")}</Txt>
        <Button label={t("pack.checkUpdates")} icon="refresh" onPress={packs.checkUpdates} />
        {packs.available.length > 0 && <SectionTitle title={t("settings.available")} />}
        {packs.available.map((e) => (
          <Card key={packRef(e)} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {e.name}
              </Txt>
              <Txt v="small" style={{ fontSize: 14 }}>
                {packRef(e)} · {channel(e.channel)} · {Math.round(e.bytes / 1024)} kB
              </Txt>
            </View>
            <Button small variant="ghost" icon="import" label={t("settings.downloadPack")} onPress={() => packs.install(e)} />
          </Card>
        ))}
        {packs.incompatible > 0 && <Txt v="muted">{t("settings.newerApp", { count: packs.incompatible })}</Txt>}
        <Accordion title={t("settings.custom")}>
          <Field value={packText} onChange={setPackText} placeholder={t("settings.customPlaceholder")} multiline />
          <Button label={t("settings.customImport")} disabled={!packText.trim()} onPress={() => packs.importPack(packText, () => setPackText(""))} />
        </Accordion>

        <SectionTitle title={t("settings.backup")} />
        <Card style={{ gap: 10 }}>
          <Txt v="muted">{t("settings.backupHint")}</Txt>
          {app.lastBackup && (
            <Row gap={8} style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
              <Icon name="saved" size={18} color={colors.muted} />
              <Txt v="muted" style={{ flexShrink: 1 }}>{t("settings.backupLast", { date: formatDateTime(app.lastBackup.at) })}</Txt>
            </Row>
          )}
          {backup ? (
            <>
              <TextBox value={backup} />
              <Row>
                <Button label={t("share.copy")} icon="copy" onPress={() => {
                    copyText(backup, app.notify, t);
                    track("backup_saved", { method: "text" });
                    app.markBackedUp();
                  }} style={{ flex: 1 }} />
                <Button label={t("common.close")} onPress={() => setBackup("")} style={{ flex: 1 }} />
              </Row>
            </>
          ) : (
            <>
              <Button label={t("settings.backupSave")} icon="share" variant="primary" disabled={app.armies.length === 0} onPress={saveFile} />
              <Button label={t("settings.backupOpen")} icon="import" onPress={openFile} />
              <Button label={t("settings.backupShow")} icon="copy" variant="ghost" disabled={app.armies.length === 0} onPress={() => setBackup(backupText(app.armies, appVersionLabel()))} />
            </>
          )}
        </Card>

        <SectionTitle title={t("sync.title")} />
        <Card style={{ gap: 10 }}>
          {!app.sync.enabled ? (
            <>
              <Txt v="muted">{t("sync.offHint")}</Txt>
              <Button label={t("sync.connect")} icon="cloud" variant="primary" disabled={connecting} onPress={connectSync} />
              <PrivacyLink label={t("sync.privacy")} />
            </>
          ) : (
            <>
              <Row gap={8} style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
                <Icon name={syncIcon} size={20} color={app.sync.status === "ok" || app.sync.status === "idle" || app.sync.status === "syncing" ? colors.muted : colors.badText} />
                <View style={{ flexShrink: 1, gap: 2 }}>
                  {app.sync.email ? <Txt v="bold">{app.sync.email}</Txt> : null}
                  <Txt v="muted">{syncLine}</Txt>
                </View>
              </Row>
              <Button label={app.sync.status === "auth" ? t("sync.signInAgain") : t("sync.now")} icon="refresh" disabled={app.sync.status === "syncing"} onPress={() => app.sync.syncNow()} />
              <Button label={t("sync.disconnect")} variant="ghost" onPress={() => setDisconnectOpen(true)} />
            </>
          )}
        </Card>

        <Sheet visible={disconnectOpen} onClose={() => setDisconnectOpen(false)} title={t("sync.disconnectTitle")}>
          <Txt v="muted">{t("sync.disconnectHint")}</Txt>
          <Button label={t("sync.disconnectKeep")} onPress={() => disconnectSync(false)} />
          <Button label={t("sync.disconnectDelete")} variant="danger" icon="trash" onPress={() => disconnectSync(true)} />
        </Sheet>

        <Sheet visible={!!openRow} onClose={() => setLangSheet(null)} title={openRow?.title}>
          {openRow?.options.map((o) => (
            <Button
              key={o.value}
              label={o.label}
              icon={openRow.value === o.value ? "check" : undefined}
              variant={openRow.value === o.value ? "primary" : "secondary"}
              onPress={() => {
                openRow.set(o.value);
                setLangSheet(null);
              }}
            />
          ))}
        </Sheet>

        {ANALYTICS_AVAILABLE && (
          <>
            <SectionTitle title={t("analytics.title")} />
            <Card style={{ gap: 10 }}>
              <Txt v="muted">{t("analytics.hint")}</Txt>
              <Segmented<"deny" | "allow">
                options={[
                  { value: "deny", label: t("analytics.deny") },
                  { value: "allow", label: t("analytics.allow") },
                ]}
                value={measuring ? "allow" : "deny"}
                onChange={(v) => choose(v === "allow")}
              />
              {consent && consent.granted === measuring && <Txt v="muted">{t(measuring ? "analytics.allowedAt" : "analytics.deniedAt", { date: formatDateTime(consent.at) })}</Txt>}
              <PrivacyLink label={t("analytics.privacy")} />
            </Card>
          </>
        )}

        <SectionTitle title={t("settings.about")} />
        <Card>
          <Txt>{t("settings.aboutText")}</Txt>
          <Txt v="muted" style={{ marginTop: 6 }}>
            {t("settings.version", { version })}
          </Txt>
          {buildInfo ? (
            <TextBox value={buildInfo} />
          ) : (
            <Button label={t("variant.infoTitle")} icon="copy" variant="ghost" small onPress={() => setBuildInfo(buildInfoText())} />
          )}
          <Txt v="bold" style={{ marginTop: 6 }}>
            Created by Hroch
          </Txt>
        </Card>
      </Body>
    </Screen>
  );
}
