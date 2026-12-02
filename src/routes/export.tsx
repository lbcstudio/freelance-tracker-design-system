import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { zipSync, strToU8 } from "fflate";
import { Button } from "@/components/ui/button";
import { PageTitle, Segmented } from "@/components/app/ui";
import { CodeBlock, Panel, headMeta } from "@/components/showcase/bits";
import { exportableColors, generateTokensSwift, generateXcassets } from "@/lib/ds/export-swift";
import { toHex } from "@/lib/ds/color";

export const Route = createFileRoute("/export")({
  head: () => headMeta("Eksport iOS — FreelanceTracker Design System", "Generator Tokens.swift i Assets.xcassets z tokenów FreelanceTracker."),
  component: ExportPage,
});

function download(name: string, data: Blob) {
  const url = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ExportPage() {
  const swift = useMemo(() => generateTokensSwift(), []);
  const assets = useMemo(() => generateXcassets(), []);
  const colors = useMemo(() => exportableColors(), []);
  const [view, setView] = useState<"swift" | "assets">("swift");
  const sample = assets["Assets.xcassets/primary.colorset/Contents.json"] ?? "";

  return (
    <div className="space-y-8">
      <PageTitle title="Eksport iOS" subtitle={`Tokeny → Swift. ${colors.length} kolorów przeliczonych z OKLCH na sRGB.`} />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => download("Tokens.swift", new Blob([swift], { type: "text/x-swift" }))}><Download />Pobierz Tokens.swift</Button>
        <Button
          variant="secondary"
          onClick={() => {
            const files = Object.fromEntries(Object.entries(assets).map(([k, v]) => [k, strToU8(v)]));
            const zip = zipSync(files);
            download("Assets.xcassets.zip", new Blob([zip.slice().buffer], { type: "application/zip" }));
          }}
        >
          <Download />Pobierz Assets.xcassets (.zip)
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">Rozpakuj Assets.xcassets do projektu Xcode, dodaj Tokens.swift i font Manrope (Info.plist → Fonts provided by application). Snippety SwiftUI z kart komponentów używają <code className="font-mono">FT.Colors</code>, <code className="font-mono">FT.Radius</code> i <code className="font-mono">FT.Typography</code>.</p>

      <div className="max-w-sm"><Segmented value={view} onChange={setView} options={[{ value: "swift", label: "Tokens.swift" }, { value: "assets", label: "Assets.xcassets" }]} /></div>

      {view === "swift" ? (
        <Panel title="Tokens.swift"><CodeBlock code={swift} /></Panel>
      ) : (
        <>
          <Panel title={`Colorsety (${colors.length})`}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-xl border border-border p-2">
                  <span className="size-6 shrink-0 rounded-md border border-border" style={{ background: `var(--${c.name})` }} />
                  <div className="min-w-0"><div className="truncate font-mono text-[11px]">{c.name}</div><div className="font-mono text-[10px] text-muted-foreground">{toHex(c.rgba)}</div></div>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="primary.colorset/Contents.json"><CodeBlock code={sample} /></Panel>
        </>
      )}
    </div>
  );
}
