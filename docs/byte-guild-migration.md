# Převod pod Byte Guild (GitHub + Expo)

Postup přesunu repozitáře `HrochVeliky/wmr-app` do GitHub organizace [Byte-Guild](https://github.com/Byte-Guild)
a Expo projektu do Expo organizace `byte-guild`. Kroky v nastavení dělá vlastník v UI (z Claude sandboxu
nastavení repozitáře nejde měnit). Pořadí je důležité: PR se změnou adres se merguje **až po převodu**.

Nové adresy:

| Co | Dřív | Nově |
|---|---|---|
| Repozitář | github.com/HrochVeliky/wmr-app | github.com/Byte-Guild/wmr-app (stará adresa přesměrovává) |
| Webová appka | hrochveliky.github.io/wmr-app/ | byte-guild.github.io/wmr-app/ (stará **nepřesměrovává**) |
| Index dat | hrochveliky.github.io/wmr-app/data/index.json | byte-guild.github.io/wmr-app/data/index.json |
| Privacy policy | hrochveliky.github.io/wmr-app/privacy.html | byte-guild.github.io/wmr-app/privacy.html |
| Expo owner | copy-and-paste-masters | byte-guild |
| Application ID | io.github.hrochveliky.wmrapp | com.byte_guild.wmrapp (Android, pomlčka tam nesmí být); iOS bundle ID com.byte-guild.wmrapp (podtržítko tam nesmí být) |

## 0. Před převodem

1. **Zálohuj armády z webové verze.** Web ukládá armády v prohlížeči podle domény; na nové adrese
   bude prázdný. V appce na webu: Nastavení → Záloha a přenos → uložit do souboru (nebo zapnout
   synchronizaci s Google Diskem a po převodu se na nové adrese přihlásit).
2. Pokud se mění application ID, totéž platí pro testovací APK v telefonu: nové APK se nainstaluje
   jako jiná appka. Před instalací armády zálohuj nebo synchronizuj.
3. Zkontroluj, že ve Byte-Guild jsi **Owner** a že máš v organizaci zapnuté 2FA
   (Byte-Guild → Settings → Authentication security → Require two-factor authentication).

## 1. Převod repozitáře na GitHubu

1. github.com/HrochVeliky/wmr-app → **Settings → General → Danger Zone → Transfer**.
2. *New owner* = `Byte-Guild`, název ponech `wmr-app`, potvrď napsáním `HrochVeliky/wmr-app`.
3. Po převodu **nikdy nezakládej nový repozitář `HrochVeliky/wmr-app`** – zrušil by přesměrování starých odkazů.

Co se přenese samo: kód, issues, PR, hvězdičky, Actions secrets (`EXPO_TOKEN`), webhooky, deploy keys.
GitHub Pages se nepřesměrují.

## 2. Kontrola po převodu (Byte-Guild/wmr-app → Settings)

1. **Rules → Rulesets:** „Protect main" musí být *Active*. Kdyby chyběl, importuj znovu `docs/main-ruleset.json`
   (viz `docs/repository-settings.md`).
2. **Pages:** *Source* = **GitHub Actions**. Pak **Actions → Publish web app and data packs → Run workflow**
   (na `main`) a ověř, že funguje https://byte-guild.github.io/wmr-app/ a `/data/index.json`.
   Pokud běh selže na prostředí `github-pages`, zkontroluj **Environments → github-pages → Deployment branches** (`main`).
3. **Secrets and variables → Actions:** musí tam být `EXPO_TOKEN`. (Po přejmenování Expo organizace v kroku 4
   zůstane robot i jeho token platný; jen kdybys dělal nový robot, token tu vyměň.)
4. **Actions → General:** povolené akce a *Workflow permissions* jako dřív (organizace může mít přísnější výchozí
   nastavení: Byte-Guild → Settings → Actions → General → povolit všechny akce, nebo aspoň akce GitHubu a ověřené).
5. **Codespaces secret `EXPO_TOKEN`:** github.com → (tvůj profil) Settings → Codespaces → `EXPO_TOKEN` → Update →
   *Repository access* obsahuje `Byte-Guild/wmr-app` (přidej, pokud chybí). Codespaces repozitářů organizace
   na GitHub Free platí ten, kdo je zakládá, tedy dál z tvé osobní kvóty.
6. **Lokální klony a Codespace:** `git remote set-url origin https://github.com/Byte-Guild/wmr-app.git`
   (staré URL by fungovalo přes přesměrování, ale je lepší ho změnit).
7. **Claude:** nainstaluj Claude GitHub App i na organizaci Byte-Guild
   (https://github.com/apps/claude/installations/select_target → Byte-Guild → repozitář wmr-app) a v nastavení
   projektu v Claude vyměň repozitář za `Byte-Guild/wmr-app`. Bez toho Claude na repozitář nedosáhne.

## 3. Google Cloud (synchronizace s Diskem)

V projektu „Warmaster Revolution App" v Google Cloud Console, **Google Auth Platform**:

1. **Branding:** domovská stránka `https://byte-guild.github.io/wmr-app/`, privacy policy
   `https://byte-guild.github.io/wmr-app/privacy.html`, autorizovaná doména `byte-guild.github.io`
   (starou `hrochveliky.github.io` můžeš po přechodu odebrat).
2. **Clients → Web client:** do *Authorized JavaScript origins* přidej `https://byte-guild.github.io`.
3. **Clients → Android:** při změně application ID vytvoř nového Android klienta s balíčkem
   `com.byte_guild.wmrapp` a SHA-1 nového podpisového klíče (krok 5). Starého klienta pak smaž.
4. Web Client ID v `apps/mobile/src/config.ts` se nemění.

## 4. Expo (expo.dev)

Doporučeno **přejmenovat** organizaci `copy-and-paste-masters` na `byte-guild` (pokud ji nepoužíváš na nic jiného):
projekt, jeho ID, robot `codespace`, token i uložené podpisové klíče zůstanou.

1. expo.dev → přepni na `copy-and-paste-masters` → **Settings → Organization settings → Rename account** → `byte-guild`.
   (Přejmenovat jde jen omezeněkrát, název volit pečlivě. Kdyby `byte-guild` bylo obsazené, napiš Claudovi
   jiný název – musí se shodovat s `owner` v `apps/mobile/app.json`.)
2. Volitelně v **Settings → General** nastav zobrazované jméno „Byte Guild".
3. Alternativa (pokud chceš `copy-and-paste-masters` zachovat): založ novou organizaci `byte-guild` a v projektu
   **Project settings → Advanced → Transfer project** ho přesuň. Pak v nové organizaci vytvoř robota
   (Settings → Access tokens → Add robot, role Developer), vytvoř token a vlož ho do Actions secretu i Codespaces
   secretu `EXPO_TOKEN`. Zkontroluj v projektu **Credentials**, že Android keystore přešel s projektem.

## 5. Merge PR a nové buildy

1. Merguj PR se změnou adres (spustí publikaci webu a dat na byte-guild.github.io).
2. Ověř web na nové adrese a obnov armády ze zálohy z kroku 0.
3. Nový build APK (Actions → EAS build, nebo v Codespace `npx eas-cli build -p android --profile preview` v `apps/mobile`).
   **Při změně application ID musí být první build interaktivní** (v Codespace bez `--non-interactive`), aby EAS
   vytvořil nový keystore. Pak `npx eas-cli credentials -p android` → SHA-1 → Android OAuth klient (krok 3).
4. Staré APK v telefonu po přechodu odinstaluj (po převodu už nestáhne aktualizace dat; zabudovaná data fungují dál).

## Stará adresa hrochveliky.github.io/wmr-app

Appka zatím nikde veřejně není, takže starou adresu nepotřebuje nikdo kromě testovacích instalací. Žádná
přechodná kompatibilita proto není nutná. Volitelně lze ve tvém osobním účtu založit repozitář
`HrochVeliky/hrochveliky.github.io` se stránkou `wmr-app/index.html`, která přesměruje na novou adresu
(pro lidi se starým odkazem; appce samotné to nepomůže).
