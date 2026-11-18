# UX/UI — sekcja 7: stopka

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

> **Projekt zatwierdzony przez Monikę na Gate 1 (2026-11-17); stan: ZAMKNIĘTE — zaimplementowane i poprawione według uwag Moniki 2026-11-17, review Approved with notes, Gate 3 zamknięty przez Monikę 2026-11-17 20:54; 2026-11-18 położenie podkreślenia <700 px zatwierdzone (§11 poz. 12) oraz marka ≥1280 wg Figmy 1:711 + kółko social 48 px (≥1280) / 40 px (<1280) — Gate 3 zamknięty przez Monikę (§11 poz. 13)** (plan na Gate 2: „Zatwierdzam wszystko”). Dokument opisuje **stan faktyczny kodu** (`index.html`, `less/footer.less`, `less/variables.less`, `js/footer.js`); odstępstwa wdrożenia od projektu: §10, lista zmian po Gate 1 z datami i sposobem cofnięcia: §11.
> Źródła: `.claude/reports/architect/footer_2026-11-17_1627.md` (nota + „Gate 1 — decyzje Moniki” + „Eksport 2×”); raporty implementera `footer_2026-11-17_1813`, `footer-rzedy_…_1905`, `footer-jedna-kolumna_…_1943`, `footer-linia-rytm_…_2008`, `footer-hover-kolko_…_2018`, `footer-logo-nip-64_…_2025`; raporty testera `footer*_2026-11-17_*.md`; DZIENNIK.md od 2026-11-17 16:27. Przy sprzeczności wygrywa kod.
> Figma: ramka `1:708` „Footer”, 1920 × 709 (lokalny JSON `landing-page-canvas-0-1.json`; API zablokowane do ≈ 2026-11-18). Brak makiety tablet/mobile i stanów hover/focus.
> Pliki: `index.html`, `less/footer.less` (nowy), `less/main.less`, `less/variables.less`, `css/style.css`, `js/footer.js` (nowy, tylko akordeon), `img/footer/*` (46 plików), `.claude/checks/footer.js` + `footer-runner.mjs`.

Oznaczenia: **[Figma]** z JSON, **[estymata]** z miniatur, **[własna]** nasza decyzja (README: „brak makiety”).

## 1. Decyzje

