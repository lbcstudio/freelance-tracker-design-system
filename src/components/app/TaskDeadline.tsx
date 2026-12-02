import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addDays, format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarDays, Loader2, Pencil, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DateFieldTrigger, datePopoverClassName } from "@/components/app/DatePicker";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { supabase } from "@/integrations/supabase/client";
import { todayKey } from "@/lib/data";
import { deadlineUrgent } from "@/lib/planned";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { t } from "@/lib/i18n";

export function useTaskDeadline(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (deadline: string | null) => {
      const { error } = await supabase.from("tasks").update({ deadline }).eq("id", id).select("id").single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["tasks"] });
      toast.success(t.common.saved);
    },
    onError: () => toast.error(t.taskDeadline.error),
  });
}

export function TaskDeadline({ id, name, deadline, done, field = false }: { id: string; name: string; deadline: string | null; done?: boolean; field?: boolean }) {
  const [open, setOpen] = useState(false);
  const save = useTaskDeadline(id);
  const today = parseISO(todayKey());
  const selected = deadline ? parseISO(deadline) : undefined;
  const choose = (value: string | null) => {
    if (value === deadline) { setOpen(false); return; }
    save.mutate(value, { onSuccess: () => setOpen(false) });
  };
  const urgent = !done && deadlineUrgent(deadline, todayKey());
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();
  return (
    <span onPointerDown={stop} onMouseDown={stop} onTouchStart={stop} onClick={stop} onKeyDown={stop}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          {field ? <DateFieldTrigger disabled={save.isPending} busy={save.isPending} empty={!deadline} aria-label={`${deadline ? t.taskDeadline.change : t.taskDeadline.add}: ${name}`}
            className={cn(urgent && "border-destructive/50 bg-destructive/10 text-destructive hover:text-destructive")}>
            {deadline ? formatDate(deadline) : t.datePicker.choose}
          </DateFieldTrigger> : <Button variant="ghost" size="sm" disabled={save.isPending} aria-label={`${deadline ? t.taskDeadline.change : t.taskDeadline.add}: ${name}`} title={t.taskDeadline.change}
            className={cn("group h-7 max-w-full gap-1.5 rounded-md border border-border px-2 text-xs font-normal text-muted-foreground hover:text-foreground", urgent && "border-destructive/50 bg-destructive/10 text-destructive hover:text-destructive")}>
            {save.isPending ? <Loader2 className="size-3 shrink-0 animate-spin" /> : <CalendarDays className="size-3 shrink-0" />}
            <span className="truncate">{deadline ? formatDate(deadline) : t.taskDeadline.add}</span>
            <Pencil className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60" />
          </Button>}
        </PopoverTrigger>
        <PopoverContent align="start" side="top" collisionPadding={16} className={datePopoverClassName} aria-label={t.taskDeadline.label}>
          <div className="border-b border-border p-3">
            <div className="mb-2 text-sm font-medium">{t.taskDeadline.label}</div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" disabled={save.isPending} onClick={() => choose(format(today, "yyyy-MM-dd"))}>{t.taskDeadline.today}</Button>
              <Button variant="secondary" size="sm" disabled={save.isPending} onClick={() => choose(format(addDays(today, 1), "yyyy-MM-dd"))}>{t.taskDeadline.tomorrow}</Button>
            </div>
          </div>
          <Calendar mode="single" locale={pl} weekStartsOn={1} defaultMonth={selected ?? today} selected={selected} disabled={save.isPending} className="pointer-events-auto p-3"
            onSelect={(date) => { if (date) choose(format(date, "yyyy-MM-dd")); }} />
          {deadline && <div className="border-t border-border p-2"><Button variant="ghost" size="sm" className="w-full text-muted-foreground" disabled={save.isPending} onClick={() => choose(null)}><X className="size-3.5" />{t.taskDeadline.clear}</Button></div>}
        </PopoverContent>
      </Popover>
    </span>
  );
}