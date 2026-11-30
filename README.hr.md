# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna. **Izvanmrežno:** ne — objave se učitavaju s Mete (graph.threads.net, embed.js) samo kada ih dodate; sučelje, uvoz/izvoz i lokalna arhiva rade bez interneta.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Preglednik javnih objava s Threadsa u jednoj HTML datoteci: dodajete pojedinačne poveznice i vidite ih prikazane putem službenog embeda tvrtke Meta, bez računa, na 8 jezika.

**Aplikacija uživo:** https://chiuta.github.io/Threads-fara-cont/

![Snimka zaslona](screenshot.en.png)

## Što je to

„Nit” (thread) izrađena ručno od poveznica na javne objave na Threadsu. Aplikacija traži objavu od oEmbed API-ja tvrtke Meta (`graph.threads.net/v1.0/oembed`) i prikazuje je na stranici. Sučelje postoji na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom jeziku. Riječ je o osobnom, neslužbenom projektu koji nije povezan s tvrtkom Meta.

## Značajke

- Dodavanje objava putem poveznice (`threads.com` / `threads.net`, u obliku `@user/post/CODE` ili `t/CODE`), uz strogu provjeru i otkrivanje duplikata.
- Svaka kartica ima gumb za uklanjanje; zahtjevi u tijeku otkazuju se pri uklanjanju.
- Izvoz popisa (jedna poveznica po retku, u tekstualnom polju) i uvoz: najviše 50 redaka po uvozu, najviše 100 objava u niti, učitavanje s ograničenom istodobnošću; redoslijed kartica prati redoslijed popisa.
- Neobavezno polje „CORS proxy”: samo `https://`, bez korisničkog imena i zaporke; može sadržavati `{url}` ili dobiva kodirani oEmbed URL dodan na kraju.
- Vremensko ograničenje od 15 sekundi po zahtjevu, s različitim porukama o pogrešci (CORS/mreža, istek vremena, nevažeći proxy, prazan odgovor).
- oEmbed odgovor (i odgovor proxyja) tretira se kao nepouzdan: parsira se u inertan dokument i zadržava se samo `blockquote.text-post-media` s tekstom i poveznicama na `threads.net`/`threads.com`; skripte, atributi `on*`, `style` i URL-ovi `javascript:` uklanjaju se.
- Neobavezno lokalno spremanje („Zapamti popis u ovom pregledniku”, prema zadanim postavkama isključeno): spremaju se samo poveznice, u `localStorage`; pri sljedećem posjetu pojavljuje se gumb „Vrati spremljeni popis”, bez mrežnog zahtjeva dok ga ne pritisnete. Isključivanjem se spremljeni popis briše.
- Izvoz: tekstualno polje sada ima gumbe „Kopiraj” i „Preuzmi .txt”; neuspjele kartice imaju gumb „Pokušaj ponovno”, poveznicu „Otvori na Threadsu ↗” i poruku „izvanmrežno” s automatskim ponovnim pokušajem pri ponovnom uspostavljanju veze; stil za ispis (ispisuje se samo nit).
- Odabir jezika; zadani jezik dolazi iz postavki preglednika.
- **Arhiva niti (2.0.0):** zalijepite tekst javne niti i spremite ga lokalno (samo na „Spremi”, u `localStorage`) s autorom, poveznicom, datumom objave i datumom arhiviranja. Citati u jednostavnom obliku / APA 7 / MLA 9 / Chicago, pretraživanje arhive, izvoz u Markdown (s frontmatterom), poveznice za arhiviranje (Wayback, archive.today) i „Provjeri postoji li još” (Meta oEmbed). S Threadsa se ništa ne preuzima.

## Kako se koristi

1. Otvorite stranicu i, ako želite, odaberite jezik u gornjem desnom kutu.
2. Kopirajte poveznicu javne objave s threads.com.
3. Zalijepite je u polje i pritisnite „Dodaj” (ili Enter). Objava se pojavljuje kao kartica u niti.
4. Ako se pojavi pogreška mreže/CORS-a, otvorite „Napredne postavke” i unesite CORS proxy s `https://` (po mogućnosti vlastiti).
5. „Izvezi popis” prikazuje poveznice u tekstualnom polju; kopirajte ih u datoteku. Da biste ih ponovno učitali, „Uvezi popis”, zalijepite poveznice i „Potvrdi uvoz”.
6. Pritisnite × na kartici da biste je uklonili.

