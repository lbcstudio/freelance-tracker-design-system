import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Client = Tables<"clients">;
export type Project = Tables<"projects">;
export type ClientWithProjects = Client & { projects: Pick<Project, "id" | "archived">[] };
export type ProjectWithClient = Project & { clients: Pick<Client, "id" | "name"> | null };

export const clientsQuery = () =>
  queryOptions({
    queryKey: ["clients"],
    queryFn: async () => {
      const { data, error } = await supabase.from("clients").select("*, projects(id, archived)").order("name");
      if (error) throw error;
      return data as ClientWithProjects[];
    },
  });

export const clientQuery = (id: string) =>
  queryOptions({
    queryKey: ["clients", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("clients").select("*, projects(*)").eq("id", id).maybeSingle();
      if (error) throw error;
      return data as (Client & { projects: Project[] }) | null;
    },
  });

export const projectsQuery = () =>
  queryOptions({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase.from("projects").select("*, clients(id, name)").order("name");
      if (error) throw error;
      return data as ProjectWithClient[];
    },
  });

export const projectQuery = (id: string) =>
  queryOptions({
    queryKey: ["projects", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("projects").select("*, clients(id, name)").eq("id", id).maybeSingle();
      if (error) throw error;
      return data as ProjectWithClient | null;
    },
  });

export const settingsQuery = () =>
  queryOptions({
    queryKey: ["settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("user_settings").select("*").maybeSingle();
      if (error) throw error;
      return data;
    },
  });

/** Clients sorted alphabetically (Polish collation), filtered by archive state and name search. */
export function filterClients<T extends Pick<Client, "name" | "archived">>(list: T[], filter: "active" | "archived" | "all", search: string) {
  const q = search.trim().toLocaleLowerCase("pl");
  return list
    .filter((c) => (filter === "all" ? true : filter === "archived" ? c.archived : !c.archived))
    .filter((c) => !q || c.name.toLocaleLowerCase("pl").includes(q))
    .sort((a, b) => a.name.localeCompare(b.name, "pl"));
}

export const activeProjectCount = (c: { projects: { archived: boolean }[] }) => c.projects.filter((p) => !p.archived).length;

export function hasDuplicateName(list: Pick<Client, "id" | "name">[], name: string, exceptId?: string) {
  const n = name.trim().toLocaleLowerCase("pl");
  return list.some((c) => c.id !== exceptId && c.name.trim().toLocaleLowerCase("pl") === n);
}

export type Task = Tables<"tasks">;
export type TimeEntry = Tables<"time_entries">;
export type TaskWithProject = Task & { projects: (Pick<Project, "id" | "name" | "color" | "hourly_rate" | "billing_type" | "fixed_amount" | "archived"> & { clients: Pick<Client, "id" | "name"> | null }) | null };
export type EntryFull = TimeEntry & { tasks: Pick<Task, "id" | "name" | "billing_type" | "hourly_rate"> | null; projects: (Pick<Project, "id" | "name" | "color" | "hourly_rate"> & { clients: Pick<Client, "id" | "name"> | null }) | null };

const TASK_SELECT = "*, projects(id, name, color, hourly_rate, billing_type, fixed_amount, archived, clients(id, name))";
const ENTRY_SELECT = "*, tasks(id, name, billing_type, hourly_rate), projects(id, name, color, hourly_rate, clients(id, name))";

export const TASK_STATUSES = [
  { value: "todo", label: "Do zrobienia" },
  { value: "in_progress", label: "Na dziś" },
  { value: "at_client", label: "U klienta" },
  { value: "done", label: "Ukończone" },
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number]["value"];
export const statusLabel = (s: string) => TASK_STATUSES.find((x) => x.value === s)?.label ?? s;

/** Tasks you can still start tracking: not finished and not archived. */
export const trackableTasks = <T extends Pick<Task, "archived" | "status">>(list: T[]) =>
  list.filter((task) => !task.archived && task.status !== "done");

export const tasksQuery = () =>
  queryOptions({
    queryKey: ["tasks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("tasks").select(TASK_SELECT).order("created_at", { ascending: false });
      if (error) throw error;
      return data as unknown as TaskWithProject[];
    },
  });

export const taskQuery = (id: string) =>
  queryOptions({
    queryKey: ["tasks", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("tasks").select(TASK_SELECT).eq("id", id).maybeSingle();
      if (error) throw error;
      return data as unknown as TaskWithProject | null;
    },
  });

