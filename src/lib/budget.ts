/** Fixed-task budget: tracked time × hourly rate "eats" the fixed amount. */
export function fixedBudget(amount: number | null | undefined, seconds: number, rate: number | null | undefined) {
  const total = Number(amount ?? 0);
  const r = Number(rate ?? 0);
  const used = Math.round((seconds / 3600) * r * 100) / 100;
  const left = Math.round((total - used) * 100) / 100;
  const pct = total > 0 ? used / total : used > 0 ? 1 : 0;
  const leftPct = total > 0 ? Math.max(0, 1 - pct) : used > 0 ? 0 : 1;
  const overPct = total > 0 && used > total ? Math.round((used / total - 1) * 100) : 0;
  return { total, used, left, pct, leftPct, overPct, over: used > total, hasRate: r > 0 };
}
