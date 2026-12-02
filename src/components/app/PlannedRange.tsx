import { useState } from "react";
import { format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarRange, Loader2, Pencil, Plus, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DateFieldTrigger, datePopoverClassName } from "@/components/app/DatePicker";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { pickRangeDay } from "@/lib/planned";
import { formatDate } from "@/lib/format";
import { todayKey } from "@/lib/data";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";

export const formatPlanned = (start: string | null, end: string | null) =>
  !start ? "—" : !end || end === start ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`;

/** Saves a planned day or range; keeps the list, detail and calendar views in sync. */
export function useTaskPlanned(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (range: { start: string | null; end: string | null }) => {
      const start = range.start;
      const { error } = await supabase.from("tasks")
        .update({ planned_start: start, planned_end: start ? range.end : null })
        .eq("id", id).select("id").single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["tasks"] });
      toast.success(t.common.saved);
    },
    onError: () => toast.error(t.taskPlanned.error),
  });
}

type Range = { start: string | null; end: string | null };

/** Range calendar popover: click start, then end (same day twice = one day). */
function PlannedRangePopover({ start, end, onSave, disabled, side = "bottom", contentClassName, children }: {
  start: string | null; end: string | null; onSave: (v: Range) => unknown; disabled?: boolean;
  side?: "top" | "bottom"; contentClassName?: string; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const from = pending ?? start;
  const to = pending ? pending : end ?? start;
  const selected = from ? { from: parseISO(from), to: to ? parseISO(to) : undefined } : undefined;
  const click = (date: Date) => {
    const r = pickRangeDay(pending, format(date, "yyyy-MM-dd"));
    setPending(r.pending);
    if (r.range) { onSave(r.range); setOpen(false); }
  };
  return (
    <Popover open={open} onOpenChange={(o) => { setOpen(o); if (!o) setPending(null); }}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="start" side={side} collisionPadding={16}
        className={cn(datePopoverClassName, contentClassName)}>
        <div className="border-b border-border px-3 py-2 text-xs text-muted-foreground">{pending ? t.taskPlanned.pickEnd : t.taskPlanned.pickStart}</div>
        <Calendar mode="range" locale={pl} weekStartsOn={1} disabled={disabled} defaultMonth={from ? parseISO(from) : parseISO(todayKey())} selected={selected}
          onSelect={() => {}} onDayClick={click} className="pointer-events-auto p-3" />
        {start && <div className="border-t border-border p-2"><Button type="button" variant="ghost" size="sm" className="w-full text-muted-foreground" disabled={disabled}
          onClick={() => { onSave({ start: null, end: null }); setOpen(false); }}><X className="size-3.5" />{t.taskPlanned.clear}</Button></div>}
      </PopoverContent>
    </Popover>
  );
}

/** One field for a planned day or range: click start, then end (same day twice = one day). */
export function PlannedRangePicker({ start, end, onChange, className, id }: {
  start: string | null; end: string | null; onChange: (v: Range) => unknown; className?: string; id?: string;
}) {
  return (
    <PlannedRangePopover start={start} end={end} onSave={onChange}>
      <DateFieldTrigger id={id} empty={!start} className={className}>{start ? formatPlanned(start, end) : t.taskPlanned.choose}</DateFieldTrigger>
    </PlannedRangePopover>
  );
}

/** Plain planned-date chip, used where editing is not available (drag overlay). */
export function PlannedChip({ start, end, className }: { start: string; end: string | null; className?: string | undefined }) {
  return (
    <span className={cn("inline-flex h-6 max-w-full items-center gap-1 rounded-md border border-border px-2 text-xs text-muted-foreground", className)}>
      <CalendarRange className="size-3 shrink-0" /><span className="truncate">{formatPlanned(start, end)}</span>
    </span>
  );
}

/** Task card chip with the planned day or range, editable in place; offers an add field when none is set. */
export function TaskPlanned({ id, name, start, end, overlay, className }: {
  id: string; name: string; start: string | null; end: string | null; overlay?: boolean | undefined; className?: string | undefined;
}) {
  const save = useTaskPlanned(id);
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();
  const wrap = (children: React.ReactNode) => (
    <span onPointerDown={stop} onMouseDown={stop} onTouchStart={stop} onClick={stop} onKeyDown={stop}>{children}</span>
  );
  if (overlay) return start ? <PlannedChip start={start} end={end} className={className} /> : null;
  if (!start) {
    return wrap(
      <PlannedRangePopover start={null} end={null} disabled={save.isPending} side="top" onSave={(v) => { save.mutate(v); }}>
        <Button variant="ghost" size="sm" disabled={save.isPending} aria-label={`${t.taskPlanned.add}: ${name}`} title={t.taskPlanned.add}
          className={cn("group h-7 max-w-full gap-1.5 rounded-md border border-dashed border-border px-2 text-xs font-normal text-muted-foreground hover:border-primary/50 hover:text-foreground", className)}>
          {save.isPending ? <Loader2 className="size-3 shrink-0 animate-spin" /> : <Plus className="size-3 shrink-0" />}
          <span className="truncate">{t.taskPlanned.addShort}</span>
        </Button>
      </PlannedRangePopover>,
    );
  }
  return wrap(
    <PlannedRangePopover start={start} end={end} disabled={save.isPending} side="top" onSave={(v) => { save.mutate(v); }}>
      <Button variant="ghost" size="sm" disabled={save.isPending} aria-label={`${t.taskPlanned.change}: ${name}`} title={t.taskPlanned.change}
        className={cn("group h-7 max-w-full gap-1.5 rounded-md border border-border px-2 text-xs font-normal text-muted-foreground hover:text-foreground", className)}>
        {save.isPending ? <Loader2 className="size-3 shrink-0 animate-spin" /> : <CalendarRange className="size-3 shrink-0" />}
        <span className="truncate">{formatPlanned(start, end)}</span>
        <Pencil className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60" />
      </Button>
    </PlannedRangePopover>,
  );
}
