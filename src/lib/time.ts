/** Pure time & earnings helpers. All rules here are covered by src/test/time-rules.test.ts. */

const pad = (n: number) => String(n).padStart(2, "0");

/** Real time: H:MM:SS */
export function formatHMS(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

/** Billing time: H:MM */
export function formatHM(totalSeconds: number) {
  const m = Math.max(0, Math.round(totalSeconds / 60));
  return `${Math.floor(m / 60)}:${pad(m % 60)}`;
}

/**
 * Billable rounding to half hours with 10-minute tolerance, applied to an aggregate:
 * remainder ≤ 10 min → round down, otherwise round up to the next 30 minutes.
 */
export function roundBillableSeconds(totalSeconds: number) {
  const block = 1800;
  const full = Math.floor(totalSeconds / block);
  const rest = totalSeconds - full * block;
  return (rest <= 600 ? full : full + 1) * block;
}

/** Parses "H:MM" (or "H") into seconds; returns null when invalid. */
export function parseHM(value: string): number | null {
  const m = value.trim().match(/^(\d{1,3})(?::([0-5]\d))?$/);
  if (!m) return null;
  return Number(m[1]) * 3600 + Number(m[2] ?? 0) * 60;
}

type Entry = { duration_seconds: number; rate: number | null; project_id: string; started_at: string };

/** Hourly earnings for a set of entries: sum(duration/3600 × rate). */
export function hourlyEarnings(entries: Pick<Entry, "duration_seconds" | "rate">[]) {
  return entries.reduce((sum, e) => sum + (e.duration_seconds / 3600) * (e.rate ?? 0), 0);
}

/**
 * Monthly billable seconds: group by project + rate (+ month), sum seconds, then round each aggregate.
 */
export function monthlyBillable(entries: Entry[], monthKey: (iso: string) => string) {
  const groups = new Map<string, { seconds: number; rate: number | null }>();
  for (const e of entries) {
    const k = `${monthKey(e.started_at)}|${e.project_id}|${e.rate ?? ""}`;
    const g = groups.get(k) ?? { seconds: 0, rate: e.rate };
    g.seconds += e.duration_seconds;
    groups.set(k, g);
  }
  let seconds = 0;
  let amount = 0;
  for (const g of groups.values()) {
    const r = roundBillableSeconds(g.seconds);
    seconds += r;
    amount += (r / 3600) * (g.rate ?? 0);
  }
  return { seconds, amount };
}

/** Whether saving a fixed amount should create a history row, and with what values. */
export function fixedHistoryRow(previous: number | null, next: number | null) {
  if (next == null) return null;
  if (previous != null && Number(previous) === Number(next)) return null;
  return { amount: next, previous_amount: previous, delta: next - (previous ?? 0) };
}

/** Builds started/ended from a manual entry form. Returns an error string or the times. */
export function buildManualEntry(input: { date: string; start: string; end: string; duration: string }):
  | { error: string }
  | { started_at: Date; ended_at: Date; duration_seconds: number } {
  const { date, start, end, duration } = input;
  if (!date) return { error: "Podaj datę" };
  const at = (hm: string) => new Date(`${date}T${hm.length === 5 ? `${hm}:00` : hm}`);
  if (start && end) {
    const s = at(start), e = at(end);
    if (!(e > s)) return { error: "Godzina zakończenia musi być późniejsza niż rozpoczęcia" };
    return { started_at: s, ended_at: e, duration_seconds: Math.round((e.getTime() - s.getTime()) / 1000) };
  }
  const secs = parseHM(duration);
  if (secs == null) return { error: "Podaj godziny lub czas trwania w formacie H:MM" };
  if (secs <= 0) return { error: "Czas musi być większy od zera" };
  const s = start ? at(start) : at("09:00");
  return { started_at: s, ended_at: new Date(s.getTime() + secs * 1000), duration_seconds: secs };
}
