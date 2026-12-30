# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila. **Senrete:** ne — afiŝoj ŝargiĝas el Meta (graph.threads.net, embed.js) nur kiam vi aldonas ilin; la interfaco, enporto/elporto kaj la loka arkivo funkcias sen interreto.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Spektilo de publikaj afiŝoj de Threads en ununura HTML-dosiero: vi aldonas apartajn ligilojn kaj vidas ilin montrataj per la oficiala enkonstruo de Meta, sen konto, en 8 lingvoj.

**Retaplikaĵo:** https://chiuta.github.io/Threads-fara-cont/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

"Fadeno" (thread) mane konstruita el ligiloj al publikaj afiŝoj de Threads. La aplikaĵo petas la afiŝon de la oEmbed-API de Meta (`graph.threads.net/v1.0/oembed`) kaj montras ĝin en la paĝo. La interfaco ekzistas en la rumana, angla, franca, itala, hispana, portugala, germana kaj hungara. Temas pri persona, neoficiala projekto, senrilata al Meta.

## Funkcioj

- Aldono de afiŝoj per ligilo (`threads.com` / `threads.net`, en la formo `@user/post/CODE` aŭ `t/CODE`), kun strikta validigo kaj detekto de duoblaĵoj.
- Ĉiu karto havas forigan butonon; petoj en progreso estas nuligitaj je la forigo.
- Elporto de la listo (unu ligilo por linio, en tekstokampo) kaj enporto: maksimume 50 linioj por enporto, maksimume 100 afiŝoj en la fadeno, ŝargado kun limigita samtempeco; la ordo de la kartoj sekvas la ordon de la listo.
- Nedeviga kampo "CORS-prokurilo": nur `https://`, sen uzantnomo/pasvorto; ĝi povas enhavi `{url}` aŭ ricevas la kodigitan oEmbed-adreson almetitan ĉe la fino.
- Templimo de 15 sekundoj por peto, kun apartaj erarmesaĝoj (CORS/reto, templimo, malvalida prokurilo, malplena respondo).
- La oEmbed-respondo (kaj tiu de la prokurilo) estas traktata kiel nefidinda: ĝi estas analizata en inertan dokumenton kaj nur la `blockquote.text-post-media` kun teksto kaj ligiloj al `threads.net`/`threads.com` estas konservata; skriptoj, atributoj `on*`, `style` kaj adresoj `javascript:` estas forigitaj.
- Nedeviga loka konservo ("Memori la liston en ĉi tiu retumilo", defaŭlte malŝaltita): nur la ligiloj estas konservitaj, en `localStorage`; ĉe la sekva vizito aperas la butono "Restarigi konservitan liston", sen reta peto ĝis vi premas ĝin. Malŝalti ĝin forigas la konservitan liston.
- Elporto: la tekstokampo nun havas butonojn "Kopii" kaj "Elŝuti .txt"; malsukcesintaj kartoj havas butonon "Reprovi", ligilon "Malfermi en Threads ↗" kaj mesaĝon "senrete" kun aŭtomata reprovo post rekonektiĝo; presa stilo (nur la fadeno estas presata).
- Lingvoelekto; la defaŭlta lingvo venas el la agordoj de la retumilo.
- **Arkivo de fadenoj (2.0.0):** algluu la tekston de publika fadeno kaj konservu ĝin loke (nur je "Konservi", en `localStorage`) kun aŭtoro, ligilo, dato de la afiŝo kaj dato de arkivado. Citaĵoj en simpla / APA 7 / MLA 9 / Chicago formo, serĉo en la arkivo, elporto al Markdown (kun frontmatter), arkivigaj ligiloj (Wayback, archive.today) kaj "Kontroli ĉu ĝi ankoraŭ ekzistas" (Meta oEmbed). Nenio estas elŝutata el Threads.

## Kiel uzi

1. Malfermu la paĝon kaj, se vi volas, elektu la lingvon en la supra dekstra angulo.
2. Kopiu la ligilon de publika afiŝo el threads.com.
3. Algluu ĝin en la kampon kaj premu "Aldoni" (aŭ Enter). La afiŝo aperas kiel karto en la fadeno.
4. Se aperas reta/CORS-eraro, malfermu "Altnivelaj agordoj" kaj plenigu `https://` CORS-prokurilon (prefere vian propran).
5. "Elporti liston" montras la ligilojn en tekstokampo; kopiu ilin en dosieron. Por reŝargi ilin: "Enporti liston", algluu la ligilojn kaj "Konfirmi enporton".
6. Premu × sur karto por forigi ĝin.

