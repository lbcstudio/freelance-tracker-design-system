import { useState, type ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DatePicker, DateFieldTrigger } from "@/components/app/DatePicker";
import { PlannedChip, PlannedRangePicker } from "@/components/app/PlannedRange";
import { BudgetBar } from "@/components/app/BudgetBar";
import { EditHint, InlineEdit, EditableKV, ClickKV } from "@/components/app/inline";
import { TimeSegment } from "@/components/app/timer";
import { TaskDateFilter } from "@/components/app/TaskDateFilter";
import { ProjectPicker } from "@/components/app/ProjectPicker";
import { ClientPicker } from "@/components/app/ClientPicker";
import { BoardTaskCreate } from "@/components/app/BoardTaskCreate";
import { TaskStatusBadge } from "@/components/app/TaskStatusBadge";
import { TaskDeadline } from "@/components/app/TaskDeadline";
import { BackLink, Empty, KV, PageTitle, Row, SectionLabel, Segmented, StatusBadge } from "@/components/app/ui";
import type { Client, ProjectWithClient } from "@/lib/data";
import type { DatePreset } from "@/lib/planned";

// Demo-only data, copied from FreelanceTracker's ds-live.tsx. Writes go to a no-op client.
const FAKE = "00000000-0000-0000-0000-000000000000";
const clients = [{ id: "c1", name: "Acme Sp. z o.o." }, { id: "c2", name: "Studio Nova" }] as unknown as Client[];
const projects = [
  { id: "p1", name: "Voucher", color: "violet", clients: { id: "c1", name: "Acme Sp. z o.o." } },
  { id: "p2", name: "Ulotki 2026", color: "coral", clients: { id: "c2", name: "Studio Nova" } },
] as unknown as ProjectWithClient[];

function SegDemo() {
  const [v, setV] = useState<"list" | "board">("list");
  return <div className="w-72"><Segmented value={v} onChange={setV} options={[{ value: "list", label: "Lista" }, { value: "board", label: "Kanban" }]} /></div>;
}
function DateDemo() { const [d, setD] = useState("2026-11-30"); return <div className="w-56"><DatePicker value={d} onChange={setD} /></div>; }
function RangeDemo() {
  const [r, setR] = useState<{ start: string | null; end: string | null }>({ start: "2026-12-01", end: "2026-12-03" });
  return <div className="w-60"><PlannedRangePicker start={r.start} end={r.end} onChange={(v) => setR(v)} /></div>;
}
function FilterDemo() {
  const [preset, setPreset] = useState<DatePreset>("");
  const [day, setDay] = useState("");
  return <div className="w-56"><TaskDateFilter preset={preset} day={day} onPreset={setPreset} onDay={setDay} onClear={() => { setPreset(""); setDay(""); }} /></div>;
}
function ProjectDemo() { const [v, setV] = useState("p1"); return <div className="w-64"><ProjectPicker projects={projects} value={v} onChange={setV} onCreate={() => {}} /></div>; }
function ClientDemo() { const [v, setV] = useState("c1"); return <div className="w-64"><ClientPicker clients={clients} value={v} onChange={setV} onCreate={() => {}} /></div>; }
function TimeDemo() { const [m, setM] = useState(25); return <span className="font-mono text-2xl tabular-nums">01:<TimeSegment value={m} max={59} label="Minuty" onSave={setM} />:07</span>; }
function InlineDemo() {
  const [v, setV] = useState<string | number | null>("Ulotka A5 — kliknij, by edytować");
  return <div className="w-80 space-y-2"><span className="group inline-flex items-center gap-1.5">Podpowiedź edycji<EditHint /></span><InlineEdit value={v} onSave={setV} label="Nazwa" /></div>;
}
function SwitchDemo() { const [on, setOn] = useState(true); return <div className="flex items-center gap-2"><Switch id="sw" checked={on} onCheckedChange={setOn} /><Label htmlFor="sw">Powiadomienia</Label></div>; }
function CheckDemo() { const [on, setOn] = useState(true); return <div className="flex items-center gap-2"><Checkbox id="cb" checked={on} onCheckedChange={(v) => setOn(v === true)} /><Label htmlFor="cb">Fakturuj</Label></div>; }

export type Preview = { live: () => ReactNode; state?: (disabled: boolean) => ReactNode };

