# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 22 Novembris 2026

**Condicio:** stabilis. **Sine rete:** minime — nuntii a Meta (graph.threads.net, embed.js) tantum cum eos addis onerantur; interfacies, importatio/exportatio et tabularium locale sine interrete operantur.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Inspector nuntiorum publicorum Threads in uno tabulario HTML: nexus singulos addis eosque per publicam Meta inclusionem ostensos vides, sine ratione, in 8 linguis.

**Applicatio in rete:** https://chiuta.github.io/Threads-fara-cont/

![Imago pantheae](screenshot.en.png)

## Quid sit

«Filum» (thread) manu constructum ex nexibus ad nuntios publicos Threads. Applicatio nuntium a Meta oEmbed API (`graph.threads.net/v1.0/oembed`) petit eumque in pagina exhibet. Interfacies exstat Romanice, Anglice, Gallice, Italice, Hispanice, Lusitane, Theodisce et Hungarice. Est incoeptum privatum, non officiale, a Meta alienum.

## Facultates

- Nuntii per nexum addendi (`threads.com` / `threads.net`, forma `@user/post/CODE` vel `t/CODE`), cum validatione stricta et duplicatorum deprehensione.
- Quaelibet charta globulum removendi habet; petitiones in cursu removendo revocantur.
- Exportatio indicis (unus nexus in linea, in area textus) et importatio: ad summum 50 lineae in una importatione, ad summum 100 nuntii in filo, onus cum concurrentia limitata; ordo chartarum ordinem indicis sequitur.
- Campus facultativus «procurator CORS»: `https://` tantum, sine nomine usoris/signo arcano; `{url}` continere potest vel inscriptionem oEmbed codicatam in fine adiunctam accipit.
- Terminus 15 secundorum pro petitione, cum nuntiis erroris distinctis (CORS/rete, tempus exactum, procurator invalidus, responsum vacuum).
- Responsum oEmbed (et procuratoris) ut non fidum tractatur: in documentum iners resolvitur et solum `blockquote.text-post-media` cum textu et nexibus ad `threads.net`/`threads.com` servatur; scripta, attributa `on*`, `style` et inscriptiones `javascript:` removentur.
- Repositio localis facultativa («Indicem in hoc navigatro memento», sua sponte exstincta): nexus tantum servantur, in `localStorage`; in proxima visitatione globulus «Indicem repositum restitue» apparet, sine ulla petitione retis donec eum premas. Exstinctio indicem repositum delet.
- Exportatio: area textus nunc globulos «Exscribe» et «Depone .txt» habet; chartae defectae globulum «Iterum tempta», nexum «Aperi in Threads ↗» et nuntium «sine rete» cum automatica iteratione ad nexum restitutum habent; stilus impressionis (filum tantum imprimitur).
- Selector linguae; lingua sua sponte ex optionibus navigatri sumitur.
- **Tabularium filorum (2.0.0):** textum fili publici infige et localiter repone (tantum cum «Repone» premitur, in `localStorage`) cum auctore, nexu, die nuntii et die tabularii. Citationes in forma simplici / APA 7 / MLA 9 / Chicago, inquisitio in tabulario, exportatio in Markdown (cum frontmatter), nexus tabularii (Wayback, archive.today) et «Proba num adhuc exstet» (Meta oEmbed). Nihil ex Threads deponitur.

## Quomodo adhibeatur

1. Paginam aperi et, si vis, linguam ex angulo superiore dextro elige.
2. Nexum nuntii publici ex threads.com exscribe.
3. In campum infige et preme «Adde» (vel Enter). Nuntius ut charta in filo apparet.
4. Si error retis/CORS apparet, «Optiones provectae» aperi et procuratorem CORS `https://` imple (optime tuum proprium).
5. «Indicem exporta» nexus in area textus ostendit; eos in tabularium exscribe. Ut iterum onerentur: «Indicem importa», nexus infige et «Importationem confirma».
6. Preme × in charta ut removeatur.

## Procurator CORS facultativus (2.1.0)

Si navigator petitionem directam ad `graph.threads.net` prohibet (CORS), procuratorem **tuum** operari potes. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) est Worker sine dependentiis (circiter 60 lineae) qui **solum** `https://graph.threads.net/v1.0/oembed` pro nexibus nuntiorum Threads transmittit, uni tantum origini permissae respondet (variabilis `ALLOWED_ORIGIN`, sua sponte `https://chiuta.github.io`), nullas acta servat et nullas e tuis crustulis ad Meta mittit. In «Optiones provectae → Procurator CORS» inscribe `https://your-worker.workers.dev/?url=`.

**Condicio: experimentalis.** Ratio simulato `fetch` probata est (`tests/export-proxy.test.mjs`); in vera ratione Cloudflare **non** est instituta nec probata, neque contra verum terminum Meta. Procurator inscriptionem IP tuam et nexus a te additos videt: eum tantum operare si eum regis. Consulto in `index.html` non includitur (applicatio unum tabularium manet, sine servo nostro); CSP paginae iam nexus `https:` permittit, sed non `http://localhost`.

Exportationes: praeter indicem nexuum ut `.txt` et `.json`, 2.1.0 addit `.md` (unus nexus in linea ut index Markdown; contentum nuntiorum non servatur, itaque non exportatur). Tabularium locale iam Markdown exportabat.

## Secretum et rete

**Sine ratione ≠ sine vestigiis.**

