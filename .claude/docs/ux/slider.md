# UX/UI — sekcja 5: slider (`HERO Baner` + `HERO Baner2`)

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

> **Projekt zatwierdzony przez Monikę (Gate 1, 2026-11-16 17:41), decyzje S1–S14 niżej (S15 dopisane po implementacji, §1).** Wyjątek: położenie strzałek
> (S6, 75% wysokości) był **do weryfikacji w przeglądarce**; zweryfikowane i zaakceptowane na Gate 3.
> Agenci odnoszą się do **tego pliku**, nie do raportów (historia: `.claude/reports/architect/slider_2026-11-16_1710.md`,
> wersja 1; wersja 2 po Gate 1 została włączona tutaj). Zmiana projektu = edycja tego pliku (po zgodzie Moniki).
>
> **Stan: zamknięte (Gate 3 Moniki, 2026-11-16 — „sekcję 5 zamykamy - jest super”).** Zaimplementowane (`index.html`, `less/slider.less`, `js/slider.js`,
> zmiany w `less/hero.less`, `less/variables.less`, `less/mixins.less`), `reviewer`: Approved with notes (§12). Liczby geometrii w §6 były obliczone z kodu;
> po implementacji potwierdzone checkami (`.claude/checks/slider.js`, 14 szerokości, headless Chrome) i oceną Moniki. Przegląd wszystkich sekcji: `00-przeglad.md`.
> Źródła: `.claude/docs/referencje/figma/landing-page-canvas-0-1.json` (ramka `1:506`), `.claude/docs/wytyczne/brief.md`.

Oznaczenia: **[Figma]** wartość z JSON. **[własna]** decyzja nasza, której nie ma w Figmie (opisać w README jako „brak makiety”).

## 1. Decyzje

| # | Decyzja | Kto / kiedy |
|---|---|---|
| S1 | Plakietka Trustmate zostaje na **obu** slajdach (element poza slajdami) | Monika, 2026-11-16 |
| S2 | Stan lamp po powrocie na slajd 1: **zachowany** (`aria-pressed` przeżywa zmianę slajdu); `hero.js` bez zmian | Monika |
| S3 | Slajd 2 = goły obraz (bez tekstu, CTA, lamp); `HERO Baner2.png` (3 156 204 B) → 2 WebP (1920, 1280) przez Docker `sharp`; alt zatwierdzony; kopia do `img/` dopiero po OK na listę (plik, źródło, rozmiar) | Monika |
| S4 | **Bez przycisku pauzy.** Klik/tap w dowolne miejsce slidera zatrzymuje autoplay **na stałe** (do przeładowania); dalej tylko ręcznie | Monika |
| S5 | Reduced motion: bez autoplay, bez skali, zmiana slajdu natychmiastowa (cięcie), pasek schowany | Monika |
| S6 | **Układ strzałek poniżej 1280 px:** po bokach na wolnym niebie, **zero dodanej wysokości hero**, bez rzędu pod spodem (szkic Moniki: `.claude/screenshots/<1280_propozycja-strzalek-slidera.png`). Środek strzałek na **75% wysokości hero** (nie ok. 72% ze szkicu: przy 70% dotyka CTA przy 1280). **Do weryfikacji w przeglądarce** | Monika (kierunek), architekt (75%) |
| S7 | Token `@ease-linear: linear` tylko dla paska (obok dwóch easingów z briefu). **Potwierdzone 2026-11-16 (po rozważeniu usunięcia paska): zostaje**, bo brief wymaga wprost, by pasek wypełniał się liniowo przez 3 s (`brief.md`, sekcja Slider) — to wymóg stałej prędkości, nie trzecia krzywa przejścia; reguła „dwa easingi” z briefu dotyczy przejść i ruchów interfejsu (`@ease` wszędzie, `@ease-out` dla powiększeń). Opisane w README (uzasadnienie w §14) | Monika |
| S8 | Hover strzałek: `scale(1.1)`, `@t-hover-fast`, `@ease-out` (brak w Figmie) | Monika |
| S9 | Kółka strzałek zostają z `@c-overlay-20` (20% czerni, Figma); kontrast oceniamy na Gate 3 | Monika |
| S10 | Brak `<h1>` w drzewie dostępności na czas slajdu 2 przyjęty | Monika |
| S11 | Hover myszą = **pauza chwilowa** (nie „zatrzymanie na stałe”) | Monika |
| S12 | **Swipe** na dotyku: poziomy ruch ≥ 40 px zmienia slajd i zatrzymuje slider | Monika |
| S13 | Pasek postępu **schowany** po zatrzymaniu i w reduced motion | Monika |
| S14 | Niewidoczny wizualnie, fokusowalny przycisk „Zatrzymaj automatyczną zmianę slajdów” (widoczny dopiero po fokusie, jak skip-link), ta sama akcja co klik/tap; zamyka lukę WCAG 2.2.2 dla klawiatury i czytnika | Monika |
| S15 | **Plakietka i pasek <1280 podniesione** (korekta po implementacji): plakietka `@badge-lift` 26 px (= 8 + 18; `bottom: 50px` w 700–1279, margines <700 `-10px auto 50px`, suma marginesów bez zmian), pasek `@progress-lift` 16 px (`bottom: 28px`); odstęp plakietka↔pasek 20 px; ≥1280 bez zmian (32/32). Strzałka↔plakietka ≥ 20 px w 700–999, ≥ 40 px od 1000 (check B5; przy 700 jest 24 px) | Monika, 2026-11-16 (19:45–20:05) |

