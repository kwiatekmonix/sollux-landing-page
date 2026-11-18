# UX/UI — sekcje 2–4: hero + lampy, pasek korzyści, kafelki

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

> **Projekt sekcji 2–4 zatwierdzony przez Monikę (Gate 1, 2026-11-16, D21–D26); układ tabletowy 700–1279 i marginesy kafelków/paska
> dopracowane przez Monikę tego samego dnia (wartości z jej prób w DevTools).**
> Agenci odnoszą się do **tego pliku**, nie do raportów (te są historią powstania, lista w §12).
> Zmiana projektu = edycja tego pliku (po zgodzie Moniki), nie nowy raport obok.
>
> **Stan: zamknięte (Gate 3 Moniki, 2026-11-16 16:51 — „zamykamy sekcje 2, 3 i 4”).** Dokument zgodny z kodem (`index.html`, `less/hero.less`, `less/benefits.less`,
> `less/tiles.less`, `less/buttons.less`, `js/hero.js`); `reviewer`: Approved (hero rev2); checki static 0 FAIL na 12 szerokościach.
> Wygląd <700 px (kafelki) Monika zatwierdziła („100% satysfakcji”), hero i kafelki 700–1279 „jest ok”. Od 2026-11-16 hero jest slajdem 1 slidera
> (struktura i kolejność Tab: `slider.md` §3). Przegląd wszystkich sekcji: `00-przeglad.md`.
> Źródła wartości: `.claude/docs/referencje/figma/landing-page-canvas-0-1.json` (ramka `1:505`: `HERO Baner` `1:506`, `VP's` `1:593`),
> `.claude/docs/wytyczne/brief.md`.

Oznaczenia: **[Figma]** wartość z JSON. **[estymata]** zmierzone na oko z PNG. **[własna]** decyzja nasza, której nie ma w Figmie
(opisać w README jako „brak makiety”).

## 1. Decyzje

| # | Decyzja | Kto / kiedy |
|---|---|---|
| D21 | Kolory tekstów jak w Figmie (biały na THORO i Konfiguratorze, `#101011` na Katalogu i SMART), bez ciemnego tekstu. Kafelek THORO ma delikatny ciemny gradient od lewej (jak w Figmie, własny CSS, `@g-tile-thoro`). Kontrast do oceny na Gate 3 | Monika, 2026-11-16 |
| D22 | **Bez scrimu** w hero (`.hero__scrim` i tokenów `@g-hero-scrim*` nie ma) | Monika, 2026-11-16 |
| D23 | Lampy: klik = skala + poświata, **bez pętli** („sprawdzamy”) | Monika, 2026-11-16 |
| D24 | Hero = slajd 1 slidera; plakietka Trustmate **statyczna**; link tylko na przycisku „Sprawdź bestsellery” | Monika, 2026-11-16 |
| D25 | 9 plików do konwersji WebP (Docker `sharp`); eksport 2× wycinków kafelków i lamp wykonuje Monika (do podmiany po dostarczeniu) | Monika, 2026-11-16 |
| D26 | Szkice mobile/tablet z noty architekta zatwierdzone | Monika, 2026-11-16 |
| D27 | **Próg tabletu `@bp-sm` = 700 px** (było 600): 2 × 2 kafelki, 6-kolumnowy pasek, scena hero 16:9 od 700. Ostatnie 600–699 px w jednej kolumnie | Monika, 2026-11-16 |
| D28 | **Hero 700–1279:** jedna scena 16:9 na 100% szerokości (zdjęcie + lampy skalują się razem), wsunięta pod tekst tak, że góra terakoty leży `@stage-gap` (16 px) pod przyciskiem; podłoga rozmiaru lamp `@lamp-ref` (800 px); x lamp 30 / 51 / 71 % (tylko <1280; od 1280 wartości z Figmy 33 / 49,5 / 67,8 %); gradient nieba + statyczna maska u góry zdjęcia; plakietka na skale (prawy dół) | Monika, 2026-11-16 (Gate 1 rewizji 2) |
| D29 | **Kafelki <1280:** wycinki osobno wyeksportowane (`tile-thoro-cutout`, odbity `tile-thoro-mirror` <700, `tile-configurator`, `tile-smart`), skalowane z szerokością; jedna kolumna <700, 2 × 2 od 700 do 1279; wysokości kafelków obniżone ujemnymi marginesami (wartości w §4.3) | Monika, 2026-11-16 |
| D30 | **Pasek korzyści 400–699:** `padding` sekcji 78 px, odstęp między pozycjami 54 px, wcięcie pozycji 20 px (poniżej 400 bez zmian) | Monika, 2026-11-16 |

