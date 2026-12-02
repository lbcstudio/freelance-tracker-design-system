import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle, SectionLabel } from "@/components/app/ui";
import { headMeta } from "@/components/showcase/bits";
import { ViewPatterns } from "@/components/app/ds-patterns";
import { PATTERNS } from "@/lib/ds/patterns";

export const Route = createFileRoute("/patterns")({
  head: () => headMeta("Wzorce — FreelanceTracker Design System", "Wzorce widoków FreelanceTracker: karty zadań, wiersze, KPI, timer, tagi – sprawdź, zanim zbudujesz nowy."),
  component: PatternsPage,
});

function PatternsPage() {
  return (
    <div>
      <PageTitle title="Wzorce" subtitle="Zanim zbudujesz nowy element, sprawdź, czy już istnieje (lub zapytaj check_pattern w MCP)." />
      <div className="ios-group">
        {PATTERNS.map((p) => (
          <div key={p.name} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_minmax(0,1fr)]">
            <div className="text-[15px] font-medium">{p.name}</div>
            <div className="min-w-0 space-y-1">
              <p className="text-sm text-muted-foreground">{p.description}</p>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <code className="font-mono text-primary">{p.classes}</code>
                {p.useComponents.map((c) => (
                  <Link key={c} to="/components/$name" params={{ name: c }} className="rounded-full border border-border px-2 py-0.5 hover:text-primary">{c}</Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <SectionLabel>Wzorce z widoków (kopie 1:1 z ds-patterns.tsx)</SectionLabel>
      <ViewPatterns />
    </div>
  );
}
