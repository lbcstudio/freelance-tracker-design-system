/**
 * Design System proposal: unified color scales + semantic token table.
 * Preview only — values here are NOT wired into the app's styles yet.
 */
type Scale = { key: string; name: string; hue: number; chroma: number; note: string };

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
type Step = (typeof STEPS)[number];
const L: Record<Step, number> = { 50: 0.97, 100: 0.93, 200: 0.88, 300: 0.85, 400: 0.82, 500: 0.74, 600: 0.62, 700: 0.48, 800: 0.34, 900: 0.22, 950: 0.15 };
// chroma tapers at the extremes so light/dark ends stay clean
const C: Record<Step, number> = { 50: 0.2, 100: 0.35, 200: 0.6, 300: 0.85, 400: 1, 500: 1, 600: 0.9, 700: 0.7, 800: 0.5, 900: 0.3, 950: 0.18 };

export const SCALES: Scale[] = [
  { key: "brand", name: "Brand (mint)", hue: 170, chroma: 0.16, note: "zastępuje primary, ring, timer-primary, success, project-mint" },
  { key: "red", name: "Red", hue: 18, chroma: 0.23, note: "zastępuje destructive, timer-stop, chart-4" },
  { key: "amber", name: "Amber", hue: 85, chroma: 0.16, note: "zastępuje warning, project-amber, chart-3" },
  { key: "blue", name: "Blue", hue: 260, chroma: 0.15, note: "project-blue, chart-2, informacje" },
  { key: "violet", name: "Violet", hue: 295, chroma: 0.16, note: "project-violet" },
  { key: "pink", name: "Pink", hue: 335, chroma: 0.17, note: "project-pink, chart-5" },
  { key: "coral", name: "Coral", hue: 30, chroma: 0.15, note: "project-coral" },
  { key: "cyan", name: "Cyan", hue: 215, chroma: 0.13, note: "project-cyan" },
  { key: "lime", name: "Lime", hue: 130, chroma: 0.17, note: "project-lime (jedyna zieleń poza brand)" },
];

const NEUTRAL_L: Record<Step, number> = { 50: 0.97, 100: 0.9, 200: 0.78, 300: 0.66, 400: 0.5, 500: 0.36, 600: 0.26, 700: 0.21, 800: 0.17, 900: 0.13, 950: 0.09 };

export function tone(scale: string, step: Step): string {
  if (scale === "neutral") return `oklch(${NEUTRAL_L[step]} ${step === 950 ? 0 : 0.006} 260)`;
  const s = SCALES.find((x) => x.key === scale)!;
  return `oklch(${L[step]} ${+(s.chroma * C[step]).toFixed(3)} ${s.hue})`;
}
const alpha = (a: number) => `oklch(1 0 0 / ${a}%)`;

/** Current greens in styles.css that read as identical. */
const CURRENT_GREENS = [
  { token: "--primary", v: "oklch(0.82 0.16 170)" },
  { token: "--ring", v: "oklch(0.82 0.16 170)" },
  { token: "--project-mint", v: "oklch(0.82 0.16 170)" },
  { token: "--timer-primary", v: "oklch(0.775 0.151 174)" },
  { token: "--success", v: "oklch(0.8 0.2 150)" },
  { token: "--chart-1", v: "oklch(0.82 0.16 170)" },
];

