import { COMPONENTS } from "./components";
import { PATTERNS } from "./patterns";
import type { ComponentDoc, PatternDoc } from "./types";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1);

function score(query: string, name: string, haystack: string[]): number {
  const q = words(query);
  if (q.length === 0) return 0;
  const n = norm(name);
  const hay = haystack.map(norm).join(" ");
  let s = norm(query).trim() === n ? 10 : 0;
  for (const w of q) {
    if (n.includes(w)) s += 4;
    else if (hay.includes(w)) s += 2;
    else if (w.length > 4 && hay.includes(w.slice(0, -2))) s += 1;
  }
  return s;
}

export function searchComponents(query: string): { doc: ComponentDoc; score: number }[] {
  return COMPONENTS.map((doc) => ({ doc, score: score(query, doc.name, [doc.category, doc.description, ...doc.tags]) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function searchPatterns(query: string): { doc: PatternDoc; score: number }[] {
  return PATTERNS.map((doc) => ({ doc, score: score(query, doc.name, [doc.description, ...doc.tags]) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export type PatternCheck = {
  exists: boolean;
  recommendation: string;
  components: { name: string; score: number; importStatement: string }[];
  patterns: { name: string; score: number; useComponents: string[]; classes: string }[];
};

/** Decides whether a described UI already exists. Threshold 4 = one name hit or two tag hits. */
export function checkPattern(description: string): PatternCheck {
  const components = searchComponents(description).slice(0, 5).map((r) => ({ name: r.doc.name, score: r.score, importStatement: r.doc.importStatement }));
  const patterns = searchPatterns(description).slice(0, 3).map((r) => ({ name: r.doc.name, score: r.score, useComponents: r.doc.useComponents, classes: r.doc.classes }));
  const best = [...components, ...patterns].sort((a, b) => b.score - a.score)[0];
  const exists = !!best && best.score >= 4;
  const recommendation = exists
    ? `Użyj istniejącego: ${best.name}. Nie twórz nowego komponentu.`
    : "Brak pasującego wzorca – możesz stworzyć nowy, używając wyłącznie tokenów (get_tokens) i istniejących prymitywów.";
  return { exists, recommendation, components, patterns };
}
