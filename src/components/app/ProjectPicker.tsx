import { useState } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { ProjectWithClient } from "@/lib/data";

export function ProjectPicker({ projects, value, onChange, onCreate, disabled, id }: {
  projects: ProjectWithClient[];
  value: string;
  onChange: (id: string) => void;
  onCreate: (name: string) => void;
  disabled?: boolean;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const selected = projects.find((p) => p.id === value);

  const close = () => { setOpen(false); setQ(""); };

  return (
    <Popover open={open} onOpenChange={(o) => { setOpen(o); if (!o) setQ(""); }}>
      <PopoverTrigger asChild>
        <Button type="button" id={id} variant="outline" disabled={disabled} className={cn("w-full justify-between font-normal", !selected && "text-muted-foreground")}>
          <span className="flex min-w-0 items-center gap-2">
            {selected ? <span data-project-color={selected.color} className="size-2 shrink-0 rounded-full bg-project" /> : null}
            <span className="truncate">{selected ? selected.name : projects.length ? t.projectPicker.placeholder : t.projectPicker.none}</span>
          </span>
          <ChevronDown className="size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-72 p-0">
        <Command>
          <CommandInput placeholder={t.projectPicker.search} value={q} onValueChange={setQ} />
          <CommandList>
            <CommandEmpty>{t.projectPicker.empty}</CommandEmpty>
            <CommandGroup>
              {projects.map((p) => (
                <CommandItem key={p.id} value={p.id} keywords={[p.name, p.clients?.name ?? ""]} onSelect={() => { onChange(p.id); close(); }} className="gap-2">
                  <span data-project-color={p.color} className="size-2 shrink-0 rounded-full bg-project" />
                  <span className="min-w-0 flex-1 truncate">{p.name}</span>
                  {p.clients?.name && <span className="max-w-[45%] shrink-0 truncate text-xs text-muted-foreground">{p.clients.name}</span>}
                  <Check className={cn("size-4 shrink-0", value === p.id ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <CommandSeparator />
          <div className="p-1">
            <Button type="button" variant="ghost" className="w-full justify-start gap-2" onClick={() => { onCreate(q.trim()); close(); }}>
              <Plus className="size-4" />{t.projectPicker.addNew}
            </Button>
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
