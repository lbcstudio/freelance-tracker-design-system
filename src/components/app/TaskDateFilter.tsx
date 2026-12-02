import { useState } from "react";
import { format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { t } from "@/lib/i18n";
import { DateFieldTrigger, datePopoverClassName } from "@/components/app/DatePicker";
import type { DatePreset } from "@/lib/planned";

const PRESETS: { value: DatePreset; label: string }[] = [
  { value: "today", label: t.taskDateFilter.today },
  { value: "past", label: t.taskDateFilter.past },
  { value: "tomorrow", label: t.taskDateFilter.tomorrow },
];

/** Date filter for the tasks view: quick presets plus a free date pick, in one field. */
export function TaskDateFilter({ preset, day, onPreset, onDay, onClear }: {
  preset: DatePreset; day: string; onPreset: (p: DatePreset) => void; onDay: (d: string) => void; onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = day ? parseISO(day) : undefined;
  const active = PRESETS.find((p) => p.value === preset);
  const label = active?.label ?? (day ? formatDate(day) : t.taskDateFilter.placeholder);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <DateFieldTrigger empty={!active && !day} aria-label={t.taskDateFilter.label} data-date-preset={preset || undefined}>{label}</DateFieldTrigger>
      </PopoverTrigger>
      <PopoverContent align="start" collisionPadding={16} className={datePopoverClassName}>
        <div className="flex flex-col gap-1 border-b border-border p-2">
          <span className="px-3 pb-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">{t.taskDateFilter.presets}</span>
          {PRESETS.map((p) => (
            <button key={p.value} type="button" aria-pressed={preset === p.value}
              onClick={() => { onPreset(p.value); setOpen(false); }}
              className={cn("rounded-md px-3 py-1.5 text-left text-[13px] transition-colors", preset === p.value ? "bg-secondary text-foreground shadow-glow" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              {p.label}
            </button>
          ))}
        </div>
        <Calendar mode="single" locale={pl} weekStartsOn={1} selected={selected} defaultMonth={selected ?? new Date()} autoFocus
          className="pointer-events-auto p-3" onSelect={(date) => { if (date) { onDay(format(date, "yyyy-MM-dd")); setOpen(false); } }} />
        {(preset || day) && <div className="border-t border-border p-2"><Button type="button" variant="ghost" size="sm" className="w-full text-muted-foreground"
          onClick={() => { onClear(); setOpen(false); }}>{t.taskDateFilter.clear}</Button></div>}
      </PopoverContent>
    </Popover>
  );
}
