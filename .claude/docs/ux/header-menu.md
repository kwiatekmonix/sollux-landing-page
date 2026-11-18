# UX/UI — sekcja 1: header / menu

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

> **Projekt sekcji 1 zatwierdzony przez Monikę (Gate 1, 2026-11-15); część o menu <1280 (szuflada) zatwierdzona ponownie tego samego dnia.**
> Agenci odnoszą się do **tego pliku**, nie do raportów w `.claude/reports/architect/` (te są historią
> powstania: `header-menu_2026-11-15_1529.md`, `header-menu-podmenu_2026-11-15_1545.md`).
> Zmiana projektu = edycja tego pliku (po zgodzie Moniki), nie nowy raport obok.
>
> **Stan: zamknięte (Gate 3 Moniki, 2026-11-16 17:00 — „sekcję 1 zamykamy”).** Dokument zgodny z kodem (`index.html`, `less/header.less`, `js/menu.js`,
> checki `.claude/checks/header-menu.js`); `reviewer`: Approved. Menu <1280 = szuflada z prawej (D16–D20). Historia:
> `.claude/reports/architect/header-menu-szuflada_2026-11-15_1738.md`; odstępstwa od projektu w trakcie implementacji: §8.11.
> Drobiazgi odłożone: `BACKLOG.md`. Przegląd wszystkich sekcji i rejestr decyzji: `00-przeglad.md`.
> Źródła wartości: `.claude/docs/referencje/figma/landing-page-canvas-0-1.json` (ramka `Navbar` `1:533`),
> `.claude/docs/wytyczne/brief.md` (menu, D4).

Oznaczenie **[własna]** = decyzja nasza, której nie ma w Figmie (opisać w README jako „brak makiety").

## 1. Decyzje

| # | Decyzja | Kto / kiedy |
|---|---|---|
| D4 | Zmiana koloru menu przez warstwy: biała warstwa tła + czarna/biała „twarz" każdego elementu; animowane wyłącznie `opacity` | Monika, 2026-11-12 |
| D7 | Header `position:absolute` (przewija się ze stroną); hero zaczyna się w y=0 pod nim | 2026-11-15 |
| D8 | Stan aktywny przez `:has(:focus-visible)`, nie dosłowne `:focus-within` | 2026-11-15 |
| D9 | Czarny pill konfiguratora w panelu/szufladzie. (Dawne „panel zamyka się bez animacji” zastąpione przez D16/D19) | 2026-11-15 |
| D10 | Chevrony (Lampy, Kolory, Pomieszczenia) otwierają **puste** podmenu. **Uzupełnienie (Monika, 2026-11-15):** klik w **tekst** pozycji rozwijanej rozwija/zwija jej podmenu tak samo jak chevron, **na każdej szerokości (także ≥1280)**; pozycje rozwijane **nie nawigują** (`preventDefault`) i nie zamykają menu; link z `href="#"` (placeholder, bez podmenu) zamyka otwarte podmenu, ale nie zamyka menu — menu zamyka dopiero link z prawdziwym `href` | Monika, 2026-11-15 |
| D11 | Szuflada/panel <1280: wyszukiwarka **pod linkami**, przed przyciskiem konfiguratora — kolejność w kodzie = wizualna = Tab, bez `order` w CSS | Monika, 2026-11-15 |
| D12 | Lupa wyszukiwarki zostaje widoczna także podczas pisania; kliknięcie lupy wysyła formularz jak Enter | Monika, 2026-11-15 |
| D13 | Chevron obraca się o 180° przy otwartym podmenu (po zgłoszeniu braku obrotu w `file://`, poprawka błędu) | Monika, 2026-11-15 |
| D14 | Szuflada <1280: linki wyrównane do **lewej** (chevrony przy prawej krawędzi wiersza); przycisk „Stwórz swoją lampę” = czarny pill na **pełną szerokość** obszaru treści szuflady, jak pole wyszukiwania (bez `align-self`), `margin-top: @sp-16` + `gap` panelu = **32 px** od wyszukiwarki; dotyczy tylko szuflady <1280, pasek desktopowy bez zmian (dawniej: wąski pill wyśrodkowany, 2026-11-15; zmiana Moniki 2026-11-18) | Monika, 2026-11-15 / 2026-11-18 |
| D15 | ~~Panel <1280: jedna kolumna max 600 px, wyśrodkowana~~ — **wycofane 2026-11-15, zastąpione przez D16.** Zostaje z niego tylko: jedna kolumna linków, bez siatki dwukolumnowej | Monika, 2026-11-15 |
| D16 | **Menu <1280 jako szuflada z prawej** (zamiast panelu na całą szerokość): biały pasek o szerokości **`min(500px, 100%)` od 700 px, 100% szerokości poniżej 700 px** (zmiana 2026-11-18, patrz niżej), leży **pod paskiem headera** od jego dolnej krawędzi; na treści strony **overlay**. Jedna kolumna linków, D14 (linki do lewej; pill od 2026-11-18 na pełną szerokość) bez zmian | Monika, 2026-11-15 |
| D16 (aktualizacja) | **Zmiana szerokości szuflady (Monika, 2026-11-18):** <700 px szuflada `width: 100%`, bez paska strony po lewej; ≥700 px `min(500px, 100%)` (dotąd `min(400px, 100%)`, pełna szerokość dopiero poniżej ok. 400 px). Powód: przy ~438 px szuflada 400 px zostawiała ~36 px paska uciętego hero, który wyglądał przypadkowo. Token `@drawer-w` = 500px | Monika, 2026-11-18 |
| D17 | Szuflada **używa tego samego przycisku burger/X** w headerze do zamykania — nie dorabiamy drugiego X | Monika, 2026-11-15 |
| D18 | Overlay: używamy **istniejącego** tokenu `@c-overlay-40` (`fade(@c-black, 40%)`, `#101011` @ 40%) — **bez nowego tokenu** (Gate 1, Monika; zastępuje wcześniejszy pomysł `@c-overlay` z czystej czerni). Token jest też używany przez plakietkę Trustmate | Monika, 2026-11-15 |
| D19 | Ruch szuflady: `transform: translateX` (szuflada) + `opacity` (overlay), tokeny `@t-move`/`@ease`; zamykanie też animowane | Monika, 2026-11-15 |
| D20 | Dostępność szuflady: po otwarciu treść strony `inert` (także logo, user i koszyk w pasku), blokada przewijania strony, fokus **zostaje na przycisku X** po otwarciu, pułapka fokusu; zamykanie: Escape, klik w overlay, przycisk X. Po zamknięciu szuflada dostaje `inert` na `transitionend` (bez timera, bez animowania `visibility`) — szczegóły §8 | Monika, 2026-11-15 |

## 2. Dane z Figmy (wartości dokładne)

- `Navbar`: 1920 × 84, padding 16, bez wypełnienia, cienia i obrysu. Leży na hero (`1:506` zaczyna się
  w y=0) → header jest nakładką. Zawartość 1600 px (x=160…1760), wiersz 52 px.
- Układ wiersza (odstęp grup 64):
  - **Logo + linki** (grupa 810): logo = ramka 150 × 48, grafika 150 × 22; odstęp logo–linki 64.
  - **Linki:** 14/17, Red Hat Display 700, biały, odstęp 32; chevron 16 × 16 (vector 7 × 4,2) przy Lampy,
    Kolory, Pomieszczenia; Nowości, Bestsellery, Promocje bez chevronu. „Mini button" = tekst 45 × 17 +
    4 + chevron 16.
  - **Search:** 370 × 52, pill (promień 100), obrys 1 px `@c-line` (`#e7e7e7`), padding 16/24, „Czego
    szukasz?" 14/700 biały, lupa 20 px po prawej, odstęp 16.
  - **Ikony** (odstęp 8, do prawej): pill „Stwórz swoją lampę" 180 × 42 (padding 11/16, cube 20, tekst
    13/14 bold, bez wypełnienia i obrysu), koło user 48 × 48 (ikona 24), koło koszyk 48 × 48 (ikona
    22,5 × 25,5). Obrysy kół (2 px) są puste.

