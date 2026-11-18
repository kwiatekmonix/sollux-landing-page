# Przebieg pracy z AI — streszczenie

Zapisy rozmów z AI oraz instrukcje pracy (`CLAUDE.md`, pliki agentów i skille) traktuję jako prywatne materiały robocze i ich nie dołączam. Streszczenie poniżej.

## 1. Chronologia

- **12–13 listopada:** zestaw ról (architect, tester, implementer, reviewer, bugfix) i skill `new-section`, brief, skrypt
  ostrzegający o łamaniu zasad (`check-project.sh` + hook). Pierwsze decyzje (kompilacja LESS w Dockerze, dwie warstwy
  `opacity` zamiast animowania koloru). Własny serwer MCP do czytania Figmy, tokeny, mixiny, czcionka, pierwsza kompilacja.
- **15 listopada:** sekcja 1 (header i menu): projekt → checki → implementacja → review. W trakcie zwrot z menu
  rozwijanego na szufladę z prawej (D16–D20) i seria drobnych poprawek.
- **16 listopada:** sekcje 2–4 (hero z lampami, pasek korzyści, kafelki) i wersja tabletowa 700–1279 px; następnie slider
  (projekt S1–S14, WebP slajdu 2, review). Zamknięcie sekcji 1–5 po mojej ocenie wizualnej.
- **17 listopada:** sekcja 6 (shader) — dwa przebiegi: pierwszy wzór przebudowany na trzy wyraźne pasy po moim porównaniu
  z `screen.png`; sekcja 7 (stopka) z akordeonem na telefonie. Zamknięcie obu.
- **18 listopada:** poprawki po zamknięciu (szerokość szuflady, przycisk w szufladzie, hover całego kafelka, stopka ≥1280
  wg Figmy), audyt dokumentacji względem kodu, porównanie z Figmą, README.

## 2. Jak wyglądał jeden cykl sekcji

architect przygotowuje projekt → **ja zatwierdzam (Gate 1)** → tester pisze checki, które muszą być czerwone, zanim kod
powstanie → implementer pisze kod po zatwierdzonym planie plików (Gate 2) → reviewer mierzy w przeglądarce i ocenia względem
briefu → **ja oceniam wzrokowo względem Figmy (Gate 3)**. Drobne usterki naprawia bugfix, zawsze z diffem do mojej zgody.
Agenci nie wykonują komend `git` zapisujących, niczego nie pobierają bez mojej zgody, niejasności zgłaszają jedną listą.

Wynikiem każdego cyklu są pliki w `.claude/docs/ux/` (wiążące, zsynchronizowane z kodem) i checki (opis w §5).

## 3. Gdzie korygowałam AI

- **Shader (17.11):** po porównaniu strony ze `screen.png` na hoverze zauważyłam, że w Figmie są trzy wyraźne wąskie pasy,
  a u nas rozmyte plamy z dużą ciemną strefą pod tekstem. Zdecydowałam, że zgodność z Figmą jest ważniejsza niż
  wyliczony kontrast; wzór przebudowano na trzy pasy. Nota architekta i review z tego etapu:
  [`przyklady/architect_shader-addendum-3-pasy_2026-11-17_1422.md`](przyklady/architect_shader-addendum-3-pasy_2026-11-17_1422.md),
  [`przyklady/reviewer_shader-3-pasy_2026-11-17_1606.md`](przyklady/reviewer_shader-3-pasy_2026-11-17_1606.md).
- **Menu na tablecie i telefonie (15.11):** pierwszy projekt (panel bez animacji zamykania) zastąpiłam szufladą z prawej
  z nakładką i animowanym zamykaniem. 18.11 poszerzyłam ją do 100% szerokości poniżej 700 px.
- **Pasek postępu slidera (16.11):** rozważałam usunięcie paska, żeby zostać przy dwóch easingach; po analizie
  (brief wymaga liniowego wypełniania) zdecydowałam, że zostaje, a `linear` dotyczy tylko jego.
- **Hover kafelka (18.11):** szarzenie przycisku także na hoverze całego kafelka, zgodnie z komentarzem w Figmie.

## 4. Co sprawdzono, a czego nie

- **Sprawdzone:** własne checki w przeglądarce dla każdej sekcji (`.claude/checks/`), pomiary w headless Chrome,
  ładowanie czcionki z `file://` (potwierdzone ręcznie 15.11), moja ocena wizualna w Chrome i Firefoxie (w Firefoxie ręcznie, bez automatycznych checków).
