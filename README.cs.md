# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní. **Offline:** ne — příspěvky se načítají z Mety (graph.threads.net, embed.js) jen tehdy, když je přidáte; rozhraní, import/export a místní archiv fungují bez internetu.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Prohlížeč veřejných příspěvků z Threads v jediném souboru HTML: přidáváte jednotlivé odkazy a vidíte je zobrazené prostřednictvím oficiálního embedu od Mety, bez účtu, v 8 jazycích.

**Živá aplikace:** https://chiuta.github.io/Threads-fara-cont/

![Snímek obrazovky](screenshot.en.png)

## Co to je

„Vlákno“ (thread) vytvořené ručně z odkazů na veřejné příspěvky z Threads. Aplikace si vyžádá příspěvek z rozhraní oEmbed API od Mety (`graph.threads.net/v1.0/oembed`) a zobrazí ho na stránce. Rozhraní existuje v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině. Jde o osobní, neoficiální projekt, který nemá s Metou nic společného.

## Funkce

- Přidávání příspěvků podle odkazu (`threads.com` / `threads.net`, ve tvaru `@user/post/CODE` nebo `t/CODE`) se striktním ověřením a zjišťováním duplicit.
- Každá karta má tlačítko pro odebrání; probíhající požadavky se při odebrání zruší.
- Export seznamu (jeden odkaz na řádek, v textovém poli) a import: nejvýše 50 řádků na jeden import, nejvýše 100 příspěvků ve vlákně, načítání s omezenou souběžností; pořadí karet odpovídá pořadí v seznamu.
- Volitelné pole „CORS proxy“: pouze `https://`, bez uživatelského jména a hesla; může obsahovat `{url}` nebo na konci dostane připojenou zakódovanou adresu URL oEmbed.
- Časový limit 15 sekund na požadavek, s odlišnými chybovými hlášeními (CORS/síť, časový limit, neplatná proxy, prázdná odpověď).
- Odpověď oEmbed (i proxy) se považuje za nedůvěryhodnou: zpracuje se do inertního dokumentu a ponechá se pouze `blockquote.text-post-media` s textem a odkazy na `threads.net`/`threads.com`; skripty, atributy `on*`, `style` a adresy URL `javascript:` se odstraní.
- Volitelné místní ukládání („Zapamatovat seznam v tomto prohlížeči“, ve výchozím stavu vypnuto): ukládají se pouze odkazy, do `localStorage`; při další návštěvě se objeví tlačítko „Obnovit uložený seznam“, bez síťového požadavku, dokud na něj nekliknete. Vypnutím se uložený seznam smaže.
- Export: textové pole má nyní tlačítka „Kopírovat“ a „Stáhnout .txt“; neúspěšné karty mají tlačítko „Zkusit znovu“, odkaz „Otevřít na Threads ↗“ a hlášení „offline“ s automatickým opakováním po obnovení připojení; styl pro tisk (tiskne se pouze vlákno).
- Výběr jazyka; výchozí jazyk se přebírá z nastavení prohlížeče.
- **Archiv vláken (2.0.0):** vložte text veřejného vlákna a uložte ho lokálně (pouze po kliknutí na „Uložit“, do `localStorage`) s autorem, odkazem, datem příspěvku a datem archivace. Citace v jednoduchém formátu / APA 7 / MLA 9 / Chicago, vyhledávání v archivu, export do Markdownu (s frontmatter), archivační odkazy (Wayback, archive.today) a „Zkontrolovat, zda stále existuje“ (Meta oEmbed). Z Threads se nic nestahuje.

## Jak to používat

1. Otevřete stránku a pokud chcete, vyberte jazyk v pravém horním rohu.
2. Zkopírujte odkaz na veřejný příspěvek z threads.com.
3. Vložte ho do pole a stiskněte „Přidat“ (nebo Enter). Příspěvek se zobrazí jako karta ve vlákně.
4. Pokud se objeví chyba sítě/CORS, otevřete „Pokročilá nastavení“ a zadejte CORS proxy s `https://` (nejlépe vlastní).
5. „Exportovat seznam“ zobrazí odkazy v textovém poli; zkopírujte je do souboru. Chcete-li je znovu načíst, použijte „Importovat seznam“, vložte odkazy a „Potvrdit import“.
6. Stisknutím × na kartě ji odeberete.

