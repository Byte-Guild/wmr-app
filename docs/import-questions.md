# Import všech armád – otevřené otázky (3. kolo)

Data verze 2.26: 25 armád, Regiments of Renown a magické předměty. Všechna čísla stran jsou **tištěná** (strana PDF − 1). Tabulky Army Selector jsou čtené strojově z PDF (`tools/import/`), proto je dobré je při revizi namátkově porovnat s knihou.

## Co je hotovo

- Shrnutí všech speciálních pravidel vlastními slovy + číslo z tabulky, volitelný název a tištěná strana. Pravidla pro hru (např. infiltrace) i armádní pravidla (Undead, pravidla Beastmanů v lese…) jsou v datech a appka je ukazuje v náhledu pro hru; při sestavování armády se nehlídají.
- Regiments of Renown se vynucují kompletně: max. 1 na 1000 b., Allies Table ověřená opticky na všech 600 buňkách, vzájemné zákazy mezi regimenty, náhrada jiné jednotky. Každý regiment zabírá jeden slot nejdražší omezené jednotky armády (u Dwarfs Rangers). Birdmen of Catrazza zabírají jednu omezenou létající jednotku o 3 stojanech (velikost podle sloupce Unit size, létání podle special rules; každá armáda, která je smí najmout, má právě jednu takovou jednotku: Araby Magic Carpets, Bretonnia Pegasus Knights, Dogs of War vlastní Birdmen, High Elves Giant Eagles, Nippon Tengu, Norse Valkyries).
- **Magické předměty** (obecné, pravidla str. 77–78, 18 kusů): standardy, zbraně a zařízení, ceny, stupně superior/major/minor podle jednotky, podmínky nositele (General / Wizard / Runesmith, Hits, Armour, Attacks). Statistiky, na které se předmět odvolává, jsou vždy výchozí nemodifikované hodnoty (bez bonusu za zteč); u Attacks se bere první číslo (boj zblízka). Obecné předměty: nositel smí mít jen jeden a každý předmět smí být v armádě jen jednou; Orb of Majesty a Sceptre of Sovereignty ne pro Dark a High Elves. Armádní předměty se řídí jen vlastními pravidly. Magické předměty nesmí mít monstra, válečné stroje ani **létající jednotky** (úvod kapitoly Magic Items; příznak `flying` je odvozený ze special rules) a jednotky, kterým to zakazuje armádní kniha (`noItems`): Daemon Swarm, Nippon Oni, Komainu a Tengu, Norse Ulfwerener, Ogre Gnoblars, Skaven Rat Swarms, Vampire Counts Dire Wolves a Ethereal Host, Wood Elf Treeman Ancient a Branchwraith. Postavy smějí předměty nést vždy, i na létajícím mountu.
- Armádní pravidla dovolují Tzarině, Sorcerer Lordovi a Daemon Overlordovi s Wizard Powers nést předměty omezené na Wizardy (zároveň si drží předměty pro Generála). Slann, Grey Seer a Vampire Lord jsou Wizardi. Dwarf Runesmith i Nippon Shugenja (role `antimagic`) smějí nést předměty pro „Wizard or Runesmith“ (Staff of Spellbinding, Scroll of Dispelling), ne předměty jen pro Wizardy.
- Regiments of Renown (str. 84): hired units ani heroes nesmějí nést magické předměty; appka je u nich nenabízí a share kód je u regimentu nepřipouští. Pravidla z 84. strany („For hire“, „Led by the Hero“ s +1 útokem jednoho stojanu mimo profil, „Independent and Exclusive“) jsou v náhledu pro hru, jakmile je nějaký regiment najatý.
- Obecné předměty jsou v balíčku pravidel (`packs/rules/items.json`), **armádně specifické** v souboru armády (`items`). Prefix `item-` mají obě skupiny; armádní jsou dnes jen vylepšení postav: Dwarf Anvil a Oathstone, Kislev Tzarina, Chaos Dwarf Sorcerer Lord, Nippon Shrine, Daemonic Wings, Favour of the Gods a Wizard Powers.
- **Kouzla** (Armies 2.26): každá armáda s čaroději má v souboru armády `spells` (id `spell-`, hodnota seslání, dosah v cm nebo `null` pro „N/A“, shrnutí vlastními slovy, tištěná strana); 23 armád po 4 kouzlech, Dwarfs a Nippon kouzla nemají (mají jen antimagii). Obecná pravidla sesílání ze základní knihy (str. 76, postavy jako cíl str. 60) jsou v balíčku pravidel `packs/rules/magic.json`. Zatím se zobrazují jen v Knihovně (záložka Magie).
- Náhled pro hru ukazuje statistiky jednotek, jejich pravidla, předměty (stupeň, cena, kdo ho nese, strana) a armádní pravidla.
- Formát balíčku má teď schéma 2; starší sestavení appky ho odmítne s hláškou „potřebuje novější appku“ místo pádu.