## 3. Struktura HTML

### 3.1 Zasoby: inline sprite, nie pliki
- **Logo:** tylko `logo-biale.svg` (150 × 22). `logo-czarne.svg` (136 × 21) **nie jest używane** — to to
  samo logo w innej skali i z inną ramką; dwa pliki dałyby skok wymiaru przy cross-fade (D4 wymaga
  identycznej geometrii warstw). Jeden `<symbol id="i-logo" viewBox="0 0 150 22">` z `fill="currentColor"`;
  obie twarze rysują ten sam symbol (`<use>`), różni je tylko `color`.
- **Ikony** (search, cube, user, koszyk, chevron): jeden `<symbol>` na ikonę, `fill="currentColor"`.
  - Koszyk ma `mask` i `clip-path`: wymieniamy tylko widoczne fille ścieżek, nie `fill="white"`
    wewnątrz `<mask>` (maska luminancji).
  - **Chevron:** gotowy `ikonki-nawigacja/chevron.svg` (viewBox `0 0 8 5`, jedna ścieżka, `fill="white"`)
    → `<symbol id="i-chevron" viewBox="0 0 8 5">`, `fill="currentColor"`, wycentrowany w boksie 16 × 16.
- **Inline, nie `<use href="plik.svg#id">`:** zewnętrzne `<use>` jest blokowane przy `file://`. Sprite na
  początku `<body>`: `<svg width="0" height="0" style="position:absolute" aria-hidden="true"
  focusable="false">` (nie `display:none` — `mask`/`clip` mogą się nie rozwiązać).
- Źródła ścieżek (tylko do odczytu): `.claude/docs/referencje/figma/img/logo-biale.svg`,
  `…/ikonki-nawigacja/{search,cube,user,ikona_koszyk 1,chevron}.svg`. `img/` w tej sekcji niepotrzebne.

### 3.2 Warstwy D4 bez dublowania kontrolek
Każdy element ma **jedną** prawdziwą kontrolkę (link/przycisk), a w środku dwie „twarze" w siatce (`grid`,
obie w `grid-area:1/1`, box ma rozmiar obu):
- `.face--light` — biała, czytana przez czytniki,
- `.face--dark` — `aria-hidden="true"`, `user-select:none`, kolor `@c-black`, bez fokusowalnych dzieci.

Jedna fokusowalna kontrolka i jedna nazwa dostępna na element. Koszt: zduplikowany tekst dla Ctrl+F
(README).

### 3.3 Szkielet

