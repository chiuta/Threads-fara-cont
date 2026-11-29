# Threads fără cont

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versiune:** 2.4.0 · **Ultima actualizare:** 2026-11-29

**Stare:** stabil. **Offline:** nu — postările se încarcă de la Meta (graph.threads.net, embed.js) doar când le adaugi; interfața, importul/exportul și arhiva locală funcționează fără internet.

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Vizualizator de postări publice Threads într-un singur fișier HTML: adaugi link-uri individuale și le vezi redate prin embed-ul oficial Meta, fără cont, în 8 limbi.

**Live:** https://chiuta.github.io/Threads-fara-cont/

![Captura de ecran](screenshot.ro.png)

## Ce este

Un „fir" construit manual din link-uri către postări Threads publice. Aplicația cere postarea de la API-ul oEmbed al Meta (`graph.threads.net/v1.0/oembed`) și o afișează în pagină. Interfața există în română, engleză, franceză, italiană, spaniolă, portugheză, germană și maghiară. Este un proiect personal, neoficial, fără legătură cu Meta.

## Funcții

- Adăugare de postări după link (`threads.com` / `threads.net`, forma `@utilizator/post/COD` sau `t/COD`), cu validare strictă și detectarea duplicatelor.
- Fiecare card are buton de eliminare; cererile în curs se anulează la eliminare.
- Export (un link pe linie, într-o zonă de text) și import de listă: maximum 50 de linii per import, maximum 100 de postări în fir, încărcare cu concurență limitată; ordinea cardurilor respectă ordinea listei.
- Câmp opțional „Proxy CORS": doar `https://`, fără utilizator/parolă; poate conține `{url}` sau primește URL-ul oEmbed codat la final.
- Timeout de 15 secunde per cerere, cu mesaje de eroare distincte (CORS/rețea, timeout, proxy invalid, răspuns gol).
- Răspunsul oEmbed (și al proxy-ului) este tratat ca nesigur: se parsează într-un document inert și se păstrează doar `blockquote.text-post-media` cu text și legături către `threads.net`/`threads.com`; scripturile, atributele `on*`, `style` și URL-urile `javascript:` sunt eliminate.
- Salvare locală opțională („Ține minte lista în acest browser”, implicit oprită): se păstrează doar linkurile, în `localStorage`; la următoarea vizită apare butonul „Restaurează lista salvată”, fără nicio cerere de rețea până îl apeși. Dezactivarea șterge lista salvată.
- Export: zona de text are acum butoane „Copiază” și „Descarcă .txt”; cardurile eșuate au buton „Reîncearcă”, legătură „Deschide pe Threads ↗” și mesaj „offline” cu reîncercare automată la reconectare; stil de tipărire (se tipărește doar firul).
- Selector de limbă; limba implicită din setările browserului.
- **Arhivă de fire (2.0.0):** lipești textul unui fir public și îl salvezi local (doar la „Salvează”, în `localStorage`) cu autor, link, data postării și data arhivării. Citare în formatele simplu / APA 7 / MLA 9 / Chicago, căutare în arhivă, export Markdown (cu frontmatter), linkuri de arhivare (Wayback, archive.today) și „Verifică dacă mai există” (oEmbed Meta). Nu se descarcă nimic de pe Threads.

## Manual de utilizare

1. Deschide pagina și, dacă vrei, alege limba din colțul din dreapta sus.
2. Copiază link-ul unei postări publice de pe threads.com.
3. Lipește-l în câmp și apasă „Adaugă" (sau Enter). Postarea apare ca un card în fir.
4. Dacă apare o eroare de rețea/CORS, deschide „Setări avansate" și completează un proxy CORS `https://` (de preferat unul propriu).
5. „Exportă lista" afișează link-urile într-o zonă de text; copiază-le într-un fișier. Pentru a le reîncărca, „Importă lista", lipește link-urile și „Confirmă import".
6. Apasă × pe un card pentru a-l elimina.

## Proxy CORS opțional (2.1.0)

