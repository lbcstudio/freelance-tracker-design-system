// Single source of truth for FreelanceTracker tokens, mirrored from src/styles.css
// (FreelanceTracker snapshot 32101c15). Keep this list and styles.css in sync.

export type TokenCategory = "colors" | "project-colors" | "timer" | "chart" | "radius" | "typography" | "gradients" | "shadows" | "utilities";

export type ColorToken = { name: string; value: string; tailwind: string; description: string; category: "colors" | "project-colors" | "timer" | "chart" };
export type Token = { name: string; value: string; usage: string; description: string; category: Exclude<TokenCategory, "colors" | "project-colors" | "timer" | "chart"> };

const c = (name: string, value: string, tailwind: string, description: string, category: ColorToken["category"] = "colors"): ColorToken => ({ name, value, tailwind, description, category });

export const COLOR_TOKENS: ColorToken[] = [
  c("background", "oklch(0.09 0 0)", "bg-background", "Tło aplikacji (prawie czarne, z radialnymi poświatami na body)."),
  c("foreground", "oklch(0.97 0 0)", "text-foreground", "Podstawowy tekst."),
  c("card", "oklch(0.155 0.006 260)", "bg-card", "Powierzchnia kart (zwykle przez glass-card / ios-group)."),
  c("card-foreground", "oklch(0.97 0 0)", "text-card-foreground", "Tekst na kartach."),
  c("popover", "oklch(0.17 0.01 260)", "bg-popover", "Popovery, menu, pływające paski."),
  c("popover-foreground", "oklch(0.97 0 0)", "text-popover-foreground", "Tekst w popoverach."),
  c("primary", "oklch(0.82 0.16 170)", "bg-primary / text-primary", "Neonowa mięta – akcja główna, aktywne stany, linki."),
  c("primary-foreground", "oklch(0.15 0.02 170)", "text-primary-foreground", "Tekst na primary."),
  c("secondary", "oklch(0.21 0.008 260)", "bg-secondary", "Przyciski drugorzędne, aktywny segment."),
  c("secondary-foreground", "oklch(0.97 0 0)", "text-secondary-foreground", "Tekst na secondary."),
  c("muted", "oklch(0.19 0.006 260)", "bg-muted", "Wyciszone tła (np. status todo)."),
  c("muted-foreground", "oklch(0.66 0.01 260)", "text-muted-foreground", "Tekst pomocniczy, etykiety."),
  c("accent", "oklch(0.23 0.01 260)", "bg-accent", "Hover na ghost/outline."),
  c("accent-foreground", "oklch(0.97 0 0)", "text-accent-foreground", "Tekst na accent."),
  c("destructive", "oklch(0.66 0.23 20)", "bg-destructive / text-destructive", "Usuwanie, błędy, przekroczony budżet."),
  c("destructive-foreground", "oklch(1 0 0)", "text-destructive-foreground", "Tekst na destructive."),
  c("success", "oklch(0.8 0.2 150)", "text-success / bg-success/15", "Status done, budżet OK."),
  c("warning", "oklch(0.85 0.16 85)", "text-warning / bg-warning/15", "Status u klienta, budżet blisko limitu."),
  c("border", "oklch(1 0 0 / 9%)", "border-border", "Obramowania (hairline biała 9%)."),
  c("separator", "oklch(1 0 0 / 7%)", "border-separator", "Linie między wierszami ios-group."),
  c("input", "oklch(1 0 0 / 12%)", "border-input", "Obramowania pól."),
  c("ring", "oklch(0.82 0.16 170)", "ring-ring", "Pierścień focusu."),
  c("bar", "oklch(0.09 0 0 / 80%)", "bg-bar (ios-bar)", "Półprzezroczyste paski nawigacji."),
  c("sidebar", "oklch(0.09 0 0)", "bg-sidebar", "Tło sidebara."),
  c("project-mint", "oklch(0.82 0.16 170)", 'data-project-color="mint" + bg-project', "Kolor projektu mint.", "project-colors"),
  c("project-cyan", "oklch(0.8 0.13 215)", 'data-project-color="cyan" + bg-project', "Kolor projektu cyan.", "project-colors"),
  c("project-blue", "oklch(0.74 0.15 260)", 'data-project-color="blue" + bg-project', "Kolor projektu blue.", "project-colors"),
  c("project-violet", "oklch(0.76 0.16 295)", 'data-project-color="violet" + bg-project', "Kolor projektu violet.", "project-colors"),
  c("project-pink", "oklch(0.78 0.17 335)", 'data-project-color="pink" + bg-project', "Kolor projektu pink.", "project-colors"),
  c("project-coral", "oklch(0.78 0.15 25)", 'data-project-color="coral" + bg-project', "Kolor projektu coral.", "project-colors"),
  c("project-amber", "oklch(0.85 0.16 85)", 'data-project-color="amber" + bg-project', "Kolor projektu amber.", "project-colors"),
  c("project-lime", "oklch(0.85 0.17 130)", 'data-project-color="lime" + bg-project', "Kolor projektu lime.", "project-colors"),
  c("timer-background", "oklch(0.067 0 0)", "bg-timer-background", "Tło paska timera.", "timer"),
  c("timer-surface", "oklch(0.167 0.01 255)", "bg-timer-surface", "Powierzchnia timera.", "timer"),
  c("timer-border", "oklch(0.214 0.006 260)", "border-timer-border", "Obramowanie timera.", "timer"),
  c("timer-muted", "oklch(0.637 0.006 260)", "text-timer-muted", "Tekst pomocniczy timera.", "timer"),
  c("timer-primary", "oklch(0.775 0.151 174)", "bg-timer-primary", "Przycisk start.", "timer"),
  c("timer-primary-foreground", "oklch(0.118 0.021 166)", "text-timer-primary-foreground", "Ikona na przycisku start.", "timer"),
  c("timer-stop", "oklch(0.658 0.238 15)", "bg-timer-stop", "Przycisk stop.", "timer"),
  c("chart-1", "oklch(0.82 0.16 170)", "fill-chart-1", "Wykresy – seria 1.", "chart"),
  c("chart-2", "oklch(0.65 0.2 265)", "fill-chart-2", "Wykresy – seria 2.", "chart"),
  c("chart-3", "oklch(0.85 0.16 85)", "fill-chart-3", "Wykresy – seria 3.", "chart"),
  c("chart-4", "oklch(0.66 0.23 20)", "fill-chart-4", "Wykresy – seria 4.", "chart"),
  c("chart-5", "oklch(0.65 0.24 320)", "fill-chart-5", "Wykresy – seria 5.", "chart"),
];