## Neobavezni CORS proxy (2.1.0)

Ako preglednik blokira izravni zahtjev prema `graph.threads.net` (CORS), možete pokrenuti **vlastiti** proxy. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) je Worker bez ovisnosti (oko 60 redaka) koji prosljeđuje **samo** `https://graph.threads.net/v1.0/oembed` za poveznice na objave na Threadsu, odgovara samo jednom dopuštenom podrijetlu (varijabla `ALLOWED_ORIGIN`, zadano `https://chiuta.github.io`), ne vodi zapisnike i tvrtki Meta ne šalje nijedan vaš kolačić. U „Napredne postavke → CORS proxy” unesite `https://your-worker.workers.dev/?url=`.

**Status: eksperimentalan.** Logika je testirana sa simuliranim `fetch` (`tests/export-proxy.test.mjs`); **nije** postavljena niti testirana na stvarnom Cloudflare računu, niti prema stvarnoj krajnjoj točki tvrtke Meta. Proxy vidi vašu IP adresu i poveznice koje dodajete: pokrećite ga samo ako ga kontrolirate. Namjerno nije uključen u `index.html` (aplikacija ostaje jedna datoteka bez našeg poslužitelja); CSP stranice već dopušta veze `https:`, ali ne i `http://localhost`.

Izvozi: osim popisa poveznica kao `.txt` i `.json`, verzija 2.1.0 dodaje `.md` (jedna poveznica po retku kao Markdown popis; sadržaj objava se ne sprema, pa se ne izvozi). Lokalna arhiva već je izvozila Markdown.

## Privatnost i mreža

**Bez računa ≠ bez praćenja.**

- Pohrana: prema zadanim postavkama aplikacija ne koristi `localStorage`, `sessionStorage`, kolačiće ni IndexedDB; popis postoji samo u memoriji kartice, a vi ga sami spremate izvozom. Samo ako označite „Zapamti popis u ovom pregledniku”, poveznice (ne i sadržaj objava) zapisuju se u `localStorage` (`tfc_keep`, `tfc_list`), a brišu se kada uklonite oznaku.
- Kontaktirani poslužitelji, samo kada dodate objavu: `graph.threads.net` (oEmbed zahtjev; ili proxy koji sami postavite) i `www.threads.net` (skripta `embed.js`, kod treće strane pod kontrolom tvrtke Meta, učitan s fiksne adrese u kodu, nikada iz odgovora). `embed.js` zatim stvara iframeove koji upućuju na domene Threadsa.
- Meta vidi vašu IP adresu, podatke vašeg preglednika i objave koje gledate. Proxy koji ste postavili vi vidi vašu IP adresu, dodane poveznice i odgovore.
- Stranica sadrži CSP politiku (`meta http-equiv`) koja ograničava skripte na vlastitu skriptu (identificiranu SHA-256 hashom, bez `'unsafe-inline'`) i na `threads.net`/`threads.com`, a okvire na domene Threadsa. Kompatibilnost sa stvarnim `embed.js` nije se mogla testirati iz razvojnog okruženja (bez pristupa mreži).
- Aplikacija nema analitiku i ne šalje podatke nigdje osim kako je opisano gore. Ne traži dopuštenja preglednika.

## Ograničenja i upozorenja

