import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, SectionLabel } from "@/components/app/ui";
import { headMeta } from "@/components/showcase/bits";
import { COLOR_TOKENS, OTHER_TOKENS, type ColorToken } from "@/lib/ds/tokens";
import { parseOklch, toHex } from "@/lib/ds/color";

export const Route = createFileRoute("/tokens")({
  head: () => headMeta("Tokeny — FreelanceTracker Design System", "Kolory OKLCH, kolory projektów, timer, promienie, typografia Manrope, gradienty i cienie."),
  component: TokensPage,
});

const GROUPS: { key: ColorToken["category"]; title: string }[] = [
  { key: "colors", title: "Kolory semantyczne" },
  { key: "project-colors", title: "Kolory projektów" },
  { key: "timer", title: "Timer" },
  { key: "chart", title: "Wykresy" },
];

function TokensPage() {
  return (
    <div>
      <PageTitle title="Tokeny" subtitle="Wartości z src/styles.css FreelanceTracker. Używaj klas z kolumny „użycie” – nigdy surowych kolorów." />
      {GROUPS.map((g) => (
        <section key={g.key}>
          <SectionLabel>{g.title}</SectionLabel>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {COLOR_TOKENS.filter((t) => t.category === g.key).map((t) => {
              const rgb = parseOklch(t.value);
              return (
                <div key={t.name} className="glass-card overflow-hidden">
                  <div className="h-16 border-b border-border" style={{ background: `var(--${t.name})` }} />
                  <div className="space-y-1 p-3">
                    <div className="font-mono text-xs">--{t.name}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{t.value}{rgb ? ` · ${toHex(rgb)}` : ""}</div>
                    <div className="text-[11px] text-primary">{t.tailwind}</div>
                    <p className="text-[11px] leading-snug text-muted-foreground">{t.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <SectionLabel>Promienie</SectionLabel>
      <div className="glass-card flex flex-wrap gap-6 p-5">
        {OTHER_TOKENS.filter((t) => t.category === "radius").map((t) => (
          <div key={t.name} className="text-center">
            <div className={`size-16 border border-border bg-secondary ${t.usage}`} />
            <div className="mt-1.5 font-mono text-[11px] text-muted-foreground">{t.usage}</div>
          </div>
        ))}
      </div>

      <SectionLabel>Typografia (Manrope)</SectionLabel>
      <div className="ios-group">
        <div className="px-5 py-4 text-4xl font-light tracking-tight md:text-5xl">Nagłówek strony</div>
        <div className="px-5 py-4 text-3xl font-light tracking-tight">Nagłówek sekcji</div>
        <div className="px-5 py-4 text-xl font-medium">Tytuł karty</div>
        <div className="px-5 py-4 text-[15px]">Tekst podstawowy 15px — Zażółć gęślą jaźń</div>
        <div className="px-5 py-4 text-sm text-muted-foreground">Tekst pomocniczy sm / muted</div>
        <div className="px-5 py-4 text-[11px] font-medium text-muted-foreground">Etykieta 11px</div>
        <div className="px-5 py-4 font-mono text-3xl tabular-nums">01:23:45 · 12 450,00 zł</div>
      </div>

      <SectionLabel>Gradienty, cienie i utility</SectionLabel>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OTHER_TOKENS.filter((t) => ["gradients", "shadows", "utilities"].includes(t.category)).map((t) => (
          <div key={t.name} className="glass-card space-y-3 p-4">
            <div
              className={`h-16 rounded-xl ${t.category === "utilities" ? t.usage : ""} ${t.name === "shadow-glow" ? "bg-secondary shadow-glow" : ""}`}
              style={t.category === "gradients" ? { background: `var(--${t.name})` } : undefined}
            />
            <div className="font-mono text-xs">{t.name}</div>
            <div className="text-[11px] text-primary">{t.usage}</div>
            <p className="text-[11px] text-muted-foreground">{t.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
