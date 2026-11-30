# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ang o agorutno data kana sas nevikerdo:** 2026-11-22

**Stari:** stabili. **Offline:** na — o posturi ladjon katar Meta (graph.threads.net, embed.js) numai kana tu on thos; o interfața, o import/export thaj o arhiva locală kerèn buti bi internetosko.

Ćhiba e interfațaki: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh dikhutno vaś o publika posturi katar Threads ando jekh HTML fișieri: tu thos jekh-jekh e linkuri thaj dikhes len sar ni dikhle prin o oficialo embed e Metako, bi kontosko, ando 8 ćhiba.

**Bući ando traiu:** https://chiuta.github.io/Threads-fara-cont/

![Fotografia e ekranosko](screenshot.en.png)

## So si

Jekh "thread" (ața) kerdo vas katar linkuri ki publika posturi katar Threads. O aplikația pućhel o post katar o oEmbed API e Metako (`graph.threads.net/v1.0/oembed`) thaj le sikavel ki pagina. O interfața si ando romanes, anglikanes, fransuzitiko, italiano, spaniolo, portugalo, nemcesko thaj ungrikano ćhib. Si jekh personalo, neoficialo proiecto, bi ligaturako Metaha.

## Funcții

- Thoviben e postura prin link (`threads.com` / `threads.net`, ando forma `@user/post/CODE` vaj `t/CODE`), strikto verificarea thaj aćhaviben e dublurengo.
- Sakhi karta si la jekh buton vaś te mekel la avri; e cerkhe so si ando drom ačhen kana mekes la avri.
- Export e listako (jekh link pe rând, ando jekh text-câmp) thaj import: maximum 50 rânduri pe import, maximum 100 postura ando thread, ladjipe limitirimen paralelismosa; o rândo e kartengo urmil o rândo e listako.
- Opcionalo câmp "CORS proxy": numai `https://`, bi username/parola; šaj te avel ande lo `{url}` vaj lel o kodirimen oEmbed URL thodo ando agor.
- Timeout 15 sekunde pe cerka, kaj sas diferite mesaje e eroresko (CORS/rețea, timeout, proxy nevalid, lava bi ćhuči).
- O gelo-pale e oEmbed (thaj o gelo-pale e proxy) si dino sar bi patjivalo: si analizimen ando jekh inerto dokumento thaj pel numai `blockquote.text-post-media` ko text thaj linkuri ki `threads.net`/`threads.com`; scripturile, atributele `on*`, `style` thaj URL-urile `javascript:` si skoldine.
- Opcionalo local ćhivipe (“Aspomen i lista ande kava browser”, bi aktivimen implicit): pelen numai e linkuri, ando `localStorage`; ko aver dikhipe ikljol o buton “Restaurisar i ćhivdi lista”, bi cerka ki rețea ji kana na dabes. Te mekes les, skoldol i ćhivdi lista.
- Export: o text-câmp si les akana butonuri “Kopiisar” thaj “Čhiv .txt”; e kartė so ćhinde si le buton “Probisar palpale”, link “Putar ki Threads ↗” thaj mesaj “offline” kaj automato proba palpale kana avel i konexiuni; stilo vaś printarisaripe (printarel pes numai o thread).
- Selectorosko e ćhibako; o ćhib implicito avel katar e setări e browserosko.
- **Arhiva e thread-engi (2.0.0):** lipisar o text e jekhe publikane thread-esko thaj ćhiv les locală (numai kana dabes “Ćhiv”, ando `localStorage`) le autoriha, linkiha, data e postosko thaj data e arhivakiri. Citări ande simplo / APA 7 / MLA 9 / Chicago, rodipe ando arhiva, export Markdown (frontmatter-ha), linkuri vaś arhivisaripe (Wayback, archive.today) thaj “Verifikisar te si ande-kana” (Meta oEmbed). Ni ladjol ni khanči katar Threads.

## Sar te kames

1. Putar i pagina thaj, te kames, alosar i ćhib ando agor opral-ćacho.
2. Kopiisar o link e jekhe publikane postosko katar threads.com.
3. Lipisar les ando câmp thaj dab “Ćhiv” (vaj Enter). O post ikljol sar karta ando thread.
4. Te ikljol jekh eroare rețea/CORS, putar “Setări avancime” thaj ćhiv jekh CORS proxy `https://` (maj lačho o ćiro).
5. “Exportisar i lista” sikavel e linkuri ande jekh text-câmp; kopiisar len ando jekh fișieri. Te ladjes len palpale, “Importisar i lista”, lipisar e linkuri thaj “Confirmisar o import”.
6. Dab × ki karta te skoldes la.

