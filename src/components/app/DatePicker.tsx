import { forwardRef, useState } from "react";
import { format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarDays, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { t } from "@/lib/i18n";

/** Shared field appearance for single dates and planned ranges. */
export const DateFieldTrigger = forwardRef<HTMLButtonElement, ButtonProps & { empty?: boolean; busy?: boolean }>(
  ({ children, className, empty, busy, ...props }, ref) => (
    <Button ref={ref} type="button" variant="outline" {...props}
      className={cn("h-9 w-full min-w-0 justify-start gap-2 rounded-md border-input bg-transparent px-3 py-1 text-sm font-normal shadow-sm", empty && "text-muted-foreground", className)}>
      {busy ? <Loader2 className="size-4 animate-spin" /> : <CalendarDays className="size-4" />}
      <span className="min-w-0 truncate">{children}</span>
    </Button>
  ),
);
DateFieldTrigger.displayName = "DateFieldTrigger";

export const datePopoverClassName = "pointer-events-auto z-[60] w-auto max-w-[calc(100vw-2rem)] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto rounded-lg p-0";

export function DatePicker({ value, onChange, id, className, placeholder = t.datePicker.choose, disabled, required, "aria-label": label }: {
  value: string; onChange: (value: string) => unknown; id?: string | undefined; className?: string | undefined;
  placeholder?: string | undefined; disabled?: boolean | undefined; required?: boolean | undefined; "aria-label"?: string | undefined;
}) {
  const [open, setOpen] = useState(false);
  const selected = value ? parseISO(value) : undefined;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild><DateFieldTrigger id={id} className={className} disabled={disabled} empty={!value} aria-label={label}>
        {value ? formatDate(value) : placeholder}
      </DateFieldTrigger></PopoverTrigger>
      <PopoverContent align="start" collisionPadding={16} className={datePopoverClassName}>
        <Calendar mode="single" locale={pl} weekStartsOn={1} selected={selected} defaultMonth={selected ?? new Date()} autoFocus
          className="pointer-events-auto p-3" onSelect={(date) => { if (date) { onChange(format(date, "yyyy-MM-dd")); setOpen(false); } }} />
        {value && !required && <div className="border-t border-border p-2"><Button type="button" variant="ghost" size="sm" className="w-full text-muted-foreground"
          onClick={() => { onChange(""); setOpen(false); }}>{t.datePicker.clear}</Button></div>}
      </PopoverContent>
    </Popover>
  );
}