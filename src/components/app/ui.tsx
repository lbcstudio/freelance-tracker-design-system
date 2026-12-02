import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { statusLabel } from "@/lib/data";

export function PageTitle({ title, action, subtitle }: { title: ReactNode; action?: ReactNode; subtitle?: ReactNode }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-3">
      <div className="min-w-0 flex-1">
        <h1 className="break-words text-4xl font-light leading-tight tracking-tight md:text-5xl">{title}</h1>
        {subtitle && <div className="mt-0.5 text-sm text-muted-foreground">{subtitle}</div>}
      </div>
      {action}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="mb-2 mt-8 px-1 text-sm font-medium text-muted-foreground">{children}</div>;
}

export function Row({ children, className, chevron }: { children: ReactNode; className?: string; chevron?: boolean }) {
  return (
    <div className={cn("flex min-h-14 items-center gap-3 px-5 py-3.5", className)}>
      <div className="min-w-0 flex-1">{children}</div>
      {chevron && <ChevronRight className="size-4 shrink-0 text-muted-foreground" />}
    </div>
  );
}

export function KV({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex min-h-14 items-start justify-between gap-4 px-5 py-3.5 text-[15px]">
      <span className="text-muted-foreground">{label}</span>
      <span className="min-w-0 whitespace-pre-wrap text-right">{value}</span>
    </div>
  );
}

export function BackLink({ to, label = t.common.back }: { to: "/praca/klienci" | "/praca/projekty"; label?: string }) {
  return (
    <a href={to} onClick={(e) => e.preventDefault()} className="-ml-1.5 mb-2 inline-flex items-center text-[17px] text-primary">
      <ChevronLeft className="size-6" />
      {label}
    </a>
  );
}

export function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <div className="flex gap-1.5">
      {options.map((o) => (
        <button key={o.value} type="button" onClick={() => onChange(o.value)} className={cn("flex-1 rounded-full border px-4 py-2 text-[13px] font-medium transition-all", value === o.value ? "border-primary/60 bg-secondary text-foreground shadow-glow" : "border-border text-muted-foreground hover:text-foreground")}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Placeholder({ title }: { title: string }) {
  return (
    <>
      <PageTitle title={title} />
      <div className="ios-group">
        <Row><span className="text-muted-foreground">{t.common.soon}</span></Row>
      </div>
    </>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="ios-group"><Row><span className="text-muted-foreground">{children}</span></Row></div>;
}

export function StatusBadge({ status }: { status: string }) {
  const tone = status === "done" ? "bg-success/15 text-success" : status === "in_progress" ? "bg-primary/15 text-primary" : status === "at_client" ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex h-5 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium leading-none ${tone}`}>{statusLabel(status)}</span>;
}

