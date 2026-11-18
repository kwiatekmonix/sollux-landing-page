# UX/UI — sekcja 6: shader (tło WebGL, nagłówek, przycisk, drobny druk)

> Odwołania w tym dokumencie do `PLAN.md`, `DZIENNIK.md`, `LEARNINGS.md`, `BACKLOG.md`, raportów, instrukcji agentów, checków, `CLAUDE.md`, briefu i materiałów z Figmy dotyczą materiałów roboczych i są źródłami historycznymi. Opis przebiegu, ról i wyników: `.claude/docs/proces.md`.

> **Projekt zatwierdzony przez Monikę (Gate 1 i Gate 2, 2026-11-17), decyzje SH1–SH10 niżej.** Agenci odnoszą się do **tego pliku**, nie do raportów
> (historia: `.claude/reports/architect/shader_2026-11-17_1219.md`, Change Report: `.claude/reports/implementer/shader_2026-11-17_1330.md`).
> Zmiana projektu = edycja tego pliku (po zgodzie Moniki).
>
> **Stan (2026-11-17): sekcja ZAMKNIĘTA** — zaimplementowana (model 3 pasów), `reviewer` Approved with notes, Gate 3 zaliczony przez Monikę (2026-11-17: „jest dokładnie tak, jak powinno być”). Decyzje 14:34/14:35 wprowadzone: brak strefy spokoju, pulsowanie ±2,5%, kadr SH9, dotyk wariant B. Dokument zawiera pełny projekt (§1–§12) w stanie faktycznym; historia: raporty architekta (nota + addendum), Change Reporty, raport reviewera `.claude/reports/reviewer/shader-3-pasy_*.md`.
> Źródło przebudowy: `.claude/reports/architect/shader-addendum-3-pasy_2026-11-17_1422.md` + Change Report `.claude/reports/implementer/shader-3-pasy_2026-11-17_*.md`.
> Pliki: `index.html`, `less/shader.less`, `less/variables.less`, `less/buttons.less` (`.btn--lg`), `js/shader.js`, `img/shader-bg-{1920,1280}.webp`.
> Checki: `.claude/checks/shader.js` + `shader-runner.mjs` (headless Chrome po CDP; `BASE=http://127.0.0.1:8765/index.html`).
> Źródła: `landing-page-canvas-0-1.json` (węzeł `1:707`), `screen.png`, `screen-background.png`, `brief.md` (sekcja „Shader section”).

Oznaczenia: **[Figma]** wartość z JSON. **[estymata]** zmierzone na PNG. **[własna]** decyzja nasza (opisać w README jako „brak makiety”).

## 1. Decyzje

