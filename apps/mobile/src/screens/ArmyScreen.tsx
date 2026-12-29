import { useState } from "react";
import { View } from "react-native";
import { AUTO_NAME_MARK, packRef } from "@wmr/core";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData, useArmyView } from "../state.tsx";
import { SyncIcon } from "../ui/SyncIcon.tsx";
import { CardsView } from "../army/CardsView.tsx";
import { ArmyDetails } from "../army/Details.tsx";
import { ExportContent } from "../army/Export.tsx";
import { ModesView } from "../army/ModesView.tsx";
import { PackNotice } from "../army/PackNotice.tsx";
import { Summary } from "../army/shared.tsx";
import type { Update } from "../army/shared.tsx";
import { TableView } from "../army/TableView.tsx";
import { ArmyEmblem } from "../ui/ArmyEmblem.tsx";
import { Body, Button, Field, IconButton, Pill, Row, Screen, Sheet, TopBar, Txt } from "../ui/kit.tsx";
import { SIZES } from "../util.ts";

/**
 * Detail armády: sestava a přehled pro hru v jednom pohledu (vzhled podle nastavení: karty, Hra / Úpravy, tabulka)
 * a nabídka ⋮ (přejmenovat, velikost, export a sdílení, duplikovat, smazat).
 */
export function ArmyScreen({ id }: { id: string }) {
  const { t, colors, settings } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const saved = app.armies.find((a) => a.id === id);
  const view = useArmyView(saved?.list);
  const [menu, setMenu] = useState<"none" | "menu" | "rename" | "size" | "export" | "details" | "delete">("none");
  const [name, setName] = useState("");
  const [customSize, setCustomSize] = useState("");

  if (!saved || !view) {
    return (
      <Screen>
        <TopBar title="" />
        <Body>{app.loaded ? <Txt v="muted">{t("armies.noMatch")}</Txt> : null}</Body>
      </Screen>
    );
  }
  const l = saved.list;
  const close = () => setMenu("none");
  const update: Update = (patch) => app.update(id, patch);
  const header = (right?: React.ReactNode) => (
    <>
      <PackNotice view={view} onMoveToActive={() => update({ rules: packRef(app.packs.active.rules), armies: packRef(app.packs.active.armies) })} />
      <Summary view={view} right={right} />
    </>
  );

  return (
    <Screen>
      <TopBar
        icon={<ArmyEmblem emblem={view.def.emblem} name={view.def.name} size={40} />}
        title={l.name}
        subtitle={t("army.subtitle", { army: view.def.name, size: l.size })}
        right={
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <SyncIcon army={saved} color={colors.onBar} />
            <IconButton icon="more" label={t("common.more")} onPress={() => setMenu("menu")} color={colors.onBar} />
          </View>
        }
      />
      {settings.armyView === "modes" ? (
        <ModesView id={id} view={view} update={update} header={header} />
      ) : settings.armyView === "table" ? (
        <TableView id={id} view={view} update={update} header={header()} />
      ) : (
        <CardsView id={id} view={view} update={update} header={header()} />
      )}

      <Sheet visible={menu === "menu"} onClose={close} title={l.name}>
        <Button
          label={t("army.rename")}
          onPress={() => {
            setName(l.name);
            setMenu("rename");
          }}
        />
        <Button
          label={t("army.changeSize")}
          onPress={() => {
            setCustomSize(SIZES.includes(l.size) ? "" : String(l.size));
            setMenu("size");
          }}
        />
        <Button label={t("army.export")} icon="share" onPress={() => setMenu("export")} />
        <Button label={t("details.title")} icon="book" onPress={() => setMenu("details")} />
        <Button
          label={t("armies.duplicate")}
          icon="copy"
          onPress={() => {
            const copy = t("armies.copyName", { name: l.name });
            const newId = app.duplicate(id, copy);
            app.notify(t("armies.duplicated", { name: copy }));
            close();
            if (newId) nav.replace({ name: "army", id: newId });
          }}
        />
        <Button label={t("common.delete")} icon="trash" variant="danger" onPress={() => setMenu("delete")} />
      </Sheet>

      <Sheet visible={menu === "rename"} onClose={close} title={t("army.rename")} hasInput>
        <Field value={name} onChange={setName} label={t("new.name")} autoFocus selectOnFocus={l.name.startsWith(AUTO_NAME_MARK)} />
        <Button
          label={t("common.close")}
          variant="primary"
          onPress={() => {
            if (name.trim()) app.update(id, { name: name.trim() });
            close();
          }}
        />
      </Sheet>

      <Sheet visible={menu === "size"} onClose={close} title={t("army.changeSize")} hasInput>
        <Row>
          {SIZES.map((s) => (
            <Pill
              key={s}
              label={String(s)}
              active={l.size === s}
              onPress={() => {
                app.update(id, { size: s });
                close();
              }}
            />
          ))}
        </Row>
        <Field value={customSize} onChange={(v) => setCustomSize(v.replace(/[^0-9]/g, ""))} placeholder={t("new.other")} numeric />
        <Button
          label={t("common.close")}
          variant="primary"
          onPress={() => {
            const n = Number.parseInt(customSize, 10);
            if (Number.isFinite(n) && n > 0) app.update(id, { size: n });
            close();
          }}
        />
      </Sheet>

      <Sheet visible={menu === "export"} onClose={close} title={t("army.export")}>
        <ExportContent view={view} />
      </Sheet>

      <Sheet visible={menu === "details"} onClose={close} title={t("details.title")}>
        <ArmyDetails saved={saved} view={view} />
      </Sheet>

      <Sheet visible={menu === "delete"} onClose={close}>
        <Txt>{t("armies.deleteConfirm", { name: l.name })}</Txt>
        <Row>
          <Button label={t("common.cancel")} onPress={close} style={{ flex: 1 }} />
          <Button
            label={t("common.delete")}
            variant="danger"
            style={{ flex: 1 }}
            onPress={() => {
              close();
              app.notify(t("armies.deleted", { name: l.name }));
              nav.back();
              app.remove(id);
            }}
          />
        </Row>
      </Sheet>
    </Screen>
  );
}
