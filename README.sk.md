# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná. **Offline:** nie — príspevky sa načítavajú z Mety (graph.threads.net, embed.js) len vtedy, keď ich pridáte; rozhranie, import/export a lokálny archív fungujú bez internetu.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Prehliadač verejných príspevkov z Threads v jedinom súbore HTML: pridávate jednotlivé odkazy a vidíte ich zobrazené cez oficiálny embed od Mety, bez účtu, v 8 jazykoch.

**Živá aplikácia:** https://chiuta.github.io/Threads-fara-cont/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

„Vlákno“ (thread) vytvorené ručne z odkazov na verejné príspevky z Threads. Aplikácia si vyžiada príspevok z rozhrania oEmbed API od Mety (`graph.threads.net/v1.0/oembed`) a zobrazí ho na stránke. Rozhranie existuje v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, nemčine a maďarčine. Ide o osobný, neoficiálny projekt, ktorý nesúvisí s Metou.

## Funkcie

- Pridávanie príspevkov podľa odkazu (`threads.com` / `threads.net`, v tvare `@user/post/CODE` alebo `t/CODE`) so striktným overovaním a zisťovaním duplikátov.
- Každá karta má tlačidlo na odstránenie; prebiehajúce požiadavky sa pri odstránení zrušia.
- Export zoznamu (jeden odkaz na riadok, v textovom poli) a import: najviac 50 riadkov na jeden import, najviac 100 príspevkov vo vlákne, načítavanie s obmedzenou súbežnosťou; poradie kariet zodpovedá poradiu v zozname.
- Voliteľné pole „CORS proxy“: iba `https://`, bez používateľského mena a hesla; môže obsahovať `{url}` alebo dostane zakódovanú adresu URL oEmbed pripojenú na koniec.
- Časový limit 15 sekúnd na požiadavku, s odlišnými chybovými hláseniami (CORS/sieť, časový limit, neplatný proxy server, prázdna odpoveď).
- Odpoveď oEmbed (aj proxy servera) sa považuje za nedôveryhodnú: spracuje sa do inertného dokumentu a ponechá sa iba `blockquote.text-post-media` s textom a odkazmi na `threads.net`/`threads.com`; skripty, atribúty `on*`, `style` a adresy URL `javascript:` sa odstránia.
- Voliteľné lokálne ukladanie („Zapamätať si zoznam v tomto prehliadači“, predvolene vypnuté): ukladajú sa iba odkazy, do `localStorage`; pri ďalšej návšteve sa zobrazí tlačidlo „Obnoviť uložený zoznam“, bez sieťovej požiadavky, kým naň nekliknete. Vypnutím sa uložený zoznam odstráni.
- Export: textové pole má teraz tlačidlá „Kopírovať“ a „Stiahnuť .txt“; neúspešné karty majú tlačidlo „Skúsiť znova“, odkaz „Otvoriť na Threads ↗“ a hlásenie „offline“ s automatickým opakovaním po obnovení pripojenia; štýl pre tlač (tlačí sa iba vlákno).
- Výber jazyka; predvolený jazyk sa preberá z nastavení prehliadača.
- **Archív vlákien (2.0.0):** vložte text verejného vlákna a uložte ho lokálne (iba po kliknutí na „Uložiť“, do `localStorage`) s autorom, odkazom, dátumom príspevku a dátumom archivácie. Citácie v jednoduchom formáte / APA 7 / MLA 9 / Chicago, vyhľadávanie v archíve, export do Markdownu (s frontmatter), archivačné odkazy (Wayback, archive.today) a „Skontrolovať, či ešte existuje“ (Meta oEmbed). Z Threads sa nič nesťahuje.

## Ako to používať

