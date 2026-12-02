import type { SyntheticEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { StatusBadge } from "@/components/app/ui";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, statusChangePatch, TASK_STATUSES, type Task } from "@/lib/data";
import { t } from "@/lib/i18n";

type StatusTask = Pick<Task, "id" | "name" | "status" | "completed_at">;

export function useTaskStatus(task: StatusTask) {
  const qc = useQueryClient();
  const settings = useQuery(settingsQuery());
  const mutation = useMutation({
    mutationFn: async (status: string) => {
      if (!TASK_STATUSES.some((item) => item.value === status)) throw new Error("Invalid task status");
      const patch = statusChangePatch(status, {
        clearPlannedOnAtClient: settings.data?.clear_planned_on_at_client ?? true,
        completedAt: task.completed_at,
      });
      const { error } = await supabase.from("tasks").update(patch).eq("id", task.id).select("id").single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["tasks"] });
      toast.success(t.common.saved);
    },
    onError: () => toast.error(t.taskStatus.error),
  });
  return { ...mutation, disabled: mutation.isPending || settings.isPending || settings.isError };
}

/** Stop card navigation and drag sensors; only the status control handles these events. */
export function TaskStatusBadge({ task }: { task: StatusTask }) {
  const save = useTaskStatus(task);
  const stop = (event: SyntheticEvent) => event.stopPropagation();
  return (
    <span className="inline-flex shrink-0" onClick={stop} onPointerDown={stop} onMouseDown={stop} onTouchStart={stop} onKeyDown={stop}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" disabled={save.disabled} aria-label={`${t.taskStatus.change}: ${task.name}`} title={t.taskStatus.change}
            className="group h-5 rounded-full p-0 hover:bg-transparent">
            <StatusBadge status={task.status} />
            {save.isPending && <Loader2 className="size-3 animate-spin text-muted-foreground" />}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" collisionPadding={12} onClick={stop} onPointerDown={stop} onKeyDown={stop}>
          <DropdownMenuRadioGroup value={task.status} onValueChange={(value) => { if (value !== task.status && !save.disabled) save.mutate(value); }}>
            {TASK_STATUSES.map((item) => <DropdownMenuRadioItem key={item.value} value={item.value} disabled={save.disabled}><StatusBadge status={item.value} /></DropdownMenuRadioItem>)}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}