Do zrobienia przy okazji sekcji 6 (nie dotyczy slidera): czysty `screen-background.png` bez wypieczonych 20% czerni — Monika potwierdziła („12 tak”).

## 2. Dane z Figmy (`1:506`, 1920 × 1080) [Figma]

| Element | Węzeł | Wartości |
|---|---|---|
| Strzałka prawa | `1:514` | koło 48 × 48, x = 1800 (72 od prawej), środek y = 540 (50%). Wypełnienie `#101011` @ 20% (`@c-overlay-20`), promień 100. Ikona 24 × 24, wektor `#e7e7e7` |
| Strzałka lewa | `1:517` | to samo, x = 72 |
| Pasek postępu | `1:520` | 132 × 2, x = 894 (środek), y = 1046–1048 (32 od dołu). Segmenty 64 + 4 + 64. Pierwszy `#f2bf25` (`@c-yellow`), drugi `#e7e7e7` @ 50% |
| `HERO Baner2` | `1:1005` | goły obraz 1920 × 1080, zdjęcie przedpokoju |

Segment paska = slajd. Aktywny wypełnia się na żółto przez 3 s (liniowo), nieaktywny to szary tor. Migawka z Figmy to koniec slajdu 1.

**Kolizja z Figmą:** lewa krawędź tekstu hero = `(W − min(1600, W − 64)) / 2` (160 px przy 1920, 32 px przy 1440 i 1280). Strzałka 72 px od krawędzi, na 50% wysokości, nachodzi na nagłówek poniżej W = 1880.

## 3. Struktura HTML

```
section.hero[aria-label="Baner główny"][aria-roledescription="karuzela"]
  div.hero__slides#hero-slides   (display: grid; aria-live ustawia JS)
    div.hero__slide.is-active  [role=group][aria-roledescription=slajd][aria-label="1 z 2"]
       (dzisiejsza zawartość: hero__bg, hero__scene > stage > lamps, hero__content)
    div.hero__slide.hero__slide--photo [inert][role=group][aria-roledescription=slajd][aria-label="2 z 2"]
       img.hero__bg.hero__bg--photo (alt, srcset 1280w/1920w, sizes=100vw)
  p.hero__badge                    (bez zmian, poza slajdami)
  div.slider__controls [hidden]    (JS zdejmuje hidden; display: contents)
     button.slider__btn--prev [aria-label="Poprzedni slajd"] [aria-controls=hero-slides]  svg #i-arrow-left
     div.slider__progress [aria-hidden=true] > span.slider__seg ×2 > span.slider__fill
     button.slider__btn--next [aria-label="Następny slajd"]  [aria-controls=hero-slides]  svg #i-arrow-right
     (button.slider__stop NIE jest tu: od Gate 2 to pierwsze dziecko .hero, przed #hero-slides, z własnym [hidden])
```