type Sem = { token: string; role: string; value: string; ref: string; use: string };
const GROUPS: { title: string; rows: Sem[] }[] = [
  { title: "Background", rows: [
    { token: "bg.canvas", role: "Tło aplikacji", value: tone("neutral", 950), ref: "neutral-950", use: "body, sidebar" },
    { token: "bg.surface", role: "Karta", value: tone("neutral", 900), ref: "neutral-900", use: "karty, kafelki" },
    { token: "bg.surface-raised", role: "Panel / popover", value: tone("neutral", 800), ref: "neutral-800", use: "Sheet, Dialog, menu" },
    { token: "bg.surface-hover", role: "Hover na powierzchni", value: tone("neutral", 700), ref: "neutral-700", use: "wiersze, ghost button" },
    { token: "bg.surface-active", role: "Wciśnięty / zaznaczony", value: tone("neutral", 600), ref: "neutral-600", use: "aktywny tab, selected" },
    { token: "bg.disabled", role: "Wyłączony", value: tone("neutral", 800), ref: "neutral-800 · 50% opacity", use: "disabled controls" },
  ]},
  { title: "Brand / akcja", rows: [
    { token: "brand.default", role: "Przycisk główny", value: tone("brand", 400), ref: "brand-400", use: "primary, timer start, ring" },
    { token: "brand.hover", role: "Hover", value: tone("brand", 300), ref: "brand-300", use: "" },
    { token: "brand.active", role: "Wciśnięty", value: tone("brand", 500), ref: "brand-500", use: "" },
    { token: "brand.subtle", role: "Tło tintu", value: `color-mix(in oklch, ${tone("brand", 400)} 14%, transparent)`, ref: "brand-400 · 14%", use: "badge, zaznaczenie" },
    { token: "brand.on", role: "Tekst na brand", value: tone("brand", 950), ref: "brand-950", use: "label na przycisku" },
  ]},
  { title: "Border", rows: [
    { token: "border.subtle", role: "Separator", value: alpha(7), ref: "white · 7%", use: "linie list" },
    { token: "border.default", role: "Ramka", value: alpha(10), ref: "white · 10%", use: "karty, inputy" },
    { token: "border.strong", role: "Hover ramki", value: alpha(18), ref: "white · 18%", use: "input hover, outline btn" },
    { token: "border.focus", role: "Focus ring", value: tone("brand", 400), ref: "brand-400", use: "focus-visible" },
    { token: "border.danger", role: "Błąd", value: tone("red", 500), ref: "red-500", use: "walidacja" },
  ]},
  { title: "Text", rows: [
    { token: "text.primary", role: "Główny", value: tone("neutral", 50), ref: "neutral-50", use: "treść" },
    { token: "text.secondary", role: "Drugorzędny", value: tone("neutral", 300), ref: "neutral-300", use: "opisy, etykiety" },
    { token: "text.disabled", role: "Wyłączony", value: tone("neutral", 400), ref: "neutral-400", use: "" },
    { token: "text.brand", role: "Link / akcent", value: tone("brand", 400), ref: "brand-400", use: "linki, kwoty" },
  ]},
  { title: "Status (feedback)", rows: [
    { token: "success.default", role: "Sukces", value: tone("brand", 400), ref: "brand-400", use: "= brand, bez osobnej zieleni" },
    { token: "danger.default", role: "Błąd / stop", value: tone("red", 500), ref: "red-500", use: "destructive, timer stop" },
    { token: "danger.hover", role: "Hover", value: tone("red", 400), ref: "red-400", use: "" },
    { token: "danger.subtle", role: "Tło", value: `color-mix(in oklch, ${tone("red", 500)} 14%, transparent)`, ref: "red-500 · 14%", use: "" },
    { token: "warning.default", role: "Ostrzeżenie", value: tone("amber", 300), ref: "amber-300", use: "deadline blisko, budżet" },
    { token: "warning.subtle", role: "Tło", value: `color-mix(in oklch, ${tone("amber", 300)} 14%, transparent)`, ref: "amber-300 · 14%", use: "" },
    { token: "info.default", role: "Informacja", value: tone("blue", 500), ref: "blue-500", use: "U klienta, info" },
  ]},
  { title: "Kolory projektów (każdy z 3 odcieni)", rows: SCALES.filter((s) => s.key !== "red").map((s) => ({
    token: `project.${s.key}`, role: "dot / tekst · tło · ramka", value: tone(s.key, 400), ref: `${s.key}-400 · ${s.key}-400/14% · ${s.key}-400/30%`, use: "tagi, bloki planu",
  })) },
];

function Sw({ c, className = "" }: { c: string; className?: string }) {
  return <span className={`block rounded-md border border-border ${className}`} style={{ background: c }} />;
}

