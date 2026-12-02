import { addDays } from "@/lib/calendar";

/** Smart syntax for quick task entry: "Title #project @date". Pure, so the board and tests share it. */
export type QuickProject = { id: string; name: string; clientName?: string | null };
export type QuickRange = { start: string; end: string };

export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9]/g, "");

export function matchProjects<P extends QuickProject>(projects: P[], query: string): P[] {
  const q = normalize(query);
  if (!q) return projects;
  const score = (p: P) => {
    const n = normalize(p.name);
    if (n === q) return 0;
    if (n.startsWith(q)) return 1;
    if (n.includes(q)) return 2;
    if (p.clientName && normalize(p.clientName).includes(q)) return 3;
    return -1;
  };
  return projects.map((p) => [p, score(p)] as const).filter(([, s]) => s >= 0).sort((a, b) => a[1] - b[1]).map(([p]) => p);
}

const pad = (n: number) => String(n).padStart(2, "0");

function parseDay(token: string, today: string): string | null {
  const t = normalize(token);
  if (t === "dzis" || t === "dzisiaj" || t === "today") return today;
  if (t === "jutro" || t === "tomorrow") return addDays(today, 1);
  if (t === "pojutrze") return addDays(today, 2);
  const m = token.match(/^(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?$/);
  if (!m) return null;
  const d = Number(m[1]), mo = Number(m[2]);
  let y = m[3] ? Number(m[3]) : Number(today.slice(0, 4));
  if (y < 100) y += 2000;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const key = `${y}-${pad(mo)}-${pad(d)}`;
  const check = new Date(`${key}T12:00:00Z`);
  if (check.getUTCDate() !== d) return null;
  // Without a year, a day already passed means next year's occurrence.
  if (!m[3] && key < today) return `${y + 1}-${pad(mo)}-${pad(d)}`;
  return key;
}

/** "@jutro", "@28.11", "@28.11-30.11" → range; null when not a date. */
export function parseDateToken(token: string, today: string): QuickRange | null {
  const [a, b] = token.split("-");
  const start = a ? parseDay(a, today) : null;
  if (!start) return null;
  if (b === undefined) return { start, end: start };
  const end = parseDay(b, today);
  if (!end) return null;
  return end < start ? { start: end, end: start } : { start, end };
}

export type ParsedQuickTask = { name: string; projectId: string | null; range: QuickRange | null };

/** Strips recognised #project and @date tokens from the title; unknown tokens stay as text. */
export function parseQuickTask(text: string, projects: QuickProject[], today: string): ParsedQuickTask {
  let projectId: string | null = null;
  let range: QuickRange | null = null;
  const kept: string[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (word.length > 1 && word.startsWith("#")) {
      const hit = matchProjects(projects, word.slice(1))[0];
      if (hit) { projectId = hit.id; continue; }
    }
    if (word.length > 1 && word.startsWith("@")) {
      const r = parseDateToken(word.slice(1), today);
      if (r) { range = r; continue; }
    }
    kept.push(word);
  }
  return { name: kept.join(" "), projectId, range };
}

/** The #/@ token being typed at the end of the text, for live suggestions. */
export function activeToken(text: string): { kind: "#" | "@"; query: string } | null {
  const m = text.match(/(?:^|\s)([#@])(\S*)$/);
  return m ? { kind: m[1] as "#" | "@", query: m[2] ?? "" } : null;
}

export const replaceActiveToken = (text: string) => text.replace(/(?:^|\s)[#@]\S*$/, "").replace(/\s+$/, "");
