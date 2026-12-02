import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PageTitle } from "@/components/app/ui";
import { headMeta } from "@/components/showcase/bits";
import { CATEGORIES, COMPONENTS } from "@/lib/ds/components";
import { searchComponents } from "@/lib/ds/search";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/components/")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
    cat: typeof search["cat"] === "string" ? search["cat"] : "",
  }),
  head: () => headMeta("Komponenty — FreelanceTracker Design System", "Katalog komponentów FreelanceTracker z podglądem, propsami, stanami i SwiftUI."),
  component: ComponentsPage,
});

function ComponentsPage() {
  const { q, cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const base = q.trim() ? searchComponents(q).map((r) => r.doc) : COMPONENTS;
  const list = cat ? base.filter((c) => c.category === cat) : base;
  return (
    <div>
      <PageTitle title="Komponenty" subtitle={`${list.length} z ${COMPONENTS.length}`} />
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label="Szukaj komponentów"
          className="h-11 pl-9"
          placeholder="Szukaj: status, data, budżet, przełącznik…"
          value={q}
          onChange={(e) => void navigate({ search: (prev) => ({ ...prev, q: e.target.value }), replace: true })}
        />
      </div>
      <div className="mb-6 flex flex-wrap gap-1.5">
        {["", ...CATEGORIES].map((c) => (
          <button
            key={c || "all"}
            type="button"
            onClick={() => void navigate({ search: (prev) => ({ ...prev, cat: c }) })}
            className={cn("rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all", cat === c ? "border-primary/60 bg-secondary text-foreground shadow-glow" : "border-border text-muted-foreground hover:text-foreground")}
          >
            {c || "Wszystkie"}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="ios-group"><div className="px-5 py-4 text-muted-foreground">Brak wyników. Sprawdź też stronę Wzorce.</div></div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <Link key={c.name} to="/components/$name" params={{ name: c.name }} className="glass-card block p-4 transition-shadow hover:shadow-glow">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[15px] font-medium">{c.name}</span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{c.category}</span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