## 2. Hero (sekcja 2)

### 2.1 Zgodność z Figmą

- `1:506` „HERO Baner” (1920 × 1080) to **slajd 1 slidera**; strzałki, pasek postępu i drugi slajd robi sekcja 5, kontener ma na nie miejsce.
- Lampy `lampa1/2/3` leżą w JSON poza ramką; ich pozycje w hero to **[estymata]** z `HERO Baner.png`, do dopasowania na Gate 3.
- Plakietka Trustmate (Figma `1:524`): pigułka 263 × 47, tło `@c-overlay-40`, padding 12/24, odstęp 12, „4.8” 21/700 + gwiazdka (SVG sprite), tekst 13/500 biały.
  Statyczny `<p>` bez linku **[własna]**; leży poza `.hero__slide`, bo zostaje przy zmianie slajdu (potwierdzone: S1 w `slider.md`).

### 2.2 Struktura

```
section.hero[aria-label="Baner główny"][aria-roledescription="karuzela"]
  button.slider__stop            (hidden; pierwsze dziecko, patrz slider.md §3)
  div.hero__slides#hero-slides
    div.hero__slide.is-active    (slajd 1 = hero)
      div.hero__content: p.hero__eyebrow · h1#hero-title · a.btn.btn--yellow
      div.hero__scene > div.hero__stage
        img.hero__bg  (alt="", fetchpriority=high, srcset 1280w/1920w, sizes=100vw)
        div.hero__lamps > button.lamp ×3
    div.hero__slide.hero__slide--photo  (slajd 2, `inert`; opis w slider.md §3)
  p.hero__badge
  div.slider__controls  (hidden do startu JS; strzałki i pasek: slider.md)
```

- Jedno `<h1>` na stronie (tu). Landmarki: `<main id="main">`, skip-link prowadzi na `#main`.
- Tło `<img alt="">`, nie CSS: `srcset`, `fetchpriority`, `object-fit`. Dekoracyjne.
- Lampy to `<button aria-pressed>` z nazwą stałą („Lampa terakotowa: światło”); stan niesie tylko `aria-pressed`. `<img alt="">` w środku. `disabled` w HTML = degradacja bez JS, `hero.js` go zdejmuje.
- Kolejność fokusu: skip-link, header, „stop” slidera (po JS), CTA, terakota, kremowa, zielona (DOM = od lewej do prawej), potem strzałki slidera; pełna kolejność: `slider.md` §3.
- Z-index (tokeny `@z-hero-bg` 0, `@z-lamps` 2, `@z-hero-ui` 3): tło, lampy, tekst i plakietka. `.hero__content` ma `pointer-events: none`, a `.btn` w nim `auto`, żeby lampa pod nagłówkiem (desktop) zachowała klik.
- Poświata `.lamp__glow` to czysty CSS (`@g-lamp-glow`, `mix-blend-mode: screen`, statyczne), środek w `--gx/--gy`, średnica `--gs`.

### 2.3 Teksty i rozmiary

| Element | Wartość |
|---|---|
| Eyebrow | „Bestsellery SOLLUX”, 16/19, 500 |
| Nagłówek | „Kolor i forma / w nowym świetle”, 56/56 od 1280 [Figma]; 40/40 700–1279 **[własna]**; 32/35 <700 |
| CTA | „Sprawdź bestsellery”, żółty `@c-yellow`, 51 px, tekst `@c-ink`, bez hovera (brak w briefie) |
| Padding góry (<1280) | `@navbar-h + @sp-48` = 132 px (header jest `position:absolute`, D7) |

### 2.4 Pozycje lamp (środek / szerokość w % sceny)

