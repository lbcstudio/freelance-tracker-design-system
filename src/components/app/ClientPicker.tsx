import { useState } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { Client } from "@/lib/data";

export function ClientPicker({ clients, value, onChange, onCreate, id }: {
  clients: Client[];
  value: string;
  onChange: (id: string) => void;
  onCreate: (name: string) => void;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const selected = clients.find((client) => client.id === value);
  const close = () => { setOpen(false); setSearch(""); };

  return (
    <Popover open={open} onOpenChange={(next) => { setOpen(next); if (!next) setSearch(""); }}>
      <PopoverTrigger asChild>
        <Button type="button" id={id} variant="outline" className={cn("w-full justify-between font-normal", !selected && "text-muted-foreground")}>
          <span className="truncate">{selected?.name ?? t.clientPicker.placeholder}</span>
          <ChevronDown className="size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder={t.clientPicker.search} value={search} onValueChange={setSearch} />
          <CommandList>
            <CommandEmpty>{t.clientPicker.empty}</CommandEmpty>
            <CommandGroup>
              {clients.map((client) => (
                <CommandItem key={client.id} value={client.id} keywords={[client.name, client.email ?? ""]} onSelect={() => { onChange(client.id); close(); }}>
                  <span className="min-w-0 flex-1 truncate">{client.name}</span>
                  <Check className={cn("size-4 shrink-0", value === client.id ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <CommandSeparator />
          <div className="p-1">
            <Button type="button" variant="ghost" className="w-full justify-start gap-2" onClick={() => { onCreate(search.trim()); close(); }}>
              <Plus className="size-4" />{t.clientPicker.addNew}
            </Button>
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}