- `aria-label="Baner główny"` zamiast `aria-labelledby="hero-title"` (nagłówek bywa `inert`).
- Ścieżki strzałek z `ikonki-slider/arrow-left.svg`, `arrow-right.svg` do sprite'a (`fill="currentColor"`).
- Alt slajdu 2 (zatwierdzony): „Przedpokój z drewnianymi drzwiami, białą szafą i granatową biblioteką, oświetlony granatowymi lampami sufitowymi SOLLUX”. `width="1920" height="1080" decoding="async" fetchpriority="low"`, bez `loading="lazy"`.
- Bez JS: widoczny tylko slajd 1 (`is-active` w HTML), slajd 2 `inert` + `opacity: 0`, kontrolki `hidden`, hero jak dziś.
- Kolejność Tab (zgodna z `index.html`): skip-link, header (logo, linki, search, konfigurator, user, koszyk, burger), **stop**, CTA, 3 lampy, prev, next, potem przyciski kafelków. Skip-link jest przed `<header>` w DOM. Kontrolki po slajdach w DOM (nie ruszamy kolejności z sekcji 2). **[Zmiana 2026-11-16, Gate 2, Monika: Q1 „tak”]** Przycisk „stop” jest PIERWSZYM dzieckiem `.hero` (przed `#hero-slides`), poza `.slider__controls`, z własnym `hidden` zdejmowanym przez JS (wzorzec APG: kontrolka rotacji pierwsza; w czytniku zaraz po etykiecie karuzeli).
- `<h1>` zostaje w slajdzie 1 (S10).
- Pozycja i widoczność „stop” **ustalone (Gate 2):** pierwszy w Tab (wyżej); w spoczynku `.sr-only`, na `:focus` (nie `:focus-visible`, jak `.skip-link`, i żeby programowy `focus()` w checku też go pokazał) biały prostokąt z zaokrągleniem `@r-sm` (jak skip-link; nie pill), `top: @navbar-h + @sp-8`, `left` 16 / 32 (od `@bp-sm`), `max-width` szerokość hero − 2 × 16. Po aktywacji zostaje widoczny, dopóki trzyma fokus.

## 4. LESS

Nowa partiala `less/slider.less` (import w `main.less` po `hero.less`). W `hero.less`: grid `.hero__slides`, `isolation` na slajdzie. Margines plakietki <700: -10 px góra / 50 px dół (poprawka 2026-11-16: plakietka +26 px = 8 + 18, suma 40 px bez zmiany, więc wysokość hero i wzór strzałek bez zmian).

**Nowe tokeny w `variables.less`:** `@ease-linear: linear`, `@scale-slide-in: 1.05`, `@scale-arrow-hover: 1.1`, `@c-track: fade(@c-line, 50%)`, `@c-arrow-icon: @c-line`,
`@bp-slider-wide: 1880px`, `@seg-w: 64px`, `@seg-h: 2px`, `@seg-gap: 4px`, `@progress-w: 132px`, `@arrow-inset: 32px` (<1880), `@arrow-inset-sm: 16px` (<700),
`@arrow-y: 75%`, `@progress-bottom-sm: 12px + @progress-lift` (= 28 px; `@progress-lift: 16px`, `@badge-lift: 26px` — poprawka Moniki 2026-11-16, tylko <1280), `@badge-h: 47px`, `@z-slide-active: 1`.
**Istniejące:** `@t-fade` 600 ms, `@t-scale` 800 ms, `@t-autoplay` 3 s, `@t-hover-fast`, `@ease`, `@ease-out`, `@c-overlay-20`, `@c-yellow`, `@r-pill`, `@touch` (48), `@inset-slider` (72), `@z-hero-ui`.
**Mixiny:** `.motion(...)` dla przejść; nowy cienki `.anim(@name; @duration; @easing)` dla `@keyframes` (klatki tylko `transform` i `opacity`); `.reduced-motion({…})`.