| Lampa | Plik | ≥1280 [estymata] | 700–1279 [własna] | <700 [własna], kwadrat 1:1 max 560 px |
|---|---|---|---|---|
| terakotowa | `lamp-terracotta` 423 × 393 | 33 % / 58 %, w 20,5 % | **30 % / 58 %**, w 20,5 % | 27 % / 60 %, w 42 % |
| kremowa | `lamp-cream` 372 × 419 | 49,5 % / 27,5 %, w 18,3 % | **51 % / 27,5 %**, w 18,3 % | 50 % / 22 %, w 36 % |
| zielona | `lamp-green` 470 × 428 | 67,8 % / 50,5 %, w 22,7 % | **71 % / 50,5 %**, w 22,7 % | 72 % / 66 %, w 46 % |

Poświata (`--gx`, `--gy`, `--gs`, % lampy): terakota 65/70/80, kremowa 60/68/90, zielona 18/79/50.

### 2.5 Układ według szerokości

| Zakres | Układ |
|---|---|
| ≥1280 | Jak Figma: `.hero` `aspect-ratio: 16/9`, scena wypełnia hero, tekst z lewej wyśrodkowany w pionie (`left` jak kontener), plakietka `right: @inset-slider`, `bottom: @sp-32` (<1280: `bottom: 50px` = `@sp-24 + @badge-lift`), maska zdjęcia wyłączona |
| 700–1279 | Tekst na górze, pod nim **jedna scena 16:9 o szerokości 100 %** wsunięta pod tekst (ujemny margines liczony w LESS ze wzoru, bez JS). Góra bbox terakoty = dół CTA + `@stage-gap` (16 px). Hero ≈ 580 / 636 / 678 / 762 px przy 700 / 900 / 1024 / 1279 |
| <700 | Kolumna: tekst, kwadratowa scena lamp (max 560 px), plakietka wyśrodkowana pod sceną (`margin: -10px auto 50px`, od 2026-11-16: plakietka +26 px). `.hero__scene` i `.hero__stage` to `display: contents` |

Szczegóły 700–1279:
- **Wzór położenia sceny:** `margin-top = @stage-gap − @tb-top + @tb-k · max(100%, @lamp-ref)`; `@tb-top = 58% · 9/16`, `@tb-k = 0,205 · 393/423 / 2`. `@tb-*` liczone z tych samych liczb co `.lamp--terracotta`, nie wpisywać ręcznie. Procent w `margin-top` liczy się od szerokości `.hero__slide`.
- **Rozmiar lamp:** `width: calc(var(--w) · max(100%, @lamp-ref))`; poniżej sceny 800 px lampy przestają maleć (terakota 164 px przy 700, 262 px przy 1279 i 1280 — ciągłość).
- **Tło:** gradient nieba `@g-hero-sky` (`@c-sky-left #81553d` → `@c-sky-right #a76b47`, zmierzone z górnego wiersza `hero-bg-1280.webp`) pod zdjęciem, **na samym slajdzie 1** (`.hero__slide:not(.hero__slide--photo)`, od `@bp-sm`), nie na `.hero`: przy cross-fade slajd 1 musi być nieprzezroczysty także u góry, inaczej przez wygaszony pas zdjęcia prześwituje slajd 2 (poprawka 2026-11-16); `.hero` zostaje czarne; reguła działa też od 1280 px (brak górnej granicy `min-width`), tam zdjęcie ją całkowicie zakrywa (uwaga n1 w `BACKLOG.md`); góra zdjęcia znika w gradiencie przez statyczną maskę `@scene-fade` (18 %). Maska to nie scrim (D22).
- **Skok 1279 → 1280** to świadomy kompromis: rozmiar lamp ciągły, x lamp i wysokość hero skaczą (762 → 720 px; wcześniejsze „757 → 712” to pomiar headless przy `clientWidth` 1264/1265, z paskiem przewijania), bo od 1280 wraca kompozycja z Figmy.
- Kremowa lampa wchodzi pudełkiem na drugi wiersz nagłówka (do 39 px przy 700); róg obrazu jest przezroczysty, litery nietknięte.

### 2.6 Ruch

