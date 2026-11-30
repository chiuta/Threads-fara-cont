# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı. **Çevrimdışı:** hayır — gönderiler yalnızca siz ekledikçe Meta'dan (graph.threads.net, embed.js) yüklenir; arayüz, içe/dışa aktarma ve yerel arşiv internet olmadan çalışır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Herkese açık Threads gönderileri için tek bir HTML dosyasında bir görüntüleyici: tek tek bağlantılar eklersiniz ve bunları hesap olmadan, Meta'nın resmî gömmesi aracılığıyla, 8 dilde görüntülenmiş olarak görürsünüz.

**Canlı uygulama:** https://chiuta.github.io/Threads-fara-cont/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Herkese açık Threads gönderilerinin bağlantılarından elle oluşturulan bir "thread" (iş parçacığı). Uygulama gönderiyi Meta'nın oEmbed API'sinden (`graph.threads.net/v1.0/oembed`) ister ve sayfada gösterir. Arayüz Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca olarak mevcuttur. Kişisel, resmî olmayan ve Meta ile ilgisi bulunmayan bir projedir.

## Özellikler

- Gönderileri bağlantıyla ekleme (`threads.com` / `threads.net`, `@user/post/CODE` veya `t/CODE` biçiminde), sıkı doğrulama ve yinelenen kayıt algılama ile.
- Her kartta bir kaldırma düğmesi vardır; kaldırma sırasında devam eden istekler iptal edilir.
- Liste dışa aktarma (satır başına bir bağlantı, bir metin alanında) ve içe aktarma: içe aktarma başına en fazla 50 satır, thread'de en fazla 100 gönderi, sınırlı eşzamanlılıkla yükleme; kartların sırası listenin sırasını izler.
- İsteğe bağlı "CORS proxy" alanı: yalnızca `https://`, kullanıcı adı/parola yok; `{url}` içerebilir veya kodlanmış oEmbed URL'si sonuna eklenerek alınır.
- İstek başına 15 saniyelik zaman aşımı, ayrı hata iletileriyle (CORS/ağ, zaman aşımı, geçersiz proxy, boş yanıt).
- oEmbed yanıtı (ve proxy'ninki) güvenilmez kabul edilir: etkisiz bir belgeye ayrıştırılır ve yalnızca metin ile `threads.net`/`threads.com` bağlantıları içeren `blockquote.text-post-media` tutulur; betikler, `on*` öznitelikleri, `style` ve `javascript:` URL'leri kaldırılır.
- İsteğe bağlı yerel kaydetme ("Listeyi bu tarayıcıda hatırla", varsayılan olarak kapalı): yalnızca bağlantılar `localStorage` içinde tutulur; bir sonraki ziyarette "Kaydedilen listeyi geri yükle" düğmesi görünür, siz basana kadar hiçbir ağ isteği yapılmaz. Kapatmak kaydedilen listeyi siler.
- Dışa aktarma: metin alanında artık "Kopyala" ve ".txt indir" düğmeleri vardır; başarısız kartlarda "Yeniden dene" düğmesi, "Threads'te aç ↗" bağlantısı ve yeniden bağlanınca otomatik yeniden denemeli bir "çevrimdışı" iletisi bulunur; yazdırma stili (yalnızca thread yazdırılır).
- Dil seçici; varsayılan dil tarayıcı ayarlarından gelir.
- **Thread arşivi (2.0.0):** herkese açık bir thread'in metnini yapıştırın ve yazar, bağlantı, gönderi tarihi ve arşiv tarihiyle yerel olarak kaydedin (yalnızca "Kaydet"e basınca, `localStorage` içinde). Basit / APA 7 / MLA 9 / Chicago biçiminde alıntılar, arşiv araması, Markdown dışa aktarma (frontmatter ile), arşivleme bağlantıları (Wayback, archive.today) ve "Hâlâ var mı kontrol et" (Meta oEmbed). Threads'ten hiçbir şey indirilmez.

## Nasıl kullanılır

1. Sayfayı açın ve isterseniz sağ üst köşeden dili seçin.
2. threads.com'dan herkese açık bir gönderinin bağlantısını kopyalayın.
3. Alana yapıştırın ve "Ekle"ye (veya Enter'a) basın. Gönderi thread'de bir kart olarak görünür.
4. Bir ağ/CORS hatası görünürse "Gelişmiş ayarlar"ı açın ve bir `https://` CORS proxy'si girin (tercihen kendinizinki).
5. "Listeyi dışa aktar" bağlantıları bir metin alanında gösterir; bunları bir dosyaya kopyalayın. Yeniden yüklemek için "Listeyi içe aktar", bağlantıları yapıştırın ve "İçe aktarmayı onayla".
6. Bir kartı kaldırmak için üzerindeki × düğmesine basın.

## İsteğe bağlı CORS proxy (2.1.0)

Tarayıcı `graph.threads.net` adresine doğrudan isteği engellerse (CORS), **kendi** proxy'nizi çalıştırabilirsiniz. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js), bağımlılığı olmayan bir Worker'dır (yaklaşık 60 satır); Threads gönderi bağlantıları için **yalnızca** `https://graph.threads.net/v1.0/oembed` adresine iletir, yalnızca izin verilen tek bir kaynağa yanıt verir (`ALLOWED_ORIGIN` değişkeni, varsayılan `https://chiuta.github.io`), günlük tutmaz ve çerezlerinizin hiçbirini Meta'ya göndermez. "Gelişmiş ayarlar → CORS proxy" alanına `https://your-worker.workers.dev/?url=` yazın.

**Durum: deneysel.** Mantık, sahte bir `fetch` ile test edilmiştir (`tests/export-proxy.test.mjs`); gerçek bir Cloudflare hesabında ya da canlı Meta uç noktasına karşı **dağıtılmamış** ve test **edilmemiştir**. Bir proxy IP adresinizi ve eklediğiniz bağlantıları görür: yalnızca kontrolünüz altındaysa çalıştırın. Bilerek `index.html` içine eklenmemiştir (uygulama, bizim sunucumuz olmadan tek dosya olarak kalır); sayfanın CSP'si `https:` bağlantılarına zaten izin verir, ancak `http://localhost` adresine vermez.

Dışa aktarmalar: `.txt` ve `.json` olarak bağlantı listesine ek olarak, 2.1.0 `.md` ekler (satır başına bir bağlantı, Markdown listesi olarak; gönderilerin içeriği saklanmaz, bu yüzden dışa aktarılmaz). Yerel arşiv zaten Markdown dışa aktarıyordu.

## Gizlilik ve ağ

**Hesap yok ≠ izleme yok.**

- Depolama: varsayılan olarak uygulama `localStorage`, `sessionStorage`, çerez veya IndexedDB kullanmaz; liste yalnızca sekmenin belleğinde bulunur ve onu dışa aktararak kendiniz kaydedersiniz. Yalnızca "Listeyi bu tarayıcıda hatırla" kutusunu işaretlerseniz bağlantılar (gönderilerin içeriği değil) `localStorage` içine (`tfc_keep`, `tfc_list`) yazılır ve işareti kaldırdığınızda silinir.
- Bağlanılan sunucular, yalnızca bir gönderi eklediğinizde: `graph.threads.net` (oEmbed isteği; veya kendinizin yapılandırdığı proxy) ve `www.threads.net` (`embed.js` betiği, Meta'nın denetimindeki üçüncü taraf kodu, yanıttan değil, koddaki sabit adresten yüklenir). `embed.js` daha sonra Threads alan adlarına işaret eden iframe'ler oluşturur.
- Meta, IP adresinizi, tarayıcı verilerinizi ve görüntülediğiniz gönderileri görür. Sizin yapılandırdığınız bir proxy, IP adresinizi, eklenen bağlantıları ve yanıtları görür.
- Sayfa, betikleri kendi betiğiyle (SHA-256 özetiyle tanımlanan, `'unsafe-inline'` olmadan) ve `threads.net`/`threads.com` ile, çerçeveleri ise Threads alan adlarıyla sınırlayan bir CSP ilkesi (`meta http-equiv`) içerir. Gerçek `embed.js` ile uyumluluk geliştirme ortamından test edilemedi (ağ erişimi yok).
- Uygulamada analiz yoktur ve veriyi yukarıda anlatılanlar dışında hiçbir yere göndermez. Tarayıcı izni istemez.

## Sınırlar ve uyarılar

- Threads oEmbed'in 15 Haziran 2026'dan beri belirteç olmadan çalıştığı iddiası, Meta'nın duyurusundan ("Tokenless access to Meta oEmbed APIs", Meta geliştirici blogu, 15.06.2026) gelmektedir; eski belgeler hâlâ belirteç gerektirir ve sınırlar ile koşullar farklı olabilir — Meta'nın belgelerini kontrol edin.
- Meta'nın şartları gömmeye yalnızca görüntüleme amacıyla izin verir; uygulama gönderilerin içeriğini ayıklamaz veya saklamaz.
- Bir profilin gönderilerini otomatik olarak listeleyemez (Meta bunun için herkese açık bir API sağlamaz).
- Thread'de gönderiler varken sayfayı kapatır veya yeniden yüklerseniz tarayıcı onay ister (yerel kaydetmeyi işaretlemediyseniz liste kaydedilmez; aksi halde "Listeyi dışa aktar" kullanın).
- Özel, yaş kısıtlamalı veya coğrafi olarak engellenmiş gönderiler görüntülenmez.
- Tarayıcı doğrudan isteği engelleyebilir (CORS); bu durumda yukarıdaki gizlilik sonuçlarıyla birlikte bir proxy gerekir.
- Yasa dışı veya zararlı içerikle karşılaşırsanız bunu Meta'ya bildirin; uygulama hiçbir şeyi denetlemez.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. İnternet olmadan hiçbir gönderi yüklenemez (uygulama internetteki içerik için vardır); arayüz, doğrulama ve içe/dışa aktarma yerel olarak çalışır.

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- Bağlantı listesi için “.md indir”, isteğe bağlı `proxy/cloudflare-worker.js` (deneysel), durum/çevrimdışı satırları, `CHANGELOG.md`. Öncesinde: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking'e karşı koruma

### 1.2.1 — 2026-10-22
- Üçüncü taraf betik için tıklayınca yükleme: Meta'dan alınan gönderi metni düz metin ve bağlantılar olarak gösterilir; Meta'nın embed.js dosyası yalnızca "Meta gömmesiyle göster"e bastıktan sonra threads.net'ten yüklenir.
- Her gönderi için URL, yazar ve tarih eklenmiş yeni “.json indir” dışa aktarması.
- Mobil: 12 px'in altında metin yok ve en az 24 px'lik dokunma hedefleri (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada görüntülenir

### 11 Ekim 2026 (üçüncü tur)
- Başarısız kartlar: ayrı bir "çevrimdışısınız" iletisi (tarayıcı bağlantı yok bildirdiğinde, 7 dilde), yeniden bağlanınca otomatik yeniden deneme ve özgün gönderiye "Threads'te aç ↗" bağlantısı (yalnızca tıklayınca açılır), böylece gömme olmadan da yararlı kalır. CSP: özet yeniden hesaplandı.

### 11 Ekim 2026 (ikinci tur)
- Bağlantı listesinin isteğe bağlı yerel kaydı (varsayılan olarak kapalı) ve istek üzerine geri yükleme; "Kopyala"/".txt indir" ile dışa aktarma; başarısız kartlarda "Yeniden dene"; yazdırma stili; 7 dilin hepsinde yeni metinler. CSP: betik özeti yeniden hesaplandı.

### 11 Ekim 2026
- Erişilebilirlik: içerik `<main>` içine alındı; axe-core 1280 ve 360 px'te 0 ihlal bildiriyor.
- Liste artık beklenmedik biçimde kaybolmuyor: thread'de gönderiler varken sekme kapatılırken/yeniden yüklenirken tarayıcı onay istiyor.
- CSP: `script-src`, `'unsafe-inline'` yerine bir SHA-256 özeti kullanıyor.
- README: Meta'nın belirteçsiz oEmbed duyurusu (15.06.2026) yeniden doğrulandı.

**11.10.2026 tarihinde doğrulanan kaynaklar:** developers.facebook.com — "Tokenless access to Meta oEmbed APIs" (15.06.2026): belirteçsiz Threads oEmbed, sınırlar farklı olabilir.

## Lisans

MIT — `LICENSE` dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Threads fără cont ("hesapsız Threads"), herkese açık Threads gönderileri için 8 dilde tek dosyalık bir görüntüleyicidir. Tek tek gönderi bağlantılarını yapıştırırsınız; Meta'nın oEmbed'ini (isteğe bağlı olarak kendi HTTPS CORS proxy'niz üzerinden) alır ve temizlenmiş bir gömme görüntüler. oEmbed yanıtı hiçbir zaman ham olarak enjekte edilmez. Hesap yok, analiz yok, tarayıcı depolaması yok; ancak Meta IP adresinizi ve görüntülediğiniz gönderileri görür ve kendi embed.js dosyasını yükler. Lisans: MIT (bkz. LICENSE).
