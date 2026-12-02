import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Play, Square } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { activeTimerQuery } from "@/lib/data";
import { formatHMS } from "@/lib/time";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { EntryNote } from "@/components/app/EntryNote";

function useInvalidateTime() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ["active_timer"] });
    qc.invalidateQueries({ queryKey: ["entries"] });
    // First start can assign a fixed amount's date; refresh earnings as well as time.
    qc.invalidateQueries({ queryKey: ["fixed_history"] });
    qc.invalidateQueries({ queryKey: ["finance"] });
  };
}

export function useStartTimer() {
  const inv = useInvalidateTime();
  return useMutation({
    mutationFn: async (taskId: string) => {
      const { error } = await supabase.rpc("start_timer", { _task_id: taskId });
      if (error) throw error;
    },
    onSuccess: () => { inv(); toast.success("Timer uruchomiony"); },
    onError: () => toast.error("Nie udało się uruchomić timera"),
  });
}

export function useStopTimer() {
  const inv = useInvalidateTime();
  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc("stop_timer", { _description: "" });
      if (error) throw error;
    },
    onSuccess: () => { inv(); toast.success("Czas zapisany"); },
    onError: () => toast.error("Nie udało się zatrzymać timera"),
  });
}

/** Elapsed seconds computed from the stored start time, so background/lock doesn't matter. */
export function useElapsed(startedAt: string | undefined) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!startedAt) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    const vis = () => setNow(Date.now());
    document.addEventListener("visibilitychange", vis);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", vis); };
  }, [startedAt]);
  return startedAt ? Math.max(0, (now - new Date(startedAt).getTime()) / 1000) : 0;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** One editable hour/minute/second part of the start time. */
export function TimeSegment({ value, max, label, onSave }: { value: number; max: number; label: string; onSave: (v: number) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  if (editing) {
    const commit = () => {
      setEditing(false);
      const n = Number(draft);
      if (draft !== "" && Number.isInteger(n) && n >= 0 && n <= max && n !== value) onSave(n);
    };
    return (
      <input
        autoFocus
        aria-label={label}
        inputMode="numeric"
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 2))}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") setEditing(false); }}
        className="h-9 w-[2ch] rounded-sm bg-timer-primary-foreground text-center font-mono text-sm tabular-nums outline-none ring-1 ring-timer-primary"
      />
    );
  }
  return (
    <Button type="button" variant="ghost" aria-label={`Edytuj: ${label}`} onClick={() => { setDraft(pad(value)); setEditing(true); }}
      className="h-9 min-w-[2ch] rounded-sm px-px font-mono text-sm font-normal hover:bg-timer-primary/10 hover:text-timer-primary">
      {pad(value)}
    </Button>
  );
}

