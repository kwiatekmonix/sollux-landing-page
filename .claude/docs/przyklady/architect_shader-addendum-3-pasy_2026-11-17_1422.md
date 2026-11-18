# Sekcja 6 (shader) — addendum: model 3 pasów, ruch, strefa spokoju, kadr (2026-11-17)

> Zapisane przez orchestratora; skrót raportu architekta (pomiary M = Python/PIL na `screen-background.png`, tylko odczyt; E = estymaty). Architekt nie widział renderu animacji. **Status: decyzje Moniki na końcu pliku.**

## 1. Pomiary i diagnoza
Układ: ramka 1920×835, współrzędna poprzeczna s = −sin40°·x + cos40°·y = −0,643x + 0,766y.
- **Złoty klin:** oś s = 302 ±3 (7 punktów), kąt 40,3°, wierzchołek ≈ (180,545) [E]; szczyt jasności rośnie wzdłuż osi (L 88@y640 → 182@y820; kolor w szczycie = c3 `#eab529`); asymetryczny: σ_L ≈ 31, σ_R ≈ 44 przy y=760; waga w = (y−545)/300.
- **Ciemny D1:** s ≈ −449 (±4 od y=440 w dół), FWHM 105–115 px, profil gaussowski σ≈45, rdzeń L 39–46 (≈ c1 `#362f19`, t≈0,24) — pas przycina jasność (`min`), znika na ciemnej górze.
- **Ciemny D2:** s ≈ −875, ta sama szerokość i głębokość, środek ≈ x 1935 (poza ramką = „wystający zza ekranu”).
- Rozstawy nieregularne (751 i ok. 420) → okres 450 px (obecny kod) nie pasuje; kąt 42° → 40°.
- Tło: pionowy gradient (top = `#101011`) z ukośnymi liniami stałej jasności.
- **Dlaczego rozmycie (kod):** szum przesuwa pas o ±55 ±18 px + 54·sin przy FWHM 105 px (główna przyczyna); okresowy cos (FWHM 225) maluje pasy tam, gdzie ich nie ma; płytka modulacja bez „przycięcia do ciemnego”; klin tylko bramkowany po y; **strefa spokoju ×0,35 z krawędzią ≈ 234 px zjada środek**; pulsowanie jasności `1+0.06·sin(2θ)` wbrew SH2.

## 2. Model
3 jawne pasy (pozycje z pomiaru) + przesunięcie w s; waga klina i głębokość zależne od y; ciemne pasy gauss σ=45, `min(t, 0.24)`; klin asymetryczny gauss z w(y); usunąć okresowy cos, `wedge`, `lift`, pulsowanie. Parametry startowe (E, do strojenia diffem do PNG): waga ciemnych 0,94; σ klina 18–32 / 30–48 w funkcji w. Cel: **faza 0 ≈ PNG, średnia różnica ≤ 6/255** (obecnie ≈ 14).

## 3. Ruch
Każdy pas: `A·(sin(θ+φ) − sin φ)` wzdłuż s (faza 0 = PNG, faza 1 = faza 0, bez szwu). A = 36 / 40 / 32 px, φ = 0,6 / 2,2 / 4,1; prędkość szczytowa ≈ 9–10 px/s w ramce 1920 (policzona, nie zmierzona); mnożnik `MOVE` do strojenia (0,5–1,5×). Falistość krawędzi jako **różnica** szumu `N(θ) − N(0)` (≈ ±10 px, w fazie 0 dokładnie 0). Bez oddychania jasności.

