# UX/UI — przegląd sekcji 0–7 i podstawa README

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

Stan: 2026-11-18 (sekcje 0–7 zamknięte; zostaje pakiet dostawy). Zakres: sekcje 0–7 (tokeny/base, header-menu, hero + lampy, pasek korzyści, kafelki, slider, shader, stopka). Zmiany po 2026-11-16: §b (SH, F, D4+), §c, §j, §l, §n.
Powstał z audytu dokumentacji względem kodu (rozjazdy poprawiono w plikach sekcyjnych).

## a. Cel i zasady czytania

- Jeden dokument = jedna sekcja (lub grupa sekcji): `header-menu.md` (sekcja 1), `hero-benefits-tiles.md` (sekcje 2–4), `slider.md` (sekcja 5), `shader.md` (sekcja 6), `footer.md` (sekcja 7). Są **wiążące** i opisują stan faktyczny kodu; zmiana projektu = edycja tego pliku po zgodzie Moniki.
- Ten plik jest **przeglądem** i podstawą README: nie powtarza treści sekcyjnych, tylko zbiera to, co przecina sekcje (rejestr decyzji, tokeny, ruch, kontrast, higiena dostawy) i odsyła `plik §`.
- Oznaczenia w plikach sekcyjnych: **[Figma]** wartość z JSON, **[estymata]** zmierzone na oko, **[własna]** decyzja nasza (brak makiety).
- Liczby w kodzie są nadrzędne wobec tego pliku; wartości tokenów w §c przeliczono z `less/variables.less`.

## b. Rejestr decyzji

Status: ✅ obowiązuje, ❌ wycofane. Treść szczegółowa w wymienionych plikach; D1–D3, D5, D6 są globalne (`PLAN.md`, sekcja *Decisions*).