**Kluczowe reguły:**
- Slajdy `grid-area: 1 / 1`. Slajd: `isolation: isolate`, **bez** `position`, `transform`, `filter` (inaczej `inset: 0` dzieci przestaje odnosić się do `.hero`).
- Obraz slajdu 2: `position: absolute; inset: 0; object-fit: cover; object-position: 62% 50%`; nie wpływa na wysokość hero.
- **[Dodane przy implementacji]** `.slider__controls[hidden] { display: none }` (autorskie `display: contents` wygrywa z regułą UA dla `[hidden]`, bez tego kontrolki byłyby widoczne bez JS). **[Dodane]** Slajd 2: `mask-image: none` (maska wygaszająca górę zdjęcia z `hero.less` od `@bp-sm` dotyczy `.hero__bg`, a slajd 2 dziedziczy tę klasę). **[Dodane]** Pasek po `stopped` chowany natychmiast (bez przejścia), wypełnienie `animation: none`. Nieaktywny slajd: `transition-delay: @t-fade`, aktywny `initial` (nie `0s`: `check-project.sh` łapie surowe `0s`).
- Kontrolki absolutne w `.hero`, `z-index: @z-hero-ui`. Strzałki przesunięte `margin-top: -24px` zamiast `translateY`, żeby hover (`transform: scale`) nie kolidował.

## 5. Mapowanie ruchu

| Spec | Mechanizm | Token |
|---|---|---|
| Cross-fade ~600 ms ease-in-out | `opacity` slajdu (transition) | `@t-fade`, `@ease` |
| Skala 1,05 → 1,0 ~800 ms ease-out | `@keyframes slider-zoom` na obrazie wchodzącego slajdu | `@t-scale`, `@ease-out`, `@scale-slide-in` |
| Autoplay 3 s | `animationend` paska aktywnego segmentu | `@t-autoplay` |
| Pasek liniowo 3 s, reset | `@keyframes slider-progress`: `scaleX(0→1)`, `transform-origin: left` | `@t-autoplay`, `@ease-linear` |
| Hover strzałek (własny, tylko w `@media (hover: hover)`) | `transform: scale(1.1)` | `@t-hover-fast`, `@ease-out`, `@scale-arrow-hover` |

- **Dlaczego `animationend`, nie `setTimeout`:** pasek i licznik nie rozjadą się. Pauza techniczna = `animation-play-state: paused` (`.hero.is-paused`).
- **Cross-fade bez prześwitu środka** (poprawka 2026-11-16 19:20: gradient nieba slajdu 1 leży na samym slajdzie, nie na `.hero`, bo inaczej wygaszona maska zdjęcia odsłaniała slajd 2 przy 700–1279 px; szczegóły: `hero-benefits-tiles.md` §2.5, `LEARNINGS.md` 2026-11-16 „Cross-fade”): aktywny `z-index: @z-slide-active`, `opacity: 1`; nieaktywny `opacity: 0` z `transition-delay: @t-fade` (znika po pełnym pokryciu). Działa w obu kierunkach.
- **Zoom bez skoku:** `slider-zoom` tylko w klasie `.is-entering` na wchodzącym slajdzie; wychodzący wraca do skali 1 bez animacji; slajd 1 przy ładowaniu nie dostaje `.is-entering` (brak zoomu przy LCP).
- **Co się skaluje:** ≥700 cały `.hero__scene` (tło + lampy razem; odstęp CTA→terakota 16 px (D28) zmienia się o ok. 1,6 px); <700 `.hero__scene` to `display: contents`, więc skalujemy `.hero__bg` i `.hero__lamps` osobno (dryf lamp kilka px na początku, do zera w trakcie przenikania — ocena wzrokowa); slajd 2: sam `<img>`.
- **Kolor:** koła mają stałe tło, hover to skala; brak konfliktu z regułą transform/opacity.
- **Reduced motion (CSS, bez JS):** globalna reguła z `base.less` zeruje `transition` i `animation`: zmiana slajdu strzałką natychmiast, bez skali, `animationend` nie nadchodzi, autoplay nie startuje; pasek `opacity: 0` (S13).

## 6. Układ responsywny (strzałki i pasek)

Koła 48 × 48 (`@touch`). Strzałki i pasek **absolutne** w `.hero`; nic nie dodaje wysokości hero.