1. Otvorte stránku a ak chcete, vyberte jazyk v pravom hornom rohu.
2. Skopírujte odkaz na verejný príspevok z threads.com.
3. Vložte ho do poľa a stlačte „Pridať“ (alebo Enter). Príspevok sa zobrazí ako karta vo vlákne.
4. Ak sa zobrazí chyba siete/CORS, otvorte „Rozšírené nastavenia“ a zadajte CORS proxy s `https://` (najlepšie vlastný).
5. „Exportovať zoznam“ zobrazí odkazy v textovom poli; skopírujte ich do súboru. Ak ich chcete načítať znova, použite „Importovať zoznam“, vložte odkazy a „Potvrdiť import“.
6. Stlačením × na karte ju odstránite.

## Voliteľný CORS proxy (2.1.0)

Ak prehliadač zablokuje priamu požiadavku na `graph.threads.net` (CORS), môžete spustiť **vlastný** proxy server. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) je Worker bez závislostí (asi 60 riadkov), ktorý preposiela **iba** `https://graph.threads.net/v1.0/oembed` pre odkazy na príspevky z Threads, odpovedá iba jednému povolenému pôvodu (premenná `ALLOWED_ORIGIN`, predvolene `https://chiuta.github.io`), nevedie žiadne záznamy a nepošle Mete žiadne vaše cookies. Do „Rozšírené nastavenia → CORS proxy“ zadajte `https://your-worker.workers.dev/?url=`.

**Stav: experimentálny.** Logika je otestovaná so simulovaným `fetch` (`tests/export-proxy.test.mjs`); **nebola** nasadená ani otestovaná na skutočnom účte Cloudflare ani voči živému koncovému bodu Mety. Proxy server vidí vašu IP adresu a odkazy, ktoré pridávate: spúšťajte ho len vtedy, ak ho kontrolujete. Zámerne nie je súčasťou `index.html` (aplikácia zostáva jedným súborom bez nášho servera); CSP stránky už povoľuje pripojenia `https:`, ale nie `http://localhost`.

Exporty: okrem zoznamu odkazov ako `.txt` a `.json` pridáva verzia 2.1.0 aj `.md` (jeden odkaz na riadok ako zoznam v Markdowne; obsah príspevkov sa neukladá, preto sa neexportuje). Lokálny archív už Markdown exportoval.

## Súkromie a sieť

**Bez účtu ≠ bez sledovania.**

- Úložisko: predvolene aplikácia nepoužíva `localStorage`, `sessionStorage`, cookies ani IndexedDB; zoznam existuje iba v pamäti karty a ukladáte ho sami cez export. Iba ak zaškrtnete „Zapamätať si zoznam v tomto prehliadači“, zapíšu sa odkazy (nie obsah príspevkov) do `localStorage` (`tfc_keep`, `tfc_list`) a po zrušení zaškrtnutia sa odstránia.
- Kontaktované hostiteľské servery, iba keď pridáte príspevok: `graph.threads.net` (požiadavka oEmbed; alebo proxy, ktorý si sami nastavíte) a `www.threads.net` (skript `embed.js`, kód tretej strany pod kontrolou Mety, načítaný z pevnej adresy v kóde, nikdy nie z odpovede). `embed.js` potom vytvorí prvky iframe smerujúce na domény Threads.
- Meta vidí vašu IP adresu, údaje o vašom prehliadači a príspevky, ktoré si zobrazujete. Proxy nastavený vami vidí vašu IP adresu, pridané odkazy a odpovede.
- Stránka obsahuje politiku CSP (`meta http-equiv`), ktorá obmedzuje skripty na vlastný skript (identifikovaný hashom SHA-256, bez `'unsafe-inline'`) a na `threads.net`/`threads.com` a rámy na domény Threads. Kompatibilitu so skutočným `embed.js` nebolo možné vo vývojovom prostredí otestovať (bez prístupu k sieti).
- Aplikácia nemá analytiku a neposiela údaje nikam okrem spôsobov opísaných vyššie. Nežiada o žiadne povolenia prehliadača.

## Obmedzenia a upozornenia