export const entriesQuery = (filter: { taskId?: string; projectId?: string } = {}) =>
  queryOptions({
    queryKey: ["entries", filter],
    queryFn: async () => {
      let q = supabase.from("time_entries").select(ENTRY_SELECT).order("started_at", { ascending: false }).limit(1000);
      if (filter.taskId) q = q.eq("task_id", filter.taskId);
      if (filter.projectId) q = q.eq("project_id", filter.projectId);
      const { data, error } = await q;
      if (error) throw error;
      return data as unknown as EntryFull[];
    },
  });

/** Tracked seconds per task (all entries) — feeds fixed-task budget bars. */
export const taskSecondsQuery = () =>
  queryOptions({
    queryKey: ["entries", "task_seconds"],
    queryFn: async () => {
      const { data, error } = await supabase.from("time_entries").select("task_id, duration_seconds").limit(10000);
      if (error) throw error;
      const m: Record<string, number> = {};
      for (const e of data ?? []) if (e.task_id) m[e.task_id] = (m[e.task_id] ?? 0) + (e.duration_seconds ?? 0);
      return m;
    },
  });

export const activeTimerQuery = () =>
  queryOptions({
    queryKey: ["active_timer"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("active_timers")
        .select("*, tasks(id, name, projects(name, clients(name)))")
        .maybeSingle();
      if (error) throw error;
      return data as (Tables<"active_timers"> & { tasks: { id: string; name: string; projects: { name: string; clients: { name: string } | null } | null } | null }) | null;
    },
  });

/** Effective hourly rate of an entry: task rate, falling back to project rate. */
export const entryRate = (e: EntryFull) => e.tasks?.hourly_rate ?? e.projects?.hourly_rate ?? null;

/** Local (Europe/Warsaw) YYYY-MM-DD for an ISO timestamp. */
export function dayKey(iso: string, timeZone = "Europe/Warsaw") {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
}
export const monthKey = (iso: string) => dayKey(iso).slice(0, 7);
export const todayKey = () => dayKey(new Date().toISOString());

export const financeQuery = () =>
  queryOptions({
    queryKey: ["finance"],
    queryFn: async () => {
      const [pos, tr, mf, fh] = await Promise.all([
        supabase.from("billing_positions").select("*"),
        supabase.from("billing_transfers").select("*").order("created_at"),
        supabase.from("monthly_finances").select("*"),
        supabase.from("fixed_amount_history").select("task_id, delta, recognized_date, tasks(project_id, name)").not("recognized_date", "is", null),
      ]);
      for (const r of [pos, tr, mf, fh]) if (r.error) throw r.error;
      return {
        positions: pos.data ?? [],
        transfers: tr.data ?? [],
        monthly: mf.data ?? [],
        fixed: ((fh.data ?? []) as unknown as { task_id: string; delta: number; recognized_date: string; tasks: { project_id: string; name: string } | null }[]),
      };
    },
  });

/** Latest fixed-amount history row of a task — its currently assigned booking month. */
export const fixedHistoryForTaskQuery = (taskId?: string) =>
  queryOptions({
    queryKey: ["fixed_history", taskId],
    enabled: !!taskId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("fixed_amount_history")
        .select("id, recognized_date")
        .eq("task_id", taskId!)
        .order("created_at", { ascending: false })
        .limit(1);
      if (error) throw error;
      return (data ?? [])[0] ?? null;
    },
  });

export type TimeBlock = Tables<"task_time_blocks">;
export const blocksQuery = () =>
  queryOptions({
    queryKey: ["blocks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("task_time_blocks").select("*").order("block_start");
      if (error) throw error;
      return data;
    },
  });

export const reportConfigsQuery = () =>
  queryOptions({
    queryKey: ["report_configs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("report_configs").select("*").order("name");
      if (error) throw error;
      return data;
    },
  });

/** Completion always clears planned dates and deadline; at_client only clears plans when enabled. */
export function statusChangePatch(status: string, opts: { clearPlannedOnAtClient: boolean; completedAt?: string | null }) {
  const patch: { status: string; completed_at: string | null; planned_start?: null; planned_end?: null; deadline?: null } = {
    status,
    completed_at: status === "done" ? opts.completedAt ?? new Date().toISOString() : null,
  };
  if (status === "done") { patch.planned_start = null; patch.planned_end = null; patch.deadline = null; }
  else if (status === "at_client" && opts.clearPlannedOnAtClient) { patch.planned_start = null; patch.planned_end = null; }
  return patch;
}
