import { useCallback, useEffect, useState } from "react";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack, PackIndexEntry } from "@wmr/data";
import { packRef } from "@wmr/core";
import type { ActivePacks } from "@wmr/core";
import { track } from "../analytics/index.tsx";
import { safePack } from "../analytics/events.ts";
import type { MessageKey } from "../i18n/en.ts";
import type { Params } from "../i18n/translate.ts";
import { packManager } from "../packs.ts";
import { errText } from "../util.ts";

type T = (key: MessageKey, params?: Params) => string;

// Stav nainstalovaných a dostupných datových balíčků (pravidla i armády) a akce nad nimi.
// Každá akce hlásí průběh a výsledek přes notify.
export function useDataPacks(notify: (status: string) => void, t: T) {
  const [installed, setInstalled] = useState<DataPack[]>([BUNDLED_RULES, BUNDLED_ARMIES]);
  const [active, setActive] = useState<ActivePacks>({ rules: BUNDLED_RULES, armies: BUNDLED_ARMIES });
  const [available, setAvailable] = useState<PackIndexEntry[]>([]);
  const [incompatible, setIncompatible] = useState(0);

  const refresh = useCallback(async () => {
    setInstalled(await packManager.installed());
    setActive(await packManager.getActive());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const run = async (progress: string, fn: () => Promise<void>) => {
    notify(progress);
    try {
      await fn();
    } catch (e) {
      notify(t("status.failed", { action: progress.replace(/…$/, ""), error: errText(e) }));
    }
  };

  const checkUpdates = () =>
    run(t("status.checking"), async () => {
      const r = await packManager.checkForUpdates();
      track("packs_checked", { available: r.available.length });
      setAvailable(r.available);
      setIncompatible(r.incompatible.length);
      notify(r.available.length ? t("status.available", { count: r.available.length }) : t("status.upToDate"));
    });

  const install = (e: PackIndexEntry) =>
    run(t("status.installing", { ref: packRef(e) }), async () => {
      await packManager.install(e);
      track("pack_installed", { pack: safePack(packRef(e)) });
      setAvailable((a) => a.filter((x) => packRef(x) !== packRef(e)));
      await refresh();
      notify(t("status.installed", { ref: packRef(e) }));
    });

  const activate = (p: DataPack) =>
    run(t("status.switching", { ref: packRef(p) }), async () => {
      await packManager.activate(packRef(p));
      track("pack_activated", { pack: safePack(packRef(p)) });
      await refresh();
      notify(t("status.active", { ref: packRef(p) }));
    });

  const remove = (p: DataPack) =>
    run(t("status.removing", { ref: packRef(p) }), async () => {
      await packManager.remove(packRef(p));
      await refresh();
      notify(t("status.removed", { ref: packRef(p) }));
    });

  // onImported se zavolá jen po úspěšném importu.
  const importPack = (json: string, onImported?: () => void) =>
    run(t("status.importingPack"), async () => {
      const p = await packManager.importPack(json);
      track("pack_installed", { pack: safePack(packRef(p)) });
      onImported?.();
      await refresh();
      notify(t("status.importedPack", { ref: packRef(p) }));
    });

  return { installed, active, available, incompatible, checkUpdates, install, activate, remove, importPack };
}

export type DataPacks = ReturnType<typeof useDataPacks>;