```html
<a class="skip-link" href="#main">Przejdź do treści</a>
<header class="header" id="top">
  <div class="header__bg" aria-hidden="true"></div>          <!-- biała warstwa, opacity 0→1 -->
  <div class="header__overlay" aria-hidden="true"></div>     <!-- overlay szuflady <1280, @c-overlay-40 -->
  <div class="header__inner">
    <a class="logo" href="#top" aria-label="SOLLUX – strona główna">
      <span class="face face--light"><svg width="150" height="22" aria-hidden="true" focusable="false"><use href="#i-logo"/></svg></span>
      <span class="face face--dark" aria-hidden="true"><svg …><use href="#i-logo"/></svg></span>
    </a>
    <div class="header__panel" id="site-menu">               <!-- desktop: display:contents; <1280: szuflada z prawej -->
      <nav class="nav" aria-label="Główna">
        <ul class="nav__list">
          <li class="nav__item nav__item--has-sub">          <!-- Lampy, Kolory, Pomieszczenia -->
            <a class="nav__link" href="#">
              <span class="face face--light">Lampy</span>
              <span class="face face--dark" aria-hidden="true">Lampy</span>
            </a>
            <button class="nav__sub-toggle" type="button"
                    aria-expanded="false" aria-controls="sub-lampy" aria-label="Lampy: pokaż podmenu">
              <span class="face face--light"><svg width="8" height="5" aria-hidden="true" focusable="false"><use href="#i-chevron"/></svg></span>
              <span class="face face--dark" aria-hidden="true"><svg …><use href="#i-chevron"/></svg></span>
            </button>
            <div class="subnav" id="sub-lampy" role="group" aria-label="Lampy"></div>   <!-- PUSTE -->
          </li>
          … Kolory (sub-kolory), Pomieszczenia (sub-pomieszczenia)
          <li class="nav__item"><a class="nav__link" href="#">…Nowości…</a></li>   <!-- Bestsellery, Promocje: bez chevronu -->
        </ul>
      </nav>
      <form class="search" role="search" action="#">
        <label class="visually-hidden" for="q">Czego szukasz?</label>
        <input id="q" type="search" name="q" placeholder=" " autocomplete="off">
        <span class="search__hint" aria-hidden="true">…tekst „Czego szukasz?", obie twarze…</span>
        <button class="search__submit" type="submit" aria-label="Szukaj">…lupa, dwie twarze… (D12)</button>
      </form>
      <a class="config" href="#">…cube + „Stwórz swoją lampę" (twarze); w compact etykieta .visually-hidden…</a>
    </div>
    <div class="header__actions">
      <a class="icon-btn" href="#" aria-label="Moje konto">…user, dwie twarze…</a>
      <a class="icon-btn" href="#" aria-label="Koszyk">…</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Menu">…3 kreski, dwie twarze…</button>
    </div>
  </div>
</header>
```

- Landmarki: `<header>`, `<nav aria-label>`, `role="search"`. Skip-link (niewidoczny do fokusu; nie ma go w
  Figmie) jest pierwszym elementem `<body>` po sprite'ie (przed `<header>`), prowadzi do `<main id="main">`.
- **Search:** prawdziwy `<input>` z `placeholder=" "`; widoczny napis to osobny `.search__hint` w dwóch
  kolorach (placeholdera nie da się crossfade'ować bez zmiany `color`). Znika **sam tekst** hintu (`opacity:0`, bez
  przejścia), gdy `input:not(:placeholder-shown)`; **lupa zostaje** (D12) i jest prawdziwym przyciskiem
  `<button type="submit" aria-label="Szukaj">` (dwie twarze), więc klik wysyła formularz jak Enter. Wpisany tekst ma stały kolor `@c-black` (pisać można
  tylko przy białym headerze).
- Linki `href="#"` (sekcji docelowych jeszcze nie ma). Klasy: BEM (`header__*`, `nav__*`,
  `face--light/dark`), wspólny wzorzec `.dual` (grid) z dziećmi `.face`.