| # | Decyzja | Kto |
|---|---|---|
| F1 | Układ ≥ 1280 jak Figma: Top (marka + 5 kolumn), Bottom (3 komórki), Caption (VAT + partnerzy, dane firmy) | Monika, Gate 1 |
| F2 | Tablet 700–1279: linki w siatce 3 + 2 kolumny, komórki jedna pod drugą; **[własna]** | Monika, Gate 1 |
| F3 | Mobile < 700: **akordeon** kolumn linków (pomysł Moniki), domyślnie **zwinięty**, **jedna kolumna otwarta naraz** (zmiana Moniki 2026-11-17, wcześniej Gate 1 pkt 8: kolumny niezależne; klik w otwartą zwija ją → 0 otwartych); przyciski wstrzykuje `js/footer.js`; bez JS wszystko rozwinięte w 2 kolumnach (2 × N); **[własna]** | Monika |
| F4 | **Design&Code i IdoSell NIE linkują** — zwykłe `<img>` z `alt`, bez `<a>`, niefokusowalne | Monika |
| F5 | Linki `href="#"` (placeholdery, także logo — nie `#top`, §11 pkt 2); `tel:` i `mailto:` prawdziwe; „Zmień ustawienia ciasteczek” = link bez banera; nagrody i płatności bez linków | Monika |
| F6 | Hover **próbny** (podkreślenie `scaleX` od lewej 250 ms na linkach; jasnoszare kółko `@c-hover-disc` (#f2f2f2), `opacity` 200 ms, na social 48 px (≥ 1280) / 40 px (< 1280), na flagach 32 px); fokus klawiaturowy pokazuje ten sam stan bez animacji (§11 pkt 1, 8); możliwa rezygnacja na Gate 3 — kod w osobnym bloku `HOVER-TRIAL` na końcu `footer.less` | Monika |
| F7 | Literówka „Wpsółpraca” → „Współpraca” (nasza korekta, README) | Monika |
| F8 | Kopia 30 plików do `img/footer/` (≈ 94 KB, bez WebP) + 16 plików 2× (≈ 90 KB), razem 46; `srcset` 1×/2× na płatnościach i nagrodach (wdrożone) | Monika |
| F9 | Odczyty z miniatur potwierdzone: logo nr 4 płatności = Paczka w RUCHu, `Dg_icon` = Rzetelna Firma, flagi PL, DE, ES, RO, FR, GB, NL, SE | Monika |

## 2. Zawartość z Figmy

- **Top** (pad 96 / 16 / 64; kontener 1600): marka 198 × 100 px po lewej (Figma `1:711`: ramka logo 160 × 44 z grafiką 136 × 20 — 12 px od góry i dołu ramki, `gap` 8, pod nią rząd 4 kółek social 48 px; 2 px to odstęp między kółkami social, nie między logo a social; ikony `#1e1e1e` 24 px). W kodzie ≥ 1280 zgodnie z tym; poniżej 1280 układ własny (§6, §11 poz. 13); po prawej 5 kolumn (razem 1059 px, `space-between`, rozstaw 96 px przy 1920). Nagłówek 13/14 bold, link 13/14 medium, `#1e1e1e` (`@c-ink`), odstęp nagłówek–lista 24 px, pitch linków 28 px.
  - **Moje zamówienia** (5): Status zamówienia, Śledzenie przesyłki, Chcę zareklamować produkt, Informacje o wymianie, Kontakt.
  - **Moje konto** (6): Zarejestruj się, Koszyk, Listy zakupowe, Lista zakupionych produktów, Historia transakcji, Moje rabaty.
  - **Regulaminy** (6): Sposoby wysyłki, Sposoby płatności, Regulamin sklepu, Polityka prywatności, Polityka bezpieczeństwa, Zmień ustawienia ciasteczek.
  - **Informacje** (7): O nas, FAQ, Kurs światła, Inspiracje, Marka premium, Gwarancja, Konfigurator 3D.
  - **Współpraca** (3): Dla Architekta, Modele 3D, Dystrybucja.
- **Bottom** (`Content` 1600 × 192, linia 1 px `#e7e7e7` tylko u góry): trzy komórki po 512 px, odstęp 32, padding 32 (pierwsza bez lewego), pionowa linia 1 px `#e7e7e7` po prawej komórek 1 i 2; nagłówki 13 bold.
  - **Płatności i dostawy:** siatka 5 × 2 kafli 57 × 36 (logo 43 × 24), odstęp 8.
  - **Nagrody:** 6 obrazków ≈ 96 × 43, 3 w rzędzie, odstęp 3.
  - **Nasze sklepy:** 8 flag 24 px w kółkach 32 px, odstęp 8 (312 px).
- **Caption** (pad 32 / 24): wiersz 1 (36 px): „W sklepie prezentujemy ceny brutto (z VAT).⍽Stawki VAT dla konsumentów z kraju:⍽Polska.” (12/13, twarde spacje), linia 1 px `#e7e7e7` rozciągnięta (w kodzie: za ostatnią linijką tekstu, zob. §10 „Linia VAT”), badge Design&Code 98×36 i IdoSell Shop 66×36 (odstęp 8). Wiersz 2 (12/13, odstęp 24): NIP: 6070082443 · +48 668 806 323 (Pn - Pt 7:00 - 15:00) · sklep@sollux.pl · Sollux Lighting Sp. z o.o. · Władysława Łokietka 35, 64-840 Budzyń (POLSKA).

## 3. Struktura

```html
<footer class="footer">                       <!-- dziecko <body> po </main> = contentinfo -->
  <div class="footer__top container">
    <div class="footer__brand">
      <a class="footer__logo" href="#" aria-label="SOLLUX – strona główna"><svg width="136" height="20" aria-hidden="true" focusable="false"><use href="#i-logo"/></svg></a>
      <ul class="footer__social" aria-label="Social media"><li><a href="#"><img src="img/footer/social-facebook.svg" alt="SOLLUX na Facebooku" width="24" height="24"></a></li>… instagram, tiktok, youtube</ul>
    </div>
    <nav class="footer__nav" aria-label="Stopka">
      <div class="footer__col"><h2 class="footer__heading">Moje zamówienia</h2><ul class="footer__list"><li><a href="#">…</a></li>…</ul></div> … 5 kolumn
    </nav>
  </div>
  <div class="footer__mid container">
    <div class="footer__cell"><h2 class="footer__heading">Płatności i dostawy</h2><ul class="footer__pay"><li><img … alt="Poczta Polska" width="43" height="24"></li>…</ul></div>
    <div class="footer__cell"><h2 …>Nagrody</h2><ul class="footer__awards">…</ul></div>
    <div class="footer__cell"><h2 …>Nasze sklepy</h2><ul class="footer__shops"><li><a href="#"><img src="img/footer/flag-pl.svg" alt="Sklep SOLLUX – Polska" width="24" height="24"></a></li>…</ul></div>
  </div>
  <div class="footer__legal container">
    <div class="footer__legal-row"><p class="footer__vat">…</p>   <!-- linia = ::after tego akapitu, brak osobnego elementu -->
      <ul class="footer__partners"><li><img alt="Design&Code" width="98" height="36" …></li><li><img alt="IdoSell Shop" width="66" height="36" …></li></ul></div>  <!-- F4: bez <a> -->
    <address class="footer__contact"><ul><li>NIP: 6070082443</li><li><a href="tel:+48668806323">+48 668 806 323</a> (Pn - Pt 7:00 - 15:00)</li><li><a href="mailto:sklep@sollux.pl">sklep@sollux.pl</a></li><li>Sollux Lighting Sp. z o.o.</li><li>Władysława Łokietka 35, 64-840 Budzyń (POLSKA)</li></ul></address>
  </div>
</footer>
```

- Kółka social i flag to zwykłe `<a href="#">` bez klasy; stylują je selektory `.footer__social a` i `.footer__shops a` (kółko = `::before`, zob. §5).
- Jeden `contentinfo`, jedna `nav[aria-label="Stopka"]`; komórki Bottom to zwykłe `div` z nagłówkiem (bez `section[aria-labelledby]`); nagłówki `h2` (jedyne `h1` w hero); wszystko w `ul/li`.
- Logo z istniejącego sprite'a `#i-logo` (`currentColor`, `@c-black`, `@logo-ratio`); reszta to `<img>` z `img/footer/` (zewnętrzny sprite zablokowany na `file://`). **Każdy `<img>` ma niepusty `alt`, `width`, `height`**, `loading="lazy"`, `decoding="async"`.
- **Alt-y:** płatności (kolejność Figmy): Poczta Polska, GLS, DHL, Paczka w RUCHu, DPD, InPost, PayPal, PayU, Mastercard, Visa; nagrody: „Rzetelna Firma – kliknij i sprawdź”, Orły Oświetlenia, e-Gazele Biznesu 2021, Solidna Firma 2021, Polska Gwarancja Jakości, Firma Godna Zaufania 2019; flagi: „Sklep SOLLUX – Polska / Niemcy / Hiszpania / Rumunia / Francja / Wielka Brytania / Holandia / Szwecja”; social: „SOLLUX na Facebooku / Instagramie / TikToku / YouTube”.
- **Assety:** `img/footer/` (nazwy ASCII kebab-case): `social-{facebook,instagram,tiktok,youtube}.svg`, `flag-{pl,de,es,ro,fr,gb,nl,se}.svg`, `pay-{poczta-polska,gls,dhl,paczka-w-ruchu,dpd,inpost,paypal,payu,mastercard,visa}.png` (43×24) + `@2x`, `award-*.png` + `@2x`, `partner-{design-code,idosell}.svg`. Źródła: `.claude/docs/referencje/figma/img/{ikonki-some,kraje,metody-platnosci,nagrody,logotypy-idosell}/`. **Uwaga:** w `metody-platnosci/x2/` numeracja jest odwrócona względem 1× (`Placeholder logo (n)` = `Płatności+Dostawcy (9−n)`; potwierdzone pikselowo) — nazywać pliki wg logo.

## 4. LESS

Partial `less/footer.less` na końcu `main.less`, bez surowych kolorów/czasów/easingów. Istniejące tokeny: `.container()`, `@c-ink`, `@c-white`, `@c-line`, `@c-black`, `@fs-12/@lh-12`, `@fs-13/@lh-13`, `@fw-medium/@fw-bold`, `@sp-*`, `@r-pill`, `@touch`, `@bp-nav`, `@bp-sm`, `.motion()`. Nowe w `variables.less` („Footer”): `@sp-96`, `@footer-logo-w` 136, `@footer-cell-h` 192, `@footer-col-max` 1059, `@pay-w` 57, `@pay-h` 36, `@footer-vat-gap` 32 (= `@sp-32`), `@footer-gap` 32 (= `@sp-32`), `@footer-logo-nip-gap` 64 (= `@sp-64`), `@round` 32, `@round-social` 40, `@c-hover-disc` #f2f2f2, `@award-gap` 3, `@link-pad` 5; w sekcji progów `@bp-flags` 416; w sekcji ruchu `@t-instant` 0 s.

≥ 1280: `.footer__top` flex `space-between`, gap 64, padding 96/64; `.footer__brand` kolumna `align-items: center`, szerokość 198; `.footer__nav` `max-width: @footer-col-max`, flex `space-between`, gap `@sp-32` (96 px przy 1920, ≈ 70 przy 1280). `.footer__mid` grid 3 × 1fr, gap 32, `border-top`, komórki `min-height: @footer-cell-h`, padding 32 (1. bez lewego), `border-right` na 1. i 2.; płatności `repeat(5, @pay-w)` gap 8 (5 × 2; poniżej 1280 `flex-wrap`, zob. §10 „Rzędy”); nagrody od 1280 grid `repeat(3, auto)` (3 × 2), poniżej `flex-wrap`, gap `@award-gap`; flagi od 1280 flex 8 × 32 px, gap 8. `.footer__legal` padding 32; wiersz 1 flex `align-items: center`, gap 32; `.footer__vat` ma `flex: 1`, linia VAT to jego `::after` (zob. §10 „Linia VAT”); wiersz 2 gap 24.

## 5. Ruch (własny, próbny — F6)

| Element | Mechanizm | Tokeny |
|---|---|---|
| Linki tekstowe (kolumny, tel, mail) | `::after` 1 px `currentColor`, `transform: scaleX(0) → scaleX(1)`, `transform-origin: left`; pozycja linii: ≥700 `bottom: @link-pad - 2px` = 3 px, <700 (link 48 px) `bottom: ((@touch - @lh-13) / 2 - 2px)` = 15 px | `.motion(transform)`, 250 ms, `@ease` |
| Kółka social i flag | `::before` w `@c-hover-disc` (#f2f2f2) pod ikoną, `opacity 0 → 1`; średnica 48 px (social ≥ 1280, `@touch`) / 40 px (social < 1280, `@round-social`) / 32 px (flagi, `@round`), wyśrodkowane na linku (pole dotyku nadal 48 × 48) | `.motion(opacity; @t-hover-fast)`, 200 ms, `@ease` |
| Fokus klawiaturowy (`:focus-visible`) | ten sam stan co hover, **bez animacji** (`transition-duration: @t-instant`, 0 s) | `@t-instant` |
| Logo, płatności, nagrody, partnerzy | statyczne | — |
| Akordeon (< 700) | panel `opacity 0 → 1` (`@keyframes`, `.anim`), zwijanie natychmiast; chevron `rotate(180deg)` `.motion(transform)` 250 ms | `@t-hover`, `@ease` |

Hover tylko w `@media (hover: hover)` (na ekranach dotykowych brak hovera); `:focus-visible` pokazuje ten sam stan natychmiast + globalny obrys 2 px (`base.less`). Reduced motion: globalna reguła z `base.less`. Nic nie animuje `color`/`height`/`text-decoration`; brak animacji `height`/`grid-template-rows`/`max-height` (odrzucone). Brak animacji wejścia.

## 6. Układ responsywny (F1–F3; progi `@bp-nav` 1280, `@bp-sm` 700, bez nowych)

```
>= 1280  [logo + (f)(i)(t)(y)]        Moje zam. | Moje konto | Regulaminy | Informacje | Współpraca
         ─────────────────────────────────────────────────────────────────────────────
          Płatności i dostawy (5×2) │ Nagrody (3×2) │ Nasze sklepy (8 flag)
         ─────────────────────────────────────────────────────────────────────────────
          VAT text ───── linia ─── [D&C][IdoSell]
          NIP · tel (godziny) · e-mail · firma · adres

700–1279 [logo SOLLUX]                                   (f)(i)(t)(y)
         Moje zamówienia   Moje konto   Regulaminy      (siatka 3 kolumn, gap 32/48)
         Informacje        Współpraca
         ───────────────  komórki jedna pod drugą, linia pozioma zamiast pionowej
         Płatności i dostawy / Nagrody (6 w rzędzie) / Nasze sklepy (8 flag, pole dotyku 48)
         VAT text ─── (linia za ostatnią linijką, o ile jest miejsce)
         [D&C][IdoSell]  (pod tekstem; Caption to jedna kolumna < 1280)
         NIP · tel · e-mail · firma · adres (zawijany flex, gap 8/24)
         Padding Top 64/48. 5 kolumn nie mieści się przy 636 px (suma najdłuższych 675).
         Rzędy: płatności 1 × 10 od komórki 642 px (viewport 706), niżej zawijane (9 + 1); flagi 8 × 48; nagrody 1 × 6 od ≈ 544 px.

< 700    [logo SOLLUX]
         (f)(i)(t)(y)                       4 × 48 = 198 px, mieści się przy 320
         ───────────────
         Moje zamówienia                 v   akordeon, domyślnie zwinięty
         Moje konto                      v   (jedna kolumna naraz)
         Regulaminy / Informacje / Współpraca  (każdy wiersz osobno)
         ───────────────
         ───────────────  (jedna linia: dolna krawędź ostatniego wiersza akordeonu; .footer__mid nie ma border-top)
                          64 px odstępu (padding dołu Top 32 + padding komórki 32)
         Płatności i dostawy (kafle zawijane) / Nagrody (zawijane) / Nasze sklepy (4 × 2 poniżej 416, 8 × 1 od 416; pole 48)
         VAT text (+ linia za ostatnią linijką), logotypy pod spodem
                          64 px (logotypy → NIP)
         NIP / tel / e-mail / firma / adres — po jednej linii; NIP → tel → e-mail → nazwa firmy po 32 px
         (nazwa i adres ciasno); tel i e-mail z polem dotyku 48 px.
         Padding Top 48 / 32.
```

Cele dotyku: linki tekstowe ≥ 24 px (WCAG 2.2 2.5.8); < 700 linki w kolumnach, tel i e-mail ≥ `@touch` 48; social: link 48 × 48, kółko hovera 40; flagi: kółko 32, pole klikalne 48 × 48 poniżej 1280 (od 1280 link = 32 × 32). Bez poziomego przewijania przy 320 px.

### 6a. Akordeon < 700 (F3)

> **Znana luka 699–700 (opis, bez poprawki):** `js/footer.js` używa `matchMedia('(max-width: 699px)')`, a CSS `@media (max-width: 699px)` / `(min-width: 700px)`. Przy ułamkowej szerokości 699 < w < 700 px (zoom, DPR) żaden z warunków nie jest prawdziwy → układ bazowy, bez akordeonu stopki. Drobny wpływ, świadomie bez poprawki (Monika, 2026-11-18).

Po wzmocnieniu przez JS (wzorzec APG, jak akordeon menu): `h2.footer__heading > button.footer__toggle[aria-expanded="false"][aria-controls="footer-col-N"] > span + svg(#i-chevron)`, panel `ul#footer-col-N[hidden]`. `js/footer.js` (klasyczny, `defer`, ≈ 80 linii, jedyny nowy skrypt): `matchMedia('(max-width: 699px)')` + `change`; wejście → każdy `h2` dostaje `<button>` (`id` list: `footer-col-1…5`), lista `id` + `hidden`; wyjście (≥ 700) → przywraca zwykły tekst, zdejmuje `hidden`, usuwa przyciski; klik zwija pozostałe kolumny i przełącza klikniętą (najwyżej jedna otwarta; zmiana Moniki 2026-11-17). Zwinięty panel `hidden` → linki niefokusowalne i nieczytane (bez `inert`). Fokus zostaje na przycisku; bez strzałek (roving); przycisk ≥ 48 px. Bez JS (klasa `.js` ustawiana inline w `<head>`; reguły akordeonu w `footer.less` są pod `.js` i tylko < 700): wszystko rozwinięte, układ 2 × N (siatka 2 kolumn); jedyna linia nad „Płatności i dostawy” to wtedy `border-top` na `.footer__mid` (linie akordeonu i `.js .footer__mid { border-top: 0 }` nie działają bez `.js`). Odrzucone: `<details>` (i tak JS dla `open` ≥ 700), `grid-template-rows`/`max-height`, `hidden="until-found"` (tylko Chrome/Edge). Wady do opisania w README: Ctrl+F nie znajduje linków w zwiniętej kolumnie; treść pod akordeonem skacze o wysokość panelu (bez animacji, jak w menu); więcej tapnięć. Zalety: stopka ≈ 240 px zamiast 600–900 px linków (375 px), brak zawijania długich etykiet.

## 7. Dostępność, kontrast, wydajność

Landmark `contentinfo` + `nav[aria-label="Stopka"]`; kolejność fokusu = DOM = wizualna (logo, social, kolumny, flagi, tel/mail; płatności, nagrody i partnerzy niefokusowalne). Kontrast `#1e1e1e` na bieli ≈ 16,7:1, logo `#101011` ≈ 19:1, ikony social ≥ 3:1; hover kółka `@c-hover-disc` to tylko dodatkowy sygnał, fokus daje obrys 2 px; logotypy płatności/nagród wyjęte spod 1.4.11 (znak firmowy). Wszystkie obrazy niepusty `alt` (alt-y z miniatur potwierdzone). Pliki 1–4 KB (płatności, nagrody PNG) bez WebP; `srcset` 1×/2× po skopiowaniu eksportów 2×; flagi/social/partnerzy SVG. Łącznie ≈ 95 KB (1×) + ≈ 90 KB (2×). Interakcja z menu: `menu.js` ustawia `inert` na dzieciach `<body>` poza headerem (stopka nieklikalna przy otwartej szufladzie), bez zmian w `menu.js`. Linki `href="#"` przewijają na górę (jak CTA), do opisania w README jako placeholdery; „Zmień ustawienia ciasteczek” bez banera.

## 8. Mapa wymagań → checki (`.claude/checks/footer.js`, runner `footer-runner.mjs`)

Szerokości: 1920, 1500, 1280, 1279, 1024, 800, 720, 706, 705, 700, 699, 689, 600, 538, 506, 505, 480, 430, 416, 400, 375, 320 (zestaw zależy od fazy). Fazy: `static`, `nojs`, `acc`, `menu`, `focus`, `hover` (hover + none), `reduced`, `file` (`file://`). Ogólnie: struktura (footer po `main`, 1 `contentinfo`, 1 `nav`, linki 5/6/6/7/3 = 27, 8 `h2`, 4 social, 8 flag, 10 płatności, 6 nagród, 2 partnerów **bez `<a>`**; każdy `<img>` z `alt`/`width`/`height`, `naturalWidth > 0`; konsola czysta), geometria 1920 (`G1920-*`), progi układu (`BP*`), `scrollWidth ≤ clientWidth`, cele dotyku (`TT*`), kontrast ≥ 4,5:1, `inert` przy otwartej szufladzie (faza `menu`). Wymagania zmienione po Gate 1:

| Wymaganie | Checki |
|---|---|
| Płatności: jeden rząd 10, gdy komórka ≥ 642 px, niżej zawijane; 700–705 px zawija (to poprawny stan) | `RZ1` |
| Nagrody poniżej 1280: jeden rząd 6, gdy mieszczą się naturalnie (≈ 544 px), inaczej zawijane | `RZ2` |
| Flagi: 8 × 48 = 384 w jednym rzędzie, niżej 4 × 2; pole klikalne ≥ 48 poniżej 1280 | `RZ3` |
| Nagrody 3 w rzędzie na 1920, „Firma Godna Zaufania” 51 × 42 z Figmy | `G1920-9` |
| Na mobile dokładnie jedna pozioma linia między akordeonem (zwiniętym i rozwiniętym ostatnim wierszem) a „Płatności i dostawy” | `LN1`, `LN2` |
| Akordeon: najwyżej jedna kolumna otwarta, klik w otwartą zwija, Enter/Spacja, fokus zostaje na przycisku | `AC17`, `AC18`, `AC25`–`AC30` (`AC29a`, `AC29b`); pozostałe: `AC1`–`AC16`, `AC19`–`AC24` (ARIA, `hidden`, zmiana 375 ↔ 800 bez duplikatów `id`, reduced motion) |
| Linia VAT za ostatnią linijką tekstu, 32 px od tekstu, bez linii pod tekstem; brak miejsca = brak linii | `CAP1`–`CAP4` (`CAP3`: start 32 ±1,5 za tekstem, koniec na prawym brzegu / 32 px przed logotypami, 1 px `#e7e7e7`); `CAP5` tylko informacyjny (najkrótsza widoczna kreska); `BP>=1280-5`, `BP700-1279-5`, `BP<700-5` bez wymogu elementu linii |
| Rytm dołu < 700: logotypy → NIP 64 (`RY_LOGO`), NIP → tel = tel → e-mail, e-mail → nazwa 32, nazwa + adres ciasno | `BP<700-RY1`, `RY2`, `RY2b`, `RY3`, `RY4` |
| Hover: tylko `@media (hover: hover)`, podkreślenie `scaleX` 250 ms, kółko `opacity` 200 ms, kolor #f2f2f2, średnica 40 (social) / 32 (flagi), pole dotyku social ≥ 48; fokus = ten sam stan; logo/płatności/nagrody/partnerzy bez hovera | `HV1`–`HV3`, `HV4a`, `HV4b`, `HV5`, `HV5b`, `HV6`, `HV7`, `HV8`, `HV9` |

Stałe w checkach, które trzeba zmienić razem z tokenami: `RY_LOGO` (64) i `RY_BLOCK` (32) przy `@footer-logo-nip-gap` / `@footer-gap`; `CAP_GAP` przy `@footer-vat-gap`; `HOVER_DISC` (#f2f2f2) i średnice 40 / 32 przy `@c-hover-disc`, `@round-social`, `@round`.

## 9. Do README („brak makiety” / odstępstwa)

Tablet i mobile (F2), akordeon (F3, jego wady; jedna kolumna naraz), hover stopki (F6, próbny), literówka „Współpraca” (F7), placeholdery linków (także logo) i brak banera cookies (F5), partnerzy bez linków (F4), płatności i nagrody w 1×/2× PNG (rastrowe z Figmy), reguła rzędów (jeden rząd, gdy się mieści), linia VAT za tekstem zamiast stałego elementu, odstępy dołu na mobile (nasze, bez makiety), fokus klawiatury bez animacji.

## 10. Stan faktyczny po implementacji (2026-11-17)

- **Pliki:** `index.html` (`<footer>` po `</main>`, `js/footer.js` `defer`, klasa `.js` na `<html>` ustawiana inline w `<head>`), `less/footer.less` (mobile-first: < 700 → `@bp-sm` → `@bp-nav`; blok `HOVER-TRIAL` na końcu do wycięcia), `less/variables.less` (sekcja „Footer”, `@bp-flags`, `@t-instant`), `less/main.less`, `css/style.css` (kompilacja Dockerem), `js/footer.js`, `img/footer/` (46 plików: 30 w 1× + 16 w 2×).
- **Płatności 2×:** numeracja odwrócona potwierdzona pikselowo przed kopią (10/10 dopasowań, błąd 1,3–6,2 wobec 22–73 dla najbliższego błędnego); pliki nazwane wg logo (`pay-*@2x.png`). Nagrody 2× mapują się 1:1 po nazwie. Kolejność logotypów 2× do oceny wzrokowej (Gate 3).
- **Caption < 1280:** tekst VAT, potem logotypy pod spodem (jedna kolumna) w obu zakresach — tak wymagają checki `BP700-1279-5` i `BP<700-5`; szkic z noty architekta pokazywał na tablecie jeden wiersz. Od 1280: jeden wiersz (tekst z linią, logotypy po prawej).
- **Fokus klawiatury** pokazuje stan hovera **natychmiast** (`transition-duration: @t-instant` = 0 s na `:focus-visible::after/::before`); hover myszy zachowuje 250/200 ms (zob. §11 pkt 1).
- **Akordeon:** panel animuje się tylko `opacity` (`@keyframes footer-panel-in`, 250 ms, `@ease`), tylko < 700 z klasą `.js`; zwijanie natychmiast; najwyżej jedna kolumna otwarta (§6a, §11 pkt 5).

### Rzędy: płatności, nagrody, flagi (reguła Moniki: jeden rząd, dopóki się mieści; zawijanie dopiero poniżej)

- **Płatności:** < 1280 `flex-wrap`, kafel 57 × 36, odstęp `@sp-8`; 10 × 57 + 9 × 8 = 642 px, więc jeden rząd od szerokości wewnętrznej komórki 642 px (viewport 706); przy 700–705 zawijają się (9 + 1, a przy węższych 8 + 2 itd.) — dopuszczalny, poprawny stan. Od 1280 siatka `repeat(5, @pay-w)` (5 × 2).
- **Flagi:** domyślnie siatka 4 × 48 (4 × 2), od `@bp-flags` (416 px) 8 × 48 = 384 px w jednym rzędzie; od 1280 flex 8 × 32 px, gap 8 (312 px).
- **Nagrody:** `flex-wrap`, gap `@award-gap`; naturalne zawijanie (1 × 6 od ≈ 544 px komórki); od 1280 siatka 3 × 2.
- **Jedna linia na mobile z JS:** ostatni wiersz akordeonu ma `border-bottom`, więc `.js .footer__mid { border-top: 0 }` (w zapytaniu < 700). Odstęp do nagłówka „Płatności i dostawy” = **64 px** (padding dołu `.footer__top` 32 + padding komórki 32). Wersja 32 px odrzucona (§11 pkt 4).

### Linia VAT (jedna reguła na każdej szerokości)

- `.footer__vat::after`: inline-block 1 px `@c-line`, za **ostatnią linijką** tekstu, w jej wierszu (`vertical-align: middle`), obcięty przez `overflow: hidden` na akapicie; sięga prawego brzegu akapitu. Od 1280 akapit jest `flex: 1`, więc linia kończy się `@sp-32` (gap wiersza) przed logotypami; < 1280 akapit rozciąga się na kontener (`align-self: stretch`). Brak miejsca = linii nie widać (przycięta). Nigdzie nie ma linii pod tekstem ani między tekstem a logotypami; elementu `.footer__rule` nie ma w HTML.
- Odstęp tekst → linia: `@footer-vat-gap` (32 px) w `variables.less`, zrobiony jako przezroczysty `border-left` pseudoelementu, nie margines. Zewnętrzny wymiar pseudoelementu = 0 (`width: 100%` + `margin-right: -100%`), dzięki czemu NIE zawija się pod tekst, gdy tekst wypełnia wiersz (okna 506–520 px; pułapka z raportu testera). Zmierzone: przy oknie 506 brak linii, 505 linia za „Polska.” w 2. linijce.
- **Krótkie kreski** 1–47 px (okna 538–585 px) zostają widoczne (Gate 2: „jak za mało, to zmienimy”). **Jak dodać chowanie < 48 px** (nie zrobione; rekomendacja implementera): (a) w `js/footer.js` `ResizeObserver` porównujący prawy kraniec ostatniej linijki (Range) z szerokością akapitu i ustawiający klasę (np. `.is-no-rule` → `::after { display: none }`), token `@footer-vat-min: 48px`, ta sama wartość w `CAP_MUST_SHOW`/`CAP3` checku; (b) czysty CSS z szerokością zewnętrzną = próg jest kruchy (wymaga stałej wysokości wiersza).

### Rytm dołu < 700

- **Logotypy → NIP: 64 px** (`@footer-logo-nip-gap`, margines górny `.footer__contact`; zmierzone 63,5 — checki mierzą ramki tekstu, nawis ramki glifów 16 px nad linijką 13 px ≈ 1,5 px).
- **NIP → tel → e-mail → nazwa firmy: po 32 px** (`@footer-gap`), mierzone po ramkach tekstu; pola dotyku 48 px zostają (wiersze z linkiem „pożyczają” swój luz). **Nazwa i adres** jeden ciasny blok (ramki nachodzą na siebie ≈ 3 px). ≥ 700 bez zmian (flex zawijany, gap 8 / 24).

### Hover kółek

- Kółko social: 48 px od 1280 (`@touch`, = pole dotyku; od 2026-11-18, odstęp od grafiki logo 20 px zgodnie z Figmą), 40 px poniżej 1280 (`@round-social`; <700 odstęp od logo 12 px, przy 48 byłoby 8 px; 700–1279 social stoi po prawej stronie rzędu, ≥ 300 px od logo — 48 byłoby tam bezpieczne, ale zostaje 40), wyśrodkowane na ikonie; pole dotyku linku zawsze 48 × 48. Kółko flag 32 px (`@round`). Kolor obu: `@c-hover-disc` = #f2f2f2; `@c-line` (#e7e7e7) zostaje kolorem linii podziału. Hover pozostaje „próbny” (F6).

### Znane ograniczenia i „do potwierdzenia”

- **Luka 699–700 przy ułamkowej szerokości:** patrz ramka w §6a (tylko opis, bez poprawki w kodzie).
- **Nikt nie oglądał renderingu w przeglądarce poza pomiarami headless Chrome** (poza dwoma zrzutami 1920/375 z 18:13 i zrzutami Moniki): wygląd, hover/fokus „na żywo”, ostrość logotypów 1×/2× na HiDPI, Firefox/Safari, dotyk, czytnik ekranu — nieprzetestowane. Kółko (40 px, #f2f2f2), odstępy dołu (64/32), krótkie kreski VAT i odstęp 64 px nad „Płatności i dostawy” czekają na ocenę wzrokową Moniki (Gate 3).
- **Płatności 700–705 px** zawijają się (9 + 1 itd.) — celowo; próg flag 416 px to fizyczne minimum dla 8 × 48, a nie wartość z makiety.
- **G1920-9:** check był czerwony w pierwszej wersji (zakładał ≈ 96 px dla wszystkich nagród); poprawiony 2026-11-17 na 51 × 42 dla „Firmy Godnej Zaufania” (wg Figmy) i od 19:05 przechodzi. Do potwierdzenia: czy 1920 (G1920) jest zielone po wszystkich późniejszych zmianach — ostatni raport implementera (20:25) podaje „wszystkie fazy 0 fail”, ale dziennik nie wymienia G1920 osobno.
- **Pozostałe ostrzeżenia `check-project.sh`** (`@ease-out` w hero/slider — fałszywy alarm wzorca; ścieżka domowa w `LEARNINGS.md` — plik nie jest dostarczany) nie dotyczą stopki.
- Zmiana wartości tokenów wymaga ręcznej zmiany stałych w checkach (zob. koniec §8), inaczej checki zrobią się czerwone.

## 11. Zmiany po Gate 1 (2026-11-17)

Wszystkie decyzje: Monika, 2026-11-17 (godziny według `DZIENNIK.md`). Gate 1 (16:54) zatwierdził F1–F9; poniższe to korekty po obejrzeniu wdrożenia.

| # | Decyzja (data, kto) | Powód | Gdzie w kodzie | Jak cofnąć |
|---|---|---|---|---|
| 1 | Fokus klawiaturowy bez animacji zaakceptowany (Monika; wdrożone 18:13, odstępstwo do oceny na Gate 3) | wskaźnik fokusu nie powinien się spóźniać; runner mierzy stan 60 ms po Tab (HV6) | `@t-instant` (0 s) w `variables.less`; `:focus-visible::after/::before { transition-duration: @t-instant }` w bloku HOVER-TRIAL | usunąć `transition-duration` z reguł `:focus-visible`; zluzować HV6 |
| 2 | Logo `href="#"`, nie `#top` (wdrożone 18:13; akceptacja Moniki: do potwierdzenia dokładnej daty) | check `ST8` dopuszcza tylko `#`, `tel:`, `mailto:`; efekt ten sam (góra strony) | `a.footer__logo` w `index.html` | zmienić `href` na `#top` + zaktualizować ST8 |
| 3 | Rzędy płatności / nagród / flag: jeden rząd, dopóki się mieści (19:05, uwaga + zrzut Moniki 18:39; reguła potwierdzona 18:54) | zrzut `<700px_zdublowana-linia-i-ikonki-krajow-w-jednym-rzedzie.png`; wcześniejsze progi (430 px) były założeniem testera | `.footer__pay` (`flex-wrap`, 5 × 2 od 1280), `.footer__shops` + `@bp-flags` 416, `.footer__awards` w `footer.less`; checki `RZ1`–`RZ3` | wrócić do siatki 5 × 2 / 4 × 2 bez `@bp-flags`; usunąć `RZ*` |
| 4 | Jedna linia na mobile między akordeonem a „Płatności i dostawy” + odstęp 64 px; 32 px odrzucone (19:05 / 19:10) | zdublowana linia; przy 32 px „Płatności i dostawy” wyglądały jak część menu | `.js .footer__mid { border-top: 0 }` w zapytaniu < 700 | usunięcie reguły przywraca dubel linii; checki `LN1`, `LN2` |
| 5 | Akordeon < 700: najwyżej jedna kolumna otwarta; klik w otwartą zwija (19:21 test, 19:43 wdrożenie) — zmiana Gate 1 pkt 8 („kolumny niezależne”) | decyzja Moniki | handler `click` w `js/footer.js` (zwija wszystkie, potem przełącza klikniętą) | zostawić tylko przełączanie klikniętej; odwrócić `AC17`, `AC18`, `AC25`–`AC30` |
| 6 | Linia VAT za ostatnią linijką tekstu (pseudoelement przycięty `overflow`), znika, gdy brak miejsca; krótkie kreski 1–47 px zostają (19:39 uwaga + Gate 2 „jak za mało, to zmienimy”, wdrożone 20:08) | zrzut `<11280ox_linia-miedzy-vat-…png`; stary układ „pełna linia pod tekstem” i element `.footer__rule` usunięte | `.footer__vat::after`, `@footer-vat-gap` (32 px); `.footer__rule` usunięty z `index.html` | zmiana odstępu: token (+ `CAP_GAP`); chowanie < 48 px: §10 „Linia VAT” |
| 7 | Rytm dołu < 700: logotypy → NIP 64 px; NIP → tel → e-mail → nazwa 32 px; nazwa + adres ciasno (20:08 wdrożono 32/32; 20:20–20:25: logotypy → NIP 64 — Monika: „tylko 64px dajmy między logo a nip”) | zrzut `<700px_dół-stopki-…-nip.png`; przy polach dotyku 48 px minimum tekst → tekst to 32 px | `@footer-gap`, `@footer-logo-nip-gap` w `variables.less`; końcowy blok < 700 w `footer.less`; `RY_LOGO`, `RY_BLOCK` w checkach | zmienić tokeny + stałe checków |
| 8 | Hover okrągłych linków: kółko social 40 px, flagi 32 px, kolor #f2f2f2; hover nadal „próbny” (20:09 test, 20:18 wdrożenie) | Monika: „za blisko logo, szary zbyt wyraźny” | `@round-social`, `@round`, `@c-hover-disc` w `variables.less`; `.footer__social a::before` w `footer.less`; `HV4a`, `HV4b`, `HV5b`, `HV6` | zmienić tokeny; rezygnacja z hovera = usunąć blok `HOVER-TRIAL` (+ `HV*`) |
| 9 | Design&Code i IdoSell bez linków (Gate 1, 16:54; utrzymane) | decyzja Moniki | `ul.footer__partners` w `index.html`: `<img>` bez `<a>` | dodać `<a href="#">` i wyjąć z `HV9`/„bez `<a>`” w checkach |
| 10 | Social < 700: margines lewy −12 px (`(@touch - 24px) / 2`), grupa 4 linków 48 × 48 (198 px) bez zmian; widoczna ikona 24 px ma lewą krawędź = logo (x = 16), link od x = 4, kółko hovera od x = 8 (2026-11-17 20:48, Monika: „5. racja - cofnij o -12px”; review uwaga 5) | ikona w polu 48 px wyglądała na odsuniętą o 12 px od logo | `@media (max-width: 699px)` przy `.js .footer__mid` w `footer.less`; `BP<700-1`, `GE1b`, `HV4b`; pasma ≥ 700 bez zmian (patrz wiersz 11) | usunąć regułę `.footer__social { margin-left }` w tym zapytaniu |
| 11 | Social w pasmach 700–1279 i ≥ 1280: BEZ zmian, układ zgodny z Figmą (2026-11-17, Monika: „W 700–1279 zostaw jak jest, a w 1280+ też, zgodnie z Figmą”). Zmierzone: 700–1279 ikona 4 jest 12 px od prawego brzegu kontenera (pole dotyku sięga brzegu, ikona wcięta); ≥ 1280 logo wyśrodkowane nad rzędem social, ikona 1 leży 19 px na lewo od lewej krawędzi logo | odpowiedź na pytania testera (`footer-social-lewa-krawedz_2026-11-17_2045.md`); nie zgłaszać ponownie w review | brak zmiany w kodzie; `BP-INFO` (informacyjny) tylko wypisuje pozycje | gdyby Monika zmieniła zdanie: ujemny margines `.footer__social` także w tych pasmach |
| 12 | Podkreślenie linków <700 px: poprawna deklaracja `bottom: ((@touch - @lh-13) / 2 - 2px)` = **15 px** (2026-11-18, za zgodą Moniki; oceniła „jest świetnie”). Punkt 2 diffu; punkt 1 (border zamiast tła 1 px) świadomie NIE wdrożony — przy zoomie 100% hover działa na każdym `<li>`, wcześniejszy objaw „co drugi `<li>`” wynikał z zoomu 70% w Firefoxie | wyrażenie `(@touch - @lh-13) / 2 - 2px` bez nawiasów kompilowało się do `34px / 2 - 2px` (nieprawidłowa deklaracja, odrzucana → zostawało `bottom: 3px` z reguły bazowej, linia ok. 17 px pod tekstem w linku 48 px); ≥700 bez zmian (`@link-pad - 2px` = 3 px) | `less/footer.less`, blok HOVER-TRIAL, `@media (max-width: (@bp-sm - 1px))` | zdjąć nawiasy (przywraca błąd) |
| 13 | Stopka ≥ 1280 wg Figmy `1:711` (2026-11-18, Monika: „1. tak; 2. wariant mieszany; 3. tak”): ramka logo 44 px (padding 12 góra/dół, margines 0), `gap` 8, kolumna marki 100 px; grafika logo 12 px, social 52 px od góry kolumny, odstęp grafika→social 20 px (było 96/124, odstęp 8). Kółko hovera social: **48 px od 1280**, 40 px poniżej (mieszany) | rozjazd z Figmą (logo 12 px za wysoko, social 24 px za wysoko, audyt zgodności 2026-11-18); 40 px wprowadzono 2026-11-17, bo 48 px było za blisko logo (8 px) — po poprawce odstęp to 20 px; <700 powód zostaje (8 px przy 48) | `.footer__logo` i `.footer__social a::before` w bloku `@media (min-width: @bp-nav)` w `footer.less` (`@sp-12`, `@touch`); `DISC_SOCIAL` i check `FG1` w `.claude/checks/footer.js` | usunąć dwie reguły z bloku ≥ 1280 i ustawić `DISC_SOCIAL = 40` |

**Porządki po review (2026-11-17, bez zmiany wyglądu):** usunięty zdublowany `.footer__contact a { display; min-height; padding }` w bloku < 700 (identyczna reguła bazowa); komentarze przy `gap: 2px` (social) i `bottom: @link-pad - 2px` (podkreślenie); poprawiony komentarz przy `@round`.

**Odnotowane rozbieżności dokument ↔ kod, poprawione w tym dokumencie:** „kolumny niezależne” (Gate 1 pkt 8) → jedna kolumna naraz; „linia pod tekstem / `.footer__rule`” → `::after` za tekstem; kółko 48 px i `#e7e7e7` → 40 px i #f2f2f2; `matchMedia('(max-width: 699.98px)')` → w kodzie `699px`; `js/footer.js` ≈ 40 linii → ≈ 80; klasa `round` na linkach w szkicu HTML → w kodzie jej nie ma; logo `#top` → `#`; płatności „5 × 2 poniżej 1280” → `flex-wrap`; stare odstępy dołu (14 px / 14,5 px → 32 px; logotypy → NIP 64 px).