export function useUpdateTimerStart() {
  const inv = useInvalidateTime();
  return useMutation({
    mutationFn: async ({ id, ...patch }: { id: string; started_at?: string; description?: string | null }) => {
      const { error } = await supabase.from("active_timers").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: (_d, v) => { inv(); toast.success(v.started_at ? "Zmieniono czas startu" : "Zapisano notatkę"); },
    onError: () => toast.error("Nie udało się zmienić czasu startu"),
  });
}

/** Pill showing the running timer; rendered in the app shell. */
export function ActiveTimerPill({ className, showTask = true, idle }: { className?: string; showTask?: boolean; idle?: { disabled: boolean; onStart: () => void } }) {
  const { data: timer } = useQuery({ ...activeTimerQuery(), refetchOnWindowFocus: true });
  const elapsed = useElapsed(timer?.started_at);
  const stop = useStopTimer();
  const update = useUpdateTimerStart();
  const [expanded, setExpanded] = useState(false);
  // Keep the last timestamps visible while the same surface contracts on stop.
  const [lastTimer, setLastTimer] = useState(timer);
  // Replay the reveal whenever a (different) timer starts, wherever it was started from.
  const [revealedId, setRevealedId] = useState<string | null>(null);
  useEffect(() => {
    if (timer) setLastTimer(timer);
    else setExpanded(false);
  }, [timer]);
  useEffect(() => {
    if (!timer) { setRevealedId(null); return; }
    if (timer.id === revealedId) return;
    setRevealedId(null);
    let id2 = 0;
    const id1 = requestAnimationFrame(() => { id2 = requestAnimationFrame(() => setRevealedId(timer.id)); });
    return () => { cancelAnimationFrame(id1); cancelAnimationFrame(id2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timer?.id]);
  if (!timer && !idle) return null;
  const displayTimer = timer ?? lastTimer;
  const start = new Date(displayTimer?.started_at ?? 0);
  const now = new Date(start.getTime() + elapsed * 1000);
  const fmt = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const setPart = (part: "h" | "m" | "s", v: number) => {
    if (!timer) return;
    const d = new Date(start);
    if (part === "h") d.setHours(v); else if (part === "m") d.setMinutes(v); else d.setSeconds(v);
    if (d.getTime() > Date.now()) { toast.error("Czas startu nie może być w przyszłości"); return; }
    update.mutate({ id: timer.id, started_at: d.toISOString() });
  };
  return (
    <div data-timer-running={Boolean(timer) && revealedId === timer?.id} className={cn("timer-surface timer-animated flex min-h-[50px] max-w-full flex-wrap items-center gap-y-1 py-1.5 pl-4 pr-1.5", expanded ? "w-full rounded-3xl lg:w-auto lg:rounded-full" : "rounded-full", className)}>
      {showTask && timer && <div className="mr-3 min-w-0 flex-1 text-right md:max-w-56">
        <div className="flex min-w-0 items-center justify-end gap-1">
          <EntryNote iconOnly value={timer.description} onSave={(description) => update.mutate({ id: timer.id, description })} />
          <span className="truncate text-sm font-medium">{timer.tasks?.name}</span>
        </div>
        {timer.description
          ? <EntryNote value={timer.description} onSave={(description) => update.mutate({ id: timer.id, description })} className="ml-auto text-right" />
          : timer.tasks?.projects && <div className="truncate text-xs text-muted-foreground">{timer.tasks.projects.name}</div>}
      </div>}
      {timer ? <Button type="button" variant="ghost" aria-label={expanded ? t.timerBar.collapse : t.timerBar.expand} aria-expanded={expanded} onClick={() => setExpanded((value) => !value)} className="h-9 gap-1.5 rounded-full px-0 font-mono text-2xl font-bold tabular-nums hover:bg-transparent lg:hidden">
        {formatHMS(elapsed)}<ChevronDown className={cn("size-3.5 text-muted-foreground transition-transform motion-reduce:transition-none", expanded && "rotate-180")} />
      </Button> : null}
      <div className={cn("shrink-0 font-mono text-2xl font-bold tabular-nums", timer ? "hidden lg:block" : "text-timer-muted")}>{formatHMS(elapsed)}</div>
      <div aria-hidden={!timer || !displayTimer} inert={!timer} className={cn("timer-time-reveal order-last basis-full lg:order-none lg:basis-auto", expanded && timer ? "block" : "hidden lg:block")}>
      <div className="grid grid-cols-1 items-center gap-2 border-t border-timer-border pr-2 pt-1 font-mono text-sm font-normal tabular-nums text-timer-muted min-[380px]:grid-cols-2 lg:flex lg:w-max lg:gap-2 lg:border-0 lg:py-0 lg:pl-3 lg:pr-0">
        <span className="flex items-center gap-1">
          <span className="font-sans text-[10px]">{t.timerBar.startTime}</span>
          <span className="flex items-center text-foreground">
            <TimeSegment value={start.getHours()} max={23} label="godzina startu" onSave={(v) => setPart("h", v)} />:
            <TimeSegment value={start.getMinutes()} max={59} label="minuty startu" onSave={(v) => setPart("m", v)} />:
            <TimeSegment value={start.getSeconds()} max={59} label="sekundy startu" onSave={(v) => setPart("s", v)} />
          </span>
        </span>
        <span className="flex items-center gap-1">
          <span className="font-sans text-[10px]">{t.timerBar.endTime}</span>
          <span className="text-foreground">{fmt(now)}</span>
        </span>
      </div>
      </div>
      {timer ? <Button type="button" variant="destructive" size="icon" aria-label="Zatrzymaj timer" disabled={stop.isPending} onClick={() => stop.mutate()} className="ml-auto size-9 shrink-0 rounded-full bg-timer-stop hover:bg-timer-stop/90 lg:ml-3">
        <Square className="size-4" />
      </Button> : idle && <Button size="icon" title={t.timerBar.start} aria-label={t.timerBar.start} disabled={idle.disabled} onClick={idle.onStart} className="ml-3 size-9 shrink-0 rounded-full bg-timer-primary text-timer-primary-foreground hover:bg-timer-primary/90 disabled:opacity-100"><Play className="size-4" /></Button>}
    </div>
  );
}