| # | Decyzja | Kto / kiedy |
|---|---|---|
| SH1 | **Shader proceduralny**, nie obraz jako tekstura (obraz z `file://` w WebGL ryzykowny; niezweryfikowane). Wzór = **model `screen-background.png`**: poziom tła t(x, y) na rampie 4 kolorów z custom properties, dwa ciemne pasy D1/D2 (gauss, przycinają tło w dół), jeden złoty klin (asymetryczny gauss narastający od wierzchołka), wszystkie pod 40° (współrzędna poprzeczna s = −0,643x + 0,766y); parametry dopasowane metodą najmniejszych kwadratów do PNG (faza 0 przy 1920: średnia różnica ≈ 2,4/255). Obraz tylko jako fallback | Monika, Gate 1; model: addendum 2026-11-17 |
| SH2 | Pętla `@t-shader-loop` = **24 s** (brief: 20–30 s) = okres pełnego cyklu: każdy z 3 pasów przesuwa się wzdłuż s o `A·(sin(θ+φ) − sin φ)` (A = 36 / 40 / 32 px dla D1 / D2 / klina, φ = 0,6 / 2,2 / 4,1, stała `MOVE` = 1), krawędzie falują o `N(θ) − N(0)` (≈ ±10 px); brightness pulsuje bardzo subtelnie (±2,5% poziomu t, `sin 2θ`). Faza 0 = PNG, faza 1 = faza 0 (każdy człon jest 0 w θ = 0), więc bez szwu | architekt / Monika |
| SH3 | Żaden z PNG (`screen.png`, `screen-background.png`) **nie ma wypieczonej nakładki 20%** (pomiar pikseli); `@c-shade-20` dodane raz w CSS | Monika, Gate 1 |
| SH4 | **Nakładka 20% leży NAD tekstem i przyciskiem** (jak w Figmie: fill `000000` 20% nad obrazem z tekstem) i **zanika (`opacity` 1 → 0) po najechaniu na CAŁĄ sekcję**; `:hover` tylko w `@media (hover: hover)` (na dotyku zostaje, ale patrz dotyk niżej) | Monika, Gate 1 pkt 8 |
| SH5 | Zanik także przy fokusie z klawiatury: `.shader:has(:focus-visible)::after` (jak D8), **nie** `:focus-within` (klik myszą nie zdejmuje nakładki); odstęp od pkt 8 zatwierdzony na Gate 2. **Dotyk (wariant B, Monika 2026-11-17 14:35):** w `@media (hover: none)` przytrzymanie palca (`.shader:active::after { opacity: 0 }`, bez JS) zdejmuje nakładkę na czas dotyku; po puszczeniu wraca. Do oceny na Gate 3: efekt chwilowy, możliwe przypadkowe wywołanie przy przewijaniu | Monika, Gate 2 / 2026-11-17 |
| SH6 | **Strefa spokoju USUNIĘTA** (Monika, 2026-11-17 14:34): shader nie przyciemnia tła pod tekstem; kontrast pilnują checki CT1–CT5 (CT5: luminancja najjaśniejszego piksela pod drukiem ≤ 0,145, 24 fazy). Wcześniej: ×0,35 pod blokiem tekstu | Monika, 2026-11-17 |
| SH7 | Przycisk `.btn--lg` 56 px (Figma 131 × 56 [estymata]; padding 30 px, bo 26 px dawało 122,6 px) | Monika, Gate 1 |
| SH8 | Nagłówek: 56 px bold, `max-width` **800 px**, zawija się po „na”; zmierzona linia 1 = 706 px (estymata z PNG 644 px się nie sprawdziła); pojedyncza spacja w „wyjątkowe światło” (porównanie z Figmą 2026-11-18: linia 1 w `screen.png` mierzy 642 px — ink 631–1272 — a w kodzie 705 px, +9–10 %; hipoteza: PNG ma ujemny letter-spacing ≈ −0,04 em; tekst w PNG jest wyśrodkowany na x ≈ 952, bo ramka Figmy była zrobiona z paskiem przewijania, kod słusznie centruje na 960; do ponownej oceny Moniki) | Monika (opcja A) |
| SH9 | Układ tablet/mobile (własny, bez makiety): wysokość `clamp(520px, 43.49vw, 835px)`, treść wyśrodkowana, nagłówek 40/40 (700–1279) i 32/35 (<700) z `text-wrap: balance`, kadr (czytają go `<img>` i shader): **< 700 px `object-position` 8% 100%** (`@shader-pos-sm`, cały klin od wierzchołka, bez ciemnych pasów), **700–1194 px 35% 100%** (`@shader-pos-md`, klin + górna część D1), od `@bp-shader-fit` (1195 px) 50% 50% (widać całą ramkę); kadry własne, do oceny na Gate 3 | Monika, Gate 1 |
| SH10 | Fallbacki: brak WebGL, błąd kompilacji, zbyt wolno po adaptacji (okno 2 > 60 ms) → `data-shader="failed"`; utrata kontekstu → `paused` + obraz statyczny (przywrócenie wznawia; brak timeoutu `failed`, BACKLOG); `prefers-reduced-motion` → `static`; w obu obraz WebP (q90: 16 KB i 9 KB) | Monika, Gate 1 |

## 2. Struktura

`section.shader[aria-labelledby=shader-title][data-shader]` w `<main>` po `.tiles`: `img.shader__bg` (`alt=""`, 1920×835, `loading="lazy"`, `srcset` 1280w/1920w), canvas wstawiany przez JS (`.shader__canvas`, `aria-hidden="true"`), `.shader__content` z `h2#shader-title`, `a.btn.btn--yellow.btn--lg` (`href="#"`) i `p.shader__print`. Jedno `<h1>` w dokumencie zostaje w hero.

Stany `data-shader`: `idle` (domyślny, też bez JS) · `running` · `paused` (poza ekranem lub ukryta karta) · `static` (reduced motion) · `failed`. Klasa `.is-live` = canvas widoczny. Warstwy w `isolation: isolate`: obraz < canvas (1) < treść (2) < nakładka `::after` (3).

## 3. Ruch

| Co | Mechanizm | Tokeny |
|---|---|---|
| Animacja tła | fragment shader; czas wchodzi jako faza `u_phase` (0..1), pętla 24 s, 30 fps, canvas ≈ 0,5 × CSS px (≤ 600 tys. px); 3 pasy przesuwane po `A·(sin(θ+φ) − sin φ)` (prędkość szczytowa ≈ 9–10 px/s w ramce 1920, wyliczona, nie zmierzona wzrokiem), falowanie krawędzi `N(θ) − N(0)`, pulsowanie ±2,5% | `@t-shader-loop` (A, φ, `MOVE`, `WAVE`, `PULSE` to stałe w `js/shader.js`, nie tokeny LESS) |
| Pojawienie się canvasu | `opacity` po pierwszej klatce | `@t-fade`, `@ease` |
| Nakładka 20% | `opacity` 1 → 0 przy hoverze sekcji / fokusie z klawiatury | `@t-hover` (mixin `.motion(opacity)`), `@ease` |
| Tekst i przycisk | statyczne; przycisk bez hovera (brief go nie podaje) | — |

Zasada „tylko `transform`/`opacity`” dotyczy CSS i jest spełniona; zmiana pikseli w canvasie to wymóg briefu (shader w runtime). Opisać w README jako świadomą różnicę. Pauza: `IntersectionObserver` (poza ekranem), `visibilitychange`, utrata/przywrócenie kontekstu; adaptacja: adaptacja: po ok. 30 klatkach średnia > 25 ms → rozdzielczość ×0,5 (raz); jeśli średnia z drugiego okna 30 klatek nadal > 60 ms → `failed` (obraz), inaczej adaptacja się kończy.

## 4. Układ i typografia

| Szerokość | Nagłówek | Uwagi |
|---|---|---|
| ≥ 1280 | 56 / `@lh-58`, bold, `max-width` 800, margines dolny `@sp-32` | zawija się po „na”, bez `text-wrap: balance`; druk 16/`@lh-22`, `max-width` 240 |
| 700–1279 | 40 / 40, `max-width` 560, `balance` | zawinięcie po „na” nie gwarantowane (checki: ≤ 3 linie) |
| < 700 | 32 / 35, `balance` | przy 390 px 3 linie (projekt zakładał 2), mieści się w 520 px |

Przycisk 56 px ≥ 48 px (cel dotyku). Biały tekst pod nakładką 20% w spoczynku wygląda jak ok. `#ccc` (skutek SH4); po hoverze/fokusie jest biały.

## 5. Dostępność i kontrast

Landmark `section` z widocznym `h2`; canvas `aria-hidden`, bez fokusu; obraz dekoracyjny; fokus: globalny `:focus-visible`. Kontrast tekstu sprawdzany w obu stanach nakładki na fazach 0–1 (checki CT1–CT4, szerokości 1920/1280/390/320): druk ≥ 4,5:1, nagłówek ≥ 3:1. Kontrast obrysu przycisku (≥ 3:1) i zgodność wizualna z Figmą — Gate 3.

## 6. Własne decyzje do README („brak makiety”)