| # | Treść | Status | Gdzie |
|---|---|---|---|
| D1 | LESS kompilowany w Dockerze (obraz `node`), Node nie jest na hoście | ✅ | `PLAN.md`; `CLAUDE.md` *Build* |
| D2 | Dostawa: prywatne repo (`git init` lokalnie) lub zip w mailu | ✅ kierunek | `PLAN.md` |
| D3 | Termin ≈ 2026-11-19 (dokładna data nieustalona) | ✅ | `PLAN.md` |
| D4 | Zmiana koloru przez warstwy z animowanym `opacity` (menu, przycisk kafelka); od 2026-11-18 (D4+) szarość przycisku kafelka także na hoverze **całego kafelka** (komentarz Figmy, sekcja 05), nie tylko samego przycisku | ✅ | `header-menu.md` §1, §3.2, §6; `00-przeglad.md` §g |
| D5 | Figma: praca na kopii w draftach Moniki + własny serwer MCP | ✅ | `tools/figma-mcp/`; `proces.md` §5 |
| D6 | Dwa easingi `@ease` i `@ease-out` (+ `linear` tylko dla paska postępu: S7) | ✅ | `PLAN.md`; `00-przeglad.md` §d |
| D7 | Header `position:absolute`, hero od y=0 | ✅ | `header-menu.md` §1 |
| D8 | Stan aktywny przez `:has(:focus-visible)`, nie `:focus-within` | ✅ | `header-menu.md` §1, §6 |
| D9 | Czarny pill konfiguratora w panelu/szufladzie | ✅ | `header-menu.md` §1 |
| D10 | Puste podmenu (Lampy, Kolory, Pomieszczenia); klik w tekst też przełącza; `href="#"` zamyka tylko podmenu | ✅ | `header-menu.md` §1, §4, §8.9 |
| D11 | Szuflada: wyszukiwarka pod linkami, DOM = wizualna = Tab | ✅ | `header-menu.md` §1 |
| D12 | Lupa widoczna podczas pisania i działa jak submit | ✅ | `header-menu.md` §1 |
| D13 | Chevron obraca się o 180° przy otwartym podmenu | ✅ | `header-menu.md` §1 |
| D14 | Linki w szufladzie do lewej; pill „Stwórz swoją lampę” na pełną szerokość treści szuflady, 32 px pod search (dawniej wyśrodkowany i wąski; zmiana Moniki 2026-11-18) | ✅ | `header-menu.md` §1 |
| D15 | Panel jedną kolumną max 600 px | ❌ | zastąpione przez D16 |
| D16 | Menu <1280 = szuflada z prawej: 100% szerokości <700 px, `min(500px, 100%)` ≥700 px (dawniej 400 px; zmiana Moniki 2026-11-18), pod paskiem headera, overlay na treści | ✅ | `header-menu.md` §1, §7 |
| D17 | Ten sam przycisk burger/X zamyka szufladę | ✅ | `header-menu.md` §1 |
| D18 | Overlay = istniejący `@c-overlay-40`, bez nowego tokenu | ✅ | `header-menu.md` §1 |
| D19 | Ruch szuflady `transform` + overlay `opacity`, zamykanie animowane | ✅ | `header-menu.md` §1, §7.4 |
| D20 | `inert`, blokada przewijania, pułapka fokusu, Escape / klik w overlay | ✅ | `header-menu.md` §1, §8 |
| D21 | Kolory tekstów jak w Figmie (białe); gradient THORO z Figmy w CSS | ✅ | `hero-benefits-tiles.md` §1, §6 |
| D22 | Bez scrimu w hero | ✅ | `hero-benefits-tiles.md` §1 |
| D23 | Lampy: klik = skala + poświata, bez pętli | ✅ | `hero-benefits-tiles.md` §1, §2.6 |
| D24 | Hero = slajd 1 slidera; plakietka Trustmate statyczna; link tylko na CTA | ✅ | `hero-benefits-tiles.md` §1 |
| D25 | 9 plików do WebP (Docker `sharp`); eksport 2× wycinków przez Monikę | ✅ | `hero-benefits-tiles.md` §1 |
| D26 | Szkice mobile/tablet z noty architekta zatwierdzone | ✅ | `hero-benefits-tiles.md` §1 |
| D27 | Próg tabletu `@bp-sm` 600 → 700 px | ✅ | `hero-benefits-tiles.md` §1 |
| D28 | Hero 700–1279: scena 16:9 na 100% szerokości, lampy 30/51/71 %, gradient nieba + maska | ✅ | `hero-benefits-tiles.md` §1, §2.5 |
| D29 | Kafelki <1280: osobne wycinki, marginesy Moniki | ✅ | `hero-benefits-tiles.md` §1, §4.3 |
| D30 | Pasek korzyści 400–699: padding 78, gap 54, wcięcie 20 | ✅ | `hero-benefits-tiles.md` §1, §3 |
| S1 | Plakietka Trustmate na obu slajdach | ✅ | `slider.md` §1 |
| S2 | Stan lamp zachowany po powrocie na slajd 1 | ✅ | `slider.md` §1 |
| S3 | Slajd 2 = goły obraz (WebP z `HERO Baner2.png`) | ✅ | `slider.md` §1 |
| S4 | Bez przycisku pauzy; klik/tap zatrzymuje na stałe | ✅ | `slider.md` §1 |
| S5 | Reduced motion: bez autoplay, cięcie, pasek schowany | ✅ | `slider.md` §1 |
| S6 | Strzałki <1280 po bokach na 75% wysokości, bez dodanej wysokości | ✅ | `slider.md` §1, §6 |
| S7 | Token `@ease-linear` (`linear`) tylko dla paska postępu, obok dwóch easingów; potwierdzone 2026-11-16 po rozważeniu usunięcia paska (brief wymaga liniowego wypełniania) | ✅ | `slider.md` §1, §14 |
| S8 | Hover strzałek `scale(1.1)` | ✅ | `slider.md` §1, §5 |
| S9 | Koła strzałek z `@c-overlay-20` z Figmy; kontrast oceniony (M1) | ✅ | `slider.md` §1, §12 |
| S10 | Brak `<h1>` w drzewie na czas slajdu 2 przyjęty | ✅ | `slider.md` §1 |
| S11 | Hover myszą = pauza chwilowa | ✅ | `slider.md` §1, §7 |
| S12 | Swipe ≥ 40 px zmienia slajd i zatrzymuje | ✅ | `slider.md` §1, §7 |
| S13 | Pasek schowany po zatrzymaniu i w reduced motion | ✅ | `slider.md` §1 |
| S14 | Ukryty, fokusowalny przycisk „stop” (pierwszy w Tab slidera) | ✅ | `slider.md` §1, §3 |
| S15 | Plakietka +26 px (`@badge-lift`), pasek +16 px, odstęp plakietka↔pasek 20 px, strzałka↔plakietka ≥20/40 px | ✅ | `slider.md` §1, §6 |
| SH1 | Shader proceduralny (nie tekstura z obrazu); wzór = model `screen-background.png`: dwa ciemne pasy + złoty klin pod 40° | ✅ | `shader.md` §1 (SH1), §9 |
| SH2 | Pętla 24 s (`@t-shader-loop`), bez szwu, 3 pasy po `A·(sin(θ+φ) − sin φ)` | ✅ | `shader.md` §1, §3 |
| SH3 | Żaden z PNG nie ma wypieczonej nakładki 20%; `@c-shade-20` dodane raz w CSS | ✅ | `shader.md` §1 |
| SH4 | Nakładka 20% nad tekstem i przyciskiem; zanika (`opacity`) na hoverze całej sekcji (`hover: hover`) | ✅ | `shader.md` §1, §3 |
| SH5 | Zanik też przy `:has(:focus-visible)`; na dotyku przytrzymanie (`:active`, wariant B) | ✅ | `shader.md` §1 |
| SH6 | Strefa spokoju usunięta; kontrast pilnują checki CT1–CT5 | ✅ | `shader.md` §1, §5 |
| SH7 | Przycisk „Kup teraz” `.btn--lg` 56 px, padding 30 px | ✅ | `shader.md` §1, §4 |
| SH8 | Nagłówek 56 px bold, `max-width` 800 px, zawija się po „na” | ✅ | `shader.md` §1, §4 |
| SH9 | Tablet/mobile: wysokość `clamp(520px, 43.49vw, 835px)`, kadry 8% / 35% 100%, od 1195 px 50% 50%; własne | ✅ | `shader.md` §1, §11 |
| SH10 | Fallbacki: `failed` (brak WebGL, błąd, zbyt wolno), `paused` + obraz (utrata kontekstu), `static` (reduced motion) | ✅ | `shader.md` §1, §10 |
| F1 | Stopka ≥1280 jak Figma: Top (marka + 5 kolumn), Bottom (3 komórki), Caption | ✅ | `footer.md` §1, §6 |
| F2 | Tablet 700–1279: linki w siatce 3 + 2 kolumny, komórki jedna pod drugą; własne | ✅ | `footer.md` §1, §6 |
| F3 | Mobile <700: akordeon kolumn, domyślnie zwinięty, jedna kolumna naraz (zmiana 2026-11-17), `js/footer.js` | ✅ | `footer.md` §1, §6a |
| F4 | Design&Code i IdoSell bez linków (zwykłe `<img>`) | ✅ | `footer.md` §1 |
| F5 | Linki `href="#"`; `tel:` i `mailto:` prawdziwe; „Zmień ustawienia ciasteczek” bez banera | ✅ | `footer.md` §1 |
| F6 | Hover próbny: podkreślenie `scaleX` na linkach, jasnoszare kółko (`@c-hover-disc`) na social (48 px ≥1280, 40 px <1280 od 2026-11-18) i flagach (32 px); fokus bez animacji | ✅ | `footer.md` §1, §5, §11 |
| F7 | Literówka „Wpsółpraca” → „Współpraca” (nasza korekta; w Figmie: „Wpsółpraca”, README) | ✅ | `footer.md` §1 |
| F10 | Literówka „aplikację” → w Figmie „aplikacje” (kafelek SOLLUX SMART, „Pobierz aplikację na telefon”) poprawiona przez nas; numer nadany 2026-11-18 post factum, wcześniej bez wpisu | ✅ | `hero-benefits-tiles.md` §4, §11 |
| F8 | 46 plików w `img/footer/` (1× i 2×), `srcset` na płatnościach i nagrodach | ✅ | `footer.md` §1 |
| F9 | Odczyty z miniatur potwierdzone (płatności, nagrody, flagi) | ✅ | `footer.md` §1 |

