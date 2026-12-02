/** Pure calendar date helpers (local dates as YYYY-MM-DD). */
export const addDays = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
export const weekStart = (d: string) => { const dow = new Date(`${d}T12:00:00Z`).getUTCDay(); return addDays(d, -((dow + 6) % 7)); };
export const weekDays = (d: string) => Array.from({ length: 7 }, (_, i) => addDays(weekStart(d), i));
/** Local "YYYY-MM-DD" + "HH:MM" → ISO. */
export const toIso = (day: string, hm: string) => new Date(`${day}T${hm}:00`).toISOString();
const pad = (n: number) => String(n).padStart(2, "0");
export const localDay = (iso: string) => { const d = new Date(iso); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const localHM = (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const minutesOfDay = (iso: string) => { const d = new Date(iso); return d.getHours() * 60 + d.getMinutes(); };
/** Visible slice [startCol, span] of a date range within days, or null. */
export function rangeSlice(start: string, end: string | null, days: string[]) {
  const e = end && end >= start ? end : start;
  const first = days[0]!, last = days[days.length - 1]!;
  if (e < first || start > last) return null;
  const s = start < first ? 0 : days.indexOf(start);
  const f = e > last ? days.length - 1 : days.indexOf(e);
  return { col: s, span: f - s + 1 };
}