- **Link i chevron to rodzeństwo, nie zagnieżdżenie** (przycisk w `<a>` jest niedozwolony; wzorzec W3C
  Disclosure Navigation). `li.nav__item` = `display:flex; flex-wrap:wrap; align-items:center; column-gap:4px` (od 1280 `nowrap`; zawijanie pozwala podmenu zająć cały wiersz). Elementy z dwiema twarzami mają dodatkowo klasę `.dual` (pominiętą w szkielecie poniżej). Etykieta
  przycisku stała („Lampy: pokaż podmenu"), stan niesie `aria-expanded`. Obszar dotyku przycisku
  powiększony `::before` (desktop `inset: -16px -2px` (góra/dół, boki); szuflada 48 × 48).
- Pozycje bez podmenu (Nowości, Bestsellery, Promocje): sam link, bez przycisku.

## 4. Podmenu [własna]
- Trzy puste panele: `sub-lampy`, `sub-kolory`, `sub-pomieszczenia`. **Zero elementów i zero tekstu**
  (bez „wkrótce", bez lorem ipsum); nie ma w nich fokusowalnych dzieci.
- Wygląd: białe tło `@c-white`, `border-bottom: 1px solid @c-line`, bez cienia.
  - Desktop (≥1280): `position:absolute; top:100%; left:0; right:0` względem `.header` (cały pasek),
    `min-height: @subnav-h` (96 px, nowy token), **bez szczeliny** (`top:100%` bez marginesu).
  - Szuflada (<1280): akordeon pod pozycją, `min-height: 48px`, bez obramowania, wcięcie jak linki.
- Klik w tekst pozycji rozwijanej (D10) przełącza podmenu jak chevron (`aria-expanded`, jedno naraz, drugi klik zwija), na każdej szerokości. Na ≥1280 podmenu otwiera też hover (CSS); stan z kliku jest niezależny od hovera i zostaje po zjechaniu myszy (jak po chevronie), zwija go drugi klik, Escape albo klik poza headerem.
- Odrzucona alternatywa: dropdown pod linkiem (bez treści wygląda jak pusta ramka).

## 5. LESS

- Nowa partial `less/header.less`, import w `main.less` po `base`. Skip-link w `base.less`, jeśli nie w
  `header.less`. Mobile-first (`min-width`).
- **Nowe tokeny w `variables.less`:** `@bp-wide: 1500px`, `@bp-nav: 1280px`, `@bp-sm: 700px` (było 600, D27 w `hero-benefits-tiles.md` §1),
  `@z-header: 100`, `@touch: 48px`, `@search-w: 370px`, `@search-h: 52px`, `@search-min: 160px`,
  `@subnav-h: 96px`, `@drawer-w: 500px` (od `@bp-sm`; poniżej 100%), `@z-overlay: 1`, `@z-drawer: 2` (oba lokalne dla kontekstu `.header`).
  Overlay szuflady: istniejący `@c-overlay-40` (D18, bez nowego tokenu).
- **Istniejące:** `@c-white/@c-black/@c-line`, `@fs-14/@lh-14/@fs-13/@lh-13/@fw-bold`, `@sp-*`,
  `@r-pill`, `@navbar-h`.
- Mixin `.motion` bez zmian; tylko `.motion(opacity)` i `.motion(transform)` (domyślnie `@t-hover` =
  250 ms, `@ease`; szuflada i overlay: `@t-move`, §7.4). Żadnych surowych `ms`, `cubic-bezier` ani `#hex` w `header.less`.
- Lokalny mixin `.header-active(@rules)` skupia jeden zestaw reguł dla wszystkich selektorów aktywujących.
- Szerokość wiersza: `.header__inner { width: ~"min(@{container}, 100% - 2 * @{gutter})"; margin-inline: auto; }`
  (w `~""`, żeby LESS nie liczył `100% - …`). Przy 1920 daje 1600, x=160. Gutter: `@sp-32` od `@bp-sm` (700), `@sp-16`
  poniżej. Padding szuflady stały (`@sp-16` góra/dół, `@sp-24` po bokach); bez dwukolumnowego układu linków i bez `.header-gutter` na panelu.
- Elementy: `.nav__item`, `.nav__sub-toggle` (16 × 16 + powiększony obszar dotyku), `.subnav`, stany
  `.is-sub-open`, `.has-sub-open`, `.nav__item--has-sub:hover` w `@media (hover:hover)`, obrót chevronu.

## 6. Ruch

Stan „aktywny" = wyłącznie zmiana `opacity` trzech warstw: `.header__bg` 0→1, wszystkie `.face--light`
1→0, wszystkie `.face--dark` 0→1. 250 ms, `@ease`, w obie strony, jednocześnie, jedna reguła przejścia.
Computed `background-color` samego `.header` zostaje `transparent` (biała jest osobna warstwa).

**Selektory aktywujące** (`.header-active`):
- `@media (hover:hover) { .header:hover … }` (osłona przed „przyklejonym" hoverem na dotyku),
- `.header:has(:focus-visible)` (klawiatura i pole search) — D8,
- `.header.is-open` (szuflada otwarta),
- `.header.has-sub-open` (otwarte podmenu; klasa z JS, bez zależności od `:has`),
- rezerwa: `@supports not selector(:has(*))` → `.header:focus-within`.

Dlaczego nie czyste `:focus-within`: po kliknięciu myszą w link header zostałby biały po zjechaniu
kursora, aż do kliknięcia gdzie indziej.

| Element | Ruch |
|---|---|
| Burger → X | `transform` (translate + rotate kresek, środkowa kreska `opacity`), 250 ms `@ease` |
| Szuflada, otwarcie i zamknięcie | `transform: translateX(100% → 0)`, `@t-move` (500 ms), `@ease`; zamykanie animowane (§7.4) |
| Overlay | `opacity` 0→1, `@t-move`, `@ease` (§7.4) |
| Podmenu desktop, otwarcie | `opacity` 0→1 + `translateY(-8px → 0)`, `@t-hover`, `@ease` |
| Podmenu, zamknięcie | natychmiast |
| Chevron | `rotate(180deg)` przy `aria-expanded="true"`, `.motion(transform)`; obie twarze razem |
| Akordeon mobile | bez animacji wysokości (wymagałaby `height`); pusty panel wchodzi `opacity` 250 ms |

- `prefers-reduced-motion`: `base.less` zeruje przejścia; stan zmienia się natychmiast.
- Brak hover/pressed dla pojedynczych ikon i linków (brief i Figma nic nie specyfikują) — header reaguje
  jako całość. Panel podmenu jest dzieckiem `.header`, więc `:hover` obejmuje też panel.

## 7. Responsywność [własna]

### 7.1 Tabela

| Zakres | Zachowanie |
|---|---|
| ≥1500 | Jak Figma. Odstępy grup 64, search 160…370, pill „Stwórz swoją lampę" z tekstem |
| 1280–1499 (compact) | Odstępy grup 32. Konfigurator tylko jako koło 48 z kostką. Search elastyczny (przy 1280 ok. 182 px) |
| <1280 | W pasku: logo, user, koszyk, burger. Linki, search i konfigurator w **szufladzie z prawej** (7.3). Pod nią overlay |
| 700–1279 (tablet) | Gutter 32. Szuflada `min(500px, 100%)` przy prawej krawędzi, reszta ekranu = overlay 40% |
| 400–699 | Gutter 16. Szuflada = pełna szerokość ekranu (`width: 100%`, zmiana 2026-11-18), overlay całkowicie zasłonięty |
| <400 | Gutter 16, logo 120 px. Szuflada jak wyżej (100%) |

Progi liczbowe bez zmian (1500: ok. 1454, compact: 182 px, 320: 280 ≤ 288). Jedna kolumna linków na **każdej**
szerokości <1280 (dawna dwukolumnowa siatka od 600 px (próg 600 → 700 od D27) znika razem z D15).

### 7.2 Szkice

```
DESKTOP ≥1500  (bez zmian)
[SOLLUX]  Lampy v Kolory v Pomieszczenia v Nowości Bestsellery Promocje  [ Czego szukasz?   (q) ]  [cube Stwórz swoją lampę] (user) (cart)

COMPACT 1280–1499  (bez zmian)
[SOLLUX]  Lampy v Kolory v Pomieszczenia v Nowości Bestsellery Promocje  [ Czego szukasz? (q) ]  (cube) (user) (cart)

TABLET 700–1279, 1024 px — zamknięte
[SOLLUX]                                                   (user) (cart) [≡]
  (szuflada poza ekranem; cała strona normalna)

TABLET 1024 px — otwarte (pasek biały, X zamiast burgera, to ten sam przycisk — D17)
[SOLLUX]                                                   (user) (cart) [X]
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░┌──────── 500 px ───────┐
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ Lampy             v   │
░░░░░ overlay: czerń 40% na treści strony ░░░░░░░│ Kolory            v   │
░░░░░ (klik = zamknięcie) ░░░░░░░░░░░░░░░░░░░░░░░│ Pomieszczenia     v   │
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ Nowości               │
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ Bestsellery           │
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ Promocje              │
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ [ Czego szukasz? (q)] │   D11: search pod linkami
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│                       │   (odstęp 32 px)
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ [cube Stwórz swoją…]  │   czarny pill na pełną szerokość (D14, 2026-11-18)
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│                       │   biały do dołu okna; za długa
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░└───────────────────────┘   treść = przewijanie wewnątrz

MOBILE <700 (375 px) — zamknięte                 MOBILE <700 — otwarte
[SOLLUX]     (user) (cart) [≡]                   [SOLLUX]     (user) (cart) [X]
                                                 ┌───────────────────────────────┐ ← szuflada = 100% szerokości
                                                 │ Lampy                       v │   link + chevron (cel 48 × 48)
                                                 │ Kolory                      v │   po rozwinięciu pusty akordeon ≥48 px
                                                 │ Pomieszczenia               v │
                                                 │ Nowości                       │   każdy link w osobnym wierszu 48 px
                                                 │ Bestsellery                   │
                                                 │ Promocje                      │
                                                 │ [ Czego szukasz?         (q) ]│
                                                 │                               │   odstęp 32 px
                                                 │ [cube Stwórz swoją lampę    ] │   pill na pełną szerokość
                                                 └───────────────────────────────┘
```

### 7.3 Szuflada — opis

- **Geometria:** `position:absolute; top:100%; right:0` względem `.header`. Szerokość `100%` (<700 px) i `min(@drawer-w, 100%)` od `@bp-sm` (700 px)
  (token `@drawer-w: 500px`; do 2026-11-18 było 400 px i `min()` wszędzie). Wysokość `calc(100vh - 84px)` z nadpisaniem `calc(100dvh - 84px)`
  (84 = `@navbar-h`), do dolnej krawędzi okna. Krótka treść zostawia biały pas poniżej, długa przewija się
  wewnątrz (`overflow-y:auto; overscroll-behavior:contain`).
- **Wygląd:** białe tło `@c-white`, bez cienia i obramowania (pasek jest biały, więc szuflada zlewa się z nim
  w „literę L"). Padding `@sp-16` góra/dół, `@sp-24` po bokach. Wiersze min. 48 px, linki do lewej, chevrony
  przy prawej krawędzi wiersza, czarny pill na pełną szerokość, 32 px pod search (D14, zmiana 2026-11-18), kolejność nav → search → config bez `order` (D11).
- **Stan zamknięty:** `transform: translateX(100%)`, szuflada poza ekranem, z `inert` (§8). Bez `visibility`
  i bez `display:none`.
- **Overlay:** `.header__overlay` (dziecko `.header`), `position:absolute; top:100%; left:0; width:100%;
  height:100dvh; background:@c-overlay-40`. Zamknięty: `opacity:0; pointer-events:none`; otwarty: `opacity:1;
  pointer-events:auto`. Zaczyna się **pod paskiem**, więc pasek zostaje biały i niezaciemniony, a burger/X jest
  widoczny i klikalny.
- **z-index (wewnątrz kontekstu `.header`, `@z-header` = 100):** `.header__bg` = −1, `.header__overlay` =
  `@z-overlay` (1), szuflada = `@z-drawer` (2). Skip-link zostaje `@z-header + 1`.
- **Przycinanie:** `.header` dostaje `overflow-x: clip` **tylko w media <1280** (szuflada przesunięta o 100%
  w prawo inaczej poszerzyłaby dokument). `clip`, nie `hidden`: oś Y i obrysy fokusu bez zmian.
- **Blokada przewijania:** klasa `menu-open` na `<html>`; `html.menu-open{overflow:hidden; scrollbar-gutter:stable}`.
- **Otwarcie po lekkim przewinięciu:** burger widoczny tylko przy `scrollY < 84`; szuflada kończy się wtedy kilka–
  kilkadziesiąt px nad dolną krawędzią okna, pod nią widać overlay. Nie robimy `scrollTo`.
- **Podmenu D10:** akordeon wewnątrz szuflady bez zmian. Zamknięcie szuflady zamyka akordeony od razu; możliwy
  jednorazowy skok o 48 px w uciekającej szufladzie — akceptowalne.
- **Granica 1280:** powyżej panel to `display:contents`. Szuflada, overlay, `inert`, blokada przewijania
  i `overflow-x:clip` istnieją tylko poniżej 1280.
- **Bez JS:** brak klasy `.js` → szuflada statyczna w przepływie pod paskiem (pełna szerokość, białe tło,
  `transform:none`, `height:auto`), overlay `display:none`, przyciski burger i chevronów ukryte.
- Header pozostaje `position:absolute` (D7). Przy oknie niższym niż ok. 236 px (landscape na telefonie) szuflada
  przewija się wewnętrznie.

### 7.4 Mapowanie ruchu szuflady (uzupełnia §6)

| Element | Własność | Czas / easing | Uwagi |
|---|---|---|---|
| Szuflada, otwarcie i zamknięcie | `transform: translateX(100% → 0)` | `@t-move` (500 ms), `@ease` | `.motion(transform; @t-move)` — ruch duży (500–800 z briefu) |
| Overlay | `opacity 0 → 1` | `@t-move`, `@ease` | `.motion(opacity; @t-move)`, ten sam czas co szuflada |
| Burger → X, pasek biały | `transform` / `opacity` | `@t-hover` (250 ms), `@ease` | bez zmian |
| Reduced motion | brak przejść | — | `base.less` zeruje `transition`; JS to wykrywa (§8.5) |

Bez animowania `visibility`, `width`, `height`. `@ease-out` nie jest używany (D19). Dawny panel
(`translateY(-8px)` + `opacity` + `visibility`) znika w całości.

## 8. Zachowanie i JavaScript

`js/menu.js`: klasyczny skrypt (`<script src="js/menu.js" defer>`) plus inline w `<head>`
`document.documentElement.classList.add('js')`. Bez `fetch`, bez timerów, observerów i rAF — czekamy na
zdarzenie `transitionend`.

### 8.1 Struktura HTML
- Nowy element, drugie dziecko `.header` po `.header__bg`: `<div class="header__overlay" aria-hidden="true"></div>`.
  Nie jest fokusowalny ani przyciskiem (zamykanie ma przycisk X i Escape); obsługuje tylko mysz i dotyk.
- Szuflada = **istniejący** `#site-menu` (`.header__panel`), nadal dziecko `.header__inner`. Nie przenosimy go
  w DOM (desktop: logo → nav → search → config → actions, D11). Bez `role="dialog"` i `aria-modal` — to menu
  nawigacyjne (disclosure); przycisk X (D17) ma `aria-expanded` i `aria-controls`.
- Kolejność DOM = wizualna: nav → search → config; burger/X ostatni w DOM. Przy otwartej szufladzie Tab idzie:
  szuflada (od góry do dołu) → X (świadomy kompromis, jak w D11).

### 8.2 Co dokładnie dostaje `inert`
**Szuflada otwarta (<1280):**
1. Wszystkie dzieci `<body>` poza `.header`, `<script>`, `<style>` i sprite'em `<svg>` (dziś skip-link i `<main>`).
   Lista budowana dynamicznie w momencie otwarcia, więc nowe sekcje są objęte bez zmian w JS.
2. W pasku: `.logo` i oba `.icon-btn` (user, koszyk).

Bez `inert`: `.nav-toggle` (przycisk X), szuflada i `.header__overlay`.

**Szuflada zamknięta (<1280):** `inert` ma `#site-menu`. Strona i pasek nie są `inert`.
**≥1280:** nic nie ma `inert`, nigdy.

Zapis: `setAttribute('inert','')` / `removeAttribute('inert')`. Wsparcie: Chrome 102+, Safari 15.5+, Firefox 112+;
bez polyfilla (README).

### 8.3 Otwieranie (klik w `.nav-toggle`, gdy zamknięte)
1. Zdejmij `inert` z szuflady.
2. Ustaw `inert` na liście z 8.2.
3. `.is-open` na `.header`, `aria-expanded="true"`, `menu-open` na `<html>`.
4. **Fokus zostaje na przycisku X** (wzorzec disclosure); pierwszy Tab wchodzi do szuflady.

### 8.4 Zamykanie (jeden zbiorczy `setMenu(false)`)
Źródła: Escape, klik w `.header__overlay`, klik w X, klik w link z prawdziwym `href` (nie `#`, patrz 8.9), przejście progu 1280.
1. Zdejmij `.is-open`, `aria-expanded="false"`, `menu-open`, zdejmij `inert` z listy 8.2 (strona aktywna od razu),
   zamknij akordeony (`closeSubs`).
2. Zwróć fokus na `.nav-toggle` dla Escape, kliku w overlay i kliku w X. **Wyjątek:** klik w link z prawdziwym `href` (nie zwracamy fokusu).
3. Ustaw `inert` na szufladzie **na `transitionend`** (8.5); ścieżka bez animacji — od razu.

### 8.5 `transitionend` i `prefers-reduced-motion`
- Nasłuch na szufladzie; warunek w handlerze: `e.target === drawer && e.propertyName === 'transform' &&
  !isMenuOpen()` (`transitionend` bąbelkuje z chevronów w podmenu).
- **Zerowy czas = brak zdarzenia.** `base.less` przy `prefers-reduced-motion: reduce` daje `transition: none
  !important`. W `setMenu(false)` JS czyta `getComputedStyle(drawer).transitionDuration`; jeśli największa wartość
  = 0, ustawia `inert` natychmiast (czas obliczony zamiast `matchMedia`).
- **Przerwane przejście:** `setMenu(true)` zawsze zdejmuje `inert`; spóźnione `transitionend` jest nieszkodliwe
  dzięki `!isMenuOpen()`. Bez `transitioncancel`.
- **Start strony:** `syncDrawer()` na `DOMContentLoaded`: <1280 → `inert` na szufladzie, ≥1280 → bez.

### 8.6 Pułapka fokusu (gdy menu otwarte)
`keydown` na `document`, aktywny tylko przy otwartym menu. Pierścień = fokusowalne elementy szuflady (DOM)
+ `.nav-toggle` na końcu.
- Tab na X → `preventDefault()`, fokus na pierwszym elemencie szuflady.
- Shift+Tab na pierwszym elemencie szuflady → `preventDefault()`, fokus na X.
- Resztę załatwia przeglądarka dzięki `inert` (z ostatniego elementu szuflady Tab idzie na X).

### 8.7 Escape i podmenu
Pierwszy Escape zamyka otwarte podmenu (fokus na jego chevronie), drugi zamyka szufladę (fokus na X).

### 8.8 Zmiana szerokości przez próg 1280 w trakcie otwarcia
Handler `change` na `matchMedia('(min-width: 1280px)')` (oba kierunki): `closeAll()` bez animacji i bez
przenoszenia fokusu (zdejmij `menu-open`, `.is-open`, `inert` z listy 8.2, zamknij akordeony), potem
`syncDrawer()`. Nie czekamy na `transitionend`. Zmiana szerokości w obrębie <1280 z otwartym menu nic nie zamyka.

### 8.9 Pozostałe zachowanie
- Podmenu desktop (≥1280) i akordeon (<1280), jedno podmenu naraz. Klik w tekst pozycji rozwijanej i klik w
  chevron robią to samo: `preventDefault` + przełączenie podmenu (wspólna `toggleSub`), menu zostaje otwarte (D10).
- Link w panelu zamyka menu tylko, gdy ma prawdziwy `href` (`!== '#'`); placeholdery `href="#"` zamykają tylko
  otwarte podmenu (`closeSubs`), menu zostaje otwarte (zadziała samo po pojawieniu się adresów). `focusout` nie zamyka podmenu, gdy fokus idzie z linku
  na chevron tej samej pozycji.
- Klik poza `.header` (handler na `document`) zostaje dla desktopowych podmenu.
- **Bez JS:** patrz 7.3. **`file://`:** zero `fetch`, zero modułów, jeden skrypt.
- **Kolejność Tab całej strony** (`index.html`): skip-link → logo → … (dalej jak niżej) → X → w `<main>`: „stop” slidera, CTA, 3 lampy (przyciski `disabled` do startu JS, więc bez JS poza kolejnością Tab), strzałka prev, strzałka next, przyciski kafelków → „Kup teraz” (shader) → stopka (kolejność DOM: `footer.md` §3; <700 przyciski akordeonu) (szczegóły: `slider.md` §3).
- **Kolejność Tab w headerze (D11):** logo → (link → chevron) × pozycje → search → konfigurator → user → koszyk → X na
  desktopie i przy zamkniętym menu. Przy otwartej szufladzie: szuflada → X.

### 8.10 Dostępność i wydajność (uzupełnienie §9)
- Fokus: globalny `:focus-visible` wystarcza; obrys 4 px mieści się w paddingu szuflady (24 px).
- Kontrast: czarny `#101011` na białym ≈ 18:1; overlay i `inert` nie wprowadzają nowych par kolorów.
- Wydajność: animowane tylko `transform` i `opacity`; `overflow-x:clip` na headerze, bez `will-change`.

### 8.11 Rozbieżności kod ↔ projekt (stan po implementacji; ocena reviewera: bezpieczne)
- **Brak resetu `transform` szuflady na ≥1280** (zamiast „reset w `display:contents`”): przy `display:contents` panel nie ma boxa,
  więc `transform` nic nie robi, a reset przy przejściu progu uruchomiłby przejście. Dodatkowo klasa `.header.is-instant`
  na czas jednego synchronicznego flusha stylów (`offsetWidth`, bez timera) wyłącza `transition` panelu i overlayu przy
  zmianie progu 1280 (`js/menu.js`, `less/header.less`). Zmierzone przez reviewera: 0 zdarzeń `transitionrun` na panelu i overlayu.
- **`.tmp-backdrop`** (tymczasowe tło `<main>`) — **usunięte** razem z implementacją hero (2026-11-16); pliku `less/tmp-backdrop.less` już nie ma.
- **Overlay `height:100dvh`** od y=84 daje przy zamkniętym menu ok. +84 px przewijalnej wysokości (zmierzone, bez skutków); w `BACKLOG.md`.
- **Podmenu otwarte kliknięciem na ≥1280** zostaje otwarte po zjechaniu myszą (stan `aria-expanded` niezależny od CSS `:hover`); zamyka drugi klik, Escape lub klik poza headerem.

## 9. Dostępność i wydajność

- **Fokus:** globalny `:focus-visible` z `base.less` (czarny obrys 2 px + biały pierścień) działa, bo fokus
  klawiatury i tak aktywuje biały header. Search ma obrys na pillu (`.search:has(:focus-visible)`),
  natywny outline inputa wyłączony. Obrys fokusu na kołach i logo nie może być ucięty (`overflow: visible`).
- **Kontrast:** czarny `#101011` na białym ≈ 18:1. Biały tekst nad zdjęciem hero zależy od zdjęcia —
  nie do sprawdzenia bez renderu (ocena Moniki, Gate 3). Obrys search `#e7e7e7` na białym ≈ 1,3:1 (poniżej
  3:1 z WCAG 1.4.11): trzymamy wartość z Figmy, opisujemy w README jako świadome odstępstwo.
- **Nazwy:** logo `aria-label="SOLLUX – strona główna"`, linki-ikony `aria-label` (konto, koszyk, menu),
  przyciski chevronów (stała etykieta + `aria-expanded`/`aria-controls`), SVG `aria-hidden`.
- **Szuflada:** `inert`, pułapka fokusu, blokada przewijania, Escape i klik w overlay — §8; kontrast i wydajność — §8.10.
- **Wydajność:** zero rastrów, inline SVG (kilka KB). Brak WebGL, brak fallbacku do projektowania.
- **Ryzyka:** `mask`/`clip-path` koszyka w sprite; czcionka z `file://` — **potwierdzone** przez Monikę 2026-11-15 (PLAN, wiersz sekcji 0).

## 10. Powierzchnia testów (dla `tester`)

1. **`file://`:** `index.html` bez błędów w konsoli. Red Hat Display się ładuje (`document.fonts.check`),
   ikony (w tym koszyk z maską), logo i `#i-chevron` (8 × 5, `currentColor`) widoczne.
2. **Desktop 1920:** header 84 px, wiersz 52, logo x=160 (150 × 22), search 370 × 52 z obrysem 1 px
   `rgb(231,231,231)` i promieniem 100, koła 48 × 48, linki 14 px / 700 / odstęp 32.
3. **Przejście:** `.header__bg`, każde `.face--light` i `.face--dark` mają `transition-property: opacity`,
   `0.25s`, `cubic-bezier(0.4, 0, 0.2, 1)` i nic innego (brak `all`, `color`, `background-color`).
   Computed `background-color` `.header` = `rgba(0,0,0,0)`. Po hoverze i 300 ms: bg = 1, light = 0,
   dark = 1; po zjechaniu wartości wracają po kolejnych 250 ms.
4. **Fokus:** Tab na pierwszy link → header biały. Klik myszą w link, potem kursor poza header → header
   wraca do przezroczystego. Fokus w polu search → biały.
5. **Brak duplikatów interaktywnych:** w drzewie dostępności dokładnie jedna instancja każdego
   linku/przycisku; brak fokusowalnych elementów w `.face--dark`.
6. **Breakpointy** (1499/1500, 1279/1280, 699/700, 399/400, 320): 1500 pill z tekstem, 1499 samo koło,
   1280 linki w pasku, 1279 burger i szuflada poza ekranem (`inert`). 1280–1499 search ≥160 px. Szuflada 100% (<700), `min(500px, 100%)` (≥700).
   Brak poziomego scrolla (`scrollWidth ≤ clientWidth`) przy zamkniętym menu w 320/375/574/1024/1279.
7. **Szuflada <1280:** klik w X → `aria-expanded="true"`, szuflada przy prawej krawędzi, overlay `@c-overlay-40`, header biały, burger → X, fokus zostaje na X. Treść strony, logo, user i koszyk `inert`; `html.menu-open` blokuje przewijanie; pułapka fokusu (Tab/Shift+Tab). Zamykanie: Escape, klik w overlay, X (fokus wraca na X), klik w link (bez zwrotu fokusu); po `transitionend` szuflada `inert`; przy `transition-duration` 0 — od razu. Zmiana szerokości na ≥1280 zamyka menu bez animacji. Cele dotykowe ≥44 px.
8. **Bez JS:** na <1280 szuflada statyczna w przepływie pod paskiem (`transform:none`, `height:auto`), overlay `display:none`, burger i chevrony ukryte.
9. **`prefers-reduced-motion: reduce`:** `transition-duration` = 0s.
10. **Reguły projektu:** `grep` po `less/header.less` pod kątem surowych `ms`, `cubic-bezier`, `#hex`.
    Build kod 0, `check-project.sh` bez ostrzeżeń o starym CSS. Próba `.motion(color)` w pliku testowym ma
    dawać błąd.
11. **Podmenu — struktura:** `.nav__link` i `.nav__sub-toggle` są rodzeństwem (przycisk NIE w `<a>`); trzy
    przyciski mają `aria-expanded="false"` i `aria-controls` wskazujący istniejący element; pozycje bez
    podmenu nie mają przycisku. `.subnav.innerHTML.trim() === ""`.
12. **Podmenu — klik:** klik w tekst „Lampy" (na każdej szerokości, także ≥1280) przełącza podmenu jak chevron,
    nie nawiguje (`location` bez zmian) i nie zamyka menu; drugi klik zwija. Link `href="#"` (np. Nowości) zamyka
    otwarte podmenu, ale nie zamyka menu; link z prawdziwym `href` zamyka.
13. **Podmenu — desktop:** hover nad „Lampy" (≥1280) → `.subnav` `opacity:1` po 250 ms, header aktywny.
    Zjazd kursorem w `.subnav` nie zamyka (brak szczeliny); zjazd poza zamyka natychmiast, header wraca do
    przezroczystego po 250 ms.
14. **Chevron:** obrót 180°; `transition-property` tylko `transform`, 0.25s, `cubic-bezier(0.4, 0, 0.2, 1)`.
15. **Podmenu — klawiatura:** Tab → link, Tab → chevron, Enter/Space otwiera (`aria-expanded="true"`),
    `Escape` zamyka i fokus wraca na chevron; kolejny `Escape` (szuflada otwarta) zamyka szufladę. Header
    aktywny, dopóki podmenu otwarte (także po zjechaniu myszy). Tab na zamkniętym podmenu nie wpada w pusty
    panel. *(Uwaga 2026-11-18: checki 15a (szuflada, faza `mobile`) i 15e (desktop, faza `desktop-sub`) padały błędnie — fokusowały sztywno chevron nr 2, choć po poprzednim teście otwarte było inne podmenu, a `menu.js` zamyka podmenu otwarte i fokusuje jego chevron zgodnie z §8.7; oba pobierają teraz chevron z `aria-expanded="true"`, dodany 15a2: Escape przy fokusie na innym elemencie szuflady. Kod `menu.js` bez zmian.)*
16. **Jedno podmenu naraz:** otwarcie „Kolory" zamyka „Lampy".
17. **Podmenu — próg 1280:** zmiana szerokości przez 1280 zamyka podmenu i menu (zdejmuje `menu-open`, `inert`), bez wysuwania szuflady.
18. **Podmenu — mobile 375:** chevron „Lampy" otwiera pusty akordeon (≥48 px), cel dotykowy chevronu
    ≥44 px, brak poziomego scrolla.
19. **Ręcznie (Gate 3, nie agent):** zgodność z Figmą, czytelność białego tekstu na zdjęciu, wygląd
    chevronów i logo.

## 11. Pliki

- Nowe: `index.html` (sprite SVG + header + wpis `js`), `less/header.less`, `js/menu.js`.
- Zmieniane: `index.html` (overlay), `less/variables.less` (tokeny), `less/header.less` (szuflada zamiast panelu), `js/menu.js`,
  `less/tmp-backdrop.less` (tymczasowy, usunięty 2026-11-16),
  `less/main.less` (import), `css/style.css` (przekompilowany), `.claude/checks/header-menu.js` (tester).
- Później: README — D4 (warstwy), własne breakpointy i menu mobilne, puste podmenu, duplikat tekstu
  (Ctrl+F), kontrast obrysu search, szuflada z prawej + overlay + `inert` (bez makiety), brak polyfilla `inert` (starsze przeglądarki: zamknięta szuflada poza ekranem, ale osiągalna klawiaturą), `overflow-x: clip` na headerze <1280.
- LEARNINGS (dopiero po potwierdzeniu przez testera): zewnętrzny `<use href="x.svg#id">` nie działa przy
  `file://`; sprite z `mask`/`clip-path` w `display:none` może się nie renderować.

## 12. Własne decyzje do README [własna]

Istnienie i pusty wygląd podmenu (pełnopasmowy biały panel, 96 px); podział link + przycisk-chevron;
otwieranie na hover (desktop) i klikiem/klawiaturą, akordeon w szufladzie; cały układ mobile/tablet i
breakpointy; czarny pill konfiguratora w szufladzie; header `absolute`; szuflada z prawej (100% <700 px, `min(500px, 100%)` ≥700 px) + overlay + `inert` (zamiast panelu); brak animacji wysokości
akordeonu; obrót chevronu; kontrast obrysu search.
