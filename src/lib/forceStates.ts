// Mirrors :hover/:focus/:active CSS rules so a container with data-force="hover"
// renders its descendants as if that state were active (design-system preview only).
export const FORCE_STATES = ["hover", "focus-visible", "focus", "active"] as const;
export type ForceState = (typeof FORCE_STATES)[number];

const STYLE_ID = "ds-force-states";
const PSEUDO = /:(hover|focus-visible|focus-within|focus|active)\b(?![-\w])/g;

function rewrite(selector: string) {
  return selector.replace(PSEUDO, (_m, s: string) => {
    const st = s === "focus-within" ? "focus" : s;
    return `:where([data-force~="${st}"] *, [data-force~="${st}"])`;
  });
}

function walk(rules: CSSRuleList, parentSel: string | null, out: string[], wrap: (r: string) => string) {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule) {
      let sel = rule.selectorText;
      if (parentSel) sel = sel.includes("&") ? sel.replace(/&/g, `:is(${parentSel})`) : `:is(${parentSel}) ${sel}`;
      if (PSEUDO.test(sel)) {
        PSEUDO.lastIndex = 0;
        const body = Array.from(rule.style).map((p) => `${p}:${rule.style.getPropertyValue(p)}${rule.style.getPropertyPriority(p) ? " !important" : ""}`).join(";");
        if (body) out.push(wrap(`${rewrite(sel)}{${body}}`));
      }
      PSEUDO.lastIndex = 0;
      if (rule.cssRules?.length) walk(rule.cssRules, sel, out, wrap);
    } else if (rule instanceof CSSMediaRule) {
      // drop (hover:hover) gates so forced states also show on touch devices
      const cond = rule.conditionText;
      const w = /hover/.test(cond) ? wrap : (r: string) => wrap(`@media ${cond}{${r}}`);
      walk(rule.cssRules, parentSel, out, w);
    } else if ("cssRules" in rule && (rule as CSSGroupingRule).cssRules) {
      walk((rule as CSSGroupingRule).cssRules, parentSel, out, wrap);
    }
  }
}

export function installForcedStateStyles() {
  if (typeof document === "undefined") return;
  const out: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    if ((sheet.ownerNode as Element | null)?.id === STYLE_ID) continue;
    try { walk(sheet.cssRules, null, out, (r) => r); } catch { /* cross-origin */ }
  }
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) { el = document.createElement("style"); el.id = STYLE_ID; document.head.appendChild(el); }
  el.textContent = out.join("\n");
}
