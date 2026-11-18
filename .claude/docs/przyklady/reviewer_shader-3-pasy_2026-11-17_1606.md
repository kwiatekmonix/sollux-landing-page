# Review sekcji 6 (shader), przebudowa na 3 pasy, 2026-11-17

**Werdykt: Approved with notes.** Brak blockerów. Do rozstrzygnięcia przez Monikę: próg LP3 @699, kształt D1 względem Figmy, ocena ruchu na żywo (Gate 3).

## Zmierzone
- CSS w sync: kompilacja Dockerem daje identyczny wynik jak `css/style.css`. Reguły `:hover`, `:has(:focus-visible)` i `@media (hover: none) { .shader:active::after }` są w CSS.
- `check-project.sh`: tylko znane ostrzeżenia sprzed zmian (`@ease-out` jako parametr mixina w hero/slider).
- Kadry i geometria (1920 → 390): wysokość 835/626/557 px, od 1195 px w dół 520 px; `object-position` 50% 50% (≥1280), 35% 100% (1195–700), 8% 100% (<700); nagłówek 56/40/32 px, 2 linie, 3 linie przy 390; brak poziomego scrolla; przycisk 131×56 px; stan `running` przy każdej szerokości.
- Nakładka 20%: opacity 1 → 0 na hover i na `:focus-visible` (przycisk, klawiatura), powrót po wyjściu/blur; transition na `opacity` 0,25 s, `@ease`.
- Wzór vs `screen-background.png`: porównanie wzrokowe — układ i kolory zgodne. LP6 = 2,44/255 z raportu implementera (nie mierzone przez reviewera).
- Brak starego kodu (`calm`) w js/less/css/index.html.

## Przeczytane, nie zmierzone
Szew pętli (f(θ)−f(0) / całkowite harmoniczne), pauza i fallback (bez zmian), reduced motion (kod), `:active` dla dotyku (karta miała `hover: hover`), zakres CSS (tylko `opacity`, tokeny).

## Ocena otwartych punktów
1. LP3 @699 = 1,94 vs próg 2/255: próg źle dobrany, nie wada rendera (średnia po całym kadrze rozcieńczona przy 8% 100%; klin przesuwa się ≈52 px w ramce 1920). Nie podnosić `MOVE` (LP9 limit 70 px, zapas mały). Opcje: ocena na Gate 3, próg ≥1,5/255 dla <700 px, albo pomiar w obrębie pasa. Zapisać decyzję w `ux/shader.md`.
2. Przypisanie A/φ do pasów (D1/D2/klin) to interpretacja implementera — zapis w `ux/shader.md` jako własna decyzja.
3. D1 węższy niż w PNG (FWHM 88 vs 105–115 px), zaczyna się niżej (≈y 430 vs ≈250) — drobna widoczna różnica; osąd Moniki.
4. Stałe WAVE/PULSE/MOVE/AMP/PHI nie są tokenami LESS — akceptowalne (trafiają do GLSL); opcjonalnie zebrać w bloku komentarza na górze FRAG.
5. `@bp-shader-fit` 1195 px poza planem — zasadny, udokumentowany.

## Drobiazgi
- Kontrast druku w spoczynku najsłabszy (5,07:1; zapas ≈13% przy szczycie pulsu) — powtórzyć CT1–CT5 po zmianie palety/MOVE/PULSE.
- `mediump` w GLSL (hash, `d*d`) — nit, nie sprawdzano.
- `:active` przy przewijaniu dotykiem może chwilowo zdjąć nakładkę (koszt wariantu B) — sprawdzić na urządzeniu.
- Otwarte z poprzedniego przeglądu: raw `padding: 0 30px` w `buttons.less:25`; `onLost` bez timeoutu do `fail()`.

## Nie zweryfikowano
Animacja i tempo na żywo (9–10 px/s wyliczone), prawdziwy GPU (swiftshader), Firefox/Safari, dotyk, reduced motion na żywo, `file://`, kadr `<img>` vs canvas poniżej 1195 px pikselowo, wartości LP6/CT z checków (przyjęte z raportu implementera).

## Dla Gate 3 Moniki
Wzór vs Figma (zwłaszcza D1 u góry), tempo i płynność, nakładka na hover/dotyk, wąskie kadry 700/390, reduced motion; osobno decyzja o progu LP3 @699. README: SH9 i wariant B dotyku jako własne decyzje.
