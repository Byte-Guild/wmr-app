import { useEffect, useRef } from "react";
import { packRef } from "@wmr/core";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
// Jednotlivé řezy zvlášť, aby se do appky nebalily všechny varianty písma.
import { Cinzel_600SemiBold } from "@expo-google-fonts/cinzel/600SemiBold";
import { Cinzel_700Bold } from "@expo-google-fonts/cinzel/700Bold";
import { AlegreyaSans_400Regular } from "@expo-google-fonts/alegreya-sans/400Regular";
import { AlegreyaSans_500Medium } from "@expo-google-fonts/alegreya-sans/500Medium";
import { AlegreyaSans_700Bold } from "@expo-google-fonts/alegreya-sans/700Bold";
import { ConsentProvider, setUserProperties, track, useConsent } from "./analytics/index.tsx";
import { armiesBucket, armyLeft, screenParams } from "./analytics/events.ts";
import type { ArmySnapshot } from "./analytics/events.ts";
import { NavProvider, useNav } from "./nav.tsx";
import { SettingsProvider, useSettings } from "./settings.tsx";
import { AppDataProvider, armyView, useAppData } from "./state.tsx";
import { AddUnitScreen } from "./screens/AddUnitScreen.tsx";
import { ArmiesScreen } from "./screens/ArmiesScreen.tsx";
import { ArmyScreen } from "./screens/ArmyScreen.tsx";
import { LibraryArmyScreen, LibraryScreen } from "./screens/LibraryScreen.tsx";
import { NewArmyScreen } from "./screens/NewArmyScreen.tsx";
import { SettingsScreen } from "./screens/SettingsScreen.tsx";
import { GameOverviewScreen, GameScreen, GameTableScreen } from "./screens/GameScreen.tsx";

// Úvodní obrazovka zůstane, dokud nejsou načtená písma (skryje ji Root), aby mezi ní a appkou nic neprobliklo.
SplashScreen.preventAutoHideAsync().catch(() => {});

/** Armáda, kterou uživatel právě upravuje (detail nebo přidávání jednotek), jinak null. */
function editedArmy(route: ReturnType<typeof useNav>["route"]): string | null {
  return route.name === "army" || route.name === "addUnit" ? route.id : null;
}

/** Měření: otevřené obrazovky, výsledek úprav armády a nastavení uživatele. */
function useMeasuring() {
  const { route } = useNav();
  const app = useAppData();
  const { settings, lang } = useSettings();
  const { measuring } = useConsent();
  const rules = packRef(app.packs.active.rules);
  const armies = packRef(app.packs.active.armies);

  // Aktuální obrazovka se pošle i hned po udělení souhlasu.
  useEffect(() => {
    track("screen_view", screenParams(route, { rules, armies }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route, measuring]);

  // Stav armády při otevření a při odchodu (detail ↔ přidání jednotky je pořád jedna úprava).
  const army = editedArmy(route);
  const appRef = useRef(app);
  appRef.current = app;
  useEffect(() => {
    if (army === null || !app.loaded) return;
    const snapshot = (): ArmySnapshot | null => {
      const saved = appRef.current.armies.find((a) => a.id === army);
      return saved ? armyView(saved.list, appRef.current.packs) : null;
    };
    const opened = snapshot();
    return () => {
      const left = snapshot();
      if (opened && left) for (const e of armyLeft(opened, left)) track(e.name, e.params);
    };
  }, [army, app.loaded]);

  useEffect(() => {
    if (!app.loaded) return;
    setUserProperties({
      app_language: lang,
      rules_language: settings.rulesLanguage,
      armies_language: settings.armiesLanguage,
      theme: settings.theme,
      army_view: settings.armyView,
      army_order: settings.armyOrder,
      sync: app.sync.enabled ? "on" : "off",
      armies_count: armiesBucket(app.armies.length),
    });
  }, [app.loaded, app.armies.length, app.sync.enabled, settings, lang]);
}

function Router() {
  useMeasuring();
  const { route } = useNav();
  const { flush } = useAppData().sync;
  // Odchod z armády (zpět do seznamu, jiná záložka, jiná armáda): neodeslané změny poslat na
  // Disk hned, bez čekání na 10 s klidu. Přechod detail ↔ přidání jednotky se nepočítá.
  const army = editedArmy(route);
  const prevArmy = useRef(army);
  useEffect(() => {
    if (prevArmy.current !== null && prevArmy.current !== army) flush();
    prevArmy.current = army;
  }, [army, flush]);
  switch (route.name) {
    case "armies":
      return <ArmiesScreen />;
    case "library":
      return <LibraryScreen />;
    case "game":
      return <GameScreen />;
    case "gameOverview":
      return <GameOverviewScreen />;
    case "gameTable":
      return <GameTableScreen id={route.id} />;
    case "settings":
      return <SettingsScreen />;
    case "newArmy":
      return <NewArmyScreen />;
    case "army":
      return <ArmyScreen id={route.id} />;
    case "addUnit":
      return <AddUnitScreen id={route.id} />;
    case "libraryArmy":
      return <LibraryArmyScreen armyId={route.armyId} />;
  }
}

function Root() {
  const { colors } = useSettings();
  // Písma jsou součástí appky (offline); do jejich načtení zůstává úvodní obrazovka
  // (na webu prázdná plocha v barvě lišty).
  const [fontsLoaded, fontError] = useFonts({ Cinzel_600SemiBold, Cinzel_700Bold, AlegreyaSans_400Regular, AlegreyaSans_500Medium, AlegreyaSans_700Bold });
  const ready = fontsLoaded || !!fontError;
  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.bar }} />;
  return (
    <AppDataProvider>
      <NavProvider>
        <Router />
      </NavProvider>
    </AppDataProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <ConsentProvider>
          <Root />
        </ConsentProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
