# SOLLUX — landing page

Zadanie rekrutacyjne (frontend + AI): landing page sklepu z lampami wg projektu w Figmie.
HTML + LESS + czysty JavaScript (jedno małe płótno WebGL dla sekcji z shaderem). Bez frameworka, bundlera i `npm install`.

## Jak uruchomić

Dwuklik na **`index.html`** — strona otwiera się z `file://`, bez serwera. Skompilowany CSS (`css/style.css`),
czcionka (`fonts/`) i obrazy (`img/`) są w repozytorium, a w `index.html`, CSS i `js/` nie ma adresów zewnętrznych.
Działa to dlatego, że skrypty są klasycznymi `<script>` (nie modułami), nic nie robi `fetch()` plików lokalnych,
a shader jest zapisany jako tekst w `js/shader.js`.

Przeglądarki: ręcznie sprawdzone w Chrome i Firefoxie — zob. „Co sprawdzono”.

### Opcjonalnie: przebudowa CSS z LESS

Potrzebna tylko po zmianie plików w `less/`. Node nie jest wymagany, wystarczy Docker (pierwsze uruchomienie pobiera
obraz i `less@4`, więc wymaga internetu):

```bash
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app \
  node:lts-slim npx --yes -p less@4 lessc less/main.less css/style.css
```

Przypięte jest `less@4`: wersja 4.2.0 nie rozwiązuje `@{zmienna}` w zmiennych CSS, więc w kodzie jest `~'@{…}'`.
Obrazy w `img/` powstały skryptem `tools/convert-images.sh` (Docker + `sharp`); korzysta z oryginałów z Figmy, które są poza repozytorium.

## Mapa plików

```
STRONA
index.html        cała strona
css/style.css     skompilowany CSS (commitowany)
less/             źródła: variables (tokeny), mixins, base, header, hero, benefits, tiles, slider, shader, footer, buttons
js/               menu.js, hero.js, slider.js, shader.js, footer.js
img/  fonts/      obrazy WebP; czcionka Red Hat Display (własny hosting, SIL OFL wg Google Fonts)

DO WGLĄDU
.claude/docs/     dokumentacja projektowa (ux/), streszczenie pracy z AI (proces.md), przykłady (przyklady/)
tools/            konwersja obrazów, własny serwer MCP do czytania Figmy
```

Dokumentacja robocza jest po polsku, część plików i komentarzy w kodzie po angielsku.
Szczegóły projektowe i rejestr decyzji: `.claude/docs/ux/00-przeglad.md`.

## Zakres

Zrobione są wszystkie sekcje projektu: header z menu, hero z lampami, pasek korzyści, cztery kafelki, slider,
sekcja z shaderem i stopka. Każda została zamknięta po mojej ocenie wizualnej względem Figmy.

## Najważniejsze decyzje

- **Ruch.** Animowane są tylko `transform` i `opacity`. Czasy i krzywe to tokeny w `less/variables.less`
  (wartości z briefu: hover 200–250 ms, większe ruchy 500–800 ms), a mixin `.motion()` przerywa kompilację, gdy ktoś
  animuje coś innego. Easingi są **dwa**, jak w briefie: `ease-in-out` wszędzie i `ease-out` przy powiększeniach.
  Dodatkowo `linear` wyłącznie dla paska postępu slidera, który musi wypełniać się ze stałą prędkością (to nie jest
  trzecia krzywa przejścia).
- **Kolor bez animowania koloru.** Brief każe animować tylko `transform`/`opacity`, a jednocześnie opisuje zmianę koloru
  (menu: przezroczyste → białe, przycisk kafelka: czarny → `#4A4A4A`). Kolor więc się nie zmienia, zmienia się `opacity`
  nałożonych warstw (biała warstwa tła; jasna i ciemna „twarz” logo, tekstu i ikon). Koszt: zduplikowany tekst w DOM.
- **Shader.** Tło sekcji to płótno WebGL: wzór proceduralny, pętla 24 s bez szwu (brief: 20–30 s). Gdy WebGL nie działa,
  jest zbyt wolny albo włączone jest `prefers-reduced-motion`, widać statyczny obraz.
- **Slider.** Autoplay 3 s, cross-fade i skala wg briefu; przy `prefers-reduced-motion` autoplay się nie włącza.
- **Dostępność.** Zadbano o landmarki, teksty alternatywne, widoczny fokus, cele dotyku ≥ 48 px oraz obsługę klawiatury
  w menu. Nie sprawdzano czytnikiem ekranu.

Pełny rejestr decyzji (D, S, SH, F): `.claude/docs/ux/00-przeglad.md` §b.

