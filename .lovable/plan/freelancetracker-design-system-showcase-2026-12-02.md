# FreelanceTracker Design System Showcase

Jedno źródło prawdy dla wyglądu FreelanceTracker: katalog komponentów skopiowanych 1:1 z projektu FreelanceTracker (snapshot commit 32101c15) oraz serwer MCP dla agenta kodującego.

## Co ustaliłem w źródle
- `src/styles.css`: ciemny neon (tło oklch 0.09, primary mint 0.82/0.16/170), radius 1.25rem, font Manrope, gradienty (spectrum, panel, card, timer), utility `ios-group`, `ios-bar`, `glass-card`, `shadow-glow`, `timer-surface`, kolory projektów (`data-project-color` mint…lime), tokeny timera.
- `ds-live.tsx`, `ds-patterns.tsx`, `ds-palette.tsx`: gotowe zestawienia – wykorzystam ich dane demo i układ.
- Komponenty w `src/components/app/` (ui.tsx: Segmented, StatusBadge, Row, KV, PageTitle, SectionLabel, Empty; DatePicker/DateFieldTrigger, PlannedRange, BudgetBar, TaskStatusBadge, TaskDeadline, TaskDateFilter, inline, timer/TimeSegment, pickery) oraz 46 plików shadcn w `src/components/ui/`.
- `/mnt/documents/Design-System/unified-tokens.css` i pliki JSON z tokenami **nie istnieją** w tym środowisku – tokeny wyciągnę bezpośrednio z `styles.css`. Jeśli masz te pliki, wgraj je, a porównam.

## Aplikacja (strony)
- `/` – przegląd: zasady, link do tokenów i komponentów, info o MCP.
- `/tokens` – kolory (swatche z wartościami oklch), radius, typografia, gradienty, cienie, kolory projektów, tokeny timera.
- `/components` – lista z wyszukiwarką i filtrem kategorii (Prymitywy UI, Formularze i daty, Status, Finanse, Timer, Układ).
- `/components/$name` – karta komponentu:
  1. nazwa, kategoria, import TypeScript (ścieżka jak w FreelanceTracker),
  2. podgląd live na ciemnym tle dashboardu,
  3. tabela propsów (nazwa, typ, domyślna, opis),
  4. macierz stanów Normal / Hover / Active / Focus / Disabled (stany wymuszane klasami/atrybutami),
  5. DO / DON'T (np. nie `text-white`, `bg-black`, surowych hexów – używać tokenów).
  Zakładki: **React** (powyższe) i **SwiftUI**: odpowiednik struktury `View`, tabela mapowania propsów React → parametry SwiftUI (typ Swift, domyślna wartość, np. `onChange` → `@Binding`), gotowy snippet do wklejenia w Xcode (z przyciskiem Kopiuj), korzystający z wygenerowanych tokenów.
- `/export` – generator eksportu tokenów: podgląd i pobranie `Tokens.swift` (Color, gradienty, radius, typografia, kolory projektów i timera jako statyczne stałe; oklch przeliczone na sRGB) oraz `Assets.xcassets` jako ZIP (colorset `Contents.json` dla każdego koloru).
- `/patterns` – gotowe wzorce z ds-patterns (wiersze ios-group, KV, nagłówki stron, puste stany).

Wygląd showcase'u = te same tokeny i Manrope, więc sam katalog wygląda jak FreelanceTracker.

## MCP
Endpoint `/mcp`, publiczny bez logowania (dostęp dla każdego w internecie; udostępnia wyłącznie komponenty, tokeny i wzorce design systemu), narzędzia tylko do odczytu, dane z rejestru w kodzie:
- `search_components(query)` – dopasowanie po nazwie, kategorii, opisie, tagach.
- `get_component(name)` – import, sygnatura TS, propsy, użyte klasy/tokeny, stany, DO/DON'T, kod źródłowy.
- `get_component` zwraca też specyfikację i snippet SwiftUI.
- `get_tokens(category?)` – colors, radius, typography, gradients, shadows, project-colors, timer.
- `check_pattern(description)` – zwraca pasujące istniejące komponenty/wzorce z oceną i rekomendacją „użyj X” lub „brak – można tworzyć nowy, zgodnie z tokenami”.
Plus narzędzia WebMCP w przeglądarce (wyszukiwanie/otwarcie komponentu) obok serwera.
Po publikacji agent w FreelanceTracker podłącza `https://<adres>/mcp`.

## Szczegóły techniczne
- Kopiuję `styles.css` (tokeny) i potrzebne pliki z `src/components/app` + `src/components/ui`, link Manrope w `__root.tsx`.
- Komponenty zależne od bazy/hooków (timer mutacje, pickery klientów/projektów, `@/lib/data`, `t` z i18n) dostają lekkie stuby (dane demo, no-op zapisy) – wygląd bez zmian, bez Lovable Cloud.
- Rejestr `src/lib/registry/` (jeden plik na komponent: metadane, propsy, stany, reguły, źródło jako tekst `?raw`) wspólny dla UI i MCP.
- MCP: `@lovable.dev/mcp-js` + `zod`, `mcpPlugin()` w vite.config, narzędzia w `src/lib/mcp/tools/`, ekstrakcja manifestu.
- Rejestr ma pole `swiftui` (nazwa View, mapowanie propsów, snippet); konwersja oklch→sRGB we wspólnym module, ZIP generowany w przeglądarce.
- Testy: konwersja oklch→sRGB, wyszukiwanie i check_pattern na rejestrze.

## Optional ideas
- Diff tokenów z plikiem unified-tokens.css, gdy zostanie wgrany.
