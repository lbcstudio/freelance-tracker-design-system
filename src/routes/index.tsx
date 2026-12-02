import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Palette, Plug, Smartphone } from "lucide-react";
import { PageTitle } from "@/components/app/ui";
import { CodeBlock, headMeta } from "@/components/showcase/bits";
import { COMPONENTS } from "@/lib/ds/components";
import { COLOR_TOKENS } from "@/lib/ds/tokens";
import { PATTERNS } from "@/lib/ds/patterns";

export const Route = createFileRoute("/")({
  head: () => headMeta("FreelanceTracker Design System", "Komponenty, tokeny, wzorce i specyfikacja SwiftUI aplikacji FreelanceTracker w jednym miejscu."),
  component: Home,
});

const CARDS = [
  { to: "/components", icon: Boxes, title: "Komponenty", text: `${COMPONENTS.length} komponentów z podglądem, propsami, stanami i SwiftUI.` },
  { to: "/tokens", icon: Palette, title: "Tokeny", text: `${COLOR_TOKENS.length} kolorów, promienie, typografia Manrope, gradienty.` },
  { to: "/patterns", icon: Boxes, title: "Wzorce", text: `${PATTERNS.length} wzorców widoków – sprawdź, zanim zbudujesz nowy.` },
  { to: "/export", icon: Smartphone, title: "Eksport iOS", text: "Tokens.swift i Assets.xcassets do Xcode." },
] as const;

function Home() {
  return (
    <div className="space-y-10">
      <PageTitle title="Design System" subtitle="Jedno źródło prawdy dla wyglądu FreelanceTracker – skopiowane 1:1 z aplikacji." />
      <div className="grid gap-3 sm:grid-cols-2">
        {CARDS.map((c) => (
          <Link key={c.to} to={c.to} className="glass-card group flex items-start gap-4 p-5 transition-shadow hover:shadow-glow">
            <c.icon className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <div className="text-xl font-medium">{c.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
      <section className="bg-panel space-y-4 rounded-[var(--radius)] p-6">
        <div className="flex items-center gap-2 text-xl font-medium"><Plug className="size-5" /> Serwer MCP dla agenta kodującego</div>
        <p className="max-w-2xl text-sm text-foreground/80">
          Po publikacji podłącz adres <code className="font-mono">/mcp</code> tej aplikacji w projekcie FreelanceTracker. Agent dostaje narzędzia
          <code className="font-mono"> search_components</code>, <code className="font-mono">get_component</code>, <code className="font-mono">get_tokens</code> i
          <code className="font-mono"> check_pattern</code>. Dane są publiczne (tylko design system), bez logowania.
        </p>
        <CodeBlock code={'1. check_pattern("pigułka statusu zadania")\n2. get_component("StatusBadge")\n3. get_tokens("colors")'} />
      </section>
    </div>
  );
}