Poprawka stopki z 2026-11-18 (`bottom` podkreślenia <700 px) nie ma osobnego numeru: `footer.md` §11 poz. 12. D22 i D21 to jedyne decyzje bezpośrednio sprzeczne z kontrastem WCAG (zob. §f). Numery D27–D30 nadał orchestrator, Monika potwierdziła je 2026-11-16 17:00.

## c. Breakpointy i tokeny kluczowe (z `less/variables.less`)

| Token | Wartość | Znaczenie |
|---|---|---|
| `@bp-wide` | 1500 px | pełny header, konfigurator z etykietą |
| `@bp-nav` | 1280 px | linki w pasku; poniżej burger i szuflada; hero 16:9 jak Figma |
| `@bp-slider-wide` | 1880 px | od tej szerokości strzałki jak w Figmie (72 px, 50% wysokości) |
| `@bp-sm` | 700 px | tablet: 2×2 kafelki, 6-kolumnowy pasek, scena hero 16:9, gutter 32 |
| `@bp-logo` | 400 px | poniżej logo 120 px, boczny padding kafelków 16 |
| `@container` | 1600 px | szerokość treści |
| `@navbar-h` / `@touch` / `@drawer-w` | 84 / 48 / 500 px | pasek, cel dotyku, szuflada (500 px od `@bp-sm`; poniżej szuflada 100%) |
| `@z-header` / `@z-overlay` / `@z-drawer` | 100 / 1 / 2 | warstwy menu (wewnątrz kontekstu `.header`) |
| `@z-hero-bg` / `@z-lamps` / `@z-hero-ui` / `@z-slide-active` | 0 / 2 / 3 / 1 | warstwy hero i slidera |
| `@stage-gap` / `@lamp-ref` / `@scene-fade` | 16 px / 800 px / 18% | hero tablet |
| `@badge-lift` / `@progress-lift` / `@progress-bottom-sm` / `@badge-h` | 26 / 16 / 28 / 47 px | plakietka i pasek <1280 |
| `@arrow-inset` / `@arrow-inset-sm` / `@arrow-y` | 32 / 16 px / 75% | strzałki slidera |
| `@seg-w` / `@seg-h` / `@seg-gap` / `@progress-w` | 64 / 2 / 4 / 132 px | pasek postępu |
| `@sp-section` / `@sp-benefits-sm` / `@sp-benefit-gap` / `@sp-benefit-indent` | 86 / 78 / 54 / 20 px | pasek korzyści |
| `@bp-flags` / `@bp-shader-fit` | 416 / 1195 px | 8 flag w jednym rzędzie w stopce; od tej szerokości shader pokazuje całą ramkę 1920×835 |
| `@shader-h-min` / `-max` / `-fluid` / `@button-h-lg` | 520 / 835 px / 43,49vw / 56 px | wysokość sekcji shadera `clamp(min, fluid, max)`; przycisk „Kup teraz” |
| `@shader-title-w` / `@shader-print-w` / `@lh-58` / `@lh-22` | 800 / 240 / 58 / 22 px | nagłówek i drobny druk shadera |
| `@shader-pos-sm` / `@shader-pos-md` | `8% 100%` / `35% 100%` | kadry obrazu/shadera <700 i 700–1194 px |
| `@z-shader-canvas` / `-ui` / `-shade` | 1 / 2 / 3 | warstwy w izolowanym `.shader` |
| `@c-shade-20` / `@c-shader-dark/-stripe/-ochre/-gold` / `@g-shader-fallback` | `fade(#000, 20%)` / `#101011`, `#362f19`, `#7b6420`, `#eab529` / gradient | nakładka i paleta shadera (czyta je `shader.js`) |
| `@sp-96` / `@footer-logo-w` / `@footer-cell-h` / `@footer-col-max` | 96 / 136 / 192 / 1059 px | stopka: padding, logo, komórki dołu, pięć kolumn |
| `@pay-w` / `@pay-h` / `@award-gap` / `@link-pad` | 57 / 36 / 3 / 5 px | płatności, nagrody, cel linku tekstowego 24 px |
| `@footer-vat-gap` / `@footer-gap` / `@footer-logo-nip-gap` | 32 / 32 / 64 px | linia za tekstem VAT, rytm dołu <700 |
| `@round` / `@round-social` / `@c-hover-disc` | 32 / 40 px / `#f2f2f2` | kółka hovera: flagi 32; social 40 (<1280), od 1280 48 = `@touch` |
| `@t-hover` / `@t-hover-fast` / `@t-instant` / `@t-move` / `@t-fade` / `@t-scale` / `@t-autoplay` / `@t-shader-loop` | 250 / 200 / 0 / 500 / 600 / 800 ms / 3 s / 24 s | czasy (`@t-instant` = fokus klawiatury w stopce bez animacji) |
| `@scale-lamp-hover/on/both`, `@scale-tile`, `@scale-slide-in`, `@scale-arrow-hover` | 1,03 / 1,06 / 1,08, 1,1, 1,05, 1,1 | skale |
| kolory | `@c-white`, `@c-ink #1e1e1e`, `@c-black #101011`, `@c-yellow #f2bf25`, `@c-grey-hover #4a4a4a`, `@c-line #e7e7e7`, `@c-overlay-20/40`, `@c-sky-left/right` | zob. `variables.less` |

