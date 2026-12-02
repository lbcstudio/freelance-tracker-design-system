import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { installForcedStateStyles } from "@/lib/forceStates";
import { cn } from "@/lib/utils";

export function CodeBlock({ code, label = "Kopiuj", className }: { code: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={cn("relative rounded-2xl border border-border bg-timer-background", className)}>
      <Button
        size="sm"
        variant="secondary"
        className="absolute right-2 top-2"
        onClick={() => {
          void navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
      >
        {copied ? <Check /> : <Copy />}
        {copied ? "Skopiowano" : label}
      </Button>
      <pre className="max-h-[32rem] overflow-auto p-4 pr-28 font-mono text-[12.5px] leading-relaxed text-foreground/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("space-y-3", className)}>
      {title && <h2 className="px-1 text-sm font-medium text-muted-foreground">{title}</h2>}
      <div className="glass-card p-5">{children}</div>
    </section>
  );
}

const MATRIX: { key: string; label: string; force?: string; disabled?: boolean }[] = [
  { key: "n", label: "Normal" },
  { key: "h", label: "Hover", force: "hover" },
  { key: "a", label: "Active", force: "active hover" },
  { key: "f", label: "Focus", force: "focus-visible focus" },
  { key: "d", label: "Disabled", disabled: true },
];

export function StateMatrix({ render, notes }: { render: (disabled: boolean) => ReactNode; notes: Partial<Record<string, string>> }) {
  useEffect(() => { installForcedStateStyles(); }, []);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {MATRIX.map((m) => (
        <div key={m.key} className="flex flex-col gap-3 rounded-xl border border-dashed border-border p-3">
          <div className="text-xs font-medium text-muted-foreground">{m.label}</div>
          <div data-force={m.force} className="pointer-events-none flex min-h-12 items-center">{render(!!m.disabled)}</div>
          <p className="text-[11px] leading-snug text-muted-foreground">{notes[m.label] ?? "Bez zmian wizualnych."}</p>
        </div>
      ))}
    </div>
  );
}

export function headMeta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