## Nedeviga CORS-prokurilo (2.1.0)

Se la retumilo blokas la rektan peton al `graph.threads.net` (CORS), vi povas funkciigi **vian propran** prokurilon. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) estas Worker sen dependecoj (ĉirkaŭ 60 linioj), kiu plusendas **nur** `https://graph.threads.net/v1.0/oembed` por ligiloj al afiŝoj de Threads, respondas nur al unu permesita origino (variablo `ALLOWED_ORIGIN`, defaŭlte `https://chiuta.github.io`), tenas neniajn protokolojn kaj sendas al Meta neniun el viaj kuketoj. En "Altnivelaj agordoj → CORS-prokurilo" enmetu `https://your-worker.workers.dev/?url=`.

**Stato: eksperimenta.** La logiko estas testita per simulita `fetch` (`tests/export-proxy.test.mjs`); ĝi **ne** estis disponigita nek testita en reala konto de Cloudflare, nek kontraŭ la reala finpunkto de Meta. Prokurilo vidas vian IP-adreson kaj la ligilojn, kiujn vi aldonas: funkciigu ĝin nur se vi regas ĝin. Ĝi intence ne estas inkluzivita en `index.html` (la aplikaĵo restas ununura dosiero, sen servilo de ni); la CSP de la paĝo jam permesas konektojn `https:`, sed ne `http://localhost`.

Elportoj: krom la listo de ligiloj kiel `.txt` kaj `.json`, 2.1.0 aldonas `.md` (unu ligilo por linio kiel Markdown-listo; la enhavo de la afiŝoj ne estas konservata, do ĝi ne estas elportata). La loka arkivo jam elportis Markdown.

## Privateco kaj reto

**Sen konto ≠ sen spurado.**

- Konservo: defaŭlte la aplikaĵo uzas nek `localStorage`, nek `sessionStorage`, nek kuketojn, nek IndexedDB; la listo ekzistas nur en la memoro de la langeto, kaj vi mem konservas ĝin per elporto. Nur se vi markas "Memori la liston en ĉi tiu retumilo", la ligiloj (ne la enhavo de la afiŝoj) estas skribitaj en `localStorage` (`tfc_keep`, `tfc_list`), kaj ili estas forigitaj kiam vi malmarkas ĝin.
- Kontaktataj gastigantoj, nur kiam vi aldonas afiŝon: `graph.threads.net` (la oEmbed-peto; aŭ la prokurilo, kiun vi mem agordas) kaj `www.threads.net` (la skripto `embed.js`, kodo de tria partio kontrolata de Meta, ŝargita el la fiksa adreso en la kodo, neniam el la respondo). Poste `embed.js` kreas iframe-ojn kiuj montras al la domajnoj de Threads.
- Meta vidas vian IP-adreson, viajn retumilajn datumojn kaj la afiŝojn, kiujn vi spektas. Prokurilo agordita de vi vidas vian IP-adreson, la aldonitajn ligilojn kaj la respondojn.
- La paĝo enhavas CSP-politikon (`meta http-equiv`), kiu limigas skriptojn al sia propra skripto (identigita per SHA-256-haŝo, sen `'unsafe-inline'`) kaj al `threads.net`/`threads.com`, kaj kadrojn al la domajnoj de Threads. Kongruon kun la reala `embed.js` ne eblis testi el la evolua medio (sen reta aliro).
- La aplikaĵo ne havas analizilojn kaj sendas datumojn nenien krom kiel priskribite supre. Ĝi petas neniujn permesojn de la retumilo.

## Limoj kaj avertoj

