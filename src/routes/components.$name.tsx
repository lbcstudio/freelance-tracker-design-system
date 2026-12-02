import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, ChevronLeft, XCircle } from "lucide-react";
import { PageTitle, Segmented } from "@/components/app/ui";
import { CodeBlock, Panel, StateMatrix, headMeta } from "@/components/showcase/bits";
import { PREVIEWS } from "@/components/showcase/previews";
import { findComponent, GLOBAL_DONTS } from "@/lib/ds/components";

type Tab = "react" | "swiftui" | "source";

export const Route = createFileRoute("/components/$name")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } => {
    const t = search["tab"];
    return t === "swiftui" || t === "source" || t === "react" ? { tab: t } : {};
  },
  loader: ({ params }) => {
    const doc = findComponent(params.name);
    if (!doc) throw notFound();
    return { name: doc.name };
  },
  head: ({ loaderData }) =>
    loaderData
      ? headMeta(`${loaderData.name} — FreelanceTracker Design System`, `Podgląd, propsy, stany, DO/DON'T i SwiftUI dla ${loaderData.name}.`)
      : { meta: [{ title: "Komponent — FreelanceTracker Design System" }, { name: "robots", content: "noindex" }] },
  component: ComponentPage,
  notFoundComponent: () => (
    <div className="ios-group"><div className="px-5 py-4 text-muted-foreground">Nie ma takiego komponentu. <Link to="/components" search={{ q: "", cat: "" }} className="text-primary">Wróć do listy</Link></div></div>
  ),
  errorComponent: () => <div className="ios-group"><div className="px-5 py-4 text-destructive">Nie udało się wczytać komponentu.</div></div>,
});

const sources = import.meta.glob("/src/components/**/*.tsx", { query: "?raw", import: "default" });

function SourceView({ file }: { file: string }) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    const load = sources[`/${file}`];
    if (load) void load().then((c) => setCode(String(c)));
  }, [file]);
  return code === null ? <p className="text-sm text-muted-foreground">Wczytywanie…</p> : <CodeBlock code={code} />;
}

function ComponentPage() {
  const { name } = Route.useLoaderData();
  const { tab = "react" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const doc = findComponent(name)!;
  const preview = PREVIEWS[doc.name];

  return (
    <div className="space-y-8">
      <div>
        <Link to="/components" search={{ q: "", cat: "" }} className="-ml-1.5 mb-2 inline-flex items-center text-[17px] text-primary"><ChevronLeft className="size-6" />Komponenty</Link>
        <PageTitle title={doc.name} subtitle={`${doc.category} · ${doc.file}`} />
        <p className="-mt-4 max-w-3xl text-[15px] text-foreground/85">{doc.description}</p>
      </div>

      <div className="max-w-md">
        <Segmented<Tab>
          value={tab}
          onChange={(v) => void navigate({ search: { tab: v }, replace: true })}
          options={[{ value: "react", label: "React" }, { value: "swiftui", label: "SwiftUI" }, { value: "source", label: "Kod źródłowy" }]}
        />
      </div>

      {tab === "react" && (
        <>
          <Panel title="Import (TypeScript)"><CodeBlock code={`${doc.importStatement}\n\n${doc.signature}`} /></Panel>

          <section className="space-y-3">
            <h2 className="px-1 text-sm font-medium text-muted-foreground">Podgląd live</h2>
            <div className="rounded-[var(--radius)] border border-border bg-background p-8" style={{ backgroundImage: "radial-gradient(40rem 20rem at 0% 0%, oklch(0.3 0.08 170 / 18%), transparent 60%), radial-gradient(30rem 20rem at 100% 0%, oklch(0.35 0.14 300 / 14%), transparent 60%)" }}>
              <div className="flex min-h-24 flex-wrap items-center gap-4">{preview ? preview.live() : <span className="text-muted-foreground">Brak podglądu.</span>}</div>
            </div>
          </section>

          <Panel title="Propsy">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground"><tr><th className="py-2 pr-4 font-normal">Nazwa</th><th className="py-2 pr-4 font-normal">Typ</th><th className="py-2 pr-4 font-normal">Domyślnie</th><th className="py-2 font-normal">Opis</th></tr></thead>
                <tbody>
                  {doc.props.map((p) => (
                    <tr key={p.name} className="border-t border-separator align-top">
                      <td className="py-2.5 pr-4 font-mono text-xs text-primary">{p.name}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs">{p.type}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{p.default ?? "—"}</td>
                      <td className="py-2.5 text-muted-foreground">{p.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel title="Macierz stanów">
            <StateMatrix render={preview?.state ?? (() => preview?.live())} notes={doc.states} />
          </Panel>

          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="DO">
              <ul className="space-y-2.5">{doc.dos.map((d) => <li key={d} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />{d}</li>)}</ul>
            </Panel>
            <Panel title="DON'T">
              <ul className="space-y-2.5">{[...doc.donts, ...GLOBAL_DONTS].map((d) => <li key={d} className="flex gap-2 text-sm"><XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />{d}</li>)}</ul>
            </Panel>
          </div>

          <Panel title="Klasy i tokeny">
            <div className="flex flex-wrap gap-1.5">
              {doc.tokens.map((t) => <span key={t} className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px]">--{t}</span>)}
            </div>
            <ul className="mt-3 space-y-1 font-mono text-xs text-muted-foreground">{doc.classes.map((c) => <li key={c}>{c}</li>)}</ul>
          </Panel>
        </>
      )}

      {tab === "swiftui" && (
        <>
          <Panel title="Struktura View">
            <div className="font-mono text-[15px] text-primary">{doc.swiftui.view}</div>
            <p className="mt-1 text-sm text-muted-foreground">{doc.swiftui.structure}</p>
          </Panel>
          <Panel title="Mapowanie propsów React → SwiftUI">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground"><tr><th className="py-2 pr-4 font-normal">React</th><th className="py-2 pr-4 font-normal">SwiftUI</th><th className="py-2 pr-4 font-normal">Typ Swift</th><th className="py-2 pr-4 font-normal">Domyślnie</th><th className="py-2 font-normal">Uwagi</th></tr></thead>
                <tbody>
                  {doc.swiftui.props.map((p) => (
                    <tr key={p.react} className="border-t border-separator align-top">
                      <td className="py-2.5 pr-4 font-mono text-xs">{p.react}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-primary">{p.swift}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs">{p.type}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{p.default ?? "—"}</td>
                      <td className="py-2.5 text-muted-foreground">{p.note ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel title="Snippet do Xcode (wymaga Tokens.swift z zakładki Eksport iOS)"><CodeBlock code={doc.swiftui.snippet} label="Kopiuj Swift" /></Panel>
        </>
      )}

      {tab === "source" && <Panel title={doc.file}><SourceView file={doc.file} /></Panel>}
    </div>
  );
}