Tablet/mobile i kadry 8% / 35% 100% (SH9; trzech pasów naraz nie da się pokazać w portretowym oknie — rozstaw 751 px w s), nakładka znikająca po hoverze i przy przytrzymaniu na dotyku (SH4/SH5; brief tej interakcji nie opisuje), brak strefy spokoju — kontrast z mierzonych checków (SH6), shader proceduralny dopasowany do PNG zamiast obrazu (SH1), nagłówek 800 px (SH8), `.btn--lg` (SH7).

Porównanie z PNG/Figmą (audyt 2026-11-18, `reports/reviewer/figma-zgodnosc_2026-11-18_1445.md`): przycisk „Kup teraz” ok. 5 px wyżej niż w `screen.png`, drobny druk ok. 5 px (estymata ±2 px); druk w PNG 215 px vs 200 px w kodzie (−7 %, przyczyna niewyjaśniona); nagłówek: SH8 (642 vs 705 px). Świadome, bez poprawek.

## 7. Czego nie zweryfikowano (stan 2026-11-17, po przebudowie)

`file://`, prawdziwa ukryta karta, Firefox/Safari, wydajność na prawdziwym GPU (headless: swiftshader; nowy shader liczy 2 szumy + `pow` + 3 `exp` na piksel przy 0,5 × rozdzielczości), **wygląd i tempo ruchu** (nikt nie widział animacji na żywo; prędkość policzona z A·2π/24 s), prawdziwy dotyk (CDP w headless nie ustawia `:active` po `touchStart`, runner używa wciśniętej myszy bez hovera), zgodność kadru shadera z `<img>` poniżej 1195 px (brak pikselowej referencji), kontrast w całej pętli tylko próbkowany (CT1–CT5, 24 fazy). Faza 0 vs PNG: średnia 2,44/255 przy 1920 (LP6); D1 w modelu jest węższy niż w PNG (σ ≈ 37 px, FWHM ≈ 88 px; w PNG ciemna smuga zaczyna się wyżej i jest szersza u góry), D2 dopasowany do s ≈ −850 (addendum: −875). Wynik checków (pełny przebieg 253 = 13 faz × 11 szerokości, 2026-11-17 16:0x): wszystko przechodzi **oprócz LP3 przy 699 px** (średnia różnica faza 0 vs 0,5 = 1,94 < 2/255; przy 700 px 2,02 — na granicy; kadr 8% 100% pokazuje tylko klin). Progu LP3 nie zmieniano — decyzja: próg zależny od szerokości, wzmocnienie `MOVE` albo zostawić. LP6 = 2,44/255 (p99 12), LP7 rdzeń/ramię 0,34 w 4 fazach, LP8 −451, LP9 0 / −48 / −44 px. Najgorszy kontrast druku w spoczynku 5,07:1 (próg 4,5), CT5 max luminancji pod drukiem 0,126 z 0,145 (zapas ≈ 13%), CT6 rozstęp średniej jasności ≈ 5,2%.
(Check 4e wymaga `:has(:focus-visible)` i zabrania `:focus-within` — zgodnie z SH5; wcześniejsza uwaga o jego przepisaniu była nieporozumieniem.)

## 8. LESS i tokeny (stan faktyczny)

Partial `less/shader.less` (import w `main.less` po `tiles.less`), `.btn--lg` w `buttons.less`.

