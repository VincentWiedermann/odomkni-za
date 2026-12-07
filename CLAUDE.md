# Odomkni Žilinu – web projektu

## O projekte
Školský tímový projekt (Ústav mediamatiky a kultúrneho dedičstva, Žilinská univerzita).
Mestská hra pre prvákov: účastník dostane „súťažnícky pas“, navštívi kultúrne inštitúcie v Žiline,
na každej splní úlohu a získa nálepku. Prví traja s kompletným pasom získajú ceny (víťaz Zlatý kľúč k Žiline), darček dostane každý účastník.
Pracovný názov bol „SpotPass“, finálny názov je „Odomkni Žilinu“.

Potvrdené inštitúcie: Nová synagóga, Považská galéria umenia, Rosenfeldov palác, Mestské divadlo, Dom umenia Fatra.

## O používateľovi
- Má všeobecné technické znalosti, ale neprogramuje. Vysvetľuj zrozumiteľne a stručne, po slovensky.
- Pred väčšou zmenou (nová knižnica, zmena štruktúry, mazanie súborov) najprv navrhni plán a počkaj na súhlas.
- Po zmene spusti `npm run build` a over, že prejde bez chýb. Neodovzdávaj nič neotestované.
- Commity rob s krátkym slovenským popisom. `git push` robí používateľ sám.

## Technika
- Astro 7 (statický web), Node.js >= 22.23.4. Výstup je priečinok `dist/`, na serveri netreba Node ani databázu.
- Príkazy: `npm run dev` (http://localhost:4321/), `npm run build`, `npm run preview`.
- Mapa: Leaflet + OpenStreetMap (bez API kľúča).
- Fonty: `@fontsource-variable/montserrat` (nadpisy) a `lora` (text), lokálne, s cyrilikou.
- Nové npm balíky pridávaj len keď je to naozaj potrebné; po zmene závislostí `npm audit`.
- `npm audit fix --force` nespúšťaj bez súhlasu používateľa.

## Štruktúra
- `src/config.ts`: názov, kontakty na vyučujúcich, ktorí vydávajú súťažnícke pasy (`passContacts`), e-mail, zoznam jazykov (`ready`), adresy stránok (`slugs`).
- `src/i18n/sk.ts`: slovenské texty, referenčný jazyk.
- `src/i18n/en.ts`, `uk.ts`: preklady `sk.ts` (rovnaká štruktúra). Pri zmene slovenského textu uprav aj ich. UK preklad je strojový, pred `ready: true` ho musí skontrolovať rodený hovorca.
- `src/i18n/placeholder.ts`: pomocník `placeholderLanguage` pre budúci nový jazyk bez prekladu (EN a UK ho už nepoužívajú).
- `src/i18n/index.ts`: slovník jazykov a funkcie `href()` (odkaz na stránku), `asset()` (súbor z `public/`), `route()` (cesta bez predpony, len pre `getStaticPaths`).
- `src/data/institutions.ts`: inštitúcie (slug, názov, GPS súradnice, `web` = hlavná stránka, popis podľa jazyka). Na mape aj v detaile sú z nich odkazy „Otvoriť na mape“ (Google Mapy) a „Webstránka inštitúcie“.
- `src/layouts/Base.astro`: hlavička, mobilné bočné menu, prepínač jazykov SK/EN/UK, päta.
- `src/pages/[...slug].astro`: všetky stránky a detaily inštitúcií pre všetky jazyky.
- `src/pages/404.astro`: stránka „nenašlo sa“.
- `src/components/Prizes.astro`: ceny (pódium 1.–3. miesto + darčeky pre všetkých) na úvode a v Ako to funguje. Texty v `ui.prizes` v i18n súboroch, ikony sú vektorové SVG.
- `src/styles/global.css`: brand v bloku `:root`.
- `public/logo.png`, `public/favicon.png`, `public/stickers/<slug>.webp` (480×480, okrúhle, priehľadné pozadie).
- `public/partners/<slug>.svg|webp`: logá partnerov (súbor uvedený v `logo` v `institutions.ts`). SVG ponechané, rastre ako priehľadné WebP s výškou max. 240 px.
  Zobrazujú sa v páse „V spolupráci s“ nad pätičkou (`Base.astro`, okrem stránky Partneri) a v mriežke na stránke Partneri.
  Veľkosť počíta `src/data/logoSize.ts` podľa rovnakej plochy, nie výšky (široké aj štvorcové logá pôsobia rovnako veľké).
- `design/logos-original/`: pôvodné logá zo stránok inštitúcií (nenasadzujú sa), prevod robí `design/convert-logos.cjs`.
- `design/stickers-original/`: pôvodné PNG nálepky (nenasadzujú sa), prevod do `public/stickers/` robí `design/convert-stickers.cjs`.

## Konvencie
- Adresy vždy končia lomkou (`trailingSlash: 'always'`), interné odkazy tvor cez `href()`, obrázky z `public/` cez `asset()`.
  Nikdy nepíš cestu začínajúcu `/` natvrdo: na GitHub Pages beží web v podpriečinku `/odomkni-za/` (build dostane `--base`).
- Slovenčina je bez predpony, ostatné jazyky sú `/en/`, `/uk/`. Nepreložené jazyky majú `noindex`.
- V textoch sekcií (pravidlá, FAQ …): `[text]` = nedoplnený údaj (na stránke zvýraznený), `{text|kľúč}` = odkaz na stránku webu, napr. `{Pravidlá|rules}`, s kotvou `{ceny|how#ceny}` (sekcia cien má `id="ceny"`).
- Brand: koralová `#FF4D5A`, tmavozelená `#1F3D2E`, pozadie `#F6F2EC`, šalviová `#A7B89A`, text `#2E2E2E`.
  Tlačidlá sú tmavozelené s koralovým tieňom (biely text na koralovej má slabý kontrast).
- Web musí fungovať na mobile (ľudia prídu cez QR kód). Kontroluj šírku 375 px, aby nič nepretŕčalo.

## Nasadenie
- Cieľ: vlastný Debian server s nginx alebo bežný hosting (nahratie `dist/` cez FTP/SFTP). Návod je v README.
- Web beží na GitHub Pages s vlastnou doménou `odomkniza.site` (adresy bez predpony): `.github/workflows/deploy.yml` builduje po každom pushe do `main`.
- Test ako na GitHub Pages: `npm run build -- --base /odomkni-za`.

## Ešte chýba
Podrobnejší popis Domu umenia Fatra (o budove), údaje v [hranatých zátvorkách] v pravidlách (zvýraznené na stránke), kontakty,
ochrana osobných údajov, kontrola ukrajinského prekladu rodeným hovorcom.