| Szerokość | Strzałki | Pasek |
|---|---|---|
| ≥ 1880 | Figma: 72 px od krawędzi, środek na 50% wysokości | Figma: środek, 32 px od dołu, 132 × 2 |
| 1280–1879 | 32 px od krawędzi, środek na `@arrow-y` (75%) wysokości, pod tekstem [własna] | środek, 32 px od dołu |
| 700–1279 | 32 px od krawędzi, środek na 75% wysokości, obok lamp [własna] | środek, `bottom: 28px` (12 + 16; od 2026-11-16 pasek +16 px, plakietka +26 px: `bottom: 50px`; odstęp pasek–plakietka ok. 20 px; strzałka–plakietka przy 700 px: 24 px) |
| < 700 | 16 px od krawędzi, górne rogi kwadratu lamp po bokach kremowej lampy, środek ok. 20% wysokości kwadratu [własna] | środek, `bottom: 28px` (`@progress-bottom-sm`, jak w 700–1279) |

Szkice (tablet 700–1279 / mobile <700):

```
+----------------------------------------------+      +------------------------+
| Bestsellery SOLLUX                           |      | Bestsellery SOLLUX     |
| Kolor i forma / w nowym świetle              |      | Kolor i forma          |
| [Sprawdź bestsellery]                        |      | w nowym świetle        |
|          (kremowa lampa)                     |      | [Sprawdź bestsellery]  |
|   (terakota)                  (zielona)      |      |  ( < )  (kremowa) ( > )|
| ( < )                                ( > )   |      |     (terakota)         |
|                                [4.8 Uwiel.] |      |           (zielona)    |
|                 ▬▬ ▬▬                        |      |   [4.8 Uwielbiany…]    |
+----------------------------------------------+      |        ▬▬ ▬▬           |
                                                      +------------------------+
```

**Wyliczone odstępy (bbox koła 48 × 48 do najbliższego elementu, px; skala lamp 1,08 = najgorszy przypadek „włączona + hover”; obliczone, nie zmierzone):**

| Szerokość | Hero | L: terakota | L: CTA | R: zielona | R: plakietka (po S15) |
|---|---|---|---|---|---|
| 700 | 580 | 41 | 89 | **25** | 24 |
| 1000 | 670 | 109 | 156 | 87 | 46 |
| 1279 | 762 | 162 | 225 | 134 | 70 |
| 1280 | 720 | 201 | **41** | 176 | 77 |
| 1440 | 810 | 236 | 64 | 208 | 100 |
| 1879 | 1057 | 332 | 125 | 296 | 161 |

Kolumna „R: plakietka” dla <1280 to wartość sprzed S15 (50 / 72 / 96) pomniejszona o 26 px (`@badge-lift`); wiersze ≥1280 bez zmian. Pozostałe kolumny nie zależą od S15.

<700 (strzałki 16 px od krawędzi, środek 20% kwadratu): odstępy do kremowej 40 / 61 / 177 px (320 / 390 / 699), do terakoty 31 / 44 / 87, do CTA 58 / 72 / 112, do zielonej 43 / 60 / 109.

- Przy 70% wysokości odstęp strzałki do dołu CTA przy 1280 wynosi 5 px → stąd 75% (S6).
- Najciaśniej: prawa strzałka vs zielona lampa przy 700 (25 px przy skali 1,08).
- Przy 320 px nie mieści się 32 px od krawędzi (zostałoby 24 px do lampy) → `@arrow-inset-sm` = 16.
- Pozycja <700 liczona od dołu hero: `bottom: calc(@sp-16 + @badge-h + @sp-24 + (sumy marginesów plakietki -10+50 = 16+24, bez zmian) + 0.8 * min(560px, 100vw - 2 * @sp-16) - 24px)` (dla 320 px ≈ 293 px); zależy od wysokości plakietki 47 px i braku zawijania jej tekstu (R6).
- Pasek <1280 ma `bottom: 28px` (12 px bazowo + `@progress-lift` 16 px; S15) zamiast 32 px: przy 32 px kolidowałby z plakietką w 700–769 px.
- **Kadr slajdu 2 (`cover`):** <700 ok. 1/3 szerokości zdjęcia (szafa i lampa); 700–1279 proporcje 1,2:1–1,7:1; źródło 1080 px wysokości → na telefonie DPR 2–3 lekko miękkie (R5).

## 7. JavaScript: `js/slider.js`

Klasyczny skrypt, `defer`, IIFE, `'use strict'`, po `hero.js`. Bez modułów i `fetch`.