## 4. Strefa spokoju — rekomendacja: usunąć
Kontrast mierzony na PNG (biały tekst; spoczynek = nakładka 20% nad tekstem ≈ #ccc / tło ×0,8; hover = bez nakładki):

| Szerokość | Nagłówek hover / spoczynek | Druk hover / spoczynek |
|---|---|---|
| 1920×835 | 10,5 / 7,9 | 7,9 / 6,3 |
| 1280×556 | 11,7 / 8,6 | 6,6 / 5,5 |
| 700×520 | 12,6 / 9,0 | 6,3 / 5,3 |
| 390×520 (22% 100%) | 15,1 / 10,3 | 8,8 / 6,9 |
| 320×520 (22% 100%) | 15,7 / 10,6 | 9,1 / 7,1 |

Minimum: druk 5,3:1 (spoczynek) / 6,3:1 (hover) ≥ 4,5:1; nagłówek ≥ 3:1. Zapas przy 700/1280 cienki (~18%); plan awaryjny: tłumienie ×0,88, krawędź ≥ 120 px. Kontrast spadłby poniżej progu dopiero przy tle pod drukiem L > ~0,145 (spoczynek) — w Figmie tekst tam nie leży. Kontrast w pętli ruchu nie liczony numerycznie (estymata).

## 5. Wpływ na checki i dokumentację
- Checki: żaden nie odwołuje się do strefy spokoju; CT1–CT4 bez zmian kodu; LP1/LP2/LP4/LP5 powinny przejść, LP3 (≥ 2/255) powinno przejść (estymata 4–8/255). Nowe: LP6 (faza 0 vs PNG ≤ 6/255 @1920), LP7 (czytelność pasa: rdzeń/ramię ≤ 0,6 w fazach 0/0,25/0,5/0,75), LP8 (s środka D1 w fazie 0 = −449 ±25), LP9 (przemieszczenie D1 faza 0→0,25 ≤ 70 px), guard luminancji pod drukiem ≤ 0,145.
- `ux/shader.md`: SH1, SH2, SH6 (usunięta/zmieniona), §3, §6, §7.
- Pliki: `js/shader.js` (nowy FRAG, usunąć `u_calm`/`CALM_PAD`/`measureCalm`), `less/variables.less` (`@shader-pos-sm`, token pozycji 700–1194), `less/shader.less`, `css/style.css` (kompilacja), `.claude/checks/shader.js`.

## 6. Kadr tablet/mobile (E, z geometrii `object-fit: cover`)
- ≥ ok. 1195 px: widać całą ramkę (3 pasy). 700 px przy 50% 50%: D1 w całości, klin tylko ≈ 108 px dołu; 390 px przy 22% 100%: klin krótki (≈ 125 css px), ciemnych pasów brak. Trzech pasów naraz w portretowym oknie nie da się pokazać (rozstaw 751 px w s) — opisać w README.
- Rekomendacja: **< 700 px → `object-position` 8% 100%** (cały klin od wierzchołka, bez ciemnych pasów); **700–1194 px → 35% 100%** (klin + górna część D1). Kadr czytają zarówno `<img>`, jak i shader, więc wzór się nie zmienia.

## Pytania do Moniki (rekomendacje)
1. Strefa spokoju: usunąć całkowicie (**tak**) czy zostawić minimalną ×0,88?
2. Tempo: start A = 36/40/32 px, `MOVE` = 1, strojenie po obejrzeniu (**tak**).
3. Falistość krawędzi ±10 px (**rekomendacja**) czy czyste przesuwanie (±0)?
4. Kadr: < 700 → 8% 100%, 700–1194 → 35% 100% jako własna decyzja SH9 (**tak**).
5. Usunąć „oddychanie” jasności (**tak**).
6. Próg zgodności fazy 0 z PNG: średnia ≤ 6/255 (**tak**, do potwierdzenia po pierwszym renderze).

## Nie widziane
Render animacji i nowego shadera, inne przeglądarki, `file://`, wydajność (4 szumy/piksel przy 0,5× rozdzielczości), kontrast w całej pętli.

## Decyzje Moniki (2026-11-17 14:34)
1. Strefa spokoju: **usunąć całkowicie**. 2. Tempo: start A = 36/40/32 px, `MOVE` = 1, strojenie po renderze. 3. Falistość krawędzi ±10 px. 4. Kadr: <700 → 8% 100%, 700–1194 → 35% 100% (SH9). 5. **Pulsowanie jasności zostaje, ale bardzo subtelne (ok. ±2–3% zamiast 6%)**. 6. Próg fazy 0 vs PNG: średnia ≤ 6/255 (do potwierdzenia po pierwszym renderze).
Pytanie Moniki: czy nakładka 20% może znikać <1280 — `@media (hover: hover)` jest niezależne od szerokości, więc działa na wąskim oknie z myszą; dla dotyku zaproponowano A (bez zmian), B (`:active`), C (stuknięcie przełącza) — **rozstrzygnięte poniżej: wariant B**.

## Decyzja Moniki, dotyk (2026-11-17 14:35)
Wariant **B**: przytrzymanie. Na urządzeniach bez hovera nakładka 20% znika na czas dotyku (`.shader:active::after { opacity: 0 }`, bez JS), po puszczeniu wraca. Kosztem jest efekt chwilowy i możliwość przypadkowego wywołania przy przewijaniu; do oceny na Gate 3.
