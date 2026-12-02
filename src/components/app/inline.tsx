import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pencil } from "lucide-react";
import { DatePicker } from "@/components/app/DatePicker";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";

/** Global "click to edit" marker: a faint pencil shown on hover (always faint on touch). */
export function EditHint({ className }: { className?: string }) {
  return <Pencil aria-hidden className={cn("size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-70 group-focus-visible:opacity-70 [@media(hover:none)]:opacity-40", className)} />;
}

type Kind = "text" | "number" | "date" | "email" | "multiline";
export type InlineValue = string | number | null;

function toDraft(v: InlineValue, kind: Kind) {
  if (v == null) return "";
  if (kind === "date") return String(v).slice(0, 10);
  return String(v);
}
function fromDraft(s: string, kind: Kind): InlineValue {
  const v = s.trim();
  if (!v) return null;
  if (kind === "number") { const n = Number(v.replace(",", ".")); return Number.isFinite(n) ? n : NaN; }
  return v;
}

/** Shows `display`; on click swaps to an input. Enter/blur saves, Escape cancels. */
export function InlineEdit({ value, display, kind = "text", required, onSave, className, inputClassName, align = "left", label }: {
  value: InlineValue; display?: ReactNode; kind?: Kind; required?: boolean; onSave: (v: InlineValue) => Promise<unknown> | unknown;
  className?: string; inputClassName?: string; align?: "left" | "right"; label?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  useEffect(() => { if (editing) { ref.current?.focus(); ref.current?.select?.(); } }, [editing]);

  const start = () => { setDraft(toDraft(value, kind)); setEditing(true); };
  const commit = async () => {
    const next = fromDraft(draft, kind);
    setEditing(false);
    if (next === (value == null || value === "" ? null : kind === "date" ? toDraft(value, kind) : value)) return;
    if (required && next == null) { toast.error("To pole jest wymagane"); return; }
    if (typeof next === "number" && (Number.isNaN(next) || next < 0)) { toast.error("Nieprawidłowa liczba"); return; }
    try { await onSave(next); toast.success(t.common.saved); } catch { toast.error(t.auth.errGeneric); }
  };

  if (kind === "date") {
    return <DatePicker value={value == null ? "" : String(value).slice(0, 10)} required={required} aria-label={label}
      className={cn("w-auto max-w-full", className)} onChange={async (next) => {
        try { await onSave(next || null); toast.success(t.common.saved); } catch { toast.error(t.auth.errGeneric); }
      }} />;
  }

  if (editing) {
    const common = {
      ref, value: draft, "aria-label": label,
      onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setDraft(e.target.value),
      onBlur: commit,
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Escape") { e.preventDefault(); setEditing(false); }
        if (e.key === "Enter" && (kind !== "multiline" || e.metaKey || e.ctrlKey)) { e.preventDefault(); (e.currentTarget as HTMLElement).blur(); }
      },
      className: cn("w-full rounded-md border border-primary/50 bg-background/60 px-2 py-1 outline-none ring-2 ring-primary/20", align === "right" && "text-right", inputClassName),
    };
    return kind === "multiline"
      ? <textarea {...common} rows={4} />
      : <input {...common} type={kind === "number" ? "text" : kind} inputMode={kind === "number" ? "decimal" : undefined} />;
  }
  return (
    <button type="button" onClick={start} title="Kliknij, aby edytować" aria-label={label ? `Edytuj: ${label}` : undefined}
      className={cn("group inline-flex max-w-full items-center gap-1.5 rounded-md px-1 -mx-1 text-left transition-colors hover:bg-accent/40", align === "right" && "justify-end text-right", className)}>
      <span className="min-w-0 whitespace-pre-wrap break-words">{display ?? (value == null || value === "" ? <span className="text-muted-foreground">—</span> : String(value))}</span>
      <EditHint />
    </button>
  );
}

/** Key/value row whose value is inline-editable. */
export function EditableKV({ label, ...p }: { label: string } & Omit<Parameters<typeof InlineEdit>[0], "label" | "align">) {
  return (
    <div className="flex min-h-14 items-start justify-between gap-4 px-5 py-3.5 text-[15px]">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <div className="flex min-w-0 flex-1 justify-end"><InlineEdit {...p} label={label} align="right" /></div>
    </div>
  );
}

/** Key/value row that opens something (e.g. a form) on click, with the same pencil hint. */
export function ClickKV({ label, value, onClick }: { label: string; value: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group flex min-h-14 w-full items-start justify-between gap-4 px-5 py-3.5 text-left text-[15px] transition-colors hover:bg-accent/30">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-center gap-1.5 text-right">{value}<EditHint /></span>
    </button>
  );
}