| Element | Zdarzenie | Mechanizm | Czas / easing |
|---|---|---|---|
| Lampa | hover (`@media (hover: hover)`, nie `:disabled`) | `scale(@scale-lamp-hover)` 1,03 | `@t-move`, `@ease-out` (powrót `@ease`) |
| Lampa | klik: `aria-pressed="true"` | `scale(@scale-lamp-on)` 1,06 + `.lamp__glow` `opacity 0→1` | skala `@t-move` + `@ease-out`; poświata `@t-fade` + `@ease` |
| Lampa | ponowny klik | odwrotnie | zmniejszanie `@ease` |
| Lampa | hover przy włączonej | `scale(@scale-lamp-both)` 1,08 | jak hover |

Tylko `transform` i `opacity`. Bez pętli, bez timerów. `prefers-reduced-motion`: reguła globalna zeruje `transition`, klik nadal przełącza stan.

### 2.7 JavaScript (`js/hero.js`)

Klasyczny skrypt (`defer`), IIFE: znajduje `.lamp`, zdejmuje `disabled`, na `click` przełącza `aria-pressed`. Stan wizualny jest w CSS po `[aria-pressed="true"]` (jedno źródło prawdy). Enter i Spacja działają natywnie. Bez JS: lampy `disabled`, poza kolejnością Tab. Sekcja 5 może dać nieaktywnemu slajdowi `inert`; `hero.js` nie zakłada, że slajd jest zawsze widoczny.

## 3. Pasek korzyści (sekcja 3)

`<section class="benefits" aria-label="Dlaczego SOLLUX">` z `<ul class="benefits__list">`; etykieta jest tekstem **naszym** (w Figmie nie ma nagłówka). Tytuły to `<p>`, ikony `aria-hidden` (sprite `#i-enter`, `#i-bookmark`, `#i-truck`, `#i-poland`, `#i-trophy`, `currentColor`).

| Ikona | Tytuł (21/700, `@c-black`) | Podpis (14/500, `@c-ink`) |
|---|---|---|
| enter | Zwroty nawet do 100 dni | szybkie i proste |
| bookmark | 5 lat gwarancji | na wszystkie produkty |
| truck | Darmowa dostawa | już za 299 zł |
| polskie | Polskie produkty | sprawdzona jakość |
| trophy | Oficjalny sklep producenta | gwarancja satysfakcji |

| Zakres | Układ |
|---|---|
| ≥1280 | 5 kolumn (294,4 px przy 1920), odstęp 32, padding 16, ikona 32 nad tekstem; padding sekcji `@sp-section` (86) / 64 px dół [Figma] |
| 700–1279 | 6-kolumnowa siatka, każda pozycja = 2 kolumny: 3 pozycje w pierwszym wierszu, 2 wyśrodkowane w drugim (4. pozycja od kolumny 2); odstęp 32, padding 16, ikona nad tekstem **[własna]** |
| 400–699 | Jedna kolumna: ikona 32 po lewej, tekst po prawej, odstęp ikona–tekst 16. **D30:** `padding` sekcji `@sp-benefits-sm` 78 px (góra i dół), odstęp pozycji `@sp-benefit-gap` 54 px, `padding-left` pozycji `@sp-benefit-indent` 20 px |
| <400 | Jak wyżej bez D30: padding sekcji 48, odstęp 24, bez wcięcia (przy 320 px nie ma miejsca na wcięcie) |

Brak ruchu w tej sekcji.

## 4. Kafelki (sekcja 4)

### 4.1 Struktura i treści

`<section class="tiles" aria-labelledby="tiles-title">` z niewidocznym `<h2>` „Poznaj SOLLUX” (tekst nasz), dwa wiersze (`tiles__row--a`, `--b`), cztery `<article class="tile tile--…">`: `.tile__text` (eyebrow, `<h3>`, przycisk-link `.btn--dark`) **przed** `.tile__media` w DOM (kolejność czytania). Obrazy `alt=""` (treść niesie tekst). Cały kafelek nie jest klikalny, tylko przycisk. W Figmie literówka „aplikacje” → w HTML „aplikację” (zgłosić w README).