export const PREVIEWS: Record<string, Preview> = {
  Button: {
    live: () => <div className="flex flex-wrap gap-2"><Button>Zapisz</Button><Button variant="secondary">Anuluj</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="destructive"><Trash2 />Usuń</Button><Button size="icon" aria-label="Dodaj"><Plus /></Button></div>,
    state: (d) => <Button disabled={d}>Zapisz</Button>,
  },
  Input: { live: () => <Input className="w-64" placeholder="Nazwa projektu" />, state: (d) => <Input className="w-40" disabled={d} placeholder="Nazwa" /> },
  Switch: { live: () => <SwitchDemo />, state: (d) => <Switch checked disabled={d} /> },
  Checkbox: { live: () => <CheckDemo />, state: (d) => <Checkbox checked disabled={d} /> },
  Segmented: { live: () => <SegDemo />, state: () => <div className="w-48"><Segmented value="a" onChange={() => {}} options={[{ value: "a", label: "Lista" }, { value: "b", label: "Kanban" }]} /></div> },
  StatusBadge: { live: () => <div className="flex gap-2">{["todo", "in_progress", "at_client", "done"].map((s) => <StatusBadge key={s} status={s} />)}</div>, state: () => <StatusBadge status="in_progress" /> },
  TaskStatusBadge: {
    live: () => <div className="flex gap-2"><TaskStatusBadge task={{ id: FAKE, name: "Demo", status: "in_progress", completed_at: null }} /><TaskStatusBadge task={{ id: FAKE, name: "Demo", status: "at_client", completed_at: null }} /></div>,
    state: () => <TaskStatusBadge task={{ id: FAKE, name: "Demo", status: "todo", completed_at: null }} />,
  },
  DateFieldTrigger: {
    live: () => <div className="flex flex-wrap gap-2"><DateFieldTrigger empty className="w-44">Wybierz datę</DateFieldTrigger><DateFieldTrigger className="w-44">30 lis 2026</DateFieldTrigger><DateFieldTrigger busy className="w-44">Zapisywanie</DateFieldTrigger></div>,
    state: (d) => <DateFieldTrigger disabled={d} className="w-40">30 lis 2026</DateFieldTrigger>,
  },
  DatePicker: { live: () => <DateDemo />, state: (d) => <div className="w-40"><DatePicker value="2026-11-30" onChange={() => {}} disabled={d} /></div> },
  PlannedRangePicker: { live: () => <RangeDemo />, state: () => <div className="w-44"><PlannedRangePicker start="2026-12-01" end="2026-12-03" onChange={() => {}} /></div> },
  PlannedChip: { live: () => <PlannedChip start="2026-12-01" end="2026-12-03" /> },
  TaskDeadline: {
    live: () => <div className="flex flex-wrap items-center gap-3"><TaskDeadline id={FAKE} name="Demo" deadline="2026-11-28" /><TaskDeadline id={FAKE} name="Demo" deadline={null} /><div className="w-48"><TaskDeadline id={FAKE} name="Demo" deadline="2026-12-05" field /></div></div>,
    state: () => <TaskDeadline id={FAKE} name="Demo" deadline="2026-11-28" />,
  },
  TaskDateFilter: { live: () => <FilterDemo />, state: () => <div className="w-44"><TaskDateFilter preset="" day="" onPreset={() => {}} onDay={() => {}} onClear={() => {}} /></div> },
  ProjectPicker: { live: () => <ProjectDemo />, state: (d) => <div className="w-48"><ProjectPicker projects={projects} value="p1" onChange={() => {}} onCreate={() => {}} disabled={d} /></div> },
  ClientPicker: { live: () => <ClientDemo />, state: () => <div className="w-48"><ClientPicker clients={clients} value="c1" onChange={() => {}} onCreate={() => {}} /></div> },
  BudgetBar: {
    live: () => <div className="w-80 space-y-3"><BudgetBar amount={2000} seconds={3600 * 3} rate={150} /><BudgetBar amount={2000} seconds={3600 * 12} rate={150} /><BudgetBar amount={2000} seconds={3600 * 16} rate={150} /><BudgetBar amount={2000} seconds={3600 * 6} rate={150} compact /></div>,
  },
  TimeSegment: { live: () => <TimeDemo />, state: () => <span className="font-mono text-xl tabular-nums"><TimeSegment value={25} max={59} label="Minuty" onSave={() => {}} /></span> },
  InlineEdit: { live: () => <InlineDemo />, state: () => <div className="w-40"><InlineEdit value="Ulotka A5" onSave={() => {}} label="Nazwa" /></div> },
  EditableKV: { live: () => <div className="ios-group w-96"><EditableKV label="Stawka" value={150} kind="number" onSave={() => {}} /><ClickKV label="Klient" value="Acme Sp. z o.o." onClick={() => {}} /></div> },
  Row: { live: () => <div className="ios-group w-96"><Row chevron><div className="text-[15px]">Acme Sp. z o.o.</div></Row><KV label="Stawka" value="150 zł/h" /><KV label="Projekty" value="3" /></div>, state: () => <div className="ios-group w-44"><Row chevron><div className="text-sm">Wiersz</div></Row></div> },
  PageTitle: { live: () => <div className="w-full"><PageTitle title="Zadania" subtitle="12 otwartych" action={<Button size="sm"><Plus />Nowe</Button>} /><SectionLabel>Ten tydzień</SectionLabel></div> },
  Empty: { live: () => <div className="w-80"><Empty>Brak zadań na dziś</Empty></div> },
  BackLink: { live: () => <BackLink to="/praca/projekty" /> },
  BoardTaskCreate: {
    live: () => <div className="w-72"><BoardTaskCreate status="todo" projects={projects.map((p) => ({ id: p.id, name: p.name, color: p.color, clientName: p.clients?.name ?? null }))} today="2026-11-26" onContinue={() => {}} onQuickCreate={() => {}} /></div>,
  },
};
