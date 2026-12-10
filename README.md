# Freelance Tracker Design System

Stwórz aplikację "FreelanceTracker Design System Showcase" będącą jedynym źródłem prawdy dla wyglądu aplikacji FreelanceTracker.

Ważne: Nie wymyślaj komponentów ani stylów od zera. W tym samym workspace znajduje się projekt FreelanceTracker (URL: https://prompt-one-thing.lovable.app, ID: 34dd7789-c514-4612-88e8-7b2cd208fd6e).

KROK 1: Użyj narzędzia cross_project--checkout_project, aby pobrać i zbadać kod projektu FreelanceTracker.

Przeanalizuj w nim:

- src/styles.css (globalne tokeny CSS, dark neon, tła, font Manrope)

- /mnt/documents/Design-System/unified-tokens.css oraz pliki JSON z tokenami

- src/components/app/ds-live.tsx, ds-patterns.tsx, ds-palette.tsx (gotowe zestawienia komponentów)

- Oryginalne komponenty z src/components/app/ (StatusBadge, Segmented, DateFieldTrigger, PlannedRangePicker, BudgetBar, TaskCard, timer itp.) oraz src/components/ui/.

KROK 2: Przenieś i zorganizuj te komponenty w showcase:

Dla każdego komponentu przygotuj:

1. Nazwę, kategorię i importy z TypeScript.

2. Działający podgląd live na ciemnym tle dashboardu.

3. Tabelę propsów (nazwa, typ, domyślna wartość, opis).

4. Macierz stanów (Normal, Hover, Active, Focus, Disabled).

5. Wytyczne użycia: sekcja "DO" (dobre praktyki) oraz "DON'T" (czego unikać, np. nie hardkodować kolorów text-white czy bg-black).

KROK 3: Wystaw serwer MCP (Model Context Protocol), aby agent kodujący w projekcie FreelanceTracker mógł odpytywać ten Design System:

- search_components(query: string) – wyszukiwanie dostępnych komponentów.

- get_component(name: string) – pobranie definicji TypeScript, propsów, stylów i reguł DO/DON'T.

- get_tokens(category?: string) – pobranie listy tokenów (kolory, radius, typografia).

- check_pattern(description: string) – weryfikacja, czy wzorzec już istnieje, przed próbą zakodowania nowego.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://freelance-tracker-design-system.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/04190d8a-6de3-4b7e-a538-434fba2f4266).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
