# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Gjendja:** e qëndrueshme. **Pa internet:** jo — postimet ngarkohen nga Meta (graph.threads.net, embed.js) vetëm kur i shtoni; ndërfaqja, importi/eksporti dhe arkivi lokal funksionojnë pa internet.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një shfaqës i postimeve publike të Threads në një skedar të vetëm HTML: shtoni lidhje individuale dhe i shihni të shfaqura përmes ngulitjes zyrtare të Meta-s, pa llogari, në 8 gjuhë.

**Aplikacioni në linjë:** https://chiuta.github.io/Threads-fara-cont/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një «thread» (fije) i ndërtuar me dorë nga lidhje drejt postimeve publike të Threads. Aplikacioni kërkon postimin nga API-ja oEmbed e Meta-s (`graph.threads.net/v1.0/oembed`) dhe e shfaq në faqe. Ndërfaqja ekziston në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht. Është një projekt personal, jozyrtar, pa lidhje me Meta-n.

## Veçoritë

- Shtimi i postimeve me lidhje (`threads.com` / `threads.net`, në formën `@user/post/CODE` ose `t/CODE`), me vlerësim të rreptë dhe zbulim të dublikatave.
- Çdo kartë ka një buton heqjeje; kërkesat në vazhdim anulohen kur hiqet karta.
- Eksport i listës (një lidhje për rresht, në një fushë teksti) dhe import: më së shumti 50 rreshta për import, më së shumti 100 postime në thread, ngarkim me konkurrencë të kufizuar; rendi i kartave ndjek rendin e listës.
- Fushë opsionale «proxy CORS»: vetëm `https://`, pa emër përdoruesi/fjalëkalim; mund të përmbajë `{url}` ose merr adresën e koduar oEmbed të shtuar në fund.
- Afat 15 sekondash për çdo kërkesë, me mesazhe gabimi të dallueshme (CORS/rrjet, skadim afati, proxy i pavlefshëm, përgjigje boshe).
- Përgjigja oEmbed (dhe ajo e proxy-t) trajtohet si e pabesueshme: analizohet në një dokument inert dhe mbahet vetëm `blockquote.text-post-media` me tekst dhe lidhje drejt `threads.net`/`threads.com`; skriptet, atributet `on*`, `style` dhe adresat `javascript:` hiqen.
- Ruajtje opsionale lokale («Mbaj mend listën në këtë shfletues», e çaktivizuar si parazgjedhje): mbahen vetëm lidhjet, në `localStorage`; në vizitën tjetër shfaqet butoni «Rikthe listën e ruajtur», pa asnjë kërkesë rrjeti derisa ta shtypni. Çaktivizimi fshin listën e ruajtur.
- Eksport: fusha e tekstit tani ka butonat «Kopjo» dhe «Shkarko .txt»; kartat e dështuara kanë butonin «Provo sërish», lidhjen «Hap në Threads ↗» dhe një mesazh «pa internet» me riprovim automatik kur rikthehet lidhja; stil shtypjeje (shtypet vetëm thread-i).
- Zgjedhës gjuhe; gjuha e parazgjedhur vjen nga cilësimet e shfletuesit.
- **Arkivi i thread-eve (2.0.0):** ngjitni tekstin e një thread-i publik dhe ruajeni lokalisht (vetëm kur shtypni «Ruaj», në `localStorage`) me autorin, lidhjen, datën e postimit dhe datën e arkivimit. Citime në formë të thjeshtë / APA 7 / MLA 9 / Chicago, kërkim në arkiv, eksport në Markdown (me frontmatter), lidhje arkivimi (Wayback, archive.today) dhe «Kontrollo nëse ekziston ende» (Meta oEmbed). Nga Threads nuk shkarkohet asgjë.

## Si përdoret

1. Hapni faqen dhe, nëse dëshironi, zgjidhni gjuhën nga këndi lart djathtas.
2. Kopjoni lidhjen e një postimi publik nga threads.com.
3. Ngjitni atë në fushë dhe shtypni «Shto» (ose Enter). Postimi shfaqet si kartë në thread.
4. Nëse shfaqet një gabim rrjeti/CORS, hapni «Cilësime të avancuara» dhe plotësoni një proxy CORS `https://` (mundësisht tuajin).
5. «Eksporto listën» i shfaq lidhjet në një fushë teksti; kopjojini në një skedar. Për t'i ngarkuar sërish: «Importo listën», ngjitni lidhjet dhe «Konfirmo importin».
6. Shtypni × te një kartë për ta hequr.

