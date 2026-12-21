import { useMemo } from "react";
import { Share, Text } from "react-native";
import { armyListText, encodeArmy } from "@wmr/core";
import { track } from "../analytics/index.tsx";
import { armyParams } from "../analytics/events.ts";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { ArmyView } from "../state.tsx";
import { FONTS, RADIUS } from "../theme.ts";
import { Button, Card, Row, SectionTitle, Txt } from "../ui/kit.tsx";

/** Zkopíruje text do schránky (web), v nativní appce poradí dlouhý stisk. */
export async function copyText(text: string, notify: (m: string) => void, t: ReturnType<typeof useSettings>["t"]) {
  const clipboard = (globalThis as { navigator?: { clipboard?: { writeText(t: string): Promise<void> } } }).navigator?.clipboard;
  if (clipboard) {
    try {
      await clipboard.writeText(text);
      notify(t("share.copied"));
      return;
    } catch {
      // spadne na nápovědu níže
    }
  }
  notify(t("share.selectHint"));
}

export function TextBox({ value }: { value: string }) {
  const { colors } = useSettings();
  return (
    <Text selectable style={{ fontFamily: FONTS.body, fontSize: 15, lineHeight: 21, color: colors.text, backgroundColor: colors.subtle, borderRadius: RADIUS, padding: 10 }}>
      {value}
    </Text>
  );
}

/** Sdílení: kód armády k importu a soupiska jako text. */
export function ExportContent({ view }: { view: ArmyView }) {
  const { t } = useSettings();
  const { notify } = useAppData();
  const code = useMemo(() => encodeArmy(view.list), [view.list]);
  const text = useMemo(() => armyListText(view.def, view.list, view.ctx), [view]);
  const shared = (content: "code" | "text", method: "copy" | "share") => track("army_shared", { ...armyParams(view.list), content, method });
  const block = (content: "code" | "text", title: string, hint: string, value: string) => (
    <>
      <SectionTitle title={title} />
      <Card style={{ gap: 10 }}>
        <Txt v="muted">{hint}</Txt>
        <TextBox value={value} />
        <Row>
          <Button label={t("share.copy")} icon="copy" onPress={() => { shared(content, "copy"); copyText(value, notify, t); }} style={{ flex: 1 }} />
          <Button label={t("share.share")} icon="share" onPress={() => { shared(content, "share"); Share.share({ message: value }).catch(() => {}); }} style={{ flex: 1 }} />
        </Row>
      </Card>
    </>
  );
  return (
    <>
      {block("code", t("share.code"), t("share.codeHint"), code)}
      {block("text", t("share.text"), t("share.textHint"), text)}
    </>
  );
}