| Kafelek | Tło | Eyebrow | Nagłówek | Przycisk | Tekst |
|---|---|---|---|---|---|
| THORO | `#d8cdc6` + gradient `@g-tile-thoro` | Marka THORO | Poznaj lampy premium | Odwiedź sklep THORO | biały |
| Konfigurator | `#72a3f3` | Konfigurator 3D | Wybierz projekt i dostosuj go do swojego wnętrza (łamanie `<br class="br-lg">` tylko ≥1280) | Stwórz swój projekt | biały |
| Katalog | `#fdf8eb` | Katalog | Odkryj najnowszy katalog | Sprawdź katalog | `#101011` |
| SOLLUX SMART | `#e8e4df` | SOLLUX SMART | Przymierz lampę w aplikacji | Pobierz aplikację na telefon | `#101011` |

Wycinki `vp_zdjecia-bez-tla` mają **wypieczone gradienty zanikania** w kolor tła kafelka — gradientów nie dodajemy w CSS (poza THORO), a tło kafelka musi mieć dokładnie te kolory.

### 4.2 Układ według szerokości

| Zakres | Układ |
|---|---|
| ≥1280 | Mozaika: rząd A `9fr 13fr`, rząd B `13fr 9fr`, odstęp 16, promień 24. `aspect-ratio` 648/518 (THORO, SMART) i 936/518 (Konfigurator, Katalog). Obrazy `position:absolute`: THORO 100 % (`inset:0`), Konfigurator 64,1 % (góra/prawo 0), Katalog 52,1 % (prawo 2,6 %, dół 0), SMART 86,4 % (prawo 1,4 %, dół 0). Padding tekstu 48 |
| 700–1279 | **2 × 2**, równe kolumny, odstęp 16. Padding tekstu 32, eyebrow 21/23, tytuł 32/35. Tekst nad obrazem, obraz przyklejony do dołu (`margin-top: auto`) |
| <700 | **Jedna kolumna**, odstęp 16. Padding tekstu 24, tytuł 24/26, eyebrow 16/19; <400 px boczny padding 16 (przycisk SMART 250 px musi się zmieścić) |

### 4.3 Obrazy <1280 (wartości Moniki z prób w DevTools)

Wspólne <1280: dolny padding tekstu 16; wycinki Konfigurator / Katalog / SMART szerokość 80 / 85 / 90 %, `margin-left: auto`.

| Kafelek | 700–1279 | <700 (jedna kolumna) |
|---|---|---|
| THORO | `<picture>`: `tile-thoro-cutout` (648w/1296w, `sizes` `calc(60vw - 48px)`); `.tile__media` szerokość 120 %, `margin-left: -20 %` (pusty lewy pas PNG ucięty przez `overflow`); **`img` `margin-top: -79 %`** | `tile-thoro-mirror` (odbity, 526w/1052w, `sizes` `min(100vw − 32px, 440px)`); `.tile__media` 100 %, max 440 px, `margin-left: auto`, **`margin-top: -40px`**; `img` `margin-top: 0` |
| Konfigurator | **`img` `margin-top: -40px`** | `.tile__media` **`margin-top: -90px`**, `img` max 340 px |
| Katalog | **`img` `margin-top: -40px`** | obraz **nad** tekstem (flex `order: -1`; DOM bez zmian, Tab bez zmian), obraz `margin-top: +10px`, tekst `margin-top: -70px`, `padding-top` 8 / dół 24; `img` max 320 px |
| SMART | **`img` `margin-top: -40px`** | obraz nad tekstem, obraz `margin-top: +20px`, tekst `margin-top: -40px`, `padding-top` 8 / dół 24; `img` max 340 px |

Wysokości kafelków (headless, bez oceny Moniki ≥700): <700 (pomiar headless Chrome, 12 szerokości 320–699 px, 2026-11-18) Katalog 363–408, SMART 376–415, THORO 321–421, Konfigurator 328–394 (zakres 321–421 px dla czterech). `sizes` w `index.html` trzymać w zgodzie z szerokościami wycinka THORO.

### 4.4 Ruch

