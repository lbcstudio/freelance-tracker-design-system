/** Pure rules for task dates. Covered by src/test/planned-rules.test.ts. */
import { addDays } from "@/lib/calendar";

/** Deadline gets the urgent highlight from the day before it (and when overdue). */
export const deadlineUrgent = (deadline: string | null, today: string) => !!deadline && today >= addDays(deadline, -1);

/** Every day of a planned single day or range (YYYY-MM-DD). */
export function plannedDays(start: string | null, end: string | null) {
  if (!start) return [];
  const e = end && end >= start ? end : start;
  const out: string[] = [];
  for (let d = start; d <= e && out.length < 366; d = addDays(d, 1)) out.push(d);
  return out;
}

/** Planned days shown as all-day entries: days that already have a timed block for this task are skipped. */
export const allDayPlannedDays = (start: string | null, end: string | null, blockDays: Set<string>) =>
  plannedDays(start, end).filter((d) => !blockDays.has(d));

/** Filter rule: a task is "on" a day when its planned day/range covers it or its deadline is that day. */
export function taskHasDate(task: { planned_start: string | null; planned_end: string | null; deadline: string | null }, day: string) {
  if (!day) return true;
  if (task.deadline === day) return true;
  return plannedDays(task.planned_start, task.planned_end).includes(day);
}

/** Preset choices for the tasks date filter: "" means no preset (use the picked day). */
export type DatePreset = "" | "today" | "past" | "tomorrow";
export interface TaskDateFilterState { preset: DatePreset; day: string }

/** A task is due today or earlier when its deadline or any planned day falls on/before the day. */
export function taskOnOrBefore(task: { planned_start: string | null; planned_end: string | null; deadline: string | null }, today: string) {
  if (task.deadline && task.deadline <= today) return true;
  return !!task.planned_start && task.planned_start <= today;
}

/** Filter rule for the tasks view: a preset wins over a picked day, and an empty filter keeps everything. */
export function taskMatchesDateFilter(task: { planned_start: string | null; planned_end: string | null; deadline: string | null }, filter: TaskDateFilterState, today: string) {
  if (filter.preset === "today") return taskHasDate(task, today);
  if (filter.preset === "tomorrow") return taskHasDate(task, addDays(today, 1));
  if (filter.preset === "past") return taskOnOrBefore(task, today);
  return taskHasDate(task, filter.day);
}

/** Picker click logic: first click starts, second click finishes (same day = single day). */
export function pickRangeDay(pending: string | null, day: string): { pending: string | null; range: { start: string; end: string } | null } {
  if (!pending) return { pending: day, range: null };
  return { pending: null, range: day < pending ? { start: day, end: pending } : { start: pending, end: day } };
}

/** Group sorted days into contiguous runs. */
export function runs(days: string[]) {
  const out: string[][] = [];
  for (const d of days) { const last = out[out.length - 1]; if (last && addDays(last[last.length - 1]!, 1) === d) last.push(d); else out.push([d]); }
  return out;
}
