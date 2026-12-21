import { Linking } from "react-native";
import { useConsent } from "../analytics/index.tsx";
import { PRIVACY_URL } from "../config.ts";
import { useSettings } from "../settings.tsx";
import { Button, Card, Row, Txt } from "./kit.tsx";

export function PrivacyLink({ label }: { label: string }) {
  return (
    <Txt v="muted" accessibilityRole="link" style={{ fontSize: 13, textDecorationLine: "underline" }} onPress={() => Linking.openURL(PRIVACY_URL)}>
      {label}
    </Txt>
  );
}

/** Dotaz na souhlas s měřením. Nic neblokuje; obě volby jsou schválně stejně výrazné. */
export function ConsentCard() {
  const { t } = useSettings();
  const { ask, choose } = useConsent();
  if (!ask) return null;
  return (
    <Card style={{ gap: 10 }}>
      <Txt v="bold" style={{ fontSize: 17 }}>
        {t("analytics.askTitle")}
      </Txt>
      <Txt>{t("analytics.askText")}</Txt>
      <Row style={{ flexWrap: "nowrap" }}>
        <Button label={t("analytics.deny")} onPress={() => choose(false)} style={{ flex: 1 }} />
        <Button label={t("analytics.allow")} onPress={() => choose(true)} style={{ flex: 1 }} />
      </Row>
      <PrivacyLink label={t("analytics.privacy")} />
    </Card>
  );
}