- Repositio: sua sponte applicatio nec `localStorage`, nec `sessionStorage`, nec crustula, nec IndexedDB adhibet; index in sola memoria tabulae exstat, tuque ipse eum per exportationem reponis. Tantum si «Indicem in hoc navigatro memento» signas, nexus (non contentum nuntiorum) in `localStorage` scribuntur (`tfc_keep`, `tfc_list`) et delentur cum signum tollis.
- Hospites contacti, tantum cum nuntium addis: `graph.threads.net` (petitio oEmbed; vel procurator a te ipso dispositus) et `www.threads.net` (scriptum `embed.js`, codex tertiae partis a Meta rectus, ex inscriptione fixa in codice onustus, numquam ex responso). Deinde `embed.js` iframes ad dominia Threads spectantes creat.
- Meta inscriptionem tuam IP, data navigatri et nuntios quos spectas videt. Procurator a te dispositus IP tuam, nexus additos et responsa videt.
- Pagina politicam CSP (`meta http-equiv`) continet, quae scripta ad suum scriptum (hash SHA-256 designatum, sine `'unsafe-inline'`) et ad `threads.net`/`threads.com` limitat, et frames ad dominia Threads. Congruentia cum vero `embed.js` ex ambitu evolutionis probari non potuit (sine aditu ad rete).
- Applicatio analytica caret nec data usquam mittit nisi ut supra descriptum est. Nullas licentias navigatri petit.

## Termini et monita

- Assertio oEmbed Threads sine tessera ex die 15 Iunii 2026 operari ex nuntio Meta oritur («Tokenless access to Meta oEmbed APIs», diarium evolutorum Meta, 15.06.2026); vetus documentatio adhuc tesseram postulat, et termini condicionesque differre possunt — documentationem Meta inspice.
- Condiciones Meta inclusionem ad ostentationem tantum permittunt; applicatio contentum nuntiorum nec extrahit nec servat.
- Nuntios profili automatice enumerare non potest (Meta nullam API publicam ad hoc praebet).
- Si paginam claudis vel iterum oneras cum nuntii in filo sunt, navigator confirmationem petit (index non servatur nisi repositionem localem signasti; alioquin «Indicem exporta» adhibe).
- Nuntii privati, aetate limitati vel geographice prohibiti non ostenduntur.
- Navigator petitionem directam prohibere potest (CORS); tum procurator necessarius est, cum consectariis secreti supra memoratis.
- Si in contentum illicitum vel noxium incidis, Meta nuntia; applicatio nihil moderatur.

## Operatio localis / sine rete

`index.html` depone et in navigatro aperi. Sine interrete nullus nuntius onerari potest (applicatio ad contentum ex interrete exstat); interfacies, validatio et importatio/exportatio localiter operantur.

## Historia / Index mutationum

### 2.1.0 — 2026-10-27
- «Depone .md» pro indice nexuum, `proxy/cloudflare-worker.js` facultativus (experimentalis), lineae condicionis/sine rete, `CHANGELOG.md`. Antea: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: scopi tactus et minima magnitudo textus.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.2.1 — 2026-10-22
- Click-to-load pro scripto tertiae partis: textus nuntii a Meta receptus ut textus simplex et nexus ostenditur; embed.js a Meta ex threads.net tantum onustus est postquam «Ostende cum inclusione Meta» premis.
- Nova exportatio «Depone .json» cum URL, auctore et die pro quoque nuntio additis.
- Telephonum mobile: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### 12 Octobris 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (transitus tertius)
- Chartae defectae: nuntium distinctum «sine rete es» (cum navigator nullum nexum nuntiat, in 7 linguis), automatica iteratio ad nexum restitutum et nexus «Aperi in Threads ↗» ad nuntium originalem (tantum ad click apertus), ut utilis maneat etiam sine inclusione. CSP: hash iterum computatus.

### 11 Octobris 2026 (transitus secundus)
- Repositio localis facultativa indicis nexuum (sua sponte exstincta) cum restitutione ad petitionem; exportatio cum «Exscribe»/«Depone .txt»; «Iterum tempta» in chartis defectis; stilus impressionis; textus novi in omnibus 7 linguis. CSP: hash scripti iterum computatus.

### 11 Octobris 2026
- Accessibilitas: contentum in `<main>` involutum est; axe-core 0 violationes ad 1280 et 360 px nuntiat.
- Index non iam inopinate perditur: cum tabula cum nuntiis in filo clauditur/reoneratur, navigator confirmationem petit.
- CSP: `script-src` hash SHA-256 pro `'unsafe-inline'` adhibet.
- README: nuntium Meta de oEmbed sine tessera (15.06.2026) iterum confirmatum est.

**Fontes die 11.10.2026 probati:** developers.facebook.com — «Tokenless access to Meta oEmbed APIs» (15.06.2026): oEmbed Threads sine tessera, termini fortasse diversi.

## Licentia

MIT — vide tabularium `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Threads fără cont («Threads sine ratione») est inspector unius tabularii nuntiorum publicorum Threads, in 8 linguis. Nexus nuntiorum singulorum infigis; oEmbed Meta (facultative per procuratorem tuum HTTPS CORS) affert et inclusionem purgatam exhibet. Responsum oEmbed numquam crudum inicitur. Sine ratione, sine analytica, sine repositione in navigatro, sed Meta IP tuam et nuntios quos spectas videt suumque embed.js onerat. Licentia: MIT (vide LICENSE).