**Stan:**
- `stopped` (na stałe do przeładowania): ustawiany przy pierwszej interakcji użytkownika → `.hero.is-stopped`, animacja paska wyłączona, pasek schowany.
- Pauzy techniczne (chwilowe): `hover` (mysz nad `.hero`, tylko `pointerType === 'mouse'`), `focus` (`:focus-visible`), `offscreen` (`IntersectionObserver`, próg ok. 0,3), `hiddenTab` (`visibilitychange`). `paused = hover || focus || offscreen || hiddenTab` → `.hero.is-paused`.

**Interakcja (ustawia `stopped`):** `click` w dowolnym miejscu `.hero` (slajdy, lampy, CTA, plakietka, strzałki; tap na telefonie też daje `click`, przewijanie strony nie); aktywacja strzałki klawiaturą (Enter/Spacja) = `click`; aktywacja przycisku „stop”; swipe (poziomy ruch ≥ 40 px dominujący nad pionowym, listenery pasywne bez `preventDefault`) → `go(±1)` + `stopped`.
**Nie ustawia `stopped`:** zmiana slajdu przez autoplay; samo przeniesienie fokusu Tab (tylko pauza `focus`); ruch myszą (tylko pauza `hover`).

**`go(next)`:** przełącza `is-active`, `inert`, `is-entering` (restart animacji: zdjąć klasę, reflow, dodać), przenosi aktywny segment paska. Jeśli fokus był w wychodzącym slajdzie, przenosi go na „następny” przed `inert`. `animationend` aktywnego `.slider__fill` (filtr `e.animationName === 'slider-progress'`) wywołuje `go(i+1)`, o ile nie `stopped`. Ręczne `go()` po `stopped` nadal robi cross-fade i zoom.
**`aria-live`:** `off` dopóki autoplay gra, `polite` po `stopped` (bez tego użytkownik czytnika zmieniający slajd strzałką nie usłyszy zmiany).
**Gotowość:** autoplay startuje dopiero po załadowaniu obrazu slajdu 2 (`decode()`/`load`). Skrypt dodaje też klasę `.hero.is-ready`, ale żadna reguła CSS jej nie czyta (martwy hak); faktyczną bramką jest `hidden` na `.slider__controls` i `.slider__stop`, zdejmowane dopiero po załadowaniu.
**Integracja z `hero.js`:** zero zmian w pliku (lampy zostają w DOM slajdu 1; `inert` odcina je od Tab i kliku na czas slajdu 2). Klik w lampę ustawia `stopped`.
**Sprzątanie:** strona jednostronicowa, brak timerów.

## 8. Dostępność i wydajność

- **WCAG 2.2.2:** mysz/dotyk — klik/tap zatrzymuje (nieodkrywalne bez kontrolki); klawiatura — Tab na element slidera pauzuje chwilowo, aktywacja strzałki zatrzymuje na stałe; reduced motion — autoplay nie startuje; czytnik w trybie przeglądania — luka domknięta przyciskiem „stop” (S14). Nie testowano czytnika ekranu.
- Fokus: bazowy `:focus-visible` z `base.less`. Cele dotyku 48 × 48.
- Kontrast strzałek: ikona `#e7e7e7` na kole 20% czerni; strzałki leżą nad jasnym pomarańczowym niebem slajdu 1 i nad ciemnymi partiami slajdu 2 — **zmierzone przez `reviewer`: 1,9–2,7:1** na jasnych fragmentach slajdu 1 i jasnej szafie slajdu 2 (prawa strzałka przy 390 px); Monika przyjęła bez zmian (S9, uwaga M1 w §12); w README opisać jako świadome odstępstwo od Figmy/WCAG 1.4.11.
- Obrazy: `img/slide-2-1920.webp`, `img/slide-2-1280.webp` (`tools/convert-images.js`, ścieżka `photo`, `no2x: true`, uruchomienie z filtrem nazwy). Rozmiary po konwersji, przed kopiowaniem do `img/`.
- Animowane tylko `transform` i `opacity`, bez `will-change`.