| Element | Zdarzenie | Mechanizm | Czas / easing |
|---|---|---|---|
| Obraz kafelka | hover kafelka (`@media (hover: hover)`) lub `:has(:focus-visible)` | `scale(@scale-tile)` 1,1, `overflow: hidden` + `isolation: isolate` na kafelku (Safari) | `@t-move` (500 ms), `@ease-out` (powrót `@ease`) |
| `.btn--dark` | hover / `:focus-visible` przycisku **oraz hover całego kafelka** (zmiana 2026-11-18, komentarz Figmy sekcja 05: "na hover kafelka zmiana koloru czarnego przycisku na szary") | D4: tło zostaje czarne, warstwa `::before` `@c-grey-hover` `opacity 0→1`; z kafelka wyzwala ją mixin `.tile-zoom()` (`.tile:hover .btn--dark::before`, tylko `@media (hover: hover)` i `.tile:has(:focus-visible)`) | `@t-hover-fast` (200 ms), `@ease` |

`background-color` przycisku nigdy się nie zmienia i nie jest w `transition`. Hover tylko tam, gdzie jest mysz.

## 5. Tokeny (w `variables.less`)

Kolory: `@c-tile-thoro`, `@c-tile-config`, `@c-lamp-glow` `#ffe9b0`, `@c-sky-left/right`, `@c-shade-20`. Gradienty: `@g-lamp-glow`, `@g-tile-thoro`, `@g-hero-sky`. Typografia: `@fs-24/@lh-24`, `@fs-40/@lh-40` (własne). Układ: `@sp-section` 86, `@icon-32`, `@inset-slider` 72, `@sp-benefits-sm`, `@sp-benefit-gap`, `@sp-benefit-indent`. Hero: `@z-hero-bg/@z-lamps/@z-hero-ui`, `@stage-gap`, `@lamp-ref`, `@scene-fade`. Skale: `@scale-lamp-hover/on/both` (1,03 / 1,06 / 1,08), `@scale-tile` 1,1. Progi: `@bp-sm` 700, `@bp-nav` 1280, `@bp-logo` 400. Czasów i easingów nowych nie dodano.

## 6. Dostępność

- `alt=""` dla tła, lamp, obrazów kafelków i ikon (`aria-hidden`); nazwę lamp daje przycisk.
- Fokus: bazowy `:focus-visible` z `base.less`; lampa ma obrys prostokątny (obszar przycisku). Cel dotyku lamp ≥ 48 px.
- **Kontrast (zmierzony, do oceny na Gate 3, D21/D22):** biały tekst na niebie w hero ok. 4,3:1 na jaśniejszym końcu gradientu (nagłówek duży przechodzi, eyebrow 16/500 nieco poniżej 4,5:1); biały na `#72a3f3` 2,55:1 i na `#d8cdc6` 1,56:1 — **świadome odstępstwo** od zasad kontrastu na prośbę Moniki (zgodność z Figmą). Tekst Katalogu/SMART na wyblakłym dole obrazu <700: ≥ 9,4:1.
- `prefers-reduced-motion`: `transition` zerowane globalnie, klik lampy nadal przełącza.
- Wydajność: WebP, hero `fetchpriority="high"`, obrazy kafelków `loading="lazy"` z `width`/`height`, bez `will-change`, bez pętli.

## 7. Powierzchnia testów (dla `tester`)

Plik: `.claude/checks/hero-benefits-tiles.js` (fazy `static`, `lamps`, `reduced`, `nojs`, `expect`; uruchamianie przez http + iframe, instrukcja w nagłówku pliku).
Szerokości: 1920 1440 1280 1279 1100 1024 900 818 768 700 699 550 400 399 320. Najważniejsze: brak poziomego przewijania; hero 700–1279 ≈ wzór z §2.5 (±8 px) i odstęp CTA→terakota 16 (±2); środki lamp w % sceny (±0,3 pp, x ±1 pp); rozmiar terakoty przy 1279 i 1280 różni się ≤ 2 px; przyciski kafelków nieucięte i klikalne; hover obrazu `matrix(1.1,…)`; `.btn--dark` computed `background-color` `rgb(16,16,17)` w obu stanach; pasek korzyści: 78 / 54 / 20 w 400–699, 48 / 24 / 0 poniżej 400; 4g (padding paska) 48 / 78.
Fazy `lamps`, `reduced` i `file://` należy uruchamiać w widocznym Chrome (testy czasowe w oknie bez renderowania dają fałszywe FAIL).

## 8. Pliki