## Czego nie było w Figmie (moje decyzje)

Figma zawiera tylko układ desktopowy 1920 px — **nie ma projektu tabletu ani telefonu**. Poniższe to moje
decyzje, nie odwzorowanie makiety:

- układy poniżej 1280 px i breakpointy (1280 px — burger zamiast linków w pasku; 700 px — próg tabletu i telefonu);
  od 1280 px układ jest zbliżony do Figmy i skaluje się z szerokością; drobne dopasowania pośrednie (np. przy 1500
  i 1880 px) też są moje;
- menu mobilne jako szuflada z prawej z nakładką; puste podmenu (Lampy, Kolory, Pomieszczenia);
- hero, pasek korzyści, kafelki, slider i shader na tablecie i telefonie;
- stopka na tablecie i telefonie (akordeon kolumn) oraz hover linków i ikon w stopce;
- teksty `alt` i `aria-label`, ukryte nagłówki.

Szczegóły: `.claude/docs/ux/00-przeglad.md` §h i pliki sekcyjne `.claude/docs/ux/*.md`.

## Znane odstępstwa i ograniczenia

- **Kontrast:** w kilku miejscach zostawiłam zgodność z kolorami z Figmy kosztem WCAG (m.in. biały tekst na kafelkach
  THORO i Konfigurator, strzałki slidera, obrys wyszukiwarki). Lista z wartościami: `00-przeglad.md` §f.
- **Kafelek THORO:** płaska ściana i gradient w CSS zamiast zdjęcia tła.
- **Nagłówek shadera** zawija się nieco inaczej niż na PNG z Figmy (pierwsza linia ok. 705 px zamiast 642 px).
- **Nakładka 20% czerni w shaderze** jest dodana w CSS, bo żaden eksport z Figmy jej nie zawiera.
- **Literówki z Figmy poprawione:** „Wpsółpraca” → „Współpraca”, „aplikacje” → „aplikację”.
- **Szerokość 699–700 px (ułamkowa, np. przy zoomie):** obowiązuje układ bazowy, w stopce bez akordeonu. Bez poprawki.
- **Shader przy 699 px:** pomiar kontrastu wychodzi na granicy progu przy bardzo wąskim kadrze; uznałam, że to próg źle dobrany, a nie wada renderu.
- Drobne różnice względem Figmy (do ok. 5 px): `00-przeglad.md` §o.

## Co sprawdzono, a czego nie

Sprawdzone: własne checki w przeglądarce (zwykłe skrypty JS bez frameworka, osobne dla każdej sekcji; opis i próbka w `.claude/docs/proces.md` §5),
pomiary w headless Chrome, ręczna ocena w Chrome i w Firefoxie.
**Nie sprawdzone:** Safari i iOS (m.in. zachowanie `-webkit-text-size-adjust: none`), czytnik ekranu, prawdziwy dotyk
na urządzeniu. Menu używa `inert` bez polyfilla (Chrome 102+, Safari 15.5+, Firefox 112+).
Szczegóły: `.claude/docs/proces.md` §4.

## Jak pracowałam z AI

Pracowałam z Claude Code, podzielonym na role i skill `new-section` (opis w `.claude/docs/proces.md` §5):
**architect** projektuje sekcję → *bramka 1 (Gate 1)*: zatwierdzam projekt → **tester** pisze checki, które muszą być
czerwone, zanim sekcja istnieje → **implementer** pisze kod po zatwierdzeniu planu (Gate 2) → **reviewer** sprawdza
i mierzy w przeglądarce → Gate 3: ocena wizualna względem Figmy należy do mnie. Drobne poprawki robi **bugfix**,
zawsze najpierw z diffem do mojej zgody. Agenci nie wykonują komend `git` zapisujących, niczego nie pobierają bez
mojej zgody, a niejasności zgłaszają mi jedną listą.

Wiążące projekty sekcji są w `.claude/docs/ux/`. Hook po każdym `Write`/`Edit` uruchamiał skrypt kontrolny projektu (ostrzega, niczego nie poprawia).
Narzędzia: własny serwer MCP `figma` (`tools/figma-mcp/`) i MCP `claude-in-chrome`.
W repozytorium nie ma pluginów; skille, pluginy i serwery MCP wybierane automatycznie przez Claude Code
nie są w nim widoczne.

Zapisy rozmów z AI oraz instrukcje pracy (`CLAUDE.md`, pliki agentów i skille) traktuję jako prywatne materiały robocze i ich nie dołączam. Przebieg pracy streszcza `.claude/docs/proces.md`.