## Opcionalo CORS proxy (2.1.0)

Te o browser blochil o direkto cerka ko `graph.threads.net` (CORS), šaj te ćhal **tiro** proxy. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) si jekh Worker bi dependențe (maj but 60 rânduri) kaj bićhavel **numai** ko `https://graph.threads.net/v1.0/oembed` vaś e linkuri e Threads postosko, dinel gelo-pale numai jekhe permisimen origineske (variabila `ALLOWED_ORIGIN`, implicit `https://chiuta.github.io`), na ćhivel jurnale thaj na bićhavel ni jekh tire cookie-uri ki Meta. Ando “Setări avancime → CORS proxy” ćhiv `https://your-worker.workers.dev/?url=`.

**Stari: experimentali.** I logika si testimen jekh simulimen `fetch`-esa (`tests/export-proxy.test.mjs`); **na** si instalimen thaj testimen ko jekh ćaćo kont Cloudflare, ni ko ćivo endpoint Meta. Jekh proxy dikhel tiro IP thaj e linkuri so thos: ćhal les numai te kontrolis les perdal. Na si ćhivdo ando `index.html` specifikes (o aplikația ačhel jekh fișieri bi amaro server); o CSP e paginako permitil dejá konexiuni `https:`, numa na `http://localhost`.

Exporturi: pale e lista e linkurengi sar `.txt` thaj `.json`, i 2.1.0 ćhivel `.md` (jekh link pe rând sar lista Markdown; o conținutul e postengo na pelo, avri na si exportimen). I arhiva locală exportil dejá Markdown.

## Privatesi thaj rețea

**Bi kontosko ≠ bi urmaribeskoro.**

- Ćhivipe: implicit o aplikația na lel `localStorage`, `sessionStorage`, cookie-uri vaj IndexedDB; i lista si numai ando memoria e tabosko thaj tu ćhives la prin export. Numai te markis “Aspomen i lista ande kava browser”, e linkuri (na o conținutul e postengo) pelen ando `localStorage` (`tfc_keep`, `tfc_list`) thaj skoldon kana demarkis.
- Hosturi kontaktimen, numai kana thos jekh post: `graph.threads.net` (i cerka oEmbed; vaj o proxy so konfigurisardan korkoro) thaj `www.threads.net` (o script `embed.js`, kod katar trito sektori kontrolimen katar Meta, ladino katar i fiksi adresa ando kod, ni kana katar o gelo-pale). Pala kava `embed.js` kerel iframe-uri so sikavèn ki domeniuri Threads.
- Meta dikhel tiro IP, e date e browserosko thaj e postura so dikhes. Jekh proxy konfigurisardo tutar dikhel tiro IP, e linkuri so thodan thaj e gelo-pale.
- I pagina si la jekh politika CSP (`meta http-equiv`) kaj limitil e scripturen ko pesko script (identifikimen jekh hash SHA-256, bi `'unsafe-inline'`) thaj ki `threads.net`/`threads.com`, thaj e frame-uri ki domeniuri Threads. I kompatibilitatea le ćaćone `embed.js`-eha na šaj sas testimen katar o mediu e dezvoltarisaripaski (bi accesso ki rețea).
- O aplikația nai la analitika thaj na bićhavel date ni kaj avre sar sar si phendo opral. Na manglel ni jekh permisiuni e browserosko.

## Limitări thaj avertismente

