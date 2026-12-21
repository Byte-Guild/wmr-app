import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { armyPoints, armyStamp, localizePack, mergeArmies, nowTimestamp, packContext, parseBackup, resolveArmy, validateArmy } from "@wmr/core";
import type { ArmyList, ArmyState, Issue, PackExtras, ResolvedArmy, Tombstone } from "@wmr/core";
import type { ArmyDefinition, DataPack } from "@wmr/data";
import { track } from "./analytics/index.tsx";
import { armyChanges, armyParams } from "./analytics/events.ts";
import { useDataPacks } from "./hooks/useDataPacks.ts";
import type { DataPacks } from "./hooks/useDataPacks.ts";
import type { MessageKey } from "./i18n/en.ts";
import type { Params } from "./i18n/translate.ts";
import { useSettings } from "./settings.tsx";
import { useDriveSync } from "./sync/useDriveSync.ts";
import type { DriveSync } from "./sync/useDriveSync.ts";
import { armyState, loadArmies, loadBackupRecord, loadDeleted, newId, newUid, saveArmies, saveBackupRecord, saveDeleted } from "./storage.ts";
import type { BackupRecord, SavedArmy } from "./storage.ts";

/**
 * Sdílený stav appky: uložené armády (ukládají se automaticky při každé změně), datové balíčky
 * a krátká hlášení (toast). Herní logika zůstává v @wmr/core.
 */
export interface AppData {
  armies: SavedArmy[];
  loaded: boolean;
  packs: DataPacks;
  /** Přidá armádu a vrátí její id. */
  create: (list: ArmyList) => string;
  /** Změní armádu a nastaví datum úpravy. */
  update: (id: string, patch: Partial<ArmyList> | ((l: ArmyList) => Partial<ArmyList>)) => void;
  remove: (id: string) => void;
  duplicate: (id: string, name: string) => string | undefined;
  /**
   * Import souboru zálohy nebo kódů WMR2: sloučí armády podle uid (nic nemaže).
   * Neplatný soubor vyhodí chybu (BackupError z @wmr/core).
   */
  importText: (text: string) => ImportResult;
  /** Poslední záloha do souboru (nebo null). */
  lastBackup: BackupRecord | null;
  /** Zapamatuje si, že se teď všechny armády zálohovaly. */
  markBackedUp: () => void;
  /** Je armáda v poslední záloze ve své současné verzi? */
  isBackedUp: (a: SavedArmy) => boolean;
  /** Volitelná synchronizace přes Google Disk. */
  sync: DriveSync;
  /** Je současná verze armády na Google Disku? */
  isSynced: (a: SavedArmy) => boolean;
  toast: string;
  notify: (msg: string) => void;
}

export interface ImportResult {
  /** Nově přidané armády. */
  added: number;
  /** Armády nahrazené novější verzí ze zálohy. */
  updated: number;
  /** Armády, které tu už byly ve stejné nebo novější verzi. */
  unchanged: number;
  /** Chybné záznamy, které se přeskočily. */
  invalid: number;
}

