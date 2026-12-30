# Threads fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna. **Offline:** nie — wpisy są pobierane z Meta (graph.threads.net, embed.js) dopiero po ich dodaniu; interfejs, import/eksport i lokalne archiwum działają bez internetu.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Przeglądarka publicznych wpisów z Threads w jednym pliku HTML: dodajesz pojedyncze linki i widzisz je wyświetlone przez oficjalne osadzanie Meta, bez konta, w 8 językach.

**Aplikacja online:** https://chiuta.github.io/Threads-fara-cont/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

„Wątek” zbudowany ręcznie z linków do publicznych wpisów z Threads. Aplikacja żąda wpisu od API oEmbed firmy Meta (`graph.threads.net/v1.0/oembed`) i wyświetla go na stronie. Interfejs jest dostępny po rumuńsku, angielsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku. To osobisty, nieoficjalny projekt, niezwiązany z Meta.

## Funkcje

- Dodawanie wpisów za pomocą linku (`threads.com` / `threads.net`, w postaci `@user/post/CODE` lub `t/CODE`), z rygorystyczną walidacją i wykrywaniem duplikatów.
- Każda karta ma przycisk usuwania; trwające żądania są anulowane po usunięciu.
- Eksport listy (jeden link w wierszu, w polu tekstowym) i import: najwyżej 50 wierszy na import, najwyżej 100 wpisów w wątku, ładowanie z ograniczoną współbieżnością; kolejność kart odpowiada kolejności listy.
- Opcjonalne pole „proxy CORS”: tylko `https://`, bez nazwy użytkownika i hasła; może zawierać `{url}` albo otrzymuje zakodowany adres oEmbed dopisany na końcu.
- Limit czasu 15 sekund na żądanie, z odrębnymi komunikatami o błędach (CORS/sieć, przekroczenie czasu, nieprawidłowe proxy, pusta odpowiedź).
- Odpowiedź oEmbed (oraz proxy) jest traktowana jako niezaufana: jest parsowana do nieaktywnego dokumentu i zachowywany jest tylko `blockquote.text-post-media` z tekstem i linkami do `threads.net`/`threads.com`; skrypty, atrybuty `on*`, `style` i adresy `javascript:` są usuwane.
- Opcjonalny zapis lokalny („Zapamiętaj listę w tej przeglądarce”, domyślnie wyłączony): zachowywane są tylko linki, w `localStorage`; przy następnej wizycie pojawia się przycisk „Przywróć zapisaną listę”, bez żądań sieciowych do chwili jego naciśnięcia. Wyłączenie tej opcji usuwa zapisaną listę.
- Eksport: pole tekstowe ma teraz przyciski „Kopiuj” i „Pobierz .txt”; karty z błędem mają przycisk „Ponów”, link „Otwórz na Threads ↗” i komunikat „offline” z automatycznym ponowieniem po odzyskaniu połączenia; styl wydruku (drukowany jest tylko wątek).
- Wybór języka; domyślny język pochodzi z ustawień przeglądarki.
- **Archiwum wątków (2.0.0):** wklej tekst publicznego wątku i zapisz go lokalnie (tylko po naciśnięciu „Zapisz”, w `localStorage`) wraz z autorem, linkiem, datą wpisu i datą archiwizacji. Cytowania w formacie prostym / APA 7 / MLA 9 / Chicago, wyszukiwanie w archiwum, eksport do Markdown (z frontmatter), linki archiwizujące (Wayback, archive.today) i „Sprawdź, czy nadal istnieje” (Meta oEmbed). Z Threads nic nie jest pobierane.

## Jak korzystać

1. Otwórz stronę i, jeśli chcesz, wybierz język w prawym górnym rogu.
2. Skopiuj link do publicznego wpisu z threads.com.
3. Wklej go w pole i naciśnij „Dodaj” (lub Enter). Wpis pojawi się jako karta w wątku.
4. Jeśli pojawi się błąd sieci/CORS, otwórz „Ustawienia zaawansowane” i wpisz proxy CORS z `https://` (najlepiej własne).
5. „Eksportuj listę” pokazuje linki w polu tekstowym; skopiuj je do pliku. Aby wczytać je ponownie: „Importuj listę”, wklej linki i „Potwierdź import”.
6. Naciśnij × na karcie, aby ją usunąć.