Dacă browserul blochează cererea directă către `graph.threads.net` (CORS), poți rula **propriul** proxy. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) este un Worker fără dependențe (circa 60 de linii) care retransmite **doar** `https://graph.threads.net/v1.0/oembed` pentru linkuri de postări Threads, răspunde unei singure origini permise (variabila `ALLOWED_ORIGIN`, implicit `https://chiuta.github.io`), nu păstrează jurnale și nu trimite cookie-urile tale către Meta. În „Setări avansate → Proxy CORS” introdu `https://worker-ul-tau.workers.dev/?url=`.

**Stare: experimental.** Logica este testată cu un `fetch` simulat (`tests/export-proxy.test.mjs`); **nu** a fost implementată și testată pe un cont Cloudflare real, nici față de endpoint-ul real Meta. Un proxy vede IP-ul tău și linkurile adăugate: rulează-l doar dacă îl controlezi. Nu este inclus în `index.html` intenționat (aplicația rămâne un singur fișier, fără server al nostru); CSP-ul paginii permite deja conexiuni `https:`, dar nu `http://localhost`.

Exporturi: pe lângă lista de linkuri ca `.txt` și `.json`, 2.1.0 adaugă `.md` (un link pe linie, ca listă Markdown; conținutul postărilor nu este păstrat, deci nu se exportă). Arhiva locală exporta deja Markdown.

## Confidențialitate și rețea

**Fără cont ≠ fără urmărire.**

- Stocare: implicit aplicația nu folosește `localStorage`, `sessionStorage`, cookie-uri sau IndexedDB; lista există doar în memoria filei și o salvezi tu prin export. Doar dacă bifezi „Ține minte lista în acest browser”, linkurile (nu conținutul postărilor) se scriu în `localStorage` (`tfc_keep`, `tfc_list`) și se șterg la debifare.
- Gazde contactate, doar când adaugi o postare: `graph.threads.net` (cererea oEmbed; sau proxy-ul pe care îl configurezi tu) și `www.threads.net` (scriptul `embed.js`, cod terț controlat de Meta, încărcat din adresa fixă din cod, niciodată din răspuns). `embed.js` creează apoi iframe-uri către domeniile Threads.
- Meta vede adresa ta IP, datele browserului și postările pe care le vizualizezi. Un proxy configurat de tine vede IP-ul tău, link-urile adăugate și răspunsurile.
- Pagina conține o politică CSP (`meta http-equiv`) care limitează scripturile la scriptul propriu (identificat prin hash SHA-256, fără `'unsafe-inline'`) și la `threads.net`/`threads.com` și cadrele la domeniile Threads. Compatibilitatea cu `embed.js` real nu a putut fi testată din mediul de dezvoltare (fără acces la rețea).
- Aplicația nu are analitice și nu trimite date nicăieri în afara celor de mai sus. Nu cere permisiuni ale browserului.

## Limite și avertismente