## Volitelná CORS proxy (2.1.0)

Pokud prohlížeč zablokuje přímý požadavek na `graph.threads.net` (CORS), můžete provozovat **vlastní** proxy. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) je Worker bez závislostí (asi 60 řádků), který přeposílá **pouze** `https://graph.threads.net/v1.0/oembed` pro odkazy na příspěvky z Threads, odpovídá pouze jednomu povolenému původu (proměnná `ALLOWED_ORIGIN`, výchozí `https://chiuta.github.io`), nevede žádné záznamy a nepošle Metě žádné vaše cookies. Do „Pokročilá nastavení → CORS proxy“ zadejte `https://your-worker.workers.dev/?url=`.

**Stav: experimentální.** Logika je otestována se simulovaným `fetch` (`tests/export-proxy.test.mjs`); **nebyla** nasazena ani otestována na skutečném účtu Cloudflare ani proti živému koncovému bodu Mety. Proxy vidí vaši IP adresu a odkazy, které přidáváte: spouštějte ji, jen pokud ji ovládáte. Záměrně není součástí `index.html` (aplikace zůstává jedním souborem bez našeho serveru); CSP stránky již povoluje připojení `https:`, ale ne `http://localhost`.

Exporty: kromě seznamu odkazů jako `.txt` a `.json` přidává verze 2.1.0 také `.md` (jeden odkaz na řádek jako seznam v Markdownu; obsah příspěvků se neukládá, a proto se neexportuje). Místní archiv už Markdown exportoval.

## Soukromí a síť

**Bez účtu ≠ bez sledování.**

- Úložiště: ve výchozím stavu aplikace nepoužívá `localStorage`, `sessionStorage`, cookies ani IndexedDB; seznam existuje jen v paměti karty a ukládáte ho sami prostřednictvím exportu. Jen pokud zaškrtnete „Zapamatovat seznam v tomto prohlížeči“, zapíší se odkazy (nikoli obsah příspěvků) do `localStorage` (`tfc_keep`, `tfc_list`) a po zrušení zaškrtnutí se smažou.
- Kontaktované servery, pouze když přidáte příspěvek: `graph.threads.net` (požadavek oEmbed; nebo proxy, kterou si sami nastavíte) a `www.threads.net` (skript `embed.js`, kód třetí strany pod kontrolou Mety, načítaný z pevné adresy v kódu, nikdy z odpovědi). `embed.js` poté vytvoří prvky iframe mířící na domény Threads.
- Meta vidí vaši IP adresu, údaje o vašem prohlížeči a příspěvky, které si prohlížíte. Proxy nastavená vámi vidí vaši IP adresu, přidané odkazy a odpovědi.
- Stránka obsahuje politiku CSP (`meta http-equiv`), která omezuje skripty na vlastní skript (identifikovaný hashem SHA-256, bez `'unsafe-inline'`) a na `threads.net`/`threads.com` a rámce na domény Threads. Kompatibilitu se skutečným `embed.js` nebylo možné ve vývojovém prostředí otestovat (bez přístupu k síti).
- Aplikace nemá analytiku a neodesílá data nikam jinam než způsobem popsaným výše. Nežádá o žádná oprávnění prohlížeče.

## Omezení a upozornění