export const OTHER_TOKENS: Token[] = [
  { category: "radius", name: "radius", value: "1.25rem", usage: "rounded-lg", description: "Bazowy promień (karty, ios-group)." },
  { category: "radius", name: "radius-sm", value: "calc(1.25rem - 4px)", usage: "rounded-sm", description: "Małe elementy." },
  { category: "radius", name: "radius-md", value: "calc(1.25rem - 2px)", usage: "rounded-md", description: "Przyciski, pola." },
  { category: "radius", name: "radius-xl", value: "calc(1.25rem + 4px)", usage: "rounded-xl", description: "Duże kafelki." },
  { category: "radius", name: "radius-2xl", value: "calc(1.25rem + 8px)", usage: "rounded-2xl", description: "Panele, glass-card." },
  { category: "radius", name: "radius-full", value: "9999px", usage: "rounded-full", description: "Pigułki: Segmented, StatusBadge, tagi." },
  { category: "typography", name: "font-sans", value: '"Manrope", ui-sans-serif, system-ui, sans-serif', usage: "font-sans (domyślny)", description: "Jedyny krój interfejsu. Wagi 300–700." },
  { category: "typography", name: "font-mono", value: "Menlo, Monaco, Consolas, monospace", usage: "font-mono tabular-nums", description: "Czas i kwoty." },
  { category: "typography", name: "page-title", value: "text-4xl md:text-5xl font-light tracking-tight", usage: "PageTitle", description: "Nagłówek strony." },
  { category: "typography", name: "section-title", value: "text-3xl font-light tracking-tight", usage: "nagłówek sekcji", description: "Nagłówek sekcji." },
  { category: "typography", name: "card-title", value: "text-xl font-medium", usage: "tytuł karty", description: "Tytuł karty." },
  { category: "typography", name: "body", value: "text-[15px]", usage: "wiersze KV/Row", description: "Tekst podstawowy." },
  { category: "typography", name: "caption", value: "text-sm text-muted-foreground", usage: "SectionLabel, podpisy", description: "Tekst pomocniczy." },
  { category: "typography", name: "label", value: "text-xs / text-[11px] font-medium", usage: "badge, etykiety", description: "Etykiety." },
  { category: "gradients", name: "gradient-card", value: "linear-gradient(160deg, oklch(0.19 0.012 260), oklch(0.13 0.004 260))", usage: "glass-card / ios-group", description: "Tło kart." },
  { category: "gradients", name: "gradient-panel", value: "linear-gradient(160deg, oklch(0.27 0.06 255), oklch(0.3 0.1 280) 55%, oklch(0.45 0.18 330))", usage: "bg-panel", description: "Wyróżnione panele." },
  { category: "gradients", name: "gradient-spectrum", value: "linear-gradient(90deg, oklch(0.65 0.24 15), oklch(0.85 0.17 85), oklch(0.65 0.2 265), oklch(0.82 0.16 170))", usage: "bg-spectrum", description: "Akcenty, paski postępu." },
  { category: "gradients", name: "gradient-timer", value: "linear-gradient(to top right, var(--timer-surface), var(--timer-background))", usage: "timer-surface", description: "Tło timera." },
  { category: "shadows", name: "shadow-glow", value: "0 0 0 1px primary/55%, 0 0 24px -6px primary/60%", usage: "shadow-glow", description: "Neonowa poświata aktywnego elementu." },
  { category: "shadows", name: "card-shadow", value: "0 20px 40px -24px oklch(0 0 0 / 80%)", usage: "glass-card / ios-group", description: "Cień kart." },
  { category: "utilities", name: "ios-group", value: "gradient-card + border + hairline separators", usage: "ios-group", description: "Grupa wierszy (Row, KV)." },
  { category: "utilities", name: "glass-card", value: "gradient-card + border + card-shadow", usage: "glass-card", description: "Samodzielny kafelek." },
  { category: "utilities", name: "ios-bar", value: "bg-bar + backdrop blur 24px", usage: "ios-bar", description: "Pływające paski." },
  { category: "utilities", name: "timer-surface", value: "gradient-timer + timer-border", usage: "timer-surface", description: "Pasek timera." },
];

export const TOKEN_CATEGORIES: TokenCategory[] = ["colors", "project-colors", "timer", "chart", "radius", "typography", "gradients", "shadows", "utilities"];
