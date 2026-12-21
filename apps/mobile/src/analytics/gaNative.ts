import { getAnalytics, logEvent, resetAnalyticsData, setAnalyticsCollectionEnabled, setConsent, setUserProperties } from "@react-native-firebase/analytics";
import { gaParams, gaUserProperties } from "./ga.ts";
import type { AnalyticsBackend } from "./tracker.ts";

const consent = (analytics_storage: boolean) => ({ analytics_storage, ad_storage: false, ad_user_data: false, ad_personalization: false });

/** Android (a později iOS): Firebase Analytics, projekt podle varianty (variants.ts). */
export function nativeBackend(): AnalyticsBackend {
  const ga = getAnalytics();
  // Nativní volání jsou asynchronní. Řadí se za sebe, aby první události nepředběhly zapnutí sběru
  // a mazání identifikátoru nepředběhlo vypnutí. Chyba jednoho kroku nesmí zastavit další.
  let last: Promise<unknown> = Promise.resolve();
  const next = (fn: () => unknown) => {
    last = last.then(fn).catch(() => {});
  };
  return {
    start() {
      next(() => setConsent(ga, consent(true)));
      next(() => setAnalyticsCollectionEnabled(ga, true));
    },
    // `string` místo výčtu: naše události nejsou mezi předdefinovanými typy knihovny.
    event: (name, params) => next(() => logEvent(ga, name as string, gaParams(params))),
    userProperties: (props) => next(() => setUserProperties(ga, gaUserProperties(props))),
    stop() {
      next(() => setAnalyticsCollectionEnabled(ga, false));
      next(() => setConsent(ga, consent(false)));
      next(() => resetAnalyticsData(ga));
    },
  };
}