- **Niesprawdzone:** Safari i iOS (m.in. `-webkit-text-size-adjust: none`), czytnik ekranu, dotyk na prawdziwym urządzeniu.
- **Znane czerwone checki, nie wady renderu:** `1a` (strona z `http`, nie `file://`), `1g` (gradienty Trustmate),
  `LP3` przy 699 px (próg kontrastu źle dobrany do wąskiego kadru); kilka checków stopki przy <700 px to prawdopodobnie błąd
  samych checków (kolumny zwinięte w akordeonie) — hipoteza, niepotwierdzona.
- **Odłożone drobiazgi:** m.in. nakładka szuflady może dodać ok. 84 px przewijania, `aria-label` przycisku burger nie zmienia
  się po otwarciu, klik w link przy otwartym podmenu może zgubić pierwsze kliknięcie przy prawdziwych adresach.

## 5. Role i narzędzia

Instrukcje agentów, skill i pliki checków powstawały stopniowo w trakcie pracy. Poniżej opis tego, co robią. Próbka jednego checka (fragment): [`przyklady/check-slider-fragment.js`](przyklady/check-slider-fragment.js).

| Rola | Zadanie | Czego nie robi |
|---|---|---|
| **architect** | projekt sekcji: struktura HTML, LESS, mapowanie ruchu na `transform`/`opacity`, plan responsywny, JS, dostępność; lista pytań do mnie | nie pisze kodu |
| **tester** | pisze checki sekcji przed implementacją (muszą być czerwone) i uruchamia je w przeglądarce; odtwarza błędy | nie pisze kodu sekcji |
| **implementer** | kod (HTML, LESS, skompilowany CSS, JS) według zatwierdzonego projektu, po zatwierdzeniu planu plików | nie projektuje od zera i nie ustala zakresu checków |
| **reviewer** | ocena względem briefu i zasad, pomiary w przeglądarce, higiena dostawy (CSS w sync z LESS, brak sekretów) | nie edytuje kodu |
| **bugfix** | małe poprawki bez pełnego cyklu: najpierw diff do mojej zgody | nie dotyka nowych sekcji ani kilku sekcji naraz |

- **Skill `new-section`** układa kolejność: architect → bramka 1 → tester → implementer → bramka 2 → reviewer → bramka 3.
  Pilnuje, żeby żaden krok nie został pominięty i żeby orkiestrator nie pisał kodu produkcyjnego. Sekcja jest zamknięta
  dopiero po mojej ocenie wizualnej względem Figmy.
- **Instrukcja projektu (`CLAUDE.md`)** zawiera twarde ograniczenia (HTML + LESS + czysty JS, uruchamianie z `file://`,
  tokeny ruchu, brak surowych wartości poza `variables.less`), podział ról i zasady pracy: jedna sekcja naraz, pytania
  zbiorczą listą, agenci nie wykonują komend `git` zapisujących, nic nie jest pobierane bez mojej zgody.
- **Checki** to zwykłe skrypty JS bez frameworka, osobne dla każdej sekcji. Mierzą w otwartej stronie geometrię, kolory,
  tokeny ruchu (czas, easing, animowane własności), strukturę i dostępność (role, atrybuty, kolejność Tab), zachowanie przy
  różnych szerokościach i w trybie `prefers-reduced-motion`. Czego nie da się zmierzyć (prawdziwa mysz, dotyk, czytnik ekranu,
  `file://`), zostaje do mojej oceny na bramce 3.
- **Hook po `Write`/`Edit`** uruchamia prosty skrypt kontrolny projektu. Ostrzega (niczego nie poprawia), gdy skompilowany CSS
  jest starszy od LESS, gdy w LESS pojawia się surowy czas lub easing poza `variables.less`, gdy animowana jest własność inna
  niż `transform`/`opacity`, gdy w drzewie jest coś podobnego do klucza lub tokenu albo ścieżka domowa, oraz gdy `index.html`
  lub `js/` łamią ograniczenia `file://` (moduły, `fetch`).
- **Własny serwer MCP `figma`** (`tools/figma-mcp/`, dołączony): plik Figmy jest tylko do odczytu i ma limity API, więc
  powstał mały serwer bez zależności z trzema narzędziami: odczyt węzła, zliczanie kolorów/fontów/promieni (plik nie ma
  zdefiniowanych stylów) i eksport obrazu. Uruchamia się w Dockerze, token trzymam poza projektem.
- **MCP `claude-in-chrome`** dawał agentom (tester, reviewer, bugfix) dostęp do przeglądarki do pomiarów i zrzutów.
- **Przykłady z procesu:** nota architekta i review sekcji shadera w [`przyklady/`](przyklady/).
