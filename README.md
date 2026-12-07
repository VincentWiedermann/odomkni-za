# Odomkni Žilinu – web projektu

Statický web (Astro). Výstup je obyčajný priečinok `dist/` s HTML/CSS, na serveri nepotrebuješ Node ani databázu.

## Spustenie lokálne
1. Nainštaluj Node.js (verzia **22.23.4 alebo novšia**, overíš cez `node -v`; odporúčam aktuálne LTS): https://nodejs.org
2. V priečinku projektu: `npm install`
3. `npm run dev` a otvor http://localhost:4321/ (zmeny sa prejavia hneď)

Adresy stránok vždy končia lomkou, napr. `/mapa/` alebo `/uk/mapa/`. Tak ich píš aj do QR kódov.

## Kde čo upravovať
| Chcem zmeniť | Súbor |
|---|---|
| názov, kontakty na vydávanie pasov, e-mail, adresy stránok, zoznam jazykov | `src/config.ts` |
| farby a písmo (brand) | `src/styles/global.css`, blok `:root` na začiatku |
| slovenské texty stránok | `src/i18n/sk.ts` |
| anglické texty | `src/i18n/en.ts` |
| ukrajinské texty | `src/i18n/uk.ts` |
| inštitúcie a súradnice na mape | `src/data/institutions.ts` |
| ceny (zoznam výhier) | `src/i18n/sk.ts` (a `en.ts`, `uk.ts`), blok `prizes` |
| hlavička, päta, menu, prepínač jazykov | `src/layouts/Base.astro` |
| štruktúra a vzhľad stránok | `src/pages/[...slug].astro` |
| stránka „nenašlo sa“ (404) | `src/pages/404.astro` |

Nová inštitúcia = nový blok v `institutions.ts`; mapa, zoznam aj detail sa vytvoria samy.
Kto vydáva súťažnícke pasy (stránka „Ako sa zapojiť“): zoznam `passContacts` v `config.ts`.

## Jazyky
Slovenčina je hlavná (adresy bez predpony), angličtina je na `/en/`, ukrajinčina na `/uk/`.

- **Preklad:** `en.ts` a `uk.ts` majú rovnakú štruktúru ako `sk.ts` (bloky `ui` a `pages`). Keď zmeníš slovenský text,
  uprav aj anglický a ukrajinský. Ukrajinský preklad je strojový, pred zverejnením ho daj skontrolovať.
  Popis inštitúcie v inom jazyku pridáš v `institutions.ts`, napr. `desc: { sk: '...', en: '...', uk: '...' }`.
- **Hotový preklad:** v `config.ts` zmeň pri jazyku `ready: false` na `ready: true`. Kým je `false`,
  vyhľadávače túto jazykovú verziu neindexujú.
- **Skrytie jazyka:** vymaž jeho riadok zo zoznamu `languages` v `config.ts`. Stránky sa nevytvoria a zmizne z prepínača.
- **Nový jazyk:** pridaj súbor `src/i18n/<kód>.ts`, importuj ho v `src/i18n/index.ts` a doplň riadok do `languages`.

## Vytvorenie finálnej verzie
`npm run build` vytvorí priečinok `dist/`. Skontrolovať ho môžeš cez `npm run preview`.

## Nasadenie na Debian (odporúčam nginx)
```
sudo apt install nginx
sudo mkdir -p /var/www/odomkni
sudo rsync -a --delete dist/ /var/www/odomkni/   # alebo skopíruj cez scp/SFTP
```
Súbor `/etc/nginx/sites-available/odomkni` (potom `ln -s` do `sites-enabled`, `sudo nginx -t && sudo systemctl reload nginx`):
```
server {
  listen 80;
  server_name _;            # neskôr sem daj doménu
  root /var/www/odomkni;
  index index.html;
  error_page 404 /404.html;
  location / { try_files $uri $uri/ =404; }
}
```
HTTPS: `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx`.

## Nasadenie na bežný hosting (FTP/SFTP)
Zbuilduj web u seba a obsah priečinka `dist/` nahraj cez FTP/SFTP do koreňa webu.
Bežný `npm run build` počíta s tým, že web beží v koreni domény. Pre podpriečinok použi
`npm run build -- --base /nazov-priecinka`.

## Nasadenie na GitHub Pages
Stačí `git push` do vetvy `main`. GitHub web sám zbuilduje a zverejní (`.github/workflows/deploy.yml`)
na adrese `https://<používateľ>.github.io/odomkni-za/`. Predponu `/odomkni-za/` doplní build automaticky.
Priebeh vidíš na GitHube v záložke **Actions**.

## Logo, nálepky, fonty
- Logo: nahraď `public/logo.png` (a `public/favicon.png`). Výška v hlavičke sa nastavuje v `.logo img` v `global.css`.
- Nálepky: `public/stickers/<slug>.webp` (okrúhle, 480×480, názov súboru = `slug` v `institutions.ts`).
- Fonty (Montserrat, Lora) sú v balíčkoch `@fontsource-variable/*`, nesťahujú sa z Google. Obsahujú aj cyriliku pre ukrajinčinu.

## Treba doplniť
Podrobnejší popis Domu umenia Fatra, údaje v [hranatých zátvorkách] v pravidlách, kontakty, ochranu údajov,
kontrolu ukrajinského prekladu (`uk.ts` a popisy v `institutions.ts`) rodeným hovorcom.
