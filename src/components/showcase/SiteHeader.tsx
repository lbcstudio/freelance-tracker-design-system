import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/", label: "Start" },
  { to: "/tokens", label: "Tokeny" },
  { to: "/components", label: "Komponenty" },
  { to: "/patterns", label: "Wzorce" },
  { to: "/export", label: "Eksport iOS" },
] as const;

export function SiteHeader() {
  return (
    <header className="ios-bar sticky top-0 z-40 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-[15px] font-semibold">
          <span className="size-3 rounded-full bg-spectrum" aria-hidden />
          FreelanceTracker <span className="font-light text-muted-foreground">Design System</span>
        </Link>
        <nav className="flex flex-wrap gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground shadow-glow" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
