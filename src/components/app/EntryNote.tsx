import { useState } from "react";
import { StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";

/** Short optional note on a time entry or the running timer; click the icon or the text to edit, Enter/blur saves. */
export function EntryNote({ value, onSave, className, iconOnly }: { value: string | null; onSave: (note: string | null) => void; className?: string; iconOnly?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const open = () => { setDraft(value ?? ""); setEditing(true); };
  if (editing) {
    const commit = () => {
      setEditing(false);
      const next = draft.trim() || null;
      if (next !== (value ?? null)) onSave(next);
    };
    return (
      <input autoFocus aria-label="Notatka" placeholder="np. Poprawki" maxLength={120} value={draft}
        onChange={(e) => setDraft(e.target.value)} onBlur={commit} onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") setEditing(false); }}
        className={cn("h-6 w-full min-w-28 rounded-sm bg-background/60 px-1.5 text-xs outline-none ring-1 ring-primary", className)} />
    );
  }
  if (value && !iconOnly) {
    return <button type="button" aria-label="Edytuj notatkę" onClick={open} className={cn("block max-w-full truncate text-left text-xs text-muted-foreground hover:text-foreground", className)}>{value}</button>;
  }
  return (
    <button type="button" aria-label={value ? "Edytuj notatkę" : "Dodaj notatkę"} title={value ? "Edytuj notatkę" : "Dodaj notatkę"} onClick={open}
      className={cn("inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:bg-primary/10 hover:text-primary", value && "text-primary", className)}>
      <StickyNote className="size-3.5" />
    </button>
  );
}