**Ryzyka:** R1 brak h1 w drzewie przy slajdzie 2 (przyjęte, S10); R2 `isolation` na slajdzie vs `mix-blend-mode: screen` poświaty lamp (ocena wzrokowa, Gate 3); R3 grid na `.hero` zmienia wyliczanie wysokości <1280 (checki `hero-benefits-tiles.js` mają zostać zielone, **główny regres do pilnowania**); R4 dryf lamp <700; R5 miękkość slajdu 2 na telefonie; R6 pozycja strzałek <700 zależy od `@badge-h`; R7 75% do weryfikacji w przeglądarce (S6).

## 9. Powierzchnia checków (`.claude/checks/slider.js`)

Szerokości: 1920, 1880, 1879, 1440, 1280, 1279, 1024, 1000, 700, 699, 400, 399, 390, 320. Testy czasowe w widocznym Chrome bez dławienia; faza `reduced` w karcie Moniki z włączoną emulacją.

- **Struktura i a11y:** `aria-roledescription="karuzela"` + `aria-label`; dokładnie 2 slajdy `role=group` z `aria-label` „1 z 2” / „2 z 2”; dokładnie jeden slajd bez `inert` (aktywny `opacity: 1`, nieaktywny `0`); jedno `<h1>`; **brak** przycisku pauzy (`#i-pause`, `#i-play`, `.slider__btn--pause`); prev/next z `aria-label` i `aria-controls`; przycisk „stop” istnieje, jest fokusowalny i widoczny po fokusie; slajd 2 ma niepusty `alt`; brak poziomego przewijania.
- **Geometria:** ≥1880 koła 48 × 48, 72 od krawędzi, środek 50% (±2), pasek 132 × 2 pośrodku 32 od dołu; 1280–1879 strzałki 32 od krawędzi, środek 75% (±2), odstęp do dołu CTA ≥ 40 przy 1280, do lamp (skala 1,08) ≥ 20; 700–1279 jak wyżej, do plakietki ≥ 20 w 700–999 i ≥ 40 od 1000 (S15), pasek 28 od dołu; <700 strzałki 16 od krawędzi w kolumnie kremowej lampy, ≥ 30 do każdej lampy (też 320), pasek 28 od dołu. **Wysokość hero nie rośnie** (z kontrolkami i bez, ±1 px; 700–1279 nadal ≈ wzór z `ux/hero-benefits-tiles.md` §2.5 ±8 px). Kolory: koło `rgba(16,16,17,0.2)`, ikona `rgb(231,231,231)`, wypełnienie paska `rgb(242,191,37)`.
- **Ruch:** opacity slajdu 0,6 s `cubic-bezier(0.4,0,0.2,1)`; zoom 0,8 s `cubic-bezier(0,0,0.2,1)` `1.05 → 1`; pasek 3 s `linear` `scaleX`; zmiana slajdu po 3,0 s ±0,3 s, pasek resetuje się; w połowie fade brak prześwitu tła (próbka piksela); w `@keyframes` i `transition-property` tylko `transform`/`opacity`; hover strzałki `matrix(1.1,…)` w 200 ms.
- **Zatrzymanie i pauzy:** klik myszą w slider (też lampa) → po 5 s brak zmiany, pasek `opacity: 0`; samo przewijanie strony nie zatrzymuje; aktywacja strzałki klawiaturą zatrzymuje na stałe, sam Tab tylko chwilowo (po `blur` autoplay wraca); po `stopped` ręczna zmiana robi cross-fade i zoom; `aria-live` `off` → `polite` po zatrzymaniu; swipe poziomy ≥ 40 px zmienia slajd i zatrzymuje, pionowy nie; hover pauzuje chwilowo i wznawia od miejsca zatrzymania; `visibilitychange` hidden zatrzymuje, visible wznawia bez natychmiastowej zmiany; hero poza ekranem pauzuje.
- **Reduced motion:** po 5 s slajd się nie zmienia, strzałka przełącza natychmiast, brak skali, pasek `opacity: 0`.
- **Bez JS:** widoczny tylko slajd 1, slajd 2 `inert`, kontrolki `hidden`, lampy `disabled`.
- **`file://`:** konsola bez błędów, brak `fetch` i `type="module"`.
- **Integracja:** lampa włączona na slajdzie 1 zostaje `aria-pressed="true"` po obiegu; przy slajdzie 2 lampy poza Tab i nieklikalne.