## A. Rozhodnuté otázky

1. **Jednotky se 4 útoky a Battle Banner / Banner of Fortune** (rozhodnuto 2026-12-07). Kniha: superior = „5 a více útoků“, major = „jen 3 útoky“, minor = „jen 2 útoky“. Platí přesně podle pravidel a výchozích nemodifikovaných útoků (první číslo Attacks, bez bonusu za zteč): jednotky se 4 útoky (např. Chaos Warriors, Samurai, Saurus, Orc Warriors, Ogres, Chaos Knights), s 1 útokem (Wood Elf Waywatchers) a s náhodným počtem útoků (Pump Wagon, D6) tyto dva banery nést nesmějí. Je očekávané, že některé jednotky takové předměty nést nemohou. Pokrývá test „A1“ v `packages/core/test/items.test.ts` pro všechny jednotky všech armád.

Žádné další otevřené otázky teď nejsou.

## B. Poznámky k datům

- Cena předmětů se přičítá k ceně jednotky nebo postavy a appka ukazuje celkovou cenu záznamu.
- Stránka pravidla = tištěná strana, kde pravidlo začíná (většinou stejná jako tabulka, někdy následující).
- Starší uložené armády z testovacího buildu mají staré id (bez prefixů) a po načtení se ohlásí jako „Unknown unit“. Aplikace nebyla vydaná, proto nemigruji.

## C. Dřívější nevyřízené věci (navazují po schválení tohoto PR)

Souhlas/licence od WMRC, D-U-N-S a organizační účet Google Play, Expo účet + `eas init` + první preview APK, test na telefonu přes Expo Go, GitHub Pages / ochrana větve `main`, potvrzení application ID.

## D. Experimentální jednotky a armády (warmaster.info) – balíček `wmr-armies-experimental`

Zdroj: warmaster.info, sekce Experimental Units (Expanded Unit List – Order a Destruction v2.3, Skaven Experimental v2.1,
Tomb Kings Experimental Rework, Kingdoms of Ind v2.1, Weihnachtsmann). Oficiální armády se doplňují soubory
`packs/armies-experimental/patches/<armáda>.json`, nové armády jsou v `armies/`. Stránky na webu nemají čísla stran,
proto mají experimentální pravidla stranu vynechanou a kouzla/armády stranu 0 (appka ji neukazuje).

Rozhodnuto (HrochVeliky, 2026-12-07):

1. **Seaguard a Pestigors** jsou vylepšení stávajících jednotek (Spearmen, Bestigors) za uvedený příplatek: Seaguard = 60 + 25 = 85 b. (1 na 1000 b., počítá se do minima Spearmen), Pestigors = 80 + 35 = 115 b. (1 na 1000 b., sdílí limit Bestigors).
2. **Dwarf Clansmen nahrazují Warriors jako povinnou jednotku**: Clansmen min 2 na 1000 b., Warriors minimum nemají. Jedna jednotka Handgunners na 1000 b. se započítává do minima Clansmen (přeneseno z pravidla pro Warriors, potvrzeno).
3. **Skaven podle seznamu Skaven Experimental v2.1** (Weapon Team zbroj 6+ podle mateřské jednotky; Jezzails 2/1 za 60 b.).
4. **Weihnachtsmann zůstává** v experimentálním balíčku (vánoční legrace).

Další volby (bez potvrzení):

5. **Tomb Kings** – podle Tomb Kings Experimental Rework: kouzlo Raise Dead nahrazuje Eternal Servitude, Doom and Despair má dosah 30 cm (oficiálně 60 cm), Zombie Dragon +3/3.
6. **Urugan / Uruguan Cannons** – tabulka píše „Urugan“, pravidlo „Uruguan“; použito Urugan (id `unit-urugan-cannons`).
7. **Avatar (Kingdoms of Ind)** nemá cenu ani limit – vzniká jen kouzlem Behold the Avatar, proto není v nabídce jednotek, jen jako pravidlo.
8. Hvězdičky u Outriders („–/2*“) a Warrior Priest („–/1*“) web nevysvětluje; bráno podle pravidel: Outriders sdílí limit Pistoliers (celkem 4 na 1000 b.), Warrior Priest limit Wizarda (1 na 1000 b.).