Zasada: nikt nie pisze surowego koloru, czasu ani `cubic-bezier` poza `variables.less` (wyjątki: §n).

## d. Ruch: zasady, dwa easingi + liniowy pasek, reduced motion

- Animowane są tylko `transform` i `opacity`; mixin `.motion(@prop; @duration; @easing)` (`mixins.less`) wywala build przy innej własności; `.anim(@name; …)` dla `@keyframes`.
- Czasy: hover 200–250 ms, większe ruchy 500–800 ms (brief).
- **Dwa easingi, jak w briefie, plus liniowy pasek postępu:** `@ease` = `cubic-bezier(0.4, 0, 0.2, 1)` wszędzie; `@ease-out` = `cubic-bezier(0, 0, 0.2, 1)` dla powiększeń (obraz kafelka, skala lamp, zoom slajdu, hover strzałek); `@ease-linear` = `linear` tylko dla paska postępu (S7, brief: pasek wypełnia się liniowo przez 3 s). To wymóg stałej prędkości, nie trzecia krzywa przejścia; reguła „dwa easingi” z briefu dotyczy przejść i ruchów interfejsu. Uzasadnienie i odrzucona alternatywa (klikalny wskaźnik zamiast paska): `slider.md` §14 (opisane w README).

Co się dzieje przy `prefers-reduced-motion: reduce` (globalnie `base.less`: `animation: none !important; transition: none !important`):

| Element | Zachowanie | Gdzie |
|---|---|---|
| Menu / header | stan biały i szuflada zmieniają się natychmiast; JS wykrywa zerowy `transition-duration` i od razu daje `inert` zamkniętej szufladzie | `header-menu.md` §6, §8.5 |
| Lampy | klik nadal przełącza `aria-pressed`, skala i poświata zmieniają się bez przejścia | `hero-benefits-tiles.md` §2.6 |
| Kafelki | skala obrazu i szarość przycisku bez przejścia | `hero-benefits-tiles.md` §4.4 |
| Slider | autoplay nie startuje (`animationend` nie nadchodzi), zmiana slajdu strzałką natychmiast, bez skali, pasek schowany | `slider.md` §1 (S5, S13), §5 |

Potwierdzone ręcznie przez Monikę i checki: `reduced` 4/4 (hero), `nojs` 3/3 (DZIENNIK 2026-11-16 16:41).

