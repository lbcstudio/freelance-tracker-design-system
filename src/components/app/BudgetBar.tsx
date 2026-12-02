import { cn } from "@/lib/utils";
import { fixedBudget } from "@/lib/budget";
import { formatMoney } from "@/lib/format";

export function BudgetBar({ amount, seconds, rate, compact }: { amount: number | null | undefined; seconds: number; rate: number | null | undefined; compact?: boolean }) {
  const b = fixedBudget(amount, seconds, rate);
  const right = compact
    ? !b.hasRate
      ? "Brak stawki"
      : b.over
        ? `Przekroczono o ${b.overPct}%`
        : `Zostało ${Math.round(b.leftPct * 100)}%`
    : b.over
      ? `Przekroczono o ${formatMoney(-b.left)}`
      : `Zostało ${formatMoney(b.left)}`;
  return (
    <div className={cn("w-full", compact ? "space-y-1" : "space-y-1.5")} aria-label="Budżet zadania">
      <div className={cn("flex items-baseline justify-between gap-2 tabular-nums", compact ? "text-[11px]" : "text-sm")}>
        <span className="text-muted-foreground">{formatMoney(b.used)} / {formatMoney(b.total)}</span>
        <span className={cn(b.over ? "text-destructive" : "text-muted-foreground")}>{right}</span>
      </div>
      <div className={cn("overflow-hidden rounded-full bg-muted", compact ? "h-1" : "h-2", b.over && "ring-1 ring-destructive/60")}>
        <div className="bg-spectrum h-full rounded-full transition-all" style={{ width: `${Math.min(100, b.pct * 100)}%` }} />
      </div>
      {!b.hasRate && !compact && <p className="text-xs text-muted-foreground">Brak stawki godzinowej — ustaw ją w projekcie lub Ustawieniach, żeby liczyć zużycie budżetu.</p>}
    </div>
  );
}
