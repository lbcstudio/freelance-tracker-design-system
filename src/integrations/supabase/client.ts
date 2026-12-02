// Showcase stub: components copied from FreelanceTracker call `supabase`, but the
// design-system showcase has no database. Every query resolves to empty data and
// every write is a no-op, so live previews render without touching real rows.
type Result = { data: null; error: null; count: null };
const result: Result = { data: null, error: null, count: null };

function chain(): unknown {
  const fn = () => undefined;
  return new Proxy(fn, {
    get(_t, prop) {
      if (prop === "then") return (resolve: (r: Result) => unknown) => resolve(result);
      return chain;
    },
    apply() {
      return chain();
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const supabase: any = chain();