| Token (`variables.less`) | Wartość | Uwaga |
|---|---|---|
| `@t-shader-loop` | `24s` | pętla (brief 20–30 s); JS czyta ją z custom property `--shader-loop` |
| `@c-shader-dark` / `-stripe` / `-ochre` / `-gold` | `@c-black` / `#362f19` / `#7b6420` / `#eab529` | rampa c0..c3 → `--shader-c0..c3` (JS czyta przez `getComputedStyle`, bez drugiego źródła prawdy; domyślne zakodowane w JS na wypadek braku) |
| `@g-shader-fallback` | gradient pionowy dark → ochre → gold | tło sekcji pod `<img>` |
| `@shader-h-min` / `-max` / `-fluid` | `520px` / `835px` / `43.49vw` | wysokość `clamp(min, fluid, max)` (43,49% = 835/1920) |
| `@button-h-lg` | `56px` | `.btn--lg` (padding 0 30px — surowe px, patrz `BACKLOG.md`) |
| `@lh-22` / `@lh-58` | `22px` / `58px` | druk, nagłówek 56 px |
| `@z-shader-canvas` / `-ui` / `-shade` | `1` / `2` / `3` | w `isolation: isolate` sekcji: obraz < canvas < treść < nakładka |
| `@shader-title-w` / `@shader-print-w` | `800px` / `240px` | max-width nagłówka (zawija się po „na”) i druku |
| `@shader-pos-sm` / `@shader-pos-md` / `@bp-shader-fit` | `8% 100%` / `35% 100%` / `1195px` | kadry SH9; od 1195 px kadr 50% 50% (powyżej 1195 sekcja ma proporcje ramki; bez progu pozycja „100% w pionie” zmieniłaby kadr szerszy niż 1920) |

Używane istniejące: `@c-shade-20`, `@c-yellow`, `@c-ink`, `@c-white`, `@t-fade`, `@t-hover`, `@ease`, `@r-pill`, `@fs-32/40/56`, `@fw-bold`, `@sp-*`, `@bp-sm`, `@bp-nav`, `@touch`, `.container()`, `.motion()`.

Warstwy: `.shader` `position: relative; isolation: isolate; overflow: hidden; background: @g-shader-fallback`. `.shader__bg` i `.shader__canvas`: `position: absolute; inset: 0; 100%×100%; object-fit: cover` (kadr z `object-position` czyta też shader — jedna funkcja `cover`, więc przejście obraz → canvas jest niewidoczne). Canvas `opacity: 0` → `.is-live` `1` (`.motion(opacity; @t-fade)`). Nakładka `::after`: `@c-shade-20`, `pointer-events: none`, `.motion(opacity)`. `.shader__content`: flex kolumna, wyśrodkowana, `.container()`. Tekst biały (D21): nagłówek `@fw-bold`, druk `@fw-medium`.

## 9. Konstrukcja obrazu w shaderze

Współrzędne w ramce odniesienia 1920×835 (ten sam kadr co `object-fit: cover`). Kolejność: poziom tła t(x, y) → odjęcie dwóch ciemnych pasów (D1 s ≈ −451, σ ≈ 37 px, rdzeń ≈ 0,34 ramienia; D2 s ≈ −850, częściowo poza kadrem) → dodanie złotego klina (s ≈ 309, asymetryczny σ, waga rosnąca od wierzchołka ≈ (180, 545)) → rampa 4 kolorów → statyczny dither ±0,5/255 → `precision highp` gdy dostępne (inaczej `mediump` — nie sprawdzano, backlog). Pętla bez szwu: każdy człon czasu to całkowita harmoniczna θ = 2π·`u_phase` lub `f(θ) − f(0)`; szum value-noise próbkowany po okręgu w polu szumu (idealna pętla bez 4D). Stałe `MOVE`, `A`, `φ`, `WAVE`, `PULSE` w `js/shader.js`. Brak „strefy spokoju” (SH6).

## 10. JavaScript (`js/shader.js`)