- Tvrdnja da Threads oEmbed radi bez tokena od 15. lipnja 2026. potječe iz objave tvrtke Meta („Tokenless access to Meta oEmbed APIs”, blog za programere tvrtke Meta, 15.06.2026.); stara dokumentacija i dalje zahtijeva token, a ograničenja i uvjeti mogu se razlikovati — provjerite dokumentaciju tvrtke Meta.
- Uvjeti tvrtke Meta dopuštaju embed samo za prikaz; aplikacija ne izdvaja niti sprema sadržaj objava.
- Ne može automatski popisati objave profila (Meta za to ne pruža javni API).
- Ako zatvorite ili ponovno učitate stranicu dok su u niti objave, preglednik traži potvrdu (popis se ne sprema osim ako niste označili lokalno spremanje; inače upotrijebite „Izvezi popis”).
- Privatne objave, objave s dobnim ograničenjem ili geografski blokirane objave ne prikazuju se.
- Preglednik može blokirati izravni zahtjev (CORS); tada je potreban proxy, s posljedicama za privatnost opisanima gore.
- Ako naiđete na nezakonit ili štetan sadržaj, prijavite ga tvrtki Meta; aplikacija ništa ne moderira.

## Pokretanje lokalno / izvanmrežno

Preuzmite `index.html` i otvorite ga u pregledniku. Bez interneta se nijedna objava ne može učitati (aplikacija postoji za sadržaj s interneta); sučelje, provjera i uvoz/izvoz rade lokalno.

## Povijest / Dnevnik promjena

### 2.1.0 — 2026-10-27
- „Preuzmi .md” za popis poveznica, neobavezni `proxy/cloudflare-worker.js` (eksperimentalan), retci statusa/izvanmrežno, `CHANGELOG.md`. Prije: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: površine za dodir i minimalna veličina teksta.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga

### 1.2.1 — 2026-10-22
- Click-to-load za skriptu treće strane: tekst objave dohvaćen od tvrtke Meta prikazuje se kao običan tekst i poveznice; Meta embed.js učitava se s threads.net tek nakon što pritisnete „Prikaži putem Meta embeda”.
- Novi izvoz „Preuzmi .json” s dodanim URL-om, autorom i datumom za svaku objavu.
- Mobilni uređaji: nema teksta manjeg od 12 px i površine za dodir od najmanje 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. — verzija 1.0.0
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći prolaz)
- Neuspjele kartice: zasebna poruka „niste na mreži” (kada preglednik prijavi da nema veze, na 7 jezika), automatski ponovni pokušaj pri ponovnom uspostavljanju veze i poveznica „Otvori na Threadsu ↗” na izvornu objavu (otvara se samo na klik), tako da ostane korisna i bez embeda. CSP: hash ponovno izračunan.

### 11. listopada 2026. (drugi prolaz)
- Neobavezno lokalno spremanje popisa poveznica (prema zadanim postavkama isključeno) s vraćanjem na zahtjev; izvoz s „Kopiraj”/„Preuzmi .txt”; „Pokušaj ponovno” na neuspjelim karticama; stil za ispis; novi tekstovi na svih 7 jezika. CSP: hash skripte ponovno izračunan.

### 11. listopada 2026.
- Pristupačnost: sadržaj je omotan u `<main>`; axe-core prijavljuje 0 povreda pri širini od 1280 i 360 px.
- Popis se više ne gubi neočekivano: pri zatvaranju/ponovnom učitavanju kartice s objavama u niti preglednik traži potvrdu.
- CSP: `script-src` koristi SHA-256 hash umjesto `'unsafe-inline'`.
- README: ponovno potvrđena objava tvrtke Meta o oEmbedu bez tokena (15.06.2026.).

**Izvori provjereni 11.10.2026.:** developers.facebook.com — „Tokenless access to Meta oEmbed APIs” (15.06.2026.): Threads oEmbed bez tokena, ograničenja možda drukčija.

## Licenca

MIT — pogledajte datoteku `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Threads fără cont („Threads bez računa”) je preglednik javnih objava s Threadsa u jednoj datoteci, na 8 jezika. Zalijepite poveznice na pojedinačne objave; aplikacija dohvaća oEmbed od tvrtke Meta (po želji preko vašeg vlastitog HTTPS CORS proxyja) i prikazuje očišćeni embed. oEmbed odgovor nikada se ne umeće u sirovom obliku. Bez računa, bez analitike, bez pohrane preglednika, ali Meta vidi vašu IP adresu i objave koje gledate te učitava vlastiti embed.js. Licenca: MIT (pogledajte LICENSE).