- La aserto, ke oEmbed de Threads funkcias sen ĵetono ekde la 15-a de junio 2026, venas el la anonco de Meta ("Tokenless access to Meta oEmbed APIs", evoluiga blogo de Meta, 15.06.2026); la malnova dokumentaro ankoraŭ postulas ĵetonon, kaj la limoj kaj kondiĉoj povas diferenci — kontrolu la dokumentaron de Meta.
- La kondiĉoj de Meta permesas la enkonstruon nur por montrado; la aplikaĵo ne ĉerpas nek konservas la enhavon de la afiŝoj.
- Ĝi ne povas aŭtomate listigi la afiŝojn de profilo (Meta ne provizas publikan API por tio).
- Se vi fermas aŭ reŝargas la paĝon kiam estas afiŝoj en la fadeno, la retumilo petas konfirmon (la listo ne estas konservata krom se vi markis lokan konservon; alie uzu "Elporti liston").
- Privataj afiŝoj, afiŝoj kun aĝlimigo aŭ geografie blokitaj afiŝoj ne estas montrataj.
- La retumilo povas bloki la rektan peton (CORS); tiam necesas prokurilo, kun la privatecaj implicoj menciitaj supre.
- Se vi renkontas kontraŭleĝan aŭ damaĝan enhavon, raportu ĝin al Meta; la aplikaĵo moderigas nenion.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. Sen interreto neniu afiŝo povas esti ŝargita (la aplikaĵo ekzistas por enhavo el la interreto); la interfaco, la validigo kaj enporto/elporto funkcias loke.

## Historio / Ŝanĝprotokolo

### 2.1.0 — 2026-10-27
- "Elŝuti .md" por la listo de ligiloj, nedeviga `proxy/cloudflare-worker.js` (eksperimenta), linioj pri stato/senrete, `CHANGELOG.md`. Antaŭe: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.1 — 2026-10-22
- Click-to-load por la skripto de tria partio: la teksto de la afiŝo ricevita de Meta estas montrata kiel simpla teksto kaj ligiloj; embed.js de Meta estas ŝargita el threads.net nur post kiam vi premas "Montri kun la enkonstruo de Meta".
- Nova elporto "Elŝuti .json" kun URL, aŭtoro kaj dato aldonitaj por ĉiu afiŝo.
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datumoj (fff-kit).

### 12 oktobro 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026 (tria pasigo)
- Malsukcesintaj kartoj: aparta mesaĝo "vi estas senrete" (kiam la retumilo raportas mankon de konekto, en 7 lingvoj), aŭtomata reprovo post rekonektiĝo kaj la ligilo "Malfermi en Threads ↗" al la originala afiŝo (malfermata nur per klako), por ke ĝi restu utila eĉ sen la enkonstruo. CSP: haŝo rekalkulita.

### 11 oktobro 2026 (dua pasigo)
- Nedeviga loka konservo de la listo de ligiloj (defaŭlte malŝaltita) kun restarigo laŭpete; elporto kun "Kopii"/"Elŝuti .txt"; "Reprovi" sur malsukcesintaj kartoj; presa stilo; novaj tekstoj en ĉiuj 7 lingvoj. CSP: haŝo de la skripto rekalkulita.

### 11 oktobro 2026
- Alirebleco: la enhavo estas envolvita en `<main>`; axe-core raportas 0 malobservojn je 1280 kaj 360 px.
- La listo ne plu perdiĝas neatendite: kiam oni fermas/reŝargas la langeton kun afiŝoj en la fadeno, la retumilo petas konfirmon.
- CSP: `script-src` uzas SHA-256-haŝon anstataŭ `'unsafe-inline'`.
- README: la anonco de Meta pri oEmbed sen ĵetono (15.06.2026) estis rekonfirmita.

**Fontoj kontrolitaj la 11.10.2026:** developers.facebook.com — "Tokenless access to Meta oEmbed APIs" (15.06.2026): oEmbed de Threads sen ĵetono, limoj eble malsamaj.

## Permesilo

MIT — vidu la dosieron `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Threads fără cont ("Threads sen konto") estas ununura-dosiera spektilo de publikaj afiŝoj de Threads, en 8 lingvoj. Vi algluas ligilojn al apartaj afiŝoj; ĝi akiras la oEmbed de Meta (laŭvole per via propra HTTPS CORS-prokurilo) kaj montras purigitan enkonstruon. La oEmbed-respondo neniam estas injektata kruda. Sen konto, sen analizado, sen konservo en la retumilo, sed Meta vidas vian IP-adreson kaj la afiŝojn, kiujn vi spektas, kaj ŝargas sian propran embed.js. Permesilo: MIT (vidu LICENSE).