`index.html` (sekcje, sprite, `<picture>` THORO), `less/hero.less`, `less/benefits.less`, `less/tiles.less`, `less/buttons.less`, `less/variables.less`, `less/mixins.less` (`.container`), `js/hero.js`, `css/style.css` (skompilowany), `img/` (`hero-bg-1280/1920`, `lamp-*`, `tile-*`, `tile-thoro-cutout`, `tile-thoro-mirror`, każdy z `-2x`).

## 9. Rozbieżności kod ↔ pierwotna nota architekta

- Próg tabletu 600 → **700** (D27); „600–1279” z noty czytać jako 700–1279.
- Bez scrimu (D22); bez modyfikatora `.tile--ink`, teksty zgodne z Figmą (D21).
- Hero tablet: zamiast kolumny z kwadratową sceną wprowadzono scenę 16:9 (D28); `@scene-min` 1000 px z pierwszej wersji **usunięty**, jest `@lamp-ref` 800 px.
- Kafelek THORO <1280: zamiast pełnego zdjęcia wycinek + gradient CSS (D29), osobny plik odbity <700.
- Katalog i SMART <700: obraz nad tekstem (poza pierwotnym szkicem z noty).

## 10. Otwarte i odłożone

- Gate 3 Moniki na `file://`: pozycje lamp vs Figma, krawędzie wycinków, kontrast, hover zoom na wsuniętych obrazach, Firefox/Safari.
- `reviewer`: I1 — **naprawione w kodzie** (2026-11-16, implementer slidera: `~'@{tb-x-terracotta}'` w `hero.less`); zostaje przypięcie `less@4.x` w README; I2 — tokeny `@tb-*` i magic numbers (`393 / 423`, `560px`) poza `variables.less`; I3 — surowe px w `tiles.less` po zamrożeniu wysokości; I6 — przestarzały check 1g.
- Fałszywy alarm `check-project.sh` („raw easing”) na `.motion(…; @ease-out)` — regex łapie token.
- Nowe obrazy kafelków ≥1280 (Konfigurator, SMART) bez oceny wzrokowej; eksport 2× (D25).
- Slider (sekcja 5) przejął slajd hero, strzałki i pasek; plakietka zostaje na obu slajdach (S1), stan lamp zachowany (S2) — zamknięte, patrz `slider.md` §1.

## 11. Własne decyzje do README [własna]

Układ tabletowy i mobilny wszystkich trzech sekcji (Figma ma tylko 1920 px); próg 700 px; rozkład lamp 30 / 51 / 71 % na tablecie i skala z podłogą 800 px; brak scrimu i odstępstwa kontrastu (D21, D22); poprawka literówki „aplikację”; etykiety `aria-label` / niewidoczny `<h2>` (tekst nasz); statyczna plakietka Trustmate; wycinki THORO i gradient CSS; pasek korzyści w jednej kolumnie z wcięciem 20 px.

Zgodność z Figmą (audyt 2026-11-18): plakietka Trustmate 261 × 47 px w przeglądarce vs 263 × 47 w Figmie, line-height ±0,3 px, nakładki lamp ok. 0,93–0,94 skali assetów (dopasowane do zdjęcia); THORO — tło + gradient CSS zamiast zdjęcia (D21/D29); literówka „aplikację” — F10 w `00-przeglad.md`. Szczegóły: `00-przeglad.md` §o.

## 12. Historia (raporty)

`reports/architect/hero-benefits-tiles_2026-11-16_1122.md`, `hero-lamps-tablet_…_1256.md`, `hero-lamps-tablet-rev2_…_1342.md`; `reports/implementer/hero-benefits-tiles_…_1226.md`, `hero-lamps-tablet_…_1327.md`, `hero-lamps-tablet-rev2_…_1354.md`; `reports/bugfix/tiles-breakpoint-700_…_1306.md`, `tiles-single-column-height_…_1330.md`, `tiles-single-column-overlap_…_1420.md`, `tile-thoro-cutout_…_1441.md`, `tile-thoro-mirror_…_1520.md`, `tile-katalog-smart-text-overlap_…_1540.md`, `tiles-benefits-tablet-margins_…_1613.md`; `reports/reviewer/hero-benefits-tiles_…_1229.md`, `…-rev2_…_1412.md`, `hero-lamps-tablet-rev2_…_1545.md`; `reports/tester/` (rechecki static, 1613 i 1620).