## Proxy CORS opsional (2.1.0)

Nëse shfletuesi bllokon kërkesën e drejtpërdrejtë drejt `graph.threads.net` (CORS), mund të ekzekutoni proxy-n **tuaj**. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) është një Worker pa varësi (rreth 60 rreshta) që përcjell **vetëm** `https://graph.threads.net/v1.0/oembed` për lidhjet e postimeve të Threads, i përgjigjet vetëm një origjine të lejuar (ndryshorja `ALLOWED_ORIGIN`, e parazgjedhur `https://chiuta.github.io`), nuk mban regjistra dhe nuk i dërgon Meta-s asnjë nga cookie-t tuaja. Te «Cilësime të avancuara → Proxy CORS» shkruani `https://your-worker.workers.dev/?url=`.

**Gjendja: eksperimentale.** Logjika është testuar me një `fetch` të simuluar (`tests/export-proxy.test.mjs`); **nuk** është vendosur dhe as testuar në një llogari reale Cloudflare, as kundrejt pikës përfundimtare reale të Meta-s. Një proxy sheh IP-në tuaj dhe lidhjet që shtoni: ekzekutojeni vetëm nëse e kontrolloni ju. Nuk është përfshirë qëllimisht në `index.html` (aplikacioni mbetet një skedar i vetëm, pa server tonin); CSP-ja e faqes tashmë lejon lidhje `https:`, por jo `http://localhost`.

Eksportet: përveç listës së lidhjeve si `.txt` dhe `.json`, 2.1.0 shton `.md` (një lidhje për rresht si listë Markdown; përmbajtja e postimeve nuk ruhet, ndaj nuk eksportohet). Arkivi lokal e eksportonte tashmë Markdown-in.

## Privatësia dhe rrjeti

**Pa llogari ≠ pa gjurmim.**

- Ruajtja: si parazgjedhje aplikacioni nuk përdor `localStorage`, `sessionStorage`, cookie ose IndexedDB; lista ekziston vetëm në kujtesën e skedës, dhe e ruani vetë përmes eksportit. Vetëm nëse shënoni «Mbaj mend listën në këtë shfletues», lidhjet (jo përmbajtja e postimeve) shkruhen në `localStorage` (`tfc_keep`, `tfc_list`) dhe fshihen kur hiqni shenjën.
- Hostet që kontaktohen, vetëm kur shtoni një postim: `graph.threads.net` (kërkesa oEmbed; ose proxy-ja që konfiguroni ju vetë) dhe `www.threads.net` (skripti `embed.js`, kod i palës së tretë i kontrolluar nga Meta, i ngarkuar nga adresa e fiksuar në kod, kurrë nga përgjigjja). Pastaj `embed.js` krijon iframe që drejtojnë te domenet e Threads.
- Meta sheh adresën tuaj IP, të dhënat e shfletuesit dhe postimet që shikoni. Një proxy i konfiguruar nga ju sheh IP-në tuaj, lidhjet e shtuara dhe përgjigjet.
- Faqja përmban një politikë CSP (`meta http-equiv`) që i kufizon skriptet te skripti i vet (i identifikuar me një hash SHA-256, pa `'unsafe-inline'`) dhe te `threads.net`/`threads.com`, dhe kornizat te domenet e Threads. Përputhshmëria me `embed.js` real nuk mund të testohej nga mjedisi i zhvillimit (pa qasje në rrjet).
- Aplikacioni nuk ka analitikë dhe nuk dërgon të dhëna askund përveçse siç përshkruhet më sipër. Nuk kërkon asnjë leje nga shfletuesi.

## Kufizime dhe paralajmërime