Klasyczny skrypt (`defer`, IIFE, `'use strict'`, po `slider.js`); bez modułów, `fetch`, tekstur z obrazów; GLSL jako stringi (vertex: jeden trójkąt na ekran).
- **Cykl życia (`data-shader`):** `idle` → `IntersectionObserver` (rootMargin ≈ 100 px) tworzy canvas i WebGL dopiero przy zbliżeniu → po pierwszej klatce `is-live` + `running`. Kontekst `webgl` (`alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power'`), awaryjnie `experimental-webgl`. Błąd kompilacji/braku kontekstu → `failed` (canvas usunięty, obraz; tylko `console.warn`).
- **Wydajność:** canvas `round(cssW · 0.5 · min(dpr,1))`, limit ≈ 600 tys. px; ≈ 30 fps (pomijanie klatek rAF); adaptacja: po ≈ 30 klatkach średnia > 25 ms → rozdzielczość ×0,5 (raz); średnia z drugiego okna 30 klatek > 60 ms → `failed`, w przeciwnym razie koniec adaptacji; `ResizeObserver`; czas `elapsed += min(dt, 100 ms)`, `u_phase = (elapsed / loop) % 1`.
- **Pauza i sprzątanie:** poza ekranem i `visibilitychange` → `paused`; `webglcontextlost` (`preventDefault`, stop, zdjęcie `is-live`) / `restored` (reinicjalizacja); niszczenie: `cancelAnimationFrame`, odpięcie obserwatorów i nasłuchów, `loseContext()`, usunięcie węzła (nasłuchy zdejmowane **przed** `loseContext()`, żeby asynchroniczne `contextlost` nie nadpisało `static`). Znana luka: brak timeoutu `failed` po nieodzyskanym utracie kontekstu (BACKLOG).
- **`prefers-reduced-motion: reduce`:** canvas niszczony/niepowstaje, `static`, obraz; zmiana „na żywo” przez `matchMedia` `change`.
- **Bez JS:** obraz + tekst + przycisk, `idle`.
- **Zaczep testowy:** `data-phase-lock="0..1"` na `.shader` zamraża fazę (szew pętli, kontrast w pętli bez czekania 24 s).

## 11. Szkice układu (bez makiety poza 1920)

```
DESKTOP >= 1280 (Figma 1920×835; przy 1280 wysokość 557)   kadr 50% 50%
+------------------------------------------------------------+
| (czerń, ciemne pasy D1/D2 po prawej)                       |
|        Twoje wnętrze zasługuje na       56 px bold, 800 px |
|            wyjątkowe światło                               |
|                 [ Kup teraz ]            131×56, żółty     |
|          Od 119 zł na oficjalnej stronie producenta SOLLUX |
|   ___/ złoty klin od lewego dołu ___                       |
+------------------------------------------------------------+
TABLET 700–1279 (wysokość 520 do ≈1195 px, od 1195 `43,49vw` = 556 przy 1279; 1195–1279 kadr 50% 50%, <1195 kadr 35% 100%)   nagłówek 40/40, balance
MOBILE <700 (wysokość 520, padding 16)   kadr 8% 100% (klin od wierzchołka)    nagłówek 32/35 (przy 390 px zmierzono 3 linie), przycisk 56 px
```
Cel dotyku: przycisk 56 px (≥ 48). Poziomego scrolla nie ma przy żadnej szerokości (przegląd). Nagłówek przy 320/390 px: 3 linie, mieści się w 520 px.

## 12. Obrazy fallbacku i powierzchnia checków

- **Obrazy:** `tools/convert-images.js` (+ `.sh`, Docker `sharp`, filtr `shader`), `screen-background.png` (1920×835, czysty) → `img/shader-bg-1920.webp` (16 556 B) i `img/shader-bg-1280.webp` (8 936 B), q90, bez 2×; skopiowane po OK Moniki.
- **Checki** (`.claude/checks/shader.js` + `shader-runner.mjs`, 11 szerokości): struktura/a11y, geometria 1920 (sekcja 1920×835, przycisk 131×56, nagłówek 56 px), warstwy (`::after` `rgba(0,0,0,.2)`, z-index), ruch CSS (tylko `opacity`, token `@t-fade`), cykl życia (`running`/`paused`/`static`/`failed`, utrata kontekstu, limit px i fps), pętla (LP1 szew 0,002; LP6 faza 0 vs PNG 2,44/255; LP7–LP9 kształt i przemieszczenie pasów), nakładka (OV: hover, `:has(:focus-visible)`, `:active` dotyk), kadry (KR), kontrast (CT1–CT6). Wynik końcowy: wszystko przechodzi poza LP3 @699 px (1,94 < 2/255; próg źle dobrany do wąskiego kadru, zostawiony i opisany w README).
- **Wniosek Gate 3 (Monika, 2026-11-17):** wzór, tempo ruchu i nakładka zaakceptowane bez poprawek.