export function ColorPalette() {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-2 text-sm font-medium">Problem: obecne zielenie</div>
        <p className="mb-3 text-xs text-muted-foreground">Sześć tokenów w 3 różnych wartościach, które w odbiorze są identyczne. Propozycja: jeden kolor <b>brand-400</b> dla wszystkich.</p>
        <div className="flex flex-wrap gap-3">
          {CURRENT_GREENS.map((g) => (
            <div key={g.token} className="w-32 space-y-1">
              <Sw c={g.v} className="h-10" />
              <div className="text-xs">{g.token}</div>
              <div className="font-mono text-[10px] text-muted-foreground">{g.v}</div>
            </div>
          ))}
          <div className="w-32 space-y-1">
            <Sw c={tone("brand", 400)} className="h-10 ring-2 ring-foreground/60" />
            <div className="text-xs font-medium">→ brand-400</div>
            <div className="font-mono text-[10px] text-muted-foreground">{tone("brand", 400)}</div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 text-sm font-medium">Skale odcieni (50–950)</div>
        <p className="mb-3 text-xs text-muted-foreground">Każdy kolor ma 11 odcieni o tej samej jasności na danym kroku — dzięki temu hover (o krok jaśniej), wciśnięty (o krok ciemniej) i tła tintu budujemy tak samo dla każdego koloru.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-1 text-xs">
            <thead><tr><th />{STEPS.map((s) => <th key={s} className="font-normal text-muted-foreground">{s}</th>)}</tr></thead>
            <tbody>
              {[{ key: "neutral", name: "Neutral", note: "tła, powierzchnie, tekst" }, ...SCALES].map((s) => (
                <tr key={s.key}>
                  <td className="pr-2 align-middle"><div className="font-medium">{s.name}</div><div className="max-w-44 text-[10px] text-muted-foreground">{s.note}</div></td>
                  {STEPS.map((st) => <td key={st} title={`${s.key}-${st}: ${tone(s.key, st)}`}><Sw c={tone(s.key, st)} className={`h-9 ${st === 400 && s.key !== "neutral" ? "ring-2 ring-foreground/50" : ""}`} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">Obwódka = odcień bazowy (400). Najedź na próbkę, by zobaczyć wartość oklch.</p>
      </div>

      <div>
        <div className="mb-2 text-sm font-medium">Tokeny semantyczne</div>
        <p className="mb-3 text-xs text-muted-foreground">Komponenty używają tylko tych nazw — nigdy bezpośrednio skal. Zmiana odcienia = zmiana w jednym miejscu.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="text-muted-foreground"><tr className="border-b border-border"><th className="py-2 font-normal">Próbka</th><th className="font-normal">Token</th><th className="font-normal">Rola</th><th className="font-normal">Źródło w skali</th><th className="font-normal">Gdzie</th></tr></thead>
            {GROUPS.map((g) => (
              <tbody key={g.title}>
                <tr><td colSpan={5} className="pb-1 pt-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{g.title}</td></tr>
                {g.rows.map((r) => (
                  <tr key={r.token} className="border-b border-border/50">
                    <td className="py-1.5 pr-3"><Sw c={r.value} className="h-6 w-12" /></td>
                    <td className="pr-3 font-mono">{r.token}</td>
                    <td className="pr-3">{r.role}</td>
                    <td className="pr-3 font-mono text-muted-foreground">{r.ref}</td>
                    <td className="text-muted-foreground">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>

      <div>
        <div className="mb-2 text-sm font-medium">Przykład: stany zbudowane ze skali</div>
        <div className="flex flex-wrap gap-6">
          {(["brand", "red", "amber", "blue"] as const).map((k) => (
            <div key={k} className="space-y-1.5">
              <div className="text-xs text-muted-foreground">{k}</div>
              <div className="flex gap-1.5">
                {([["Normalny", 400], ["Hover", 300], ["Wciśnięty", 500]] as const).map(([lbl, st]) => (
                  <span key={lbl} className="rounded-full px-3 py-1.5 text-xs font-medium" style={{ background: tone(k, st), color: tone(k, 950) }}>{lbl}</span>
                ))}
                <span className="rounded-full px-3 py-1.5 text-xs font-medium opacity-50" style={{ background: tone("neutral", 700), color: tone("neutral", 400) }}>Wyłączony</span>
                <span className="rounded-full border px-3 py-1.5 text-xs font-medium" style={{ background: `color-mix(in oklch, ${tone(k, 400)} 14%, transparent)`, borderColor: `color-mix(in oklch, ${tone(k, 400)} 30%, transparent)`, color: tone(k, 300) }}>Subtle</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