## e. Polityka hover / dotyk / fokus

- **Hover tylko tam, gdzie jest mysz:** `@media (hover: hover)` dla headera (`.header:hover`), podmenu desktopowego (≥1280), lamp, `.tile:hover` (obraz kafelka i, od 2026-11-18, szarość jego przycisku `.btn--dark`), `.btn--dark`, strzałek slidera, nakładki shadera (`.shader:hover`, SH4) oraz podkreśleń linków i kółek (social, flagi) w stopce. Na dotyku nie ma „przyklejonego” hovera (wyjątek: przytrzymanie palca zdejmuje nakładkę shadera, SH5).
- **Fokus klawiatury:** globalny `:focus-visible` (obrys 2 px `@c-black` + biały pierścień, `base.less`). Odpowiedniki hovera: `.header:has(:focus-visible)` (D8; rezerwa `@supports not selector(:has(*))` → `:focus-within`), `.tile:has(:focus-visible)` (zoom obrazu i szarość przycisku), `.btn--dark:focus-visible::before`, `.search:has(input:focus-visible)`, `.shader:has(:focus-visible)` (SH5), w stopce `:focus-visible` z tym samym stanem co hover, bez animacji (`@t-instant`). Skip-link i „stop” pokazują się na `:focus` (nie `:focus-visible`).
- **Dotyk:** cele ≥ 48 px (`@touch`), klik/tap w slider zatrzymuje autoplay (S4), swipe zmienia slajd (S12); mysz pauzuje chwilowo (S11, tylko `pointerType === 'mouse'`), fokus klawiatury pauzuje chwilowo.
- Pozycje rozwijane menu nie nawigują (D10); linki `href="#"` zamykają tylko podmenu.

## f. Odstępstwa kontrastu (świadome)

| Miejsce | Wartość | Powód / źródło |
|---|---|---|
| Obrys search `#e7e7e7` na białym | ok. 1,3:1 (WCAG 1.4.11 wymaga 3:1) | wartość z Figmy; `header-menu.md` §9 |
| Biały tekst na `#72a3f3` (Konfigurator) | 2,55:1 | D21, zgodność z Figmą; `hero-benefits-tiles.md` §6 |
| Biały tekst na `#d8cdc6` (THORO) | 1,56:1 (eyebrow 1,6–2,0:1 przy gradiencie) | D21; `hero-benefits-tiles.md` §6; DZIENNIK 2026-11-16 11:46 |
| Biały tekst na niebie hero | ok. 4,3:1 na jaśniejszym końcu gradientu (eyebrow 16/500 poniżej 4,5:1) | D22 (bez scrimu); `hero-benefits-tiles.md` §6 |
| Ikony strzałek `#e7e7e7` na kole 20% czerni nad jasnymi fragmentami | 1,9–2,7:1 | S9 / M1; `slider.md` §8, §12 |

Tekst Katalogu/SMART na wyblakłym dole obrazu <700: ≥ 9,4:1 (`hero-benefits-tiles.md` §6). W README opisać jako zgodność z Figmą kosztem WCAG, na życzenie Moniki.

## g. D4: stos warstw zamiast zmiany koloru

Brief wymaga jednocześnie „animuj tylko `transform` i `opacity`” i zmiany koloru (menu: przezroczyste → białe, elementy białe → czarne; przycisk kafelka: czarny → `#4A4A4A`). Rozwiązanie (decyzja D4, wariant (a) z `brief.md` *Open questions*): kolor nigdy się nie zmienia, zmienia się `opacity` warstw.

| Gdzie | Realizacja | Gdzie opisane |
|---|---|---|
| Header (menu, ikony, logo, search, konfigurator) | biała warstwa `.header__bg` + dwie „twarze” `.face--light` / `.face--dark` w jednej kontrolce; 250 ms, `@ease` | `header-menu.md` §3.2, §6; `less/header.less` |
| Przycisk kafelka `.btn--dark` | tło zostaje czarne, warstwa `::before` `@c-grey-hover` z `opacity 0→1`, 200 ms; wyzwalana hoverem/fokusem przycisku **i hoverem całego kafelka** (D4+, 2026-11-18, mixin `.tile-zoom()`) | `hero-benefits-tiles.md` §4.4; `less/buttons.less`, `less/tiles.less` |

Koszt: zduplikowany tekst w DOM (Ctrl+F), opisany w `header-menu.md` §3.2. Overlay szuflady i strzałki slidera nie używają D4 (stałe tło, ruch przez `opacity`/`transform`).

## h. „Brak makiety” — własne decyzje do README

Figma ma tylko układ 1920 px; wszystko poniżej to nasze decyzje (opisać w README jako takie).

