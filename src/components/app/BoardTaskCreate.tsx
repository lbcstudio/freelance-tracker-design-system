import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, AtSign, CalendarRange, Hash, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { addDays } from "@/lib/calendar";
import { formatPlanned } from "@/components/app/PlannedRange";
import { activeToken, matchProjects, parseQuickTask, replaceActiveToken, type QuickRange } from "@/lib/quickTask";
import type { TaskStatus } from "@/lib/data";

export type BoardProject = { id: string; name: string; color?: string | null; clientName?: string | null };
export type QuickCreate = { name: string; status: TaskStatus; projectId: string; range: QuickRange | null };

export function BoardTaskCreate({ status, onContinue, projects = [], today = "", onQuickCreate }: {
  status: TaskStatus;
  onContinue: (name: string, status: TaskStatus, range?: QuickRange | null) => void;
  projects?: BoardProject[];
  today?: string;
  onQuickCreate?: (task: QuickCreate) => Promise<unknown> | unknown;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [projectId, setProjectId] = useState<string | null>(null);
  const [range, setRange] = useState<QuickRange | null>(null);
  const [hl, setHl] = useState(0);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const cancel = () => { setEditing(false); setName(""); setRange(null); };

  const token = activeToken(name);
  const dateOptions = useMemo(() => {
    if (!today) return [];
    const base = [
      { label: t.boardCreate.today, range: { start: today, end: today } },
      { label: t.boardCreate.tomorrow, range: { start: addDays(today, 1), end: addDays(today, 1) } },
      { label: t.boardCreate.dayAfter, range: { start: addDays(today, 2), end: addDays(today, 2) } },
    ];
    return base.filter((o) => !token?.query || o.label.toLowerCase().startsWith(token.query.toLowerCase()));
  }, [today, token?.query]);
  const projectOptions = token?.kind === "#" ? matchProjects(projects, token.query).slice(0, 6) : [];
  const suggestions = token?.kind === "#" ? projectOptions.length : token?.kind === "@" ? dateOptions.length : 0;
  useEffect(() => setHl(0), [token?.kind, token?.query]);

  const focus = () => window.setTimeout(() => inputRef.current?.focus(), 0);
  const pickProject = (id: string) => { setProjectId(id); setName((n) => { const r = replaceActiveToken(n); return r ? `${r} ` : ""; }); focus(); };
  const pickRange = (r: QuickRange) => { setRange(r); setName((n) => { const x = replaceActiveToken(n); return x ? `${x} ` : ""; }); focus(); };
  const insert = (ch: "#" | "@") => { setName((n) => (activeToken(n) ? n : `${n}${n && !n.endsWith(" ") ? " " : ""}${ch}`)); focus(); };

  const submit = async () => {
    if (busy) return;
    const parsed = parseQuickTask(name, projects, today);
    if (!parsed.name) return;
    const pid = parsed.projectId ?? projectId;
    const r = parsed.range ?? range;
    if (pid && onQuickCreate) {
      setBusy(true);
      try {
        await onQuickCreate({ name: parsed.name, status, projectId: pid, range: r });
        // Each new task starts without a project: the last one is never remembered.
        setProjectId(null); setName(""); setRange(null); focus();
      } finally { setBusy(false); }
      return;
    }
    onContinue(parsed.name, status, r);
    cancel();
  };

  const project = projects.find((p) => p.id === projectId);

  return (
    <div className="mt-auto pt-2">
      {editing ? (
        <form className="relative rounded-md border border-primary/40 bg-secondary/70 p-3" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
          <Input ref={inputRef} autoFocus aria-label={t.boardCreate.title} placeholder={t.boardCreate.placeholder} value={name} disabled={busy}
            autoCapitalize="sentences" autoCorrect="off" spellCheck={false}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.preventDefault(); if (token) setName(replaceActiveToken(name)); else cancel(); return; }
              if (!suggestions) return;
              if (e.key === "ArrowDown") { e.preventDefault(); setHl((h) => (h + 1) % suggestions); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setHl((h) => (h - 1 + suggestions) % suggestions); }
              else if (e.key === "Enter" || e.key === "Tab") {
                e.preventDefault();
                if (token?.kind === "#") { const p = projectOptions[hl]; if (p) pickProject(p.id); }
                else { const o = dateOptions[hl]; if (o) pickRange(o.range); }
              }
            }}
            className="w-full border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />

          {suggestions > 0 && (
            <div role="listbox" className="absolute inset-x-2 bottom-full z-20 mb-1 overflow-hidden rounded-md border border-border bg-popover p-1 shadow-lg">
              {token?.kind === "#" ? projectOptions.map((p, i) => (
                <button key={p.id} type="button" role="option" aria-selected={i === hl} onMouseDown={(e) => e.preventDefault()} onClick={() => pickProject(p.id)}
                  className={cn("flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm", i === hl && "bg-accent")}>
                  <span data-project-color={p.color ?? undefined} className="size-2 shrink-0 rounded-full bg-project" />
                  <span className="min-w-0 flex-1 truncate">{p.name}</span>
                  {p.clientName && <span className="max-w-[45%] truncate text-xs text-muted-foreground">{p.clientName}</span>}
                </button>
              )) : dateOptions.map((o, i) => (
                <button key={o.label} type="button" role="option" aria-selected={i === hl} onMouseDown={(e) => e.preventDefault()} onClick={() => pickRange(o.range)}
                  className={cn("flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-sm", i === hl && "bg-accent")}>
                  <span>{o.label}</span><span className="text-xs text-muted-foreground">{formatPlanned(o.range.start, o.range.end)}</span>
                </button>
              ))}
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {project ? (
              <span className="inline-flex h-7 max-w-full items-center gap-1.5 rounded-md border border-border bg-background/60 pl-2 pr-1 text-xs">
                <span data-project-color={project.color ?? undefined} className="size-2 shrink-0 rounded-full bg-project" />
                <span className="truncate">{project.name}</span>
                <button type="button" aria-label={t.boardCreate.clearProject} onClick={() => setProjectId(null)} className="rounded p-0.5 text-muted-foreground hover:text-foreground"><X className="size-3" /></button>
              </span>
            ) : (
              <Button type="button" variant="outline" size="sm" className="h-7 gap-1 px-2 text-xs" onMouseDown={(e) => e.preventDefault()} onClick={() => insert("#")}><Hash className="size-3" />{t.boardCreate.project}</Button>
            )}
            {range ? (
              <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background/60 pl-2 pr-1 text-xs">
                <CalendarRange className="size-3" />{formatPlanned(range.start, range.end)}
                <button type="button" aria-label={t.boardCreate.clearDate} onClick={() => setRange(null)} className="rounded p-0.5 text-muted-foreground hover:text-foreground"><X className="size-3" /></button>
              </span>
            ) : (
              <Button type="button" variant="outline" size="sm" className="h-7 gap-1 px-2 text-xs" onMouseDown={(e) => e.preventDefault()} onClick={() => insert("@")}><AtSign className="size-3" />{t.boardCreate.date}</Button>
            )}
            <div className="ml-auto flex gap-1">
              <Button type="button" variant="ghost" size="icon" className="size-8" aria-label={t.common.cancel} title={t.common.cancel} onClick={cancel}><X className="size-4" /></Button>
              <Button type="submit" variant="ghost" size="icon" className="size-8 text-primary" aria-label={t.boardCreate.continue} title={t.boardCreate.continue} disabled={!name.trim() || busy}><ArrowRight className="size-4" /></Button>
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{t.boardCreate.hint}</p>
        </form>
      ) : (
        <Button type="button" variant="ghost" className="w-full justify-start gap-2 rounded-md text-muted-foreground" onClick={() => setEditing(true)}><Plus className="size-4" />{t.boardCreate.add}</Button>
      )}
    </div>
  );
}
