# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit. **Oflayn:** yoq — paylaşımlar Meta'dan (graph.threads.net, embed.js) yalñız siz ekleğen vaqıtta yüklenir; arayüz, ald/çıqar etme ve yerli arhiv internetsiz çalışa.

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Umumiy Threads paylaşımları içün bir HTML dosyasında körsetici: ayrı-ayrı bağlantılar ekleysiñiz ve olarnı Meta'nıñ resmiy kömüvi vasıtasınen, hesapsız, 8 tilde körsetilgen alda köresiñiz.

**Canlı ilâve:** https://chiuta.github.io/Threads-fara-cont/

![Ekran resimi](screenshot.en.png)

## Bu nedir

Umumiy Threads paylaşımlarınıñ bağlantılarından qol ile yapılğan "thread" (ip). İlâve paylaşımnı Meta'nıñ oEmbed API'sinden (`graph.threads.net/v1.0/oembed`) soray ve saifede köstere. Arayüz romen, ingliz, fransuz, italyan, ispan, portugal, alman ve macar tillerinde bar. Bu şahsiy, resmiy olmağan ve Meta ile bir alâqası olmağan proyekttir.

## İmkânlar

- Paylaşımlarnı bağlantı ile ekleme (`threads.com` / `threads.net`, `@user/post/CODE` yaki `t/CODE` şeklinde), qatı teşkerüv ve tekrarlanğanlarnı añlav ile.
- Er kartta bir çetleştirme tugmesi bar; çetleştirgende devam etken sorağlar ilgâ etilir.
- Cedvelni çıqarıp bermek (satırğa bir bağlantı, metin sahasında) ve ald etmek: bir ald etüvde eñ çoq 50 satır, thread'de eñ çoq 100 paylaşım, çekli paralellik ile yüklev; kartlarnıñ sırası cedvelniñ sırasını ketire.
- İhtiyariy "CORS proxy" sahası: yalñız `https://`, qullanıcı adı/parol yoq; `{url}` ola bile yaki kodlanğan oEmbed URL'si soñuna ekleñip alına.
- Er sorav içün 15 saniyelik vaqıt doluvı, ayrı hata haberleri ile (CORS/ağ, vaqıt doluvı, yañlış proxy, boş cevap).
- oEmbed cevabı (ve proxy'niñ cevabı) ışanılmaz sayıla: tesirsiz bir belgege ayırıla ve yalñız metin ile `threads.net`/`threads.com` bağlantıları olğan `blockquote.text-post-media` saqlana; skriptler, `on*` atributları, `style` ve `javascript:` URL'leri çetleştirile.
- İhtiyariy yerli saqlav ("Cedvelni bu tarayıcıda hatırla", kendiliginden saldırılğan): yalñız bağlantılar `localStorage` içinde saqlana; soñki ziyaretinde "Saqlanğan cedvelni keri yükle" tugmesi peyda ola, siz basmağanıñıza qadar hiç bir ağ sorağı yapılmay. Saldırmaq saqlanğan cedvelni sile.
- Çıqarıp bermek: metin sahasında endi "Köçür" ve ".txt endir" tugmeleri bar; muvaffaqiyetsiz kartlarda "Tekrar sına" tugmesi, "Threads'te aç ↗" bağlantısı ve ağ tiklengende özbaşına tekrar sınav ile "oflayn" haberi bar; basma tarzı (yalñız thread basıla).
- Til saylavı; kendiliginden til tarayıcı sazlamalarından ala.
- **Thread arhivi (2.0.0):** umumiy bir thread'niñ metnini yapıştırıñız ve muallif, bağlantı, paylaşım tarihi ve arhiv tarihi ile yerli olaraq saqlañız (yalñız "Saqla" basılğanda, `localStorage` içinde). Oñaylaştırılğan / APA 7 / MLA 9 / Chicago şeklinde sitatalar, arhiv qıdırması, Markdown çıqarıp bermek (frontmatter ile), arhivlev bağlantıları (Wayback, archive.today) ve "Daa bar mı teşker" (Meta oEmbed). Threads'ten hiç bir şey endirilmey.

## Nasıl qullanılır

1. Saifeni açıñız ve istese'ñiz, sağ üst köşeden tilni saylañız.
2. threads.com'dan umumiy bir paylaşımnıñ bağlantısını köçürıñiz.
3. Sahağa yapıştırıñız ve "Ekle"ge (yaki Enter'ge) basıñız. Paylaşım thread'de bir kart olaraq körüne.
4. Ağ/CORS hatası körünse, "Kengeytilgen sazlamalar"nı açıñız ve bir `https://` CORS proxy'sini yazıñız (ekseriyetle özüñizniñkini).
5. "Cedvelni çıqarıp ber" bağlantılarnı bir metin sahasında köstere; olarnı bir dosyağa köçürıñiz. Keri yüklemek içün "Cedvelni ald et", bağlantılarnı yapıştırıñız ve "Ald etüvni tasdiqla".
6. Bir kartnı çetleştirmek içün onıñ üstündeki × tugmesine basıñız.

## İhtiyariy CORS proxy (2.1.0)

Eger tarayıcı `graph.threads.net` adresine doğrudan sorağnı bloklasa (CORS), **öz** proxy'ñizni çalıştıra bilesiñiz. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) — bağlılığı olmağan bir Worker'dir (taqriben 60 satır); Threads paylaşım bağlantıları içün **yalñız** `https://graph.threads.net/v1.0/oembed` adresine ilete, yalñız bir izin berilgen menbağa cevap bere (`ALLOWED_ORIGIN` ögişkeni, kendiliginden `https://chiuta.github.io`), jurnal tutmay ve cookie'leriñizniñ hiç birini Meta'ğa yollamay. "Kengeytilgen sazlamalar → CORS proxy" sahasına `https://your-worker.workers.dev/?url=` yazıñız.

**Vaziyet: tecribeviy.** Mantıq, taqlit `fetch` ile sınalğan (`tests/export-proxy.test.mjs`); aqiqiy bir Cloudflare hesabında yaki canlı Meta uç noktasına qarşı **yaydırılmağan** ve sınalmağan. Proxy IP adresiñizni ve eklegen bağlantılarıñıznı köre: olarnı yalñız özüñiz idare etseñiz çalıştırıñız. Bilgenden `index.html` içine kirsetilmegen (ilâve bizim serverimizsiz bir dosya olaraq qala); saifeniñ CSP'si `https:` bağlantılarına añlıdan izin bere, amma `http://localhost` adresine bermey.

Çıqarıp bermeler: `.txt` ve `.json` olaraq bağlantı cedveline ilâve, 2.1.0 `.md` ekley (satırğa bir bağlantı, Markdown cedveli olaraq; paylaşımlarnıñ mündericesi saqlanmay, onıñ içün çıqarılmay). Yerli arhiv evelden Markdown çıqarıp bere edi.

## Mahremiyet ve ağ

**Hesap yoq ≠ közetüv yoq.**

- Saqlav: kendiliginden ilâve `localStorage`, `sessionStorage`, cookie yaki IndexedDB qullanmay; cedvel yalñız sekmeniñ hafızasında bar ve onı çıqarıp bermek vasıtasınen özüñiz saqlaysıñız. Yalñız "Cedvelni bu tarayıcıda hatırla" quticığını belgilesiñiz, bağlantılar (paylaşımlarnıñ mündericesi degil) `localStorage` içine (`tfc_keep`, `tfc_list`) yazıla ve belgini aldığıñızda sileler.
- Bağlanılğan serverler, yalñız paylaşım ekleğen vaqıtta: `graph.threads.net` (oEmbed sorağı; yaki özüñiz sazlağan proxy) ve `www.threads.net` (`embed.js` skripti, Meta idaresindeki üçünci taraf kodu, cevaptan degil, kodtaki sabit adresten yüklene). Soñra `embed.js` Threads domenlerine köstergen iframe'ler yarata.
- Meta IP adresiñizni, tarayıcı malümatıñıznı ve baqqan paylaşımlarıñıznı köre. Siz sazlağan proxy IP adresiñizni, eklengen bağlantılarnı ve cevaplarnı köre.
- Saife skriptlerni öz skripti (SHA-256 hash ile belgilengen, `'unsafe-inline'` olmadan) ve `threads.net`/`threads.com` ile, çerçevelerni ise Threads domenleri ile çekleyuvçı CSP siyasetini (`meta http-equiv`) ihtiva ete. Aqiqiy `embed.js` ile uyğunlıq yapuv muhitinden sınalmadı (ağğa çıqış yoq).
- İlâvede analitika yoq ve malümatnı yuqarıda yazılğandan başqa yerge yollamay. Tarayıcı izinleri soramay.

## Çekler ve tenbiler

- Threads oEmbed'niñ 15 İyün 2026'dan berli token olmadan çalışqanı aqqındaki iddia Meta'nıñ ilânından ("Tokenless access to Meta oEmbed APIs", Meta yapıcılar blogı, 15.06.2026) kele; eski vesiqalar daa token talap ete ve çeklerle şartlar başqa ola bile — Meta'nıñ vesiqalarını teşkeriñiz.
- Meta'nıñ şartları kömüvge yalñız körsetüv içün izin bere; ilâve paylaşımlarnıñ mündericesini çıqarmay ve saqlamay.
- Profilniñ paylaşımlarını özbaşına cedvelleyalmay (Meta bunıñ içün umumiy API bermey).
- Thread'de paylaşımlar olğanda saifeni qapatsañız yaki keri yüklesañız, tarayıcı tasdiq sora (yerli saqlavnı belgilemegen olsañız, cedvel saqlanmay; bolmasa "Cedvelni çıqarıp ber" qullanıñız).
- Hususiy, yaş çeklengen yaki coğrafiy bloklanğan paylaşımlar körsetilmey.
- Tarayıcı doğrudan sorağnı bloklay bile (CORS); onda yuqarıdaki mahremiyet neticeleri ile bir proxy kerek.
- Qanunsız yaki zararlı mündericege rastlasañız, onı Meta'ğa bildiriñiz; ilâve hiç bir şeyni modere etmey.

## Yerli / oflayn çalıştırma

`index.html` dosyasını endiriñiz ve tarayıcıda açıñız. İnternetsiz hiç bir paylaşım yüklenmey (ilâve internetteki münderice içün bar); arayüz, teşkerüv ve ald/çıqar etme yerli çalışa.

## Tarih / Deñişiklikler jurnalı

### 2.1.0 — 2026-10-27
- Bağlantı cedveli içün “.md endir”, ihtiyariy `proxy/cloudflare-worker.js` (tecribeviy), vaziyet/oflayn satırları, `CHANGELOG.md`. Evelde: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuşuv hedefleri ve eñ kiçik metin ölçüsi.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking'ke qarşı qorçalav

### 1.2.1 — 2026-10-22
- Üçünci taraf skripti içün basqanda yüklev: Meta'dan alınğan paylaşım metni oñay metin ve bağlantılar olaraq körsetile; Meta'nıñ embed.js dosyası yalñız "Meta kömüvi ile köster"ge basqandan soñ threads.net'ten yüklene.
- Er paylaşım içün URL, muallif ve tarih ekleñgen yañı “.json endir” çıqarıp bermesi.
- Mobil: 12 px'ten kiçik metin yoq ve eñ az 24 px'lik tuşuv hedefleri (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zapas nusha ve malümat etiketlemesi (fff-kit).

### 12 Oktâbr 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve soñki yañartma tarihi ilâvede körsetile

### 11 Oktâbr 2026 (üçünci keçiş)
- Muvaffaqiyetsiz kartlar: ayrı "oflaynsıñız" haberi (tarayıcı ağnıñ yoqluğını bildirgende, 7 tilde), ağ tiklengende özbaşına tekrar sınav ve asıl paylaşımğa "Threads'te aç ↗" bağlantısı (yalñız basqanda açıla), kömüvsiz de faydalı qalması içün. CSP: hash qaytadan esaplandı.

### 11 Oktâbr 2026 (ekinci keçiş)
- Bağlantı cedveliniñ ihtiyariy yerli saqlavı (kendiliginden saldırılğan) ve talap boyunca tiklenüv; "Köçür"/".txt endir" ile çıqarıp bermek; muvaffaqiyetsiz kartlarda "Tekrar sına"; basma tarzı; 7 tilniñ cümlesinde yañı metinler. CSP: skript hash'i qaytadan esaplandı.

### 11 Oktâbr 2026
- Erişilebilirlik: münderice `<main>` içine alındı; axe-core 1280 ve 360 px'te 0 bozuv bildire.
- Cedvel endi kütilmegen şekilde yoqalmay: thread'de paylaşımlar olğanda sekmeni qapatqanda/keri yükleğende tarayıcı tasdiq sora.
- CSP: `script-src` `'unsafe-inline'` yerine SHA-256 hash qullana.
- README: Meta'nıñ tokensiz oEmbed ilânı (15.06.2026) tekrar tasdiqlandı.

**11.10.2026 tarihinde teşkerilgen menbalar:** developers.facebook.com — "Tokenless access to Meta oEmbed APIs" (15.06.2026): tokensiz Threads oEmbed, çekler başqa ola bile.

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız.

## Muallif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Threads fără cont ("hesapsız Threads"), umumiy Threads paylaşımları içün 8 tilde bir dosyalıq körseticidir. Ayrı-ayrı paylaşım bağlantılarını yapıştırasıñız; ilâve Meta'nıñ oEmbed'ini (ihtiyariy olaraq öz HTTPS CORS proxy'ñiz vasıtasınen) ala ve temizlengen kömüvni köstere. oEmbed cevabı asla işlenmegen şekilde kirsetilmey. Hesap yoq, analitika yoq, tarayıcı saqlavı yoq, amma Meta IP adresiñizni ve baqqan paylaşımlarıñıznı köre ve öz embed.js dosyasını yükley. Lisenziya: MIT (baqıñız LICENSE).