## Opcjonalne proxy CORS (2.1.0)

Jeśli przeglądarka blokuje bezpośrednie żądanie do `graph.threads.net` (CORS), możesz uruchomić **własne** proxy. [`proxy/cloudflare-worker.js`](proxy/cloudflare-worker.js) to Worker bez zależności (około 60 wierszy), który przekazuje **wyłącznie** `https://graph.threads.net/v1.0/oembed` dla linków do wpisów z Threads, odpowiada tylko jednemu dozwolonemu źródłu (zmienna `ALLOWED_ORIGIN`, domyślnie `https://chiuta.github.io`), nie prowadzi logów i nie wysyła do Meta żadnych Twoich ciasteczek. W „Ustawienia zaawansowane → Proxy CORS” wpisz `https://your-worker.workers.dev/?url=`.

**Status: eksperymentalny.** Logika jest testowana na symulowanym `fetch` (`tests/export-proxy.test.mjs`); **nie** została wdrożona ani przetestowana na prawdziwym koncie Cloudflare, ani na działającym punkcie końcowym Meta. Proxy widzi Twój adres IP i dodawane linki: uruchamiaj je tylko wtedy, gdy je kontrolujesz. Celowo nie jest dołączone do `index.html` (aplikacja pozostaje jednym plikiem, bez naszego serwera); CSP strony już dopuszcza połączenia `https:`, ale nie `http://localhost`.

Eksporty: oprócz listy linków jako `.txt` i `.json`, wersja 2.1.0 dodaje `.md` (jeden link w wierszu jako lista Markdown; treść wpisów nie jest zachowywana, więc nie jest eksportowana). Lokalne archiwum już eksportowało do Markdown.

## Prywatność i sieć

**Brak konta ≠ brak śledzenia.**

- Przechowywanie: domyślnie aplikacja nie używa `localStorage`, `sessionStorage`, ciasteczek ani IndexedDB; lista istnieje tylko w pamięci karty, a zapisujesz ją sam przez eksport. Tylko jeśli zaznaczysz „Zapamiętaj listę w tej przeglądarce”, linki (nie treść wpisów) są zapisywane w `localStorage` (`tfc_keep`, `tfc_list`) i są usuwane po odznaczeniu tej opcji.
- Kontaktowane hosty, tylko po dodaniu wpisu: `graph.threads.net` (żądanie oEmbed; lub proxy skonfigurowane przez Ciebie) i `www.threads.net` (skrypt `embed.js`, kod strony trzeciej kontrolowany przez Meta, ładowany ze stałego adresu w kodzie, nigdy z odpowiedzi). `embed.js` tworzy następnie iframe wskazujące domeny Threads.
- Meta widzi Twój adres IP, dane przeglądarki i oglądane wpisy. Proxy skonfigurowane przez Ciebie widzi Twój adres IP, dodane linki i odpowiedzi.
- Strona zawiera politykę CSP (`meta http-equiv`), która ogranicza skrypty do własnego skryptu (identyfikowanego skrótem SHA-256, bez `'unsafe-inline'`) oraz do `threads.net`/`threads.com`, a ramki do domen Threads. Zgodności z prawdziwym `embed.js` nie można było przetestować ze środowiska deweloperskiego (brak dostępu do sieci).
- Aplikacja nie ma analityki i nie wysyła danych nigdzie poza opisanymi powyżej przypadkami. Nie prosi o żadne uprawnienia przeglądarki.

## Ograniczenia i ostrzeżenia