const Ctx = createContext<AppData | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { t, settings } = useSettings();
  const [armies, setArmies] = useState<SavedArmy[]>([]);
  const deletedRef = useRef<Tombstone[]>([]);
  const [lastBackup, setLastBackup] = useState<BackupRecord | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3500);
  }, []);
  const rawPacks = useDataPacks(notify, t);
  // Herní data v jazyce zvoleném v Nastavení (zvlášť pravidla a armády); id se nemění, takže uložené armády platí dál.
  const { rulesLanguage, armiesLanguage } = settings;
  const localized = useMemo(() => {
    const loc = (p: DataPack) => localizePack(p, p.type === "rules" ? rulesLanguage : armiesLanguage);
    return {
      installed: rawPacks.installed.map(loc),
      active: { rules: localizePack(rawPacks.active.rules, rulesLanguage), armies: localizePack(rawPacks.active.armies, armiesLanguage) },
    };
  }, [rawPacks.installed, rawPacks.active, rulesLanguage, armiesLanguage]);
  const packs: DataPacks = { ...rawPacks, ...localized };

  useEffect(() => {
    Promise.all([loadArmies(), loadDeleted(), loadBackupRecord()]).then(([a, d, b]) => {
      deletedRef.current = d;
      setLastBackup(b);
      setArmies(a);
      setLoaded(true);
    });
  }, []);

  // Každá změna se hned uloží (bez tlačítka Uložit).
  const commit = useCallback((fn: (a: SavedArmy[]) => SavedArmy[]) => {
    setArmies((prev) => {
      const next = fn(prev);
      saveArmies(next).catch(() => {});
      return next;
    });
  }, []);

  const add = useCallback(
    (list: ArmyList, method: "new" | "copy") => {
      const id = newId();
      commit((a) => [{ id, uid: newUid(), list }, ...a]);
      track("army_created", { ...armyParams(list), method });
      return id;
    },
    [commit],
  );
  const create = useCallback((list: ArmyList) => add(list, "new"), [add]);
  const armiesRef = useRef(armies);
  armiesRef.current = armies;
  const update = useCallback(
    (id: string, patch: Partial<ArmyList> | ((l: ArmyList) => Partial<ArmyList>)) => {
      const patched = (l: ArmyList): ArmyList => ({ ...l, ...(typeof patch === "function" ? patch(l) : patch), updatedAt: nowTimestamp() });
      const before = armiesRef.current.find((x) => x.id === id);
      if (before) for (const e of armyChanges(before.list, patched(before.list))) track(e.name, e.params);
      commit((a) => a.map((x) => (x.id === id ? { ...x, list: patched(x.list) } : x)));
    },
    [commit],
  );
  const remove = useCallback(
    (id: string) => {
      const target = armiesRef.current.find((x) => x.id === id);
      if (target) track("army_deleted", armyParams(target.list));
      commit((a) => {
        const gone = a.find((x) => x.id === id);
        if (gone) {
          // Záznam o smazání, aby budoucí synchronizace smazala armádu i v ostatních zařízeních.
          deletedRef.current = [...deletedRef.current.filter((d) => d.uid !== gone.uid), { uid: gone.uid, deletedAt: nowTimestamp() }];
          saveDeleted(deletedRef.current).catch(() => {});
        }
        return a.filter((x) => x.id !== id);
      });
    },
    [commit],
  );
  const duplicate = useCallback(
    (id: string, name: string) => {
      const src = armiesRef.current.find((x) => x.id === id);
      if (!src) return undefined;
      const { importedAt: _i, updatedAt: _u, ...rest } = src.list;
      return add({ ...rest, name, createdAt: nowTimestamp() }, "copy");
    },
    [add],
  );
  const importText = useCallback(
    (text: string) => {
      const parsed = parseBackup(text, newUid);
      const current = armiesRef.current;
      const r = mergeArmies(armyState(current, deletedRef.current), parsed, { mode: "import" });
      if (r.localChanged) {
        const ids = new Map(current.map((x) => [x.uid, x.id]));
        const next = r.state.armies.map(({ uid, list }) => ({ id: ids.get(uid) ?? newId(), uid, list }));
        commit(() => next);
        deletedRef.current = r.state.deleted;
        saveDeleted(r.state.deleted).catch(() => {});
      }
      track("army_imported", { method: "import", added: r.added, updated: r.updated, invalid: parsed.errors.length });
      return { added: r.added, updated: r.updated, unchanged: r.unchanged, invalid: parsed.errors.length };
    },
    [commit],
  );

  const markBackedUp = useCallback(() => {
    const record: BackupRecord = { at: nowTimestamp(), armies: Object.fromEntries(armiesRef.current.map((a) => [a.uid, armyStamp(a.list)])) };
    setLastBackup(record);
    saveBackupRecord(record).catch(() => {});
  }, []);
  const isBackedUp = useCallback((a: SavedArmy) => lastBackup?.armies[a.uid] === armyStamp(a.list), [lastBackup]);

  const getState = useCallback(() => armyState(armiesRef.current, deletedRef.current), []);
  const applySync = useCallback(
    (incoming: ArmyState): ArmyState => {
      // Výsledek synchronizace se sloučí s aktuálním stavem, aby se neztratila úprava z doby synchronizace.
      const result = mergeArmies(armyState(armiesRef.current, deletedRef.current), incoming, { mode: "sync" }).state;
      commit((prev) => {
        const r = mergeArmies(armyState(prev, deletedRef.current), incoming, { mode: "sync" });
        if (!r.localChanged) return prev;
        deletedRef.current = r.state.deleted;
        saveDeleted(r.state.deleted).catch(() => {});
        const ids = new Map(prev.map((x) => [x.uid, x.id]));
        return r.state.armies.map(({ uid, list }) => ({ id: ids.get(uid) ?? newId(), uid, list }));
      });
      return result;
    },
    [commit],
  );
  const sync = useDriveSync({ loaded, changeKey: armies, getState, apply: applySync, newUid });
  useEffect(() => {
    // Offline není chyba; měří se jen to, co uživatel musí řešit.
    if (sync.status === "error" || sync.status === "auth" || sync.status === "newer") track("sync_failed", { reason: sync.status });
  }, [sync.status]);
  const { isSynced: syncedStamp } = sync;
  const isSynced = useCallback((a: SavedArmy) => syncedStamp(a.uid, armyStamp(a.list)), [syncedStamp]);

  const value = useMemo<AppData>(
    () => ({ armies, loaded, packs, create, update, remove, duplicate, importText, lastBackup, markBackedUp, isBackedUp, sync, isSynced, toast, notify }),
    [armies, loaded, packs, create, update, remove, duplicate, importText, lastBackup, markBackedUp, isBackedUp, sync, isSynced, toast, notify],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/**
 * Spustí import (text nebo soubor) a ohlásí výsledek. Vrací true, když se něco naimportovalo
 * nebo záloha byla platná (i když už bylo vše aktuální).
 */
export function runImport(app: AppData, t: (key: MessageKey, params?: Params) => string, text: string): boolean {
  let r: ImportResult;
  try {
    r = app.importText(text);
  } catch {
    app.notify(t("import.badFile"));
    return false;
  }
  const parts = [
    r.added ? t("import.result", { count: r.added }) : "",
    r.updated ? t("import.updated", { count: r.updated }) : "",
    r.unchanged ? t("import.unchanged", { count: r.unchanged }) : "",
    r.invalid ? t("import.invalid", { count: r.invalid }) : "",
  ].filter(Boolean);
  app.notify(parts.length ? parts.join(" ") : t("import.nothing"));
  return r.added + r.updated + r.unchanged > 0;
}

export function useAppData(): AppData {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppData outside AppDataProvider");
  return v;
}

/** Vše, co obrazovky potřebují k jedné armádě: balíčky, definice armády, body a chyby. */
export interface ArmyView {
  list: ArmyList;
  resolved: ResolvedArmy;
  def: ArmyDefinition;
  ctx: PackExtras;
  points: number;
  issues: Issue[];
}

export function armyView(list: ArmyList, packs: Pick<DataPacks, "installed" | "active">): ArmyView {
  const resolved = resolveArmy(list, packs.installed, packs.active);
  const def = resolved.def ?? resolved.armies.armies[0]!;
  const ctx = packContext(resolved.rules, resolved.armies);
  return { list, resolved, def, ctx, points: armyPoints(def, list, ctx), issues: validateArmy(def, list, ctx) };
}

export function useArmyView(list: ArmyList | undefined): ArmyView | undefined {
  const { packs } = useAppData();
  return useMemo(() => (list ? armyView(list, packs) : undefined), [list, packs.installed, packs.active]);
}