- Pohimi se oEmbed i Threads funksionon pa token që nga 15 qershori 2026 vjen nga njoftimi i Meta-s («Tokenless access to Meta oEmbed APIs», blogu i zhvilluesve të Meta-s, 15.06.2026); dokumentacioni i vjetër kërkon ende token, dhe kufijtë e kushtet mund të ndryshojnë — kontrolloni dokumentacionin e Meta-s.
- Kushtet e Meta-s e lejojnë ngulitjen vetëm për shfaqje; aplikacioni nuk nxjerr dhe nuk mban përmbajtjen e postimeve.
- Nuk mund të listojë automatikisht postimet e një profili (Meta nuk ofron API publike për këtë).
- Nëse e mbyllni ose e ringarkoni faqen kur ka postime në thread, shfletuesi kërkon konfirmim (lista nuk ruhet nëse nuk keni shënuar ruajtjen lokale; përndryshe përdorni «Eksporto listën»).
- Postimet private, me kufizim moshe ose të bllokuara gjeografikisht nuk shfaqen.
- Shfletuesi mund ta bllokojë kërkesën e drejtpërdrejtë (CORS); atëherë nevojitet një proxy, me pasojat për privatësinë të përmendura më sipër.
- Nëse hasni në përmbajtje të paligjshme ose të dëmshme, raportojeni te Meta; aplikacioni nuk moderon asgjë.

## Ekzekutimi lokal / pa internet

Shkarkoni `index.html` dhe hapeni në një shfletues. Pa internet nuk mund të ngarkohet asnjë postim (aplikacioni ekziston për përmbajtje nga interneti); ndërfaqja, vlerësimi dhe importi/eksporti funksionojnë lokalisht.

## Historiku / Ditari i ndryshimeve

### 2.1.0 — 2026-10-27
- «Shkarko .md» për listën e lidhjeve, `proxy/cloudflare-worker.js` opsional (eksperimental), rreshta gjendjeje/pa internet, `CHANGELOG.md`. Më parë: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: zona prekjeje dhe madhësi minimale teksti.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.1 — 2026-10-22
- Click-to-load për skriptin e palës së tretë: teksti i postimit i marrë nga Meta shfaqet si tekst i thjeshtë dhe lidhje; embed.js i Meta-s ngarkohet nga threads.net vetëm pasi të shtypni «Shfaq me ngulitjen e Meta-s».
- Eksport i ri «Shkarko .json» me URL, autor dhe datë të shtuara për çdo postim.
- Celular: pa tekst nën 12 px dhe zona prekjeje prej të paktën 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 — versioni 1.0.0
- 1.0.0 — 2026-10-12: në aplikacion shfaqen versioni dhe data e përditësimit të fundit

### 11 tetor 2026 (kalimi i tretë)
- Kartat e dështuara: mesazh i dallueshëm «jeni pa internet» (kur shfletuesi raporton mungesë lidhjeje, në 7 gjuhë), riprovim automatik kur rikthehet lidhja dhe lidhja «Hap në Threads ↗» drejt postimit origjinal (hapet vetëm me klikim), që të mbetet i dobishëm edhe pa ngulitjen. CSP: hash-i u rillogarit.

### 11 tetor 2026 (kalimi i dytë)
- Ruajtje opsionale lokale e listës së lidhjeve (e çaktivizuar si parazgjedhje) me rikthim sipas kërkesës; eksport me «Kopjo»/«Shkarko .txt»; «Provo sërish» te kartat e dështuara; stil shtypjeje; tekste të reja në të 7 gjuhët. CSP: hash-i i skriptit u rillogarit.

### 11 tetor 2026
- Aksesueshmëria: përmbajtja është e mbështjellë në `<main>`; axe-core raporton 0 shkelje në 1280 dhe 360 px.
- Lista nuk humbet më papritur: kur mbyllet/ringarkohet skeda me postime në thread, shfletuesi kërkon konfirmim.
- CSP: `script-src` përdor një hash SHA-256 në vend të `'unsafe-inline'`.
- README: njoftimi i Meta-s për oEmbed pa token (15.06.2026) u rikonfirmua.

**Burimet e verifikuara më 11.10.2026:** developers.facebook.com — «Tokenless access to Meta oEmbed APIs» (15.06.2026): oEmbed i Threads pa token, kufij ndoshta të ndryshëm.

## Licenca

MIT — shihni skedarin `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Threads fără cont («Threads pa llogari») është një shfaqës me një skedar të vetëm për postimet publike të Threads, në 8 gjuhë. Ngjitni lidhje postimesh individuale; ai merr oEmbed-in e Meta-s (opsionalisht përmes proxy-t tuaj HTTPS CORS) dhe shfaq një ngulitje të pastruar. Përgjigjja oEmbed nuk injektohet kurrë e papërpunuar. Pa llogari, pa analitikë, pa ruajtje në shfletues, por Meta sheh IP-në tuaj dhe postimet që shikoni, dhe ngarkon embed.js-in e vet. Licenca: MIT (shihni LICENSE).