- **Header/menu** (`header-menu.md` §12): puste podmenu i jego wygląd (96 px), link + chevron, hover/klik/klawiatura, akordeon w szufladzie, cały układ mobile/tablet i breakpointy, czarny pill konfiguratora, header `absolute`, szuflada (100% <700 px, `min(500px, 100%)` ≥700 px) + overlay + `inert`, przycisk konfiguratora na pełną szerokość szuflady, brak animacji wysokości akordeonu, obrót chevronu, kontrast obrysu search.
- **Hero / pasek / kafelki** (`hero-benefits-tiles.md` §11): układ tabletowy i mobilny trzech sekcji, próg 700 px, lampy 30/51/71 % i podłoga 800 px, brak scrimu i odstępstwa kontrastu, literówka „aplikację” (Figma: „aplikacje”), `aria-label` i niewidoczny `<h2>` (teksty nasze), statyczna plakietka Trustmate, wycinki THORO i gradient CSS, pasek korzyści w jednej kolumnie.
- **Shader** (`shader.md` §6): układ tablet/mobile i kadry 8% / 35% / 50% (SH9), nakładka znikająca po przytrzymaniu na dotyku (SH5), brak strefy spokoju (SH6), wysokość sekcji.
- **Stopka** (`footer.md` §6, §9): układ tablet/mobile, marka ≥1280 wg Figmy 1:711 (poprawka 2026-11-18), akordeon <700 (jedna kolumna naraz), rzędy płatności/nagród/flag, rytm dołu, hover próbny (F6), korekta literówki (F7).
- **Slider** (`slider.md` §11): układ strzałek i paska <1880, brak przycisku pauzy (klik/tap + ukryty „stop”), swipe, liniowy pasek (`@ease-linear`), hover strzałek, slajd 2 jako goły obraz z naszym altem, pozycje strzałek <700, S15 (plakietka i pasek).

## i. Struktura repozytorium: faktyczna vs „Layout (target)” w `CLAUDE.md`

| Element | Target (`CLAUDE.md`) | Faktycznie |
|---|---|---|
| `index.html`, `css/style.css`, `fonts/` + README, `img/`, `tools/figma-mcp/` | tak | tak |
| `less/` | `variables`, `mixins`, `base`, partial na sekcję, `main` | `variables`, `mixins`, `base`, `header`, `buttons` (wspólny), `hero`, `slider`, `benefits`, `tiles`, `shader`, `footer`, `main` |
| `js/` | `menu.js`, `hero.js`, `slider.js`, `shader.js` | `menu.js`, `hero.js`, `slider.js`, `shader.js` (sekcja 6), `footer.js` (sekcja 7, akordeon <700) |
| `README.md` | tak | tak |
| `tools/` | tylko `figma-mcp/` | + `convert-images.js`, `convert-images.sh`; `figma-mcp/` bez README |
| katalog główny | — | + pliki robocze `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md` (lokalne, poza repo) |
| `.claude/` | „workflow” | `agents`, `skills/new-section`, `bin` (`check-project.sh`, `hook-check-project.sh`), `checks` (5 checków: `header-menu.js`, `hero-benefits-tiles.js`, `slider.js`, `shader.js`, `footer.js` + 2 runnery CDP: `shader-runner.mjs`, `footer-runner.mjs`), `docs`, `reports`, `screenshots`, `settings.json` |
| `.gitignore`, git | — | do przygotowania; dostawa jako jedno repozytorium (D2) |

## j. Stan sekcji