- Twierdzenie, że oEmbed Threads działa bez tokenu od 15 czerwca 2026, pochodzi z ogłoszenia Meta („Tokenless access to Meta oEmbed APIs”, blog deweloperski Meta, 15.06.2026); stara dokumentacja nadal wymaga tokenu, a limity i warunki mogą się różnić — sprawdź dokumentację Meta.
- Regulamin Meta zezwala na osadzanie wyłącznie w celu wyświetlania; aplikacja nie wyodrębnia ani nie zachowuje treści wpisów.
- Nie potrafi automatycznie wylistować wpisów profilu (Meta nie udostępnia w tym celu publicznego API).
- Jeśli zamkniesz lub odświeżysz stronę, gdy w wątku są wpisy, przeglądarka poprosi o potwierdzenie (lista nie jest zapisywana, chyba że zaznaczysz zapis lokalny; w przeciwnym razie użyj „Eksportuj listę”).
- Wpisy prywatne, z ograniczeniem wiekowym lub zablokowane geograficznie nie są wyświetlane.
- Przeglądarka może zablokować bezpośrednie żądanie (CORS); potrzebne jest wtedy proxy, z opisanymi wyżej skutkami dla prywatności.
- Jeśli natkniesz się na treści nielegalne lub szkodliwe, zgłoś je do Meta; aplikacja niczego nie moderuje.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Bez internetu nie da się załadować żadnego wpisu (aplikacja służy do treści z internetu); interfejs, walidacja i import/eksport działają lokalnie.

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- „Pobierz .md” dla listy linków, opcjonalny `proxy/cloudflare-worker.js` (eksperymentalny), wiersze statusu/offline, `CHANGELOG.md`. Wcześniej: v2.0.0.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu.

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.1 — 2026-10-22
- Click-to-load dla skryptu strony trzeciej: tekst wpisu pobrany z Meta jest pokazywany jako zwykły tekst i linki; embed.js firmy Meta jest ładowany z threads.net dopiero po naciśnięciu „Pokaż z osadzeniem Meta”.
- Nowy eksport „Pobierz .json” z adresem URL, autorem i datą dodanymi dla każdego wpisu.
- Urządzenia mobilne: brak tekstu poniżej 12 px i obszary dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 — wersja 1.0.0
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (trzeci przebieg)
- Karty z błędem: odrębny komunikat „jesteś offline” (gdy przeglądarka zgłasza brak połączenia, w 7 językach), automatyczne ponowienie po odzyskaniu połączenia oraz link „Otwórz na Threads ↗” do oryginalnego wpisu (otwierany tylko po kliknięciu), aby pozostawał użyteczny nawet bez osadzenia. CSP: skrót przeliczony ponownie.

### 11 października 2026 (drugi przebieg)
- Opcjonalny zapis lokalny listy linków (domyślnie wyłączony) z przywracaniem na żądanie; eksport z „Kopiuj”/„Pobierz .txt”; „Ponów” na kartach z błędem; styl wydruku; nowe teksty we wszystkich 7 językach. CSP: skrót skryptu przeliczony ponownie.

### 11 października 2026
- Dostępność: zawartość jest ujęta w `<main>`; axe-core zgłasza 0 naruszeń przy 1280 i 360 px.
- Lista nie ginie już niespodziewanie: przy zamykaniu/odświeżaniu karty, gdy w wątku są wpisy, przeglądarka prosi o potwierdzenie.
- CSP: `script-src` używa skrótu SHA-256 zamiast `'unsafe-inline'`.
- README: ponownie potwierdzono ogłoszenie Meta o oEmbed bez tokenu (15.06.2026).

**Źródła zweryfikowane 11.10.2026:** developers.facebook.com — „Tokenless access to Meta oEmbed APIs” (15.06.2026): oEmbed Threads bez tokenu, limity ewentualnie inne.

## Licencja

MIT — zob. plik `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Threads fără cont („Threads bez konta”) to jednoplikowa przeglądarka publicznych wpisów z Threads, w 8 językach. Wklejasz linki do pojedynczych wpisów; aplikacja pobiera oEmbed od Meta (opcjonalnie przez własne proxy CORS z HTTPS) i wyświetla oczyszczone osadzenie. Odpowiedź oEmbed nigdy nie jest wstrzykiwana w postaci surowej. Bez konta, bez analityki, bez przechowywania w przeglądarce, ale Meta widzi Twój adres IP i oglądane wpisy oraz ładuje własny embed.js. Licencja: MIT (zob. LICENSE).
