# Jurnal de modificări

Format SemVer (MAJOR.MINOR.PATCH).

## 2.4.2 — 2026-12-27

- Nu mai suprascrie lista salvată nerestaurată; arhiva și lista se păstrează între file
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- Scriptul de încorporare se încarcă acum de la `https://www.threads.com/embed.js` (documentația Meta „Embed a Threads Post”); CSP-ul permitea deja `www.threads.com`.
- `graph.threads.net` rămâne neschimbat: jurnalul de modificări Meta (6 iunie 2025) spune că API-ul Threads poate fi accesat atât prin `graph.threads.com`, cât și prin `graph.threads.net`.

## 2.2.0 — 2026-10-27

Anterior: v2.1.0. Codul aplicației nu s-a schimbat (doar versiunea); se completează documentația.

- Secțiunea „Proxy CORS opțional” (și exporturile .md) tradusă în README-urile FR/IT/ES/PT/DE/HU; traducere automată, neverificată nativ, marcată ca atare în fiecare fișier.
- Test nou `tests/readme-i18n.test.mjs` (verifică în toate cele 8 README: trimiterea la `proxy/cloudflare-worker.js`, `ALLOWED_ORIGIN`, testul și versiunea; marcajul „traducere automată”). Existente: `export-proxy` 18/18, `thread-archive` 36/36.
- Neimplementat: testarea worker-ului pe un cont Cloudflare real și față de endpoint-ul Meta real (necesită cont/rețea); compatibilitatea cu `embed.js` real; includerea proxy-ului în `index.html` (încalcă CSP și „un singur fișier fără server”).

## 2.1.0 — 2026-10-27

Anterior: v2.0.0.

- Nou: butonul „Descarcă .md” pentru lista de linkuri (8 limbi); textul este neutralizat pentru Markdown.
- Nou: `proxy/cloudflare-worker.js`, proxy CORS opțional, autogăzduit, restrâns la endpoint-ul oEmbed Threads (experimental; testat doar cu fetch simulat, nu pe Cloudflare real).
- Documentație: secțiunea „Proxy CORS opțional”, linii Stare/Offline.
- Exista deja: export .txt/.json al listei și Markdown/JSON al arhivei locale; câmpul de proxy din Setări avansate.