- Tvrzení, že oEmbed Threads funguje bez tokenu od 15. června 2026, pochází z oznámení Mety („Tokenless access to Meta oEmbed APIs“, blog pro vývojáře Mety, 15. 6. 2026); stará dokumentace stále token vyžaduje a omezení a podmínky se mohou lišit — ověřte si dokumentaci Mety.
- Podmínky Mety povolují embed pouze k zobrazení; aplikace obsah příspěvků neextrahuje ani neukládá.
- Nedokáže automaticky vypsat příspěvky profilu (Meta k tomu neposkytuje veřejné API).
- Pokud zavřete nebo znovu načtete stránku, když jsou ve vlákně příspěvky, prohlížeč si vyžádá potvrzení (seznam se neukládá, pokud jste nezaškrtli místní ukládání; jinak použijte „Exportovat seznam“).
- Soukromé příspěvky, příspěvky s věkovým omezením nebo geograficky blokované příspěvky se nezobrazí.
- Prohlížeč může přímý požadavek zablokovat (CORS); pak je nutná proxy, s dopady na soukromí uvedenými výše.
- Pokud narazíte na nezákonný nebo škodlivý obsah, nahlaste ho Metě; aplikace nic nemoderuje.

## Spuštění lokálně / offline

Stáhněte si `index.html` a otevřete ho v prohlížeči. Bez internetu nelze načíst žádný příspěvek (aplikace existuje pro obsah z internetu); rozhraní, ověřování a import/export fungují lokálně.

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- „Stáhnout .md“ pro seznam odkazů, volitelný `proxy/cloudflare-worker.js` (experimentální), řádky stavu/offline, `CHANGELOG.md`. Dříve: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Click-to-load pro skript třetí strany: text příspěvku získaný od Mety se zobrazí jako prostý text a odkazy; embed.js od Mety se načte z threads.net až po stisknutí „Zobrazit pomocí embedu Mety“.
- Nový export „Stáhnout .json“ s přidanou adresou URL, autorem a datem u každého příspěvku.
- Mobilní zařízení: žádný text pod 12 px a dotykové plochy alespoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zálohování a označování dat (fff-kit).

### 12. října 2026 — verze 1.0.0
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí průchod)
- Neúspěšné karty: samostatné hlášení „jste offline“ (když prohlížeč oznámí, že není připojení, v 7 jazycích), automatické opakování po obnovení připojení a odkaz „Otevřít na Threads ↗“ na původní příspěvek (otevře se pouze po kliknutí), aby zůstal užitečný i bez embedu. CSP: hash přepočítán.

### 11. října 2026 (druhý průchod)
- Volitelné místní ukládání seznamu odkazů (ve výchozím stavu vypnuto) s obnovením na požádání; export s „Kopírovat“/„Stáhnout .txt“; „Zkusit znovu“ na neúspěšných kartách; styl pro tisk; nové texty ve všech 7 jazycích. CSP: hash skriptu přepočítán.

### 11. října 2026
- Přístupnost: obsah je obalen v `<main>`; axe-core hlásí 0 porušení při šířce 1280 a 360 px.
- Seznam se již neztrácí nečekaně: při zavření/opětovném načtení karty s příspěvky ve vlákně si prohlížeč vyžádá potvrzení.
- CSP: `script-src` používá hash SHA-256 místo `'unsafe-inline'`.
- README: znovu potvrzeno oznámení Mety o oEmbed bez tokenu (15. 6. 2026).

**Zdroje ověřené 11. 10. 2026:** developers.facebook.com — „Tokenless access to Meta oEmbed APIs“ (15. 6. 2026): oEmbed Threads bez tokenu, omezení se možná liší.

## Licence

MIT — viz soubor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Threads fără cont („Threads bez účtu“) je prohlížeč veřejných příspěvků z Threads v jediném souboru, v 8 jazycích. Vkládáte odkazy na jednotlivé příspěvky; aplikace získá oEmbed od Mety (volitelně přes vaši vlastní HTTPS CORS proxy) a zobrazí vyčištěný embed. Odpověď oEmbed se nikdy nevkládá v surové podobě. Bez účtu, bez analytiky, bez úložiště prohlížeče, ale Meta vidí vaši IP adresu a příspěvky, které si prohlížíte, a načítá svůj vlastní embed.js. Licence: MIT (viz LICENSE).
