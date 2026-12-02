import { useState, type ReactNode } from "react";
import { DatePicker, DateFieldTrigger } from "@/components/app/DatePicker";
import { PlannedChip, PlannedRangePicker, TaskPlanned } from "@/components/app/PlannedRange";
import { BudgetBar } from "@/components/app/BudgetBar";
import { EditHint, InlineEdit, EditableKV, ClickKV } from "@/components/app/inline";
import { TimeSegment } from "@/components/app/timer";
import { TaskDateFilter } from "@/components/app/TaskDateFilter";
import { ProjectPicker } from "@/components/app/ProjectPicker";
import { ClientPicker } from "@/components/app/ClientPicker";
import { BoardTaskCreate } from "@/components/app/BoardTaskCreate";
import { TaskStatusBadge } from "@/components/app/TaskStatusBadge";
import { TaskDeadline } from "@/components/app/TaskDeadline";
import { BackLink, Segmented, StatusBadge } from "@/components/app/ui";
import type { Client, ProjectWithClient } from "@/lib/data";
import type { DatePreset } from "@/lib/planned";

// Demo-only ids: edits on these match no rows, so nothing real changes.
const FAKE = "00000000-0000-0000-0000-000000000000";
const clients = [{ id: "c1", name: "Acme Sp. z o.o." }, { id: "c2", name: "Studio Nova" }] as unknown as Client[];
const projects = [
  { id: "p1", name: "Voucher", color: "violet", clients: { id: "c1", name: "Acme Sp. z o.o." } },
  { id: "p2", name: "Ulotki 2026", color: "orange", clients: { id: "c2", name: "Studio Nova" } },
] as unknown as ProjectWithClient[];

export function Item({ name, where, children }: { name: string; where: string; children: ReactNode }) {
  return (
    <div className="space-y-2 rounded-xl border border-dashed border-border/70 p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium">{name}</span>
        <code className="text-[11px] text-muted-foreground">{where}</code>
      </div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function LiveComponents() {
  const [d, setD] = useState("2026-11-30");
  const [range, setRange] = useState<{ start: string | null; end: string | null }>({ start: "2026-12-01", end: "2026-12-03" });
  const [txt, setTxt] = useState<string | number | null>("Ulotka A5 — kliknij, by edytować");
  const [seg, setSeg] = useState<"list" | "board">("list");
  const [min, setMin] = useState(25);
  const [pid, setPid] = useState("p1");
  const [cid, setCid] = useState("c1");
  const [preset, setPreset] = useState<DatePreset>("");
  const [day, setDay] = useState("");
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Item name="StatusBadge (statyczny)" where="ui.tsx">
        {["todo", "in_progress", "at_client", "done"].map((s) => <StatusBadge key={s} status={s} />)}
      </Item>
      <Item name="TaskStatusBadge (klikany)" where="TaskStatusBadge.tsx">
        <TaskStatusBadge task={{ id: FAKE, name: "Demo", status: "in_progress", completed_at: null }} />
        <TaskStatusBadge task={{ id: FAKE, name: "Demo", status: "at_client", completed_at: null }} />
      </Item>
      <Item name="Segmented" where="ui.tsx">
        <div className="w-full"><Segmented value={seg} onChange={setSeg} options={[{ value: "list", label: "Lista" }, { value: "board", label: "Kanban" }]} /></div>
      </Item>
      <Item name="BackLink" where="ui.tsx"><BackLink to="/praca/projekty" /></Item>
      <Item name="DateFieldTrigger (pusty / wypełniony / ładowanie)" where="DatePicker.tsx">
        <DateFieldTrigger empty className="w-44">Wybierz datę</DateFieldTrigger>
        <DateFieldTrigger className="w-44">30 lis 2026</DateFieldTrigger>
        <DateFieldTrigger busy className="w-44">Zapisywanie</DateFieldTrigger>
      </Item>
      <Item name="DatePicker" where="DatePicker.tsx"><div className="w-56"><DatePicker value={d} onChange={setD} /></div></Item>
      <Item name="PlannedRangePicker" where="PlannedRange.tsx"><div className="w-56"><PlannedRangePicker start={range.start} end={range.end} onChange={(v) => setRange(v as typeof range)} /></div></Item>
      <Item name="PlannedChip / TaskPlanned (kafelek)" where="PlannedRange.tsx">
        <PlannedChip start="2026-12-01" end="2026-12-03" />
        <TaskPlanned id={FAKE} name="Demo" start={null} end={null} />
      </Item>
      <Item name="TaskDeadline (kafelek / pole)" where="TaskDeadline.tsx">
        <TaskDeadline id={FAKE} name="Demo" deadline="2026-11-28" />
        <TaskDeadline id={FAKE} name="Demo" deadline={null} />
        <div className="w-48"><TaskDeadline id={FAKE} name="Demo" deadline="2026-12-05" field /></div>
      </Item>
      <Item name="TaskDateFilter" where="TaskDateFilter.tsx">
        <div className="w-56"><TaskDateFilter preset={preset} day={day} onPreset={setPreset} onDay={setDay} onClear={() => { setPreset(""); setDay(""); }} /></div>
      </Item>
      <Item name="ProjectPicker" where="ProjectPicker.tsx"><div className="w-64"><ProjectPicker projects={projects} value={pid} onChange={setPid} onCreate={() => {}} /></div></Item>
      <Item name="ClientPicker" where="ClientPicker.tsx"><div className="w-64"><ClientPicker clients={clients} value={cid} onChange={setCid} onCreate={() => {}} /></div></Item>
      <Item name="BudgetBar (ok / blisko / przekroczony / kompakt)" where="BudgetBar.tsx">
        <div className="w-full space-y-3">
          <BudgetBar amount={2000} seconds={3600 * 3} rate={150} />
          <BudgetBar amount={2000} seconds={3600 * 12} rate={150} />
          <BudgetBar amount={2000} seconds={3600 * 16} rate={150} />
          <BudgetBar amount={2000} seconds={3600 * 6} rate={150} compact />
        </div>
      </Item>
      <Item name="TimeSegment (edycja czasu)" where="timer.tsx">
        <span className="font-mono text-2xl tabular-nums">01:<TimeSegment value={min} max={59} label="Minuty" onSave={setMin} />:07</span>
      </Item>
      <Item name="InlineEdit + EditHint" where="inline.tsx">
        <span className="group inline-flex items-center gap-1.5">Podpowiedź edycji<EditHint /></span>
        <div className="w-full"><InlineEdit value={txt} onSave={setTxt} label="Nazwa" /></div>
      </Item>
      <Item name="EditableKV / ClickKV" where="inline.tsx">
        <div className="ios-group w-full">
          <EditableKV label="Stawka" value={150} kind="number" onSave={() => {}} />
          <ClickKV label="Klient" value="Acme Sp. z o.o." onClick={() => {}} />
        </div>
      </Item>
      <Item name="BoardTaskCreate (szybkie dodawanie)" where="BoardTaskCreate.tsx">
        <div className="w-72"><BoardTaskCreate status="todo" projects={projects.map((p) => ({ id: p.id, name: p.name, color: p.color, clientName: p.clients?.name ?? null }))} today="2026-11-26" onContinue={() => {}} onQuickCreate={() => {}} /></div>
      </Item>
    </div>
  );
}