- Tvrdenie, že oEmbed Threads funguje bez tokenu od 15. júna 2026, pochádza z oznámenia Mety („Tokenless access to Meta oEmbed APIs“, blog pre vývojárov Mety, 15.06.2026); stará dokumentácia stále vyžaduje token a obmedzenia a podmienky sa môžu líšiť — overte si dokumentáciu Mety.
- Podmienky Mety povoľujú embed iba na zobrazenie; aplikácia obsah príspevkov neextrahuje ani neukladá.
- Nedokáže automaticky vypísať príspevky profilu (Meta na to neposkytuje verejné API).
- Ak zatvoríte alebo znova načítate stránku, keď sú vo vlákne príspevky, prehliadač si vyžiada potvrdenie (zoznam sa neukladá, ak ste nezaškrtli lokálne ukladanie; inak použite „Exportovať zoznam“).
- Súkromné príspevky, príspevky s vekovým obmedzením alebo geograficky blokované príspevky sa nezobrazia.
- Prehliadač môže priamu požiadavku zablokovať (CORS); vtedy je potrebný proxy server s dôsledkami pre súkromie uvedenými vyššie.
- Ak narazíte na nezákonný alebo škodlivý obsah, nahláste ho Mete; aplikácia nič nemoderuje.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Bez internetu sa nedá načítať žiadny príspevok (aplikácia existuje pre obsah z internetu); rozhranie, overovanie a import/export fungujú lokálne.

## História / Zoznam zmien

### 2.1.0 — 2026-10-27
- „Stiahnuť .md“ pre zoznam odkazov, voliteľný `proxy/cloudflare-worker.js` (experimentálny), riadky stavu/offline, `CHANGELOG.md`. Predtým: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Click-to-load pre skript tretej strany: text príspevku získaný od Mety sa zobrazí ako obyčajný text a odkazy; embed.js od Mety sa načíta z threads.net až po stlačení „Zobraziť cez embed Mety“.
- Nový export „Stiahnuť .json“ s pridanou adresou URL, autorom a dátumom pri každom príspevku.
- Mobilné zariadenia: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 12. októbra 2026 — verzia 1.0.0
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026 (tretí prechod)
- Neúspešné karty: samostatné hlásenie „ste offline“ (keď prehliadač hlási, že nie je pripojenie, v 7 jazykoch), automatické opakovanie po obnovení pripojenia a odkaz „Otvoriť na Threads ↗“ na pôvodný príspevok (otvorí sa iba po kliknutí), aby zostal užitočný aj bez embedu. CSP: hash prepočítaný.

### 11. októbra 2026 (druhý prechod)
- Voliteľné lokálne ukladanie zoznamu odkazov (predvolene vypnuté) s obnovením na požiadanie; export s „Kopírovať“/„Stiahnuť .txt“; „Skúsiť znova“ na neúspešných kartách; štýl pre tlač; nové texty vo všetkých 7 jazykoch. CSP: hash skriptu prepočítaný.

### 11. októbra 2026
- Prístupnosť: obsah je zabalený do `<main>`; axe-core hlási 0 porušení pri šírke 1280 a 360 px.
- Zoznam sa už nestráca neočakávane: pri zatvorení/opätovnom načítaní karty s príspevkami vo vlákne si prehliadač vyžiada potvrdenie.
- CSP: `script-src` používa hash SHA-256 namiesto `'unsafe-inline'`.
- README: znova potvrdené oznámenie Mety o oEmbed bez tokenu (15.06.2026).

**Zdroje overené 11.10.2026:** developers.facebook.com — „Tokenless access to Meta oEmbed APIs“ (15.06.2026): oEmbed Threads bez tokenu, obmedzenia sa možno líšia.

## Licencia

MIT — pozri súbor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Threads fără cont („Threads bez účtu“) je prehliadač verejných príspevkov z Threads v jedinom súbore, v 8 jazykoch. Vkladáte odkazy na jednotlivé príspevky; aplikácia získa oEmbed od Mety (voliteľne cez váš vlastný HTTPS CORS proxy) a zobrazí očistený embed. Odpoveď oEmbed sa nikdy nevkladá v surovej podobe. Bez účtu, bez analytiky, bez úložiska prehliadača, ale Meta vidí vašu IP adresu a príspevky, ktoré si zobrazujete, a načítava svoj embed.js. Licencia: MIT (pozri LICENSE).