- Afirmația că oEmbed Threads funcționează fără token din 15 iunie 2026 provine din anunțul Meta („Tokenless access to Meta oEmbed APIs", blogul Meta pentru dezvoltatori, 15.06.2026); documentația veche cere încă token, iar limitele și condițiile pot diferi — verifică documentația Meta.
- Termenii Meta permit embed-ul doar pentru afișare; aplicația nu extrage și nu păstrează conținutul postărilor.
- Nu poate lista automat postările unui profil (Meta nu oferă acest API public).
- Dacă închizi sau reîncarci pagina cu postări în fir, browserul cere confirmare (lista nu se salvează decât dacă ai bifat salvarea locală; altfel folosește „Exportă lista”).
- Postările private, restricționate pe vârstă sau geo-blocate nu se afișează.
- Browserul poate bloca cererea directă (CORS); atunci este nevoie de un proxy, cu implicațiile de confidențialitate de mai sus.
- Dacă dai de un conținut ilegal sau dăunător, raportează-l la Meta; aplicația nu moderează nimic.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser. Fără internet nu se poate încărca nicio postare (aplicația există pentru conținut de pe internet); interfața, validarea și importul/exportul funcționează local.

## Istoric / Changelog

### 2.1.0 — 2026-10-27
- „Descarcă .md” pentru lista de linkuri, `proxy/cloudflare-worker.js` opțional (experimental), linii Stare/Offline, `CHANGELOG.md`. Anterior: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 1.2.1 — 2026-10-22
- Click-to-load pentru scriptul terț: textul postării adus de la Meta apare ca text și linkuri simple; embed.js de la Meta se încarcă din threads.net abia după ce apeși „Afișează cu embed-ul Meta”.
- Export nou „Descarcă .json” cu URL, autor și data adăugării pentru fiecare postare.
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Copie de rezervă și etichetare date (fff-kit).

### 12 octombrie 2026 — versiunea 1.0.0
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026 (a treia trecere)
- Carduri eșuate: mesaj distinct „ești offline” (când browserul raportează lipsa conexiunii, în 7 limbi), reîncercare automată la reconectare și legătura „Deschide pe Threads ↗” către postarea originală (se deschide doar la clic), ca să rămână utilă și fără embed. CSP: hash recalculat.

### 11 octombrie 2026 (a doua trecere)
- Salvare locală opțională a listei de linkuri (implicit oprită) cu restaurare la cerere; export cu „Copiază”/„Descarcă .txt”; „Reîncearcă” pe cardurile eșuate; stil de tipărire; texte noi în toate cele 7 limbi. CSP: hash-ul scriptului recalculat.

### 11 octombrie 2026
- Accesibilitate: conținutul este încadrat în `<main>`; axe-core raportează 0 încălcări la 1280 și 360 px.
- Lista nu se mai pierde pe neașteptate: la închiderea/reîncărcarea filei cu postări în fir, browserul cere confirmare.
- CSP: `script-src` folosește hash SHA-256 în loc de `'unsafe-inline'`.
- README: anunțul Meta despre oEmbed fără token (15.06.2026) reconfirmat.

**Surse verificate la 11.10.2026:** developers.facebook.com — „Tokenless access to Meta oEmbed APIs” (15.06.2026): Threads oEmbed fără token, limite posibil diferite.

## Licență

MIT — vezi fișierul `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

Threads fără cont este un vizualizator într-un singur fișier pentru postări publice Threads, în 8 limbi. Lipești linkuri către postări individuale; aplicația preia oEmbed de la Meta (opțional printr-un proxy CORS HTTPS al tău) și redă o încorporare sanitizată. Răspunsul oEmbed nu este niciodată injectat brut. Fără cont, fără analitice, fără stocare în browser, dar Meta îți vede adresa IP și postările pe care le vizualizezi și își încarcă propriul embed.js. Licență: MIT (vezi LICENSE).

## Rezumat per platformă, fragilitate și arhivă locală (2.4.0)

- **Rezumat vizibil „Ce vede platforma / ce rămâne local”** (Meta) deasupra formularului, în 8 limbi: ce primesc Meta și proxy-ul configurat de tine și ce rămâne în browser.
- **Marcaj „fragil” cu data verificării (2026-11-29):** s-a citit anunțul oficial Meta din 15.06.2026 („tokenless access to Meta oEmbed APIs”). Endpoint-ul real `graph.threads.net` și `embed.js` **nu** au putut fi testate din mediul de dezvoltare, deci aplicația nu afirmă că funcționează.
- **Arhivă locală cu SHA-256 și dată în plic `.fff.json`:** fiecare intrare din arhiva de fire arată amprenta SHA-256 (a matricei JSON `[url, autor, data postării, data arhivării (ISO), text]`) și poate fi descărcată ca plic (forma de transport „compat”, `text/markdown`, `created` = data arhivării, `source.id = sha256:<amprenta>`); „Descarcă arhiva .fff.json” exportă intrările vizibile cu amprentele lor. Calculat în browser; nicio cerere nouă de rețea. Textele noi în fr/it/es/pt/de/hu sunt traduceri asistate de AI.