| # | Sekcja | Stan |
|---|---|---|
| 0 | Tokeny, base, mixiny | zamknięta 2026-11-13; font z `file://` potwierdzony 2026-11-15 |
| 1 | Header / menu | zamknięta 2026-11-16 17:00; 2026-11-18 zmiany szuflady (D16: 100% <700 / `min(500px,100%)` ≥700; D14: przycisk na pełną szerokość, 32 px pod search) — Gate 3 zamknięty przez Monikę |
| 2 | Hero + lampy | zamknięta 2026-11-16 16:51 |
| 3 | Pasek korzyści | zamknięta 2026-11-16 16:51 |
| 4 | Kafelki | zamknięta 2026-11-16 16:51; 2026-11-18 D4+ (szarość przycisku na hoverze całego kafelka) — Gate 3 zamknięty |
| 5 | Slider | zamknięta 2026-11-16 (Gate 3 Moniki) |
| 6 | Shader | zaimplementowana 2026-11-17 (`shader.md`, SH1–SH10, pełny projekt §1–§12), reviewer Approved with notes, Gate 3 zaliczony — zamknięta; `screen-background.png` czysty (pomiar), `@c-shade-20` w CSS nad tekstem; LP3 @699 px zostaje czerwony (opisać w README) |
| 7 | Stopka | zamknięta 2026-11-17 (Gate 3 Moniki 20:54; review Approved with notes; `footer.md`, F1–F9 + §11 „Zmiany po Gate 1”: akordeon <700 jedna kolumna naraz, reguła rzędów, linia VAT za tekstem, rytm dołu 64/32 px, hover kółek 40 px #f2f2f2); 2026-11-18 poprawka położenia podkreślenia <700 px (`bottom` 15 px, `footer.md` §11 poz. 12) oraz marka ≥1280 wg Figmy 1:711 + kółko social 48 px (≥1280) / 40 px (<1280) (`footer.md` §11 poz. 13, check `FG1`) — Gate 3 zamknięty przez Monikę |
| 8 | Pakiet dostawy | nie rozpoczęty (README, eksport rozmowy JSON, redakcja, test na czystej kopii) |

Termin ≈ 2026-11-19. Figma API działa: blokada 429 (plan Starter) minęła, jedno wywołanie testowe 2026-11-18 OK.

## k. Pułapki techniczne dla README

- **`file://`:** klasyczne `<script>` (bez `type="module"`), bez `fetch()`, sprite SVG inline (zewnętrzne `<use href="x.svg#id">` jest blokowane), shadery jako stringi, ścieżki względne, font self-hosted (`header-menu.md` §3.1, §9).
- **Build LESS (opcjonalny):** komenda Dockera z `CLAUDE.md` *Build*; `npx` pobiera `less@4` za każdym razem. **Przypiąć `less@4.x`** w README: less 4.2.0 nie rozwiązuje `@{var}` w wartości zmiennej CSS (`LEARNINGS.md` 2026-11-16); kod używa `~'@{…}'` (`hero.less`), skompilowany CSS jest w repozytorium.
- **`-webkit-text-size-adjust: none`** (nie `100%`: Firefox ostrzega; wariant `@supports` nie pomógł); zachowanie na iOS niezweryfikowane (`PLAN.md`, wiersz 0).
- **Brak polyfilla `inert`:** Chrome 102+, Safari 15.5+, Firefox 112+ (`header-menu.md` §8.2).
- **Konwersja obrazów:** `tools/convert-images.sh` (Docker + `sharp`, nic nie instaluje się w projekcie); przyjmuje filtr nazwy, pełny przebieg przerabia też nowe pliki (`LEARNINGS.md` 2026-11-16). Źródła w `.claude/docs/referencje/figma/img/`.
- **Testy:** checki to zwykłe skrypty JS (`.claude/checks/`), bez frameworka. Karta narzędzia przeglądarki: ułamkowy DPR 1,333 (iframe „700 px” = 699,75), render ok. 1,3–1,6 fps (checki czasowe niewiarygodne), `navigate` odrzuca `file://`; stąd headless Chrome po CDP w Dockerze (`LEARNINGS.md` 2026-11-15/16). Firefox sprawdzony ręcznie przez Monikę, bez automatycznych checków; Safari, iOS, czytnik ekranu i dotyk nie.
- **Dokładne daty i wyniki:** „Co sprawdzono, a czego nie”: `.claude/docs/proces.md` §4 i README.

## l. Chronologia (baza pod „Jak pracowałam z AI”)

- **2026-11-12:** workflow agentowy (architect, tester, implementer, reviewer, bugfix, skill `new-section`), `brief.md`, `check-project.sh` + hook; D1–D4.
- **2026-11-13:** kopia Figmy, własny serwer MCP (`tools/figma-mcp/server.js`), tokeny, `mixins.less`, font, `base.less`, pierwsza kompilacja Dockerem; limit API Figmy (429); usunięty obcy prompt skopiowany z innego projektu; `@c-shade-20`.
- **2026-11-15:** sekcja 1: projekt (Gate 1) → checki → implementacja; zwrot na szufladę D16–D20; bugfixy (D14, chevrony, klik w link, `href="#"`, `-webkit-text-size-adjust`); `BACKLOG.md`; review Approved.
- **2026-11-16 rano/południe:** sekcje 2–4 (projekt, 63 checki, plan, implementacja, review); tablet 700–1279 (D27, D28, rewizja 2), poprawki kafelków (THORO cutout i mirror, D29), pasek korzyści (D30), review Approved; checki `reduced`/`nojs`; Monika zamyka sekcje 2–4 (16:51) i 1 (17:00).
- **2026-11-16 popołudnie:** slider: projekt i Gate 1 (S1–S14), checki, implementacja, WebP slajdu 2, poprawka cross-fade (gradient na slajdzie 1), review Approved with notes, S15 (plakietka i pasek), zamknięcie 20:05; audyt dokumentacji i ten przegląd.

- **2026-11-17:** sekcja 6 (shader): projekt i Gate 1 (SH1–SH10), checki, Gate 2, implementacja, review Approved with notes, uwagi Moniki z porównania z `screen.png` → przebudowa wzoru na 3 pasy (addendum, Gate 2, implementacja), Gate 3 zaliczony; sekcja 7 (stopka): projekt i Gate 1 (F1–F9, 16:54), implementacja, poprawki po uwagach Moniki (rzędy płatności/flag, akordeon jedna kolumna naraz, linia VAT za tekstem, rytm dołu 64/32 px, hover kółek), review całości, uwagi 1, 2, 3, 5 wdrożone, Gate 3 zamknięty 20:54.
- **2026-11-18:** zmiany po Gate 3 (bugfixy z zatwierdzonym diffem): szuflada menu 100% <700 / `min(500px, 100%)` ≥700 (D16); przycisk „Stwórz swoją lampę” na pełną szerokość, 32 px pod search (D14); stopka ≥1280: logo/social wg Figmy 1:711 i kółko social 48 px ≥1280 / 40 px <1280 (check `FG1`); porównanie z Figmą (§o); poprawka `bottom` podkreślenia stopki <700 px (15 px); hover całego kafelka szarzeje przycisk (D4+); poprawione checki 15a/15e (błąd checku, nie `menu.js`); audyt spójności `docs/ux` z kodem (`.claude/reports/reviewer/audyt-docs-ux_2026-11-18_1423.md`) i ta aktualizacja dokumentów; Gate 3 tych zmian zamknięty przez Monikę.

**Narzędzia AI w projekcie** (z `.claude/` i `tools/`):

| Rodzaj | Nazwa | Gdzie |
|---|---|---|
| Skill projektu | `new-section` | `.claude/skills/new-section/SKILL.md` |
| Agenci | architect, tester, implementer, reviewer, bugfix | `.claude/agents/*.md` |
| MCP | własny `figma` (`get_file_node`, `extract_tokens`, `export_image`), rejestracja `--scope local` | `tools/figma-mcp/server.js`; `.claude/docs/techniczne/figma-mcp.md` |
| MCP | `claude-in-chrome` (narzędzia w nagłówkach agentów) | `.claude/agents/*.md` |
| Hook | `PostToolUse` na `Write` i `Edit` → `hook-check-project.sh` → `check-project.sh` | `.claude/settings.json`, `.claude/bin/` |
| Pluginy | brak w repozytorium | — |

Skille i pluginy wybrane automatycznie przez Claude Code nie są widoczne statycznie; odtworzyć z eksportu rozmowy (JSON, transkrypty wybiera Monika).

## n. Znane otwarte uwagi

- **Luka 699–700 przy ułamkowej szerokości (zoom, DPR):** przy szerokości 699 < w < 700 px ani `max-width: 699px`, ani `min-width: 700px` nie jest prawdziwe, więc obowiązuje układ bazowy (mobile-first, bez akordeonu stopki); `js/footer.js` używa `matchMedia('(max-width: 699px)')`. Wpływ drobny, świadomie bez poprawki (decyzja Moniki 2026-11-18, tylko opis). Dotyczy też sekcji używających progu 700. Pułapka pomiarowa: ramka iframe „700” przy DPR 1,333 daje 699,75 px (§k, `LEARNINGS.md`).
- Odłożone drobiazgi (lokalny `BACKLOG.md`, skrót w `proces.md` §4): szuflada (overlay +84 px scrolla, fokus po kliknięciu linku, `aria-label="Menu"`), checki-atrapy (6k, 6e, 6b), zamykanie podmenu przy `mousedown` (`focusout`), hero/kafelki I2 (tokeny `@tb-*`, magic numbers `393 / 423`, `560px`), I3 (surowe px w `tiles.less`), I6, I8, I9; slider M1, m2, m3, n1 (`slider.md` §12). I1 naprawione w kodzie.
- Fałszywy alarm hooka „raw easing” na `.motion(…; @ease-out)` (regex łapie nazwę tokenu).
- Z audytu (kod, bez zmian): martwe tokeny (`@c-surface`, `@fs-12/@lh-12`, `@r-xs`; `@c-shade-20` czeka na shader), martwa klasa `.is-ready`, `560px` powielone w `hero.less` i `slider.less`, `1280px` w `menu.js` poza tokenem, duplikaty mixinów (`.header-gutter` vs `.container`, `.sr-only` vs `.visually-hidden`), nieaktualne komentarze (`base.less`, `variables.less`, `hero.less`), brak `<meta name="description">`.

## o. Zgodność z Figmą (porównanie 2026-11-18)

Źródło: raport z porównania z Figmą (pomiary w przeglądarce przy 1920 vs JSON Figmy). Brak blockerów; jedyny should-fix (marka stopki ≥1280) poprawiony (`footer.md` §11 poz. 13). Zgodne (zmierzone): header, hero, pasek korzyści, kafelki, shader (sekcja 1920 × 835, przycisk 131 × 56), stopka (kolumny, pitch 28, płatności, nagrody, flagi, social), fonty.

- **Świadome odstępstwa:** SH8 — linia 1 nagłówka shadera 705 px vs 642 px w PNG (`shader.md` SH8); THORO — płaska ściana + gradient CSS zamiast zdjęcia (D21/D29); poprawione literówki „Współpraca” (F7) i „aplikację” (F10).
- **Nity (bez poprawek):** shader — przycisk ok. 5 px wyżej niż w PNG, druk ok. 5 px (estymata ±2 px), tekst w PNG wyśrodkowany na x ≈ 952 (ramka Figmy z paskiem przewijania), kod 960; stopka +1 px (border-top w układzie); nawigacja stopki dryf do 3 px (render fontu); badge Trustmate 261 vs 263 px; line-height ±0,3 px; nakładki lamp ok. 0,93–0,94 skali assetów.