- O phenipe kaj o oEmbed e Threadsko kerel buti bi token katar 15 Iunie 2026 avel katar o anunț e Metako (“Tokenless access to Meta oEmbed APIs”, blogo e dezvoltatorengo e Metako, 15.06.2026); i purani dokumentația manglel dejá token, thaj e limiti thaj e condiții šaj te si aver — verifikisar i dokumentația e Metako.
- E termenuri e Metako permitin o embed numai vaś sikavipe; o aplikația na lel ni na rakhel o conținutul e postengo.
- Na šaj te listuisarel automato e postura jekhe profilesko (Meta na del publiko API vaś kava).
- Te phandes vaj te ladjes palpale i pagina kana si postura ando thread, o browser puchel konfirmaripe (i lista na pel te na markisardan o local ćhivipe; aver kerdo, ćhal “Exportisar i lista”).
- E postura privatè, limitimen pe vârsta vaj blochimen geografikane na sikavòn pes.
- O browser šaj te blochil o direkto cerka (CORS); atunči si nevoja vaś jekh proxy, e implicațiengiha vaś i privatesi so si phende opral.
- Te arakhes conținut ilegalo vaj ghavno, mekh les ki Meta; o aplikația na moderil khanči.

## Ćhalipe locală / offline

Ladje `index.html` thaj putar les ando jekh browser. Bi internetosko ni jekh post šaj te ladjol (o aplikația si vaś conținut katar internet); o interfața, i validarea thaj o import/export kerèn buti locală.

## Istoria / Jurnalo e ćhimbenengo

### 2.1.0 — 2026-10-27
- “Ladje .md” vaś i lista e linkurengi, opcionalo `proxy/cloudflare-worker.js` (experimentali), rânduri stari/offline, `CHANGELOG.md`. Maj anglal: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ținte vaś o atingeripe thaj mikli mărimea e textosko.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, protecția pale clickjacking

### 1.2.1 — 2026-10-22
- Click-to-load vaś o script katar trito sektori: o text e postosko lino katar Meta sikavel pes sar text simplo thaj linkuri; o embed.js katar Meta ladjol katar threads.net numai pala so dabes “Sikav le embed-iha Meta”.
- Neva export “Ladje .json” le URL, autor thaj data thode vaś sakhi post.
- Mobil: ni jekh text tele 12 px thaj ținte vaś o atingeripe sagda 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Backup thaj etichetarea e datengi (fff-kit).

### 12 oktombre 2026 — versia 1.0.0
- 1.0.0 — 2026-10-12: i versia thaj i data e agorutne neviker sikavel pes ando aplikația

### 11 oktombre 2026 (o tritono pasaj)
- Kartė so ćhinde: diferito mesaj “san offline” (kana o browser phenel kaj nai konexiuni, ando 7 ćhiba), automato proba palpale kana avel i konexiuni thaj o link “Putar ki Threads ↗” ki aćhi post (putardol numai kana dabes), te ačhel e ćaćo bi embed. CSP: o hash si palpale kalkulimen.

### 11 oktombre 2026 (o dujto pasaj)
- Opcionalo local ćhivipe e listako e linkurengo (bi aktivimen implicit), restaurarea ki mangipe; export “Kopiisar”/“Ladje .txt”-ha; “Probisar palpale” ki kartė so ćhinde; stilo vaś printarisaripe; neve texturi ando sa e 7 ćhiba. CSP: o hash e script-esko si palpale kalkulimen.

### 11 oktombre 2026
- Accesibilitatea: o conținut si ćhivdo ando `<main>`; axe-core phenel 0 încălcări ki 1280 thaj 360 px.
- I lista na našavel pes neașteptat: kana phandes/ladjes palpale o tab ko postura ando thread, o browser puchel konfirmaripe.
- CSP: `script-src` ćhal jekh hash SHA-256 ando than e `'unsafe-inline'`.
- README: o anunț e Metako vaś oEmbed bi token (15.06.2026) si konfirmimen palpale.

**Surse verificime ko 11.10.2026:** developers.facebook.com — “Tokenless access to Meta oEmbed APIs” (15.06.2026): oEmbed Threads bi token, limitile šaj te si aver.

## Licența

MIT — dikh o fișieri `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumat

Threads fără cont (“Threads bi kontosko”) si jekh dikhutno ande jekh fișieri vaś e publika postura katar Threads, ando 8 ćhiba. Lipisares e linkuri e jekh-jekhe postengo; lel o oEmbed e Metako (opcional prin tiro korkoro HTTPS CORS proxy) thaj sikavel jekh embed kuratimen. O gelo-pale oEmbed ni kana ćhivel pes kruda. Bi kontosko, bi analitika, bi ćhivipe ko browser, numa Meta dikhel tiro IP thaj e postura so dikhes thaj ladjel pesko embed.js. Licența: MIT (dikh LICENSE).
