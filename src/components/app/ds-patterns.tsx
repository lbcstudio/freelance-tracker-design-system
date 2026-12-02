import { Check, ChevronDown, ChevronLeft, ChevronRight, Circle, Clock, Folder, GripVertical, Kanban, List, Play, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Item } from "@/components/app/ds-live";
import { StatusBadge } from "@/components/app/ui";

// Verbatim copies of hand-styled markup from views, so differences are visible side by side.
const meta = "inline-flex h-6 items-center gap-1 rounded-md border border-border px-2 text-xs text-muted-foreground";

export function ViewPatterns() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Item name="Karty zadań — 4 warianty" where="zadania / TodayTasks / kalendarz">
        <div className="grid w-full gap-2 sm:grid-cols-2">
          <div data-project-color="violet" className="cursor-grab rounded-md border border-border bg-secondary/70 p-3 text-sm">
            <div className="text-[11px] text-muted-foreground">Kanban (p-3)</div>
            <div className="mt-2 flex flex-wrap gap-1.5"><StatusBadge status="in_progress" /><span className={meta}><Clock className="size-3" />4h</span></div>
          </div>
          <div className="cursor-grabbing rounded-md border border-border border-primary/60 bg-secondary/70 p-3 text-sm shadow-glow"><div className="text-[11px] text-muted-foreground">Kanban — przeciągana</div></div>
          <div className="rounded-md border border-border bg-secondary/70 p-3 text-sm"><div className="text-[11px] text-muted-foreground">Dzisiejsze zadania</div></div>
          <div className="rounded-md border border-border bg-secondary/70 p-2.5 text-sm"><div className="text-[11px] text-muted-foreground">Kalendarz — do zaplanowania (p-2.5)</div></div>
        </div>
      </Item>
      <Item name="Wiersz zadania — lista" where="praca.zadania.index.tsx:106">
        <div className="ios-group w-full">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1 text-sm">Ulotka A5 <StatusBadge status="todo" /></div>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"><Play className="size-4 fill-current" /></span>
          </div>
        </div>
      </Item>
      <Item name="Kafelki: KPI vs cel roczny vs kolumna kanban" where="podsumowanie / zadania">
        <div className="grid w-full gap-2 sm:grid-cols-3">
          <div className="glass-card flex h-full flex-col gap-2 p-5 transition-colors hover:border-primary/40"><span className="text-xs text-muted-foreground">KPI</span><span className="text-2xl font-light">1 250 zł</span></div>
          <div className="glass-card flex flex-col gap-2 p-5"><span className="text-xs text-muted-foreground">Cel roczny</span><div className="h-2.5 overflow-hidden rounded-full bg-muted"><div className="bg-spectrum h-full w-2/3 rounded-full" /></div></div>
          <div className="flex min-h-24 flex-col gap-2 rounded-lg border border-border bg-card/60 p-3"><span className="text-xs text-muted-foreground">Kolumna kanban</span></div>
        </div>
      </Item>
      <Item name="Bloki kalendarza" where="kalendarz.tsx">
        <div data-project-color="blue" className="relative h-20 w-full">
          <div className="absolute inset-y-0 left-0.5 right-[calc(50%+2px)] overflow-hidden rounded-[4px] border border-project/60 bg-project/15 px-1.5 py-1.5 text-[10px] leading-tight">Timer — wpis</div>
          <div className="absolute inset-y-0 left-[calc(50%+2px)] right-0.5 overflow-hidden rounded-[4px] border border-project/60 bg-secondary/90 px-2 py-1.5 text-[11px] leading-tight">Plan — blok</div>
        </div>
        <div data-project-color="blue" className="mx-0.5 flex items-center gap-1.5 rounded-lg bg-project/20 px-2 py-1 text-xs font-medium text-project">Całodniowe</div>
      </Item>
      <Item name="Przyciski start/stop — 5 rozmiarów i kształtów" where="lista 9 / kanban 7 / dziś 8">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-primary"><Play className="size-4 fill-current" /></span>
        <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary"><Play className="size-4 fill-current" /></span>
        <span className="flex size-8 items-center justify-center rounded-full bg-destructive/15 text-destructive"><Square className="size-3.5 fill-current" /></span>
        <span className="flex size-7 items-center justify-center rounded-md bg-primary/15 text-primary"><Play className="size-3.5 fill-current" /></span>
        <span className="flex size-7 items-center justify-center rounded-md bg-destructive/15 text-destructive"><Square className="size-3 fill-current" /></span>
      </Item>
      <Item name="Kółka ukończenia (kanban 5 / kalendarz 4)" where="zadania / kalendarz">
        {[5, 4].map((s) => [false, true].map((done) => (
          <span key={`${s}${done}`} className={cn("flex shrink-0 items-center justify-center rounded-full border-2", s === 5 ? "size-5" : "size-4", done ? "border-success bg-success text-background" : "border-muted-foreground/60")}>{done && <Check className="size-3" />}</span>
        )))}
      </Item>
      <Item name="Nawigacja kalendarza / roku" where="kalendarz / podsumowanie">
        <span className="flex size-10 items-center justify-center rounded-full border border-border"><ChevronLeft className="size-4" /></span>
        <span className="rounded-full border border-border px-4 py-2 text-sm">Dziś</span>
        <span className="flex size-10 items-center justify-center rounded-full border border-border"><ChevronRight className="size-4" /></span>
        <span className="flex size-10 items-center justify-center rounded-full border border-border opacity-30"><ChevronRight className="size-4" /></span>
      </Item>
      <Item name="Etykiety statusu: zadanie vs cel" where="ui.tsx / podsumowanie">
        <StatusBadge status="in_progress" />
        <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-success">Powyżej planu</span>
        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary">Zgodnie z planem</span>
        <span className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-medium text-destructive">Poniżej planu</span>
      </Item>
      <Item name="Tagi projekt/klient i metadane (kanban h-6 vs kalendarz h-5)" where="zadania / kalendarz">
        <div data-project-color="orange" className="flex flex-wrap gap-2">
          <span className="inline-flex h-6 overflow-hidden rounded-md border border-project/30 text-xs"><span className="flex items-center gap-1 bg-project/10 px-2 text-project"><Folder className="size-3" />Ulotki</span><span className="flex items-center border-l border-border px-2 text-muted-foreground">Nova</span></span>
          <span className="inline-flex h-5 overflow-hidden rounded-md border border-project/30 text-[10px]"><span className="flex items-center gap-1 bg-project/10 px-1.5 text-project"><Folder className="size-2.5" />Ulotki</span><span className="flex items-center border-l border-border px-1.5 text-muted-foreground">Nova</span></span>
          <span className={meta}><Clock className="size-3" />4h</span>
          <span className="inline-flex h-5 items-center gap-1 rounded-md border border-border px-1.5 text-[10px] text-muted-foreground"><Clock className="size-2.5" />4h</span>
          <span className={meta}>Fixed</span><span className={meta}>Hourly</span>
        </div>
      </Item>
      <Item name="Przełączniki: Segmented vs widok zadań vs presety dat" where="ui.tsx / zadania / TaskDateFilter">
        <div className="flex rounded-full border border-border p-1">
          <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[13px] text-foreground shadow-glow"><List className="size-4" />Lista</span>
          <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-muted-foreground"><Kanban className="size-4" />Tablica</span>
        </div>
        <div className="flex gap-1">
          <span className="rounded-md bg-secondary px-3 py-1.5 text-[13px] text-foreground shadow-glow">Dziś</span>
          <span className="rounded-md px-3 py-1.5 text-[13px] text-muted-foreground">Jutro</span>
        </div>
      </Item>
      <Item name="Wiersze finansów i sekcja dialogu" where="finanse / finance.tsx">
        <div className="w-full space-y-2">
          <div className="grid grid-cols-[1.5rem_minmax(0,1fr)_4.5rem_6rem_6.5rem_6.5rem_1.5rem] items-center gap-x-3 px-1 pb-1 text-[11px] uppercase tracking-wide text-muted-foreground">
            <span aria-hidden />
            <span>Zadanie</span>
            <span className="text-right">Godziny</span>
            <span className="text-right">Stawka</span>
            <span className="text-right">Netto</span>
            <span className="text-right">Brutto</span>
            <span aria-hidden />
          </div>
          <div className="ios-group">
            <div className="grid grid-cols-[1.5rem_minmax(0,1fr)_4.5rem_6rem_6.5rem_6.5rem_1.5rem] items-center gap-x-3 px-4 py-3 text-sm">
              <ChevronDown className="size-5 text-muted-foreground" />
              <span className="flex min-w-0 items-center gap-2"><span className="truncate font-medium">Logo — identyfikacja</span><span className="shrink-0 rounded bg-primary/15 px-1.5 py-0.5 text-[11px] font-semibold text-primary">Hourly</span></span>
              <span className="text-right tabular-nums">8:00</span>
              <span className="text-right tabular-nums text-muted-foreground">120,00 zł/h</span>
              <span className="text-right tabular-nums">960,00 zł</span>
              <span className="text-right text-xs tabular-nums text-muted-foreground">1 180,80 zł</span>
              <Circle className="size-5 justify-self-end text-muted-foreground/40" />
            </div>
            <div className="flex min-h-12 items-center justify-between gap-4 px-4 py-3 text-[15px]"><span className="text-muted-foreground">Kwota</span><span>2 000 zł</span></div>
          </div>
          <div className="space-y-2 rounded-xl bg-muted/50 p-3 text-sm">Sekcja w dialogu finansowym</div>
        </div>
      </Item>
      <Item name="Nagłówki: strona / rok / sekcja" where="ui.tsx / podsumowanie">
        <div className="space-y-1">
          <div className="text-4xl font-light tracking-tight">Strona</div>
          <div className="text-2xl font-light tracking-tight">Rok 2026</div>
          <div className="px-1 text-sm font-medium text-muted-foreground">Etykieta sekcji</div>
        </div>
      </Item>
      <Item name="Pole edycji inline vs Input" where="inline.tsx">
        <input defaultValue="Inline edit" className="w-full rounded-md border border-primary/50 bg-background/60 px-2 py-1 text-sm outline-none ring-2 ring-primary/20" />
        <GripVertical className="size-4 text-muted-foreground" />
      </Item>
    </div>
  );
}