## 10. Pliki zmienione przy implementacji

`index.html`, `less/variables.less`, `less/mixins.less` (`.anim`), `less/hero.less` (grid slajdów, `isolation`), `less/slider.less` (nowy), `less/main.less`, `css/style.css` (rekompilacja), `js/slider.js` (nowy),
`img/slide-2-1920.webp`, `img/slide-2-1280.webp` (po OK na listę z rozmiarami), `tools/convert-images.js`, `.claude/checks/slider.js` (`tester`). `js/hero.js` bez zmian.

## 11. Do opisania w README jako „brak makiety” / odstępstwa

Układ strzałek i paska <1880 px; brak przycisku pauzy (zatrzymanie klikiem/tapem + ukryty przycisk „stop” po fokusie); swipe; liniowy pasek (`@ease-linear`); hover strzałek; slajd 2 jako goły obraz z naszym altem; pozycje strzałek <700 (górne rogi kwadratu).

## 12. Wynik review i uwagi otwarte (Gate 3, 2026-11-16)

`reviewer`: Approved with notes, 0 blockerów (raport `.claude/reports/reviewer/slider_2026-11-16_1932.md`). Monika przyjęła uwagi bez zmian; treść i status w `BACKLOG.md` („Slider (sekcja 5)”).

| Uwaga | Treść | Status |
|---|---|---|
| M1 | kontrast ikon strzałek 1,9–2,7:1 na jasnych fragmentach (S9) | przyjęte, opisać w README |
| m1 | odstęp pasek–plakietka 10 px przy 700 | zamknięte przez S15 (20 px) |
| m2 | „stop” zawija się do 2 linii przy 320 px, na chwilę zasłania eyebrow (tylko podczas fokusu) | otwarte, bez pilności |
| m3 | `aria-label` na „stop” powtarza jego tekst | otwarte, można pominąć |
| n1 | gradient nieba slajdu 1 obowiązuje też od 1280 px (niewidoczny pod zdjęciem) | otwarte (komentarz w `hero.less` albo ograniczenie reguły do 700–1279) |

Checki do ręcznej weryfikacji: O3, F1/F2 (fokus syntetyczny); B5 dopuszcza 20 px strzałka↔plakietka przy 700–999 px (S15).

## 13. Historia

Wersja 1 noty architekta: `.claude/reports/architect/slider_2026-11-16_1710.md` (z przyciskiem pauzy i rzędem kontrolek pod slajdem, zastąpione przez S4/S6). Wersja 2 (po Gate 1, 2026-11-16 17:3x) — włączona do tego pliku, osobnego raportu nie zapisano.

## 14. Uzasadnienie `@ease-linear` (dla README)

Rozważano (2026-11-16, Monika) zastąpienie paska postępu prostym, klikalnym wskaźnikiem slajdów i tym samym usunięcie tokenu `@ease-linear`. **Decyzja: zostaje pasek postępu z `@ease-linear`.** Powody:
- Brief (sekcja „Slider”) mówi wprost: pasek postępu (żółty) wypełnia się **liniowo** przez 3 s i resetuje się przy każdej zmianie slajdu. Usunięcie paska oznaczałoby pominięcie elementu wymienionego w briefie.
- Reguła „dwa easingi” z briefu opisuje przejścia i ruchy interfejsu: `ease-in-out` wszędzie, `ease-out` dla powiększeń. Liniowe wypełnianie paska to wymóg stałej prędkości (pasek mierzy czas do zmiany slajdu), a nie krzywa przejścia; przy `ease-in-out` pasek zwalniałby na początku i końcu, a zmiana slajdu przestałaby zgadzać się z tym, co widać na pasku.
- Zmiana na klikalny wskaźnik oznaczałaby przepisanie autoplay (dziś napędza go `animationend` paska) na timer, nowe pola dotyku 48 px dla dwóch segmentów, dodatkowe elementy w kolejności Tab i przepisanie decyzji S4, S13 oraz checków, bez korzyści wobec briefu.
- W README opisać to jako: „trzy tokeny easingu; `@ease-linear` jest używany wyłącznie przez pasek postępu slidera, zgodnie z briefem (stała prędkość wypełniania), a nie jako krzywa przejścia”.
