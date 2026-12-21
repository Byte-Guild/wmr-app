# Synchronizace přes Google Disk – nastavení

Volitelná synchronizace armád (Nastavení → Synchronizace) ukládá soubor `armies.json` do skryté složky aplikace
na Google Disku uživatele (scope `drive.appdata`, Google ho řadí mezi necitlivé). Žádný vlastní server:
web používá Google Identity Services (token model), Android `react-native-nitro-google-signin`, Disk se volá
přes REST API v3 (`packages/core/src/drive.ts`). Bez zapnuté synchronizace appka s Googlem nekomunikuje.

## Google Cloud projekt (jednorázově, HrochVeliky)

Projekt „Warmaster Revolution App“ v [Google Cloud Console](https://console.cloud.google.com/):

1. **APIs & Services → Library → Google Drive API → Enable.**
2. **Google Auth Platform → Get started:** název `Warmaster Revolution App (komunitní)`, e-mail podpory,
   Audience **External**, kontaktní e-mail, souhlas s User Data Policy.
3. **Branding:** bez loga (logo by vyžadovalo ověření značky); domovská stránka
   `https://wmr.byte-guild.com/`; privacy policy `https://wmr.byte-guild.com/privacy.html`
   (zdroj `apps/mobile/public/privacy.html`); autorizované domény `byte-guild.com` (ověřená v Search Console)
   a `byte-guild.github.io` (staging); kontaktní e-mail `support@byte-guild.com`.
4. **Audience:** dokud je stav *Testing*, funguje přihlášení jen pro účty v **Test users** (max. 100).
   Pro všechny uživatele přepnout na *In production* (u necitlivého scope bez auditu).
5. **Data Access → Add or remove scopes:** jen `https://www.googleapis.com/auth/drive.appdata`.
6. **Clients:**
   - **Web application:** Authorized JavaScript origins `https://wmr.byte-guild.com`, `https://byte-guild.github.io` a `http://localhost:8081`,
     redirect URIs prázdné. Jeho Client ID je v `apps/mobile/src/config.ts` (`GOOGLE_WEB_CLIENT_ID`) – web ho
     používá přímo, Android jako `webClientId`. Client ID není tajné; client secret appka nepotřebuje.
   - **Android:** balíček `com.byte_guild.wmrapp` + SHA-1 podpisového klíče z EAS (expo.dev → projekt →
     Credentials → Android, nebo `npx eas-cli credentials -p android`). Po nahrání do Google Play přidat
     druhého Android klienta se SHA-1 z Play Console (Setup → App signing). Při změně application ID nový klient. Varianty `com.byte_guild.wmrapp.staging` a `.dev`
     mají každá vlastní klíč, a tedy vlastního Android klienta.

## Jak synchronizace funguje

- Soubor má stejný formát jako záloha do souboru (`wmr-armies-backup` v1) a navíc záznamy o smazání (`deleted`).
- Sync: stáhnout → `mergeArmies` (režim `sync`, armáda po armádě podle `uid`, novější `updatedAt` vyhrává,
  smazání platí, když je novější než poslední úprava) → nahrát, pokud se výsledek liší. Před nahráním se ověří
  `version` souboru; když ho mezitím změnilo jiné zařízení, postup se opakuje.
- Kdy: při spuštění, při návratu do appky, asi 5 s po změně a tlačítkem „Synchronizovat teď“.
- Web: access token platí asi hodinu a bez serveru ho nejde obnovit na pozadí. Pak Nastavení ukáže
  „Přihlásit znovu“ (jedno klepnutí). Android token obnovuje sám.
- Stav u armády v seznamu: mráček s fajfkou = tato verze je na Disku, mráček se šipkou = čeká na nahrání.

## Odstraňování potíží

- **Android `DEVELOPER_ERROR`:** chybí Android klient se správným balíčkem a SHA-1, nebo je v `config.ts`
  Client ID Android klienta místo webového.
- **Web „popup closed“ / nic se nestane:** prohlížeč zablokoval vyskakovací okno, nebo origin není v klientu Web.
- **„Přihlášení vypršelo“ hned po přihlášení:** účet není v Test users (režim Testing).
