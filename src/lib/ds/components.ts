import type { ComponentDoc } from "./types";

// Rules that apply to every component; each doc adds its own on top.
export const GLOBAL_DONTS = [
  "Nie hardkoduj kolorów: text-white, bg-black, bg-gray-900, #hex czy rgb() – używaj tokenów (text-foreground, bg-background, bg-card…).",
  "Nie dodawaj nowych odcieni w komponentach – brakujący kolor dopisz jako token w styles.css.",
  "Nie zmieniaj fontu – cały interfejs to Manrope (font-sans), liczby i czas: font-mono tabular-nums.",
];

const ui = (file: string, names: string) => `import { ${names} } from "@/components/ui/${file}";`;
const app = (file: string, names: string) => `import { ${names} } from "@/components/app/${file}";`;

export const COMPONENTS: ComponentDoc[] = [
  {
    name: "Button",
    category: "Prymitywy UI",
    description: "Przycisk shadcn/ui w palecie neon. Warianty: default (mięta), secondary, outline, ghost, destructive, link.",
    tags: ["button", "przycisk", "akcja", "cta", "zapisz", "usuń", "ikona"],
    file: "src/components/ui/button.tsx",
    importStatement: ui("button", "Button"),
    signature: 'interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";\n  size?: "default" | "sm" | "lg" | "icon";\n  asChild?: boolean;\n}',
    props: [
      { name: "variant", type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"', default: '"default"', description: "Styl przycisku." },
      { name: "size", type: '"default" | "sm" | "lg" | "icon"', default: '"default"', description: "Wysokość i padding; icon = 36×36." },
      { name: "asChild", type: "boolean", default: "false", description: "Renderuje dziecko (np. Link) ze stylami przycisku." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza przycisk (opacity-50, brak kliknięć)." },
    ],
    classes: ["bg-primary text-primary-foreground hover:bg-primary/90", "focus-visible:ring-1 focus-visible:ring-ring", "disabled:opacity-50"],
    tokens: ["primary", "primary-foreground", "secondary", "destructive", "accent", "input", "ring"],
    states: { Normal: "Wypełnienie wariantu.", Hover: "Tło /90 lub bg-accent.", Active: "Jak hover (wciśnięcie).", Focus: "Pierścień ring 1px w kolorze primary.", Disabled: "opacity-50, pointer-events-none." },
    dos: ["Jedna akcja główna (default) na ekran, reszta secondary/ghost.", "Ikony jako dzieci lucide-react – rozmiar ustawia przycisk.", 'Przycisk z samą ikoną: size="icon" + aria-label.'],
    donts: ['Nie nadpisuj kolorów przez className="bg-green-500 text-white".', "Nie używaj destructive do akcji nieodwracalnych bez potwierdzenia (AlertDialog)."],
    swiftui: {
      view: "FTButton",
      structure: "struct FTButton: View – Button z ButtonStyle (FTButtonStyle) przełączanym enumem Variant.",
      props: [
        { react: "variant", swift: "variant", type: "FTButton.Variant", default: ".primary", note: ".primary/.secondary/.outline/.ghost/.destructive" },
        { react: "size", swift: "size", type: "FTButton.Size", default: ".regular" },
        { react: "children", swift: "title / label", type: "String / @ViewBuilder" },
        { react: "onClick", swift: "action", type: "() -> Void" },
        { react: "disabled", swift: ".disabled(_:)", type: "Bool", default: "false", note: "modyfikator widoku" },
      ],
      snippet: `import SwiftUI

struct FTButton: View {
    enum Variant { case primary, secondary, outline, ghost, destructive }
    enum Size { case small, regular, large }

    let title: String
    var systemImage: String? = nil
    var variant: Variant = .primary
    var size: Size = .regular
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Label { Text(title) } icon: { if let systemImage { Image(systemName: systemImage) } }
                .font(FT.Typography.caption.weight(.medium))
                .padding(.horizontal, size == .small ? 12 : size == .large ? 32 : 16)
                .frame(height: size == .small ? 32 : size == .large ? 40 : 36)
        }
        .buttonStyle(FTButtonStyle(variant: variant))
    }
}

struct FTButtonStyle: ButtonStyle {
    let variant: FTButton.Variant
    @Environment(\\.isEnabled) private var isEnabled

    func makeBody(configuration: Configuration) -> some View {
        let (bg, fg): (Color, Color) = switch variant {
        case .primary: (FT.Colors.primary, FT.Colors.primaryForeground)
        case .secondary: (FT.Colors.secondary, FT.Colors.secondaryForeground)
        case .outline, .ghost: (configuration.isPressed ? FT.Colors.accent : .clear, FT.Colors.foreground)
        case .destructive: (FT.Colors.destructive, FT.Colors.destructiveForeground)
        }
        configuration.label
            .foregroundStyle(fg)
            .background(bg.opacity(configuration.isPressed ? 0.9 : 1))
            .overlay(RoundedRectangle(cornerRadius: FT.Radius.md).stroke(variant == .outline ? FT.Colors.input : .clear))
            .clipShape(RoundedRectangle(cornerRadius: FT.Radius.md, style: .continuous))
            .opacity(isEnabled ? 1 : 0.5)
    }
}

#Preview {
    VStack { FTButton(title: "Zapisz") {}; FTButton(title: "Usuń", systemImage: "trash", variant: .destructive) {} }
        .padding().background(FT.Colors.background)
}`,
    },
  },
  {
    name: "Input",
    category: "Formularze i daty",
    description: "Pole tekstowe shadcn/ui z obramowaniem border-input i pierścieniem focusu primary.",
    tags: ["input", "pole", "tekst", "formularz", "textfield"],
    file: "src/components/ui/input.tsx",
    importStatement: ui("input", "Input"),
    signature: "const Input: React.ForwardRefExoticComponent<React.InputHTMLAttributes<HTMLInputElement>>",
    props: [
      { name: "type", type: "string", default: '"text"', description: "Typ pola HTML." },
      { name: "placeholder", type: "string", description: "Podpowiedź w pustym polu (text-muted-foreground)." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza pole." },
    ],
    classes: ["border-input bg-transparent", "focus-visible:ring-1 focus-visible:ring-ring", "placeholder:text-muted-foreground"],
    tokens: ["input", "ring", "muted-foreground"],
    states: { Normal: "Przezroczyste tło, hairline border-input.", Hover: "Bez zmian.", Active: "Bez zmian.", Focus: "Ring primary.", Disabled: "opacity-50, cursor-not-allowed." },
    dos: ["Zawsze z <Label htmlFor> lub aria-label.", "Do edycji w miejscu używaj InlineEdit zamiast Input."],
    donts: ["Nie ustawiaj bg-white / bg-zinc-800 – pole dziedziczy tło karty."],
    swiftui: {
      view: "FTTextField",
      structure: "struct FTTextField: View – TextField z @Binding text i obramowaniem RoundedRectangle.",
      props: [
        { react: "value / onChange", swift: "text", type: "Binding<String>" },
        { react: "placeholder", swift: "placeholder", type: "String", default: '""' },
        { react: "disabled", swift: ".disabled(_:)", type: "Bool", default: "false" },
      ],
      snippet: `import SwiftUI

struct FTTextField: View {
    let placeholder: String
    @Binding var text: String
    @FocusState private var focused: Bool

    var body: some View {
        TextField(placeholder, text: $text)
            .font(FT.Typography.caption)
            .foregroundStyle(FT.Colors.foreground)
            .padding(.horizontal, 12).frame(height: 36)
            .focused($focused)
            .overlay(RoundedRectangle(cornerRadius: FT.Radius.md).stroke(focused ? FT.Colors.ring : FT.Colors.input, lineWidth: 1))
    }
}`,
    },
  },
  {
    name: "Switch",
    category: "Formularze i daty",
    description: "Przełącznik on/off (Radix) – zaznaczony w kolorze primary.",
    tags: ["switch", "toggle", "przełącznik", "ustawienia"],
    file: "src/components/ui/switch.tsx",
    importStatement: ui("switch", "Switch"),
    signature: "const Switch: React.ForwardRefExoticComponent<SwitchPrimitives.SwitchProps>",
    props: [
      { name: "checked", type: "boolean", description: "Stan kontrolowany." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Zmiana stanu." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza przełącznik." },
    ],
    classes: ["data-[state=checked]:bg-primary", "data-[state=unchecked]:bg-input"],
    tokens: ["primary", "input", "ring"],
    states: { Normal: "Tor bg-input / bg-primary.", Focus: "Ring.", Disabled: "opacity-50." },
    dos: ["W wierszu ustawień: <Row> z etykietą po lewej i Switch po prawej."],
    donts: ["Nie używaj Switch do akcji jednorazowych – to Button."],
    swiftui: {
      view: "Toggle + FTToggleStyle",
      structure: "Toggle z .tint(FT.Colors.primary).",
      props: [
        { react: "checked / onCheckedChange", swift: "isOn", type: "Binding<Bool>" },
        { react: "disabled", swift: ".disabled(_:)", type: "Bool" },
      ],
      snippet: `Toggle("Powiadomienia", isOn: $enabled)
    .tint(FT.Colors.primary)
    .font(FT.Typography.body)
    .foregroundStyle(FT.Colors.foreground)`,
    },
  },
  {
    name: "Checkbox",
    category: "Formularze i daty",
    description: "Pole wyboru (Radix) z zaznaczeniem bg-primary.",
    tags: ["checkbox", "zaznacz", "wybór"],
    file: "src/components/ui/checkbox.tsx",
    importStatement: ui("checkbox", "Checkbox"),
    signature: "const Checkbox: React.ForwardRefExoticComponent<CheckboxPrimitive.CheckboxProps>",
    props: [
      { name: "checked", type: 'boolean | "indeterminate"', description: "Stan." },
      { name: "onCheckedChange", type: "(checked: boolean | 'indeterminate') => void", description: "Zmiana stanu." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza pole." },
    ],
    classes: ["border-primary data-[state=checked]:bg-primary"],
    tokens: ["primary", "primary-foreground", "ring"],
    states: { Normal: "Obramowanie primary.", Focus: "Ring.", Disabled: "opacity-50." },
    dos: ["Łącz z <Label>."],
    donts: ["Do ukończenia zadania nie używaj Checkbox – istnieje wzorzec 'Kółka ukończenia'."],
    swiftui: {
      view: "FTCheckbox",
      structure: "Toggle z własnym ToggleStyle rysującym kwadrat z checkmark.",
      props: [{ react: "checked / onCheckedChange", swift: "isOn", type: "Binding<Bool>" }],
      snippet: `struct FTCheckboxStyle: ToggleStyle {
    func makeBody(configuration: Configuration) -> some View {
        Button { configuration.isOn.toggle() } label: {
            HStack(spacing: 8) {
                RoundedRectangle(cornerRadius: 4)
                    .fill(configuration.isOn ? FT.Colors.primary : .clear)
                    .overlay(RoundedRectangle(cornerRadius: 4).stroke(FT.Colors.primary))
                    .overlay(Image(systemName: "checkmark").font(.system(size: 10, weight: .bold)).foregroundStyle(FT.Colors.primaryForeground).opacity(configuration.isOn ? 1 : 0))
                    .frame(width: 16, height: 16)
                configuration.label
            }
        }.buttonStyle(.plain)
    }
}`,
    },
  },
  {
    name: "Segmented",
    category: "Nawigacja i przełączniki",
    description: "Przełącznik pigułek (lista/kanban, filtry). Aktywna opcja: bg-secondary + shadow-glow.",
    tags: ["segmented", "tabs", "przełącznik", "filtr", "widok", "pigułki", "lista kanban"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "Segmented"),
    signature: "function Segmented<T extends string>(props: {\n  value: T;\n  onChange: (v: T) => void;\n  options: { value: T; label: string }[];\n}): JSX.Element",
    props: [
      { name: "value", type: "T extends string", description: "Aktywna opcja." },
      { name: "onChange", type: "(v: T) => void", description: "Wybór opcji." },
      { name: "options", type: "{ value: T; label: string }[]", description: "Lista opcji (flex-1 – równe szerokości)." },
    ],
    classes: ["rounded-full border px-4 py-2 text-[13px] font-medium", "aktywny: border-primary/60 bg-secondary text-foreground shadow-glow", "nieaktywny: border-border text-muted-foreground hover:text-foreground"],
    tokens: ["primary", "secondary", "border", "muted-foreground", "foreground"],
    states: { Normal: "Pigułka z hairline border.", Hover: "Tekst → foreground.", Active: "Wybrana: poświata shadow-glow.", Focus: "Domyślny outline przeglądarki.", Disabled: "Brak – nie wyłączaj opcji, ukryj ją." },
    dos: ["2–4 opcje. Przy większej liczbie użyj Select.", "Trzymaj wybrany widok w URL (search params)."],
    donts: ["Nie twórz własnych przełączników z rounded-full – użyj Segmented.", "Nie używaj Tabs z shadcn dla przełącznika widoku – wygląd odbiega od aplikacji."],
    swiftui: {
      view: "FTSegmented<Value: Hashable>",
      structure: "struct FTSegmented: View – HStack przycisków-kapsuł z @Binding selection.",
      props: [
        { react: "value / onChange", swift: "selection", type: "Binding<Value>" },
        { react: "options", swift: "options", type: "[(value: Value, label: String)]" },
      ],
      snippet: `import SwiftUI

struct FTSegmented<Value: Hashable>: View {
    @Binding var selection: Value
    let options: [(value: Value, label: String)]

    var body: some View {
        HStack(spacing: 6) {
            ForEach(options, id: \\.value) { option in
                let active = option.value == selection
                Button { selection = option.value } label: {
                    Text(option.label)
                        .font(.custom(FT.Typography.family, size: 13).weight(.medium))
                        .frame(maxWidth: .infinity).padding(.vertical, 8)
                        .foregroundStyle(active ? FT.Colors.foreground : FT.Colors.mutedForeground)
                        .background(active ? FT.Colors.secondary : .clear, in: Capsule())
                        .overlay(Capsule().stroke(active ? FT.Colors.primary.opacity(0.6) : FT.Colors.border))
                        .shadow(color: active ? FT.Colors.primary.opacity(0.6) : .clear, radius: 12)
                }
                .buttonStyle(.plain)
            }
        }
    }
}`,
    },
  },
  {
    name: "StatusBadge",
    category: "Status",
    description: "Statyczna etykieta statusu zadania: todo (muted), in_progress (primary), at_client (warning), done (success).",
    tags: ["status", "badge", "etykieta", "pigułka", "zadanie", "done", "todo"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "StatusBadge"),
    signature: "function StatusBadge(props: { status: string }): JSX.Element",
    props: [{ name: "status", type: '"todo" | "in_progress" | "at_client" | "done" | string', description: "Klucz statusu; etykieta z TASK_STATUSES." }],
    classes: ["inline-flex h-5 rounded-full px-2 text-[11px] font-medium", "bg-success/15 text-success", "bg-primary/15 text-primary", "bg-warning/15 text-warning", "bg-muted text-muted-foreground"],
    tokens: ["success", "primary", "warning", "muted", "muted-foreground"],
    states: { Normal: "Tło tonu /15 + tekst w tonie.", Hover: "Brak (element nieinteraktywny).", Disabled: "Nie dotyczy." },
    dos: ["Do zmiany statusu użyj TaskStatusBadge (klikany).", "Kolor zawsze z mapy statusów – nie twórz nowych tonów."],
    donts: ["Nie używaj Badge z shadcn dla statusu zadania.", "Nie pisz ręcznie bg-green-500/20 text-green-400."],
    swiftui: {
      view: "FTStatusBadge",
      structure: "struct FTStatusBadge: View – Text w Capsule z kolorem z enum TaskStatus.",
      props: [{ react: "status", swift: "status", type: "TaskStatus", note: "enum: .todo, .inProgress, .atClient, .done" }],
      snippet: `import SwiftUI

enum TaskStatus: String { case todo, inProgress = "in_progress", atClient = "at_client", done
    var label: String { switch self { case .todo: "Do zrobienia"; case .inProgress: "W trakcie"; case .atClient: "U klienta"; case .done: "Gotowe" } }
    var tone: Color { switch self { case .todo: FT.Colors.mutedForeground; case .inProgress: FT.Colors.primary; case .atClient: FT.Colors.warning; case .done: FT.Colors.success } }
}

struct FTStatusBadge: View {
    let status: TaskStatus
    var body: some View {
        Text(status.label)
            .font(FT.Typography.label)
            .padding(.horizontal, 8).frame(height: 20)
            .foregroundStyle(status.tone)
            .background(status == .todo ? FT.Colors.muted : status.tone.opacity(0.15), in: Capsule())
    }
}`,
    },
  },
  {
    name: "TaskStatusBadge",
    category: "Status",
    description: "Klikalny StatusBadge z menu zmiany statusu (DropdownMenu + RadioGroup).",
    tags: ["status", "zmiana statusu", "dropdown", "menu", "zadanie"],
    file: "src/components/app/TaskStatusBadge.tsx",
    importStatement: app("TaskStatusBadge", "TaskStatusBadge"),
    signature: "function TaskStatusBadge(props: { task: { id: string; name: string; status: TaskStatus; completed_at: string | null } }): JSX.Element",
    props: [{ name: "task", type: "{ id; name; status; completed_at }", description: "Zadanie; zapis statusu przez mutację Supabase." }],
    classes: ["StatusBadge w Button variant=ghost", "DropdownMenuRadioGroup"],
    tokens: ["popover", "accent", "primary"],
    states: { Normal: "Jak StatusBadge.", Hover: "Tło ghost accent.", Focus: "Ring.", Active: "Otwarte menu.", Disabled: "Spinner Loader2 w trakcie zapisu." },
    dos: ["Używaj w kartach i wierszach zadań zamiast własnego selecta."],
    donts: ["Nie duplikuj logiki zmiany statusu w widoku."],
    swiftui: {
      view: "FTTaskStatusMenu",
      structure: "Menu z Picker(.inline) opakowujące FTStatusBadge.",
      props: [{ react: "task", swift: "status", type: "Binding<TaskStatus>" }],
      snippet: `struct FTTaskStatusMenu: View {
    @Binding var status: TaskStatus
    var body: some View {
        Menu {
            Picker("Status", selection: $status) {
                ForEach([TaskStatus.todo, .inProgress, .atClient, .done], id: \\.self) { Text($0.label).tag($0) }
            }.pickerStyle(.inline)
        } label: { FTStatusBadge(status: status) }
    }
}`,
    },
  },
  {
    name: "DateFieldTrigger",
    category: "Formularze i daty",
    description: "Przycisk-pole otwierający kalendarz. Stany: pusty (muted), wypełniony, busy (spinner).",
    tags: ["data", "date", "pole daty", "kalendarz", "trigger", "termin"],
    file: "src/components/app/DatePicker.tsx",
    importStatement: app("DatePicker", "DateFieldTrigger, datePopoverClassName"),
    signature: "const DateFieldTrigger: React.ForwardRefExoticComponent<ButtonProps & { empty?: boolean; busy?: boolean }>",
    props: [
      { name: "empty", type: "boolean", default: "false", description: "Pokazuje placeholder w muted-foreground." },
      { name: "busy", type: "boolean", default: "false", description: "Spinner zamiast ikony kalendarza (zapis)." },
      { name: "...ButtonProps", type: "ButtonProps", description: "Wszystkie propsy Button (variant=outline)." },
    ],
    classes: ["Button variant=outline justify-start font-normal", "CalendarDays size-4"],
    tokens: ["input", "accent", "muted-foreground"],
    states: { Normal: "Outline z ikoną.", Hover: "bg-accent.", Focus: "Ring.", Active: "Popover otwarty.", Disabled: "opacity-50." },
    dos: ["Popover z kalendarzem: PopoverContent className={datePopoverClassName}.", "Do pojedynczej daty użyj gotowego DatePicker."],
    donts: ["Nie używaj <input type=date> – wygląd i lokalizacja pl odbiegają."],
    swiftui: {
      view: "FTDateField",
      structure: "Button otwierający .popover z DatePicker(.graphical).",
      props: [
        { react: "empty", swift: "date == nil", type: "Date?" },
        { react: "busy", swift: "isBusy", type: "Bool", default: "false" },
      ],
      snippet: `struct FTDateField: View {
    @Binding var date: Date?
    var isBusy = false
    @State private var open = false
    var body: some View {
        Button { open = true } label: {
            HStack(spacing: 8) {
                if isBusy { ProgressView().controlSize(.small) } else { Image(systemName: "calendar") }
                Text(date.map { $0.formatted(.dateTime.day().month(.abbreviated).year().locale(Locale(identifier: "pl_PL"))) } ?? "Wybierz datę")
                    .foregroundStyle(date == nil ? FT.Colors.mutedForeground : FT.Colors.foreground)
                Spacer()
            }
            .font(FT.Typography.caption).padding(.horizontal, 12).frame(height: 36)
            .overlay(RoundedRectangle(cornerRadius: FT.Radius.md).stroke(FT.Colors.input))
        }
        .buttonStyle(.plain)
        .popover(isPresented: $open) {
            DatePicker("", selection: Binding(get: { date ?? .now }, set: { date = $0; open = false }), displayedComponents: .date)
                .datePickerStyle(.graphical).tint(FT.Colors.primary).padding()
        }
    }
}`,
    },
  },
  {
    name: "DatePicker",
    category: "Formularze i daty",
    description: "Kompletny wybór daty: DateFieldTrigger + Popover + Calendar (locale pl). Wartość jako 'yyyy-MM-dd'.",
    tags: ["data", "date", "kalendarz", "picker", "wybór daty"],
    file: "src/components/app/DatePicker.tsx",
    importStatement: app("DatePicker", "DatePicker"),
    signature: 'function DatePicker(props: {\n  value: string;\n  onChange: (v: string) => void;\n  id?: string;\n  className?: string;\n  placeholder?: string;\n  disabled?: boolean;\n  required?: boolean;\n  "aria-label"?: string;\n}): JSX.Element',
    props: [
      { name: "value", type: "string", description: "Data 'yyyy-MM-dd' lub ''." },
      { name: "onChange", type: "(v: string) => void", description: "Wybrana data." },
      { name: "placeholder", type: "string", default: "t.datePicker.choose", description: "Tekst pustego pola." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza pole." },
      { name: "required", type: "boolean", default: "false", description: "Brak opcji wyczyszczenia." },
    ],
    classes: ["DateFieldTrigger", "datePopoverClassName"],
    tokens: ["popover", "primary", "input"],
    states: { Normal: "Pole outline.", Hover: "bg-accent.", Focus: "Ring.", Active: "Kalendarz otwarty.", Disabled: "opacity-50." },
    dos: ["Przechowuj daty jako 'yyyy-MM-dd' (todayKey())."],
    donts: ["Nie formatuj daty ręcznie – użyj formatDate z @/lib/format."],
    swiftui: {
      view: "FTDateField",
      structure: "Ten sam widok co DateFieldTrigger – SwiftUI łączy trigger i kalendarz.",
      props: [
        { react: "value / onChange", swift: "date", type: "Binding<Date?>" },
        { react: "disabled", swift: ".disabled(_:)", type: "Bool" },
      ],
      snippet: `FTDateField(date: $deadline)
    .disabled(isLocked)`,
    },
  },
  {
    name: "PlannedRangePicker",
    category: "Formularze i daty",
    description: "Wybór zakresu planowanych dni zadania (start–koniec) w jednym kalendarzu.",
    tags: ["zakres", "range", "plan", "daty", "kalendarz", "planowanie"],
    file: "src/components/app/PlannedRange.tsx",
    importStatement: app("PlannedRange", "PlannedRangePicker, PlannedChip, TaskPlanned"),
    signature: "function PlannedRangePicker(props: {\n  start: string | null;\n  end: string | null;\n  onChange: (v: { start: string | null; end: string | null }) => void;\n  className?: string;\n  id?: string;\n}): JSX.Element",
    props: [
      { name: "start", type: "string | null", description: "Początek 'yyyy-MM-dd'." },
      { name: "end", type: "string | null", description: "Koniec 'yyyy-MM-dd'." },
      { name: "onChange", type: "(v) => void", description: "Nowy zakres." },
    ],
    classes: ["DateFieldTrigger", "Calendar mode=range"],
    tokens: ["primary", "popover", "input"],
    states: { Normal: "Pole outline z CalendarRange.", Hover: "bg-accent.", Focus: "Ring.", Active: "Kalendarz otwarty.", Disabled: "opacity-50." },
    dos: ["W kafelkach pokazuj PlannedChip, w formularzu PlannedRangePicker."],
    donts: ["Nie zestawiaj dwóch osobnych DatePickerów dla start/koniec."],
    swiftui: {
      view: "FTPlannedRange",
      structure: "Dwa DatePickery w jednym popoverze (SwiftUI nie ma natywnego zakresu).",
      props: [
        { react: "start", swift: "start", type: "Binding<Date?>" },
        { react: "end", swift: "end", type: "Binding<Date?>" },
      ],
      snippet: `struct FTPlannedRange: View {
    @Binding var start: Date?
    @Binding var end: Date?
    @State private var open = false
    var body: some View {
        Button { open = true } label: {
            Label(start.map { s in "\\(s.formatted(.dateTime.day().month(.abbreviated)))\\(end.map { " – " + $0.formatted(.dateTime.day().month(.abbreviated)) } ?? "")" } ?? "Zaplanuj", systemImage: "calendar.badge.clock")
                .font(FT.Typography.caption).foregroundStyle(start == nil ? FT.Colors.mutedForeground : FT.Colors.foreground)
                .padding(.horizontal, 12).frame(height: 36)
                .overlay(RoundedRectangle(cornerRadius: FT.Radius.md).stroke(FT.Colors.input))
        }.buttonStyle(.plain)
        .popover(isPresented: $open) {
            Form {
                DatePicker("Od", selection: Binding(get: { start ?? .now }, set: { start = $0 }), displayedComponents: .date)
                DatePicker("Do", selection: Binding(get: { end ?? start ?? .now }, set: { end = $0 }), in: (start ?? .distantPast)..., displayedComponents: .date)
            }.tint(FT.Colors.primary)
        }
    }
}`,
    },
  },
  {
    name: "PlannedChip",
    category: "Status",
    description: "Mała pigułka z zakresem planu (CalendarRange) do kart zadań.",
    tags: ["chip", "plan", "zakres", "tag", "karta zadania"],
    file: "src/components/app/PlannedRange.tsx",
    importStatement: app("PlannedRange", "PlannedChip"),
    signature: "function PlannedChip(props: { start: string; end: string | null; className?: string }): JSX.Element",
    props: [
      { name: "start", type: "string", description: "Początek." },
      { name: "end", type: "string | null", description: "Koniec (null = jeden dzień)." },
      { name: "className", type: "string", description: "Dodatkowe klasy układu." },
    ],
    classes: ["inline-flex rounded-full text-xs text-muted-foreground"],
    tokens: ["muted-foreground", "border"],
    states: { Normal: "Statyczna pigułka." },
    dos: ["Edytowalna wersja na kafelku: TaskPlanned."],
    donts: ["Nie twórz własnych chipów dat."],
    swiftui: {
      view: "FTPlannedChip",
      structure: "Label w Capsule.",
      props: [{ react: "start / end", swift: "range", type: "ClosedRange<Date>" }],
      snippet: `struct FTPlannedChip: View {
    let range: ClosedRange<Date>
    var body: some View {
        Label("\\(range.lowerBound.formatted(.dateTime.day().month(.abbreviated))) – \\(range.upperBound.formatted(.dateTime.day().month(.abbreviated)))", systemImage: "calendar")
            .font(.custom(FT.Typography.family, size: 12))
            .foregroundStyle(FT.Colors.mutedForeground)
            .padding(.horizontal, 8).frame(height: 24)
            .overlay(Capsule().stroke(FT.Colors.border))
    }
}`,
    },
  },
  {
    name: "TaskDeadline",
    category: "Status",
    description: "Termin zadania: kafelek (czerwony gdy pilny) lub pole formularza (field). Zapis przez Supabase.",
    tags: ["deadline", "termin", "data", "pilne", "zadanie"],
    file: "src/components/app/TaskDeadline.tsx",
    importStatement: app("TaskDeadline", "TaskDeadline"),
    signature: "function TaskDeadline(props: { id: string; name: string; deadline: string | null; done?: boolean; field?: boolean }): JSX.Element",
    props: [
      { name: "id", type: "string", description: "Id zadania." },
      { name: "name", type: "string", description: "Nazwa (do komunikatów)." },
      { name: "deadline", type: "string | null", description: "Termin 'yyyy-MM-dd'." },
      { name: "done", type: "boolean", default: "false", description: "Ukończone – bez wyróżnienia pilności." },
      { name: "field", type: "boolean", default: "false", description: "Wariant pola formularza." },
    ],
    classes: ["text-destructive (pilny)", "DateFieldTrigger (field)"],
    tokens: ["destructive", "muted-foreground"],
    states: { Normal: "Data w muted-foreground.", Hover: "Ikona Pencil.", Active: "Popover kalendarza.", Disabled: "Spinner podczas zapisu." },
    dos: ["Pilność licz przez deadlineUrgent() z @/lib/planned."],
    donts: ["Nie koloruj terminów text-red-500 – destructive."],
    swiftui: {
      view: "FTDeadline",
      structure: "Label z kolorem zależnym od pilności.",
      props: [
        { react: "deadline", swift: "deadline", type: "Date?" },
        { react: "done", swift: "isDone", type: "Bool", default: "false" },
      ],
      snippet: `struct FTDeadline: View {
    let deadline: Date?
    var isDone = false
    private var urgent: Bool { guard let deadline, !isDone else { return false }; return deadline < Calendar.current.date(byAdding: .day, value: 2, to: .now)! }
    var body: some View {
        Label(deadline?.formatted(.dateTime.day().month(.abbreviated)) ?? "Brak terminu", systemImage: "calendar")
            .font(.custom(FT.Typography.family, size: 12))
            .foregroundStyle(urgent ? FT.Colors.destructive : FT.Colors.mutedForeground)
    }
}`,
    },
  },
  {
    name: "TaskDateFilter",
    category: "Nawigacja i przełączniki",
    description: "Filtr zadań po dacie: presety (dziś, tydzień…) + wybór konkretnego dnia.",
    tags: ["filtr", "data", "preset", "dziś", "tydzień", "zadania"],
    file: "src/components/app/TaskDateFilter.tsx",
    importStatement: app("TaskDateFilter", "TaskDateFilter"),
    signature: "function TaskDateFilter(props: {\n  preset: DatePreset;\n  day: string;\n  onPreset: (p: DatePreset) => void;\n  onDay: (d: string) => void;\n  onClear: () => void;\n}): JSX.Element",
    props: [
      { name: "preset", type: "DatePreset", description: "Aktywny preset ('' = brak)." },
      { name: "day", type: "string", description: "Wybrany dzień." },
      { name: "onPreset", type: "(p) => void", description: "Zmiana presetu." },
      { name: "onDay", type: "(d) => void", description: "Zmiana dnia." },
      { name: "onClear", type: "() => void", description: "Wyczyść filtr." },
    ],
    classes: ["DateFieldTrigger", "Popover + Calendar"],
    tokens: ["primary", "input", "popover"],
    states: { Normal: "Pole z etykietą filtra.", Hover: "bg-accent.", Focus: "Ring.", Active: "Popover.", Disabled: "Nie dotyczy." },
    dos: ["Trzymaj preset/dzień w URL."],
    donts: ["Nie twórz drugiego filtra dat obok – rozszerz presety."],
    swiftui: {
      view: "FTDateFilter",
      structure: "Menu z presetami + DatePicker.",
      props: [
        { react: "preset / onPreset", swift: "preset", type: "Binding<DatePreset?>" },
        { react: "day / onDay", swift: "day", type: "Binding<Date?>" },
      ],
      snippet: `Menu {
    ForEach(DatePreset.allCases, id: \\.self) { p in Button(p.label) { preset = p; day = nil } }
    Divider()
    Button("Wyczyść", role: .destructive) { preset = nil; day = nil }
} label: {
    Label(preset?.label ?? "Wszystkie daty", systemImage: "calendar")
        .font(FT.Typography.caption).foregroundStyle(FT.Colors.foreground)
}`,
    },
  },
  {
    name: "ProjectPicker",
    category: "Formularze i daty",
    description: "Combobox projektów (Command w Popover) z kolorową kropką projektu i opcją utworzenia nowego.",
    tags: ["projekt", "picker", "combobox", "wybór", "select", "wyszukiwanie"],
    file: "src/components/app/ProjectPicker.tsx",
    importStatement: app("ProjectPicker", "ProjectPicker"),
    signature: "function ProjectPicker(props: {\n  projects: ProjectWithClient[];\n  value: string;\n  onChange: (id: string) => void;\n  onCreate: () => void;\n  disabled?: boolean;\n  id?: string;\n}): JSX.Element",
    props: [
      { name: "projects", type: "ProjectWithClient[]", description: "Lista projektów z klientem." },
      { name: "value", type: "string", description: "Id wybranego projektu." },
      { name: "onChange", type: "(id: string) => void", description: "Wybór." },
      { name: "onCreate", type: "() => void", description: "Akcja 'Nowy projekt'." },
      { name: "disabled", type: "boolean", default: "false", description: "Wyłącza pole." },
    ],
    classes: ['data-project-color={color} + bg-project', "Command + Popover"],
    tokens: ["project-*", "popover", "input"],
    states: { Normal: "Outline z nazwą.", Hover: "bg-accent.", Focus: "Ring.", Active: "Lista otwarta.", Disabled: "opacity-50." },
    dos: ["Kolor projektu zawsze przez data-project-color i bg-project / text-project."],
    donts: ["Nie mapuj kolorów projektów na klasy Tailwinda (bg-violet-500)."],
    swiftui: {
      view: "FTProjectPicker",
      structure: "Picker(.menu) z kropką Circle().fill(project.tone).",
      props: [
        { react: "projects", swift: "projects", type: "[Project]" },
        { react: "value / onChange", swift: "selection", type: "Binding<Project.ID>" },
        { react: "onCreate", swift: "onCreate", type: "() -> Void" },
      ],
      snippet: `Picker("Projekt", selection: $projectId) {
    ForEach(projects) { p in
        Label { Text(p.name) } icon: { Circle().fill(Color("project-\\(p.color)")).frame(width: 10, height: 10) }.tag(p.id)
    }
}
.pickerStyle(.menu).tint(FT.Colors.foreground)`,
    },
  },
  {
    name: "ClientPicker",
    category: "Formularze i daty",
    description: "Combobox klientów (Command w Popover) z opcją dodania nowego klienta.",
    tags: ["klient", "picker", "combobox", "wybór", "select"],
    file: "src/components/app/ClientPicker.tsx",
    importStatement: app("ClientPicker", "ClientPicker"),
    signature: "function ClientPicker(props: { clients: Client[]; value: string; onChange: (id: string) => void; onCreate: () => void; id?: string }): JSX.Element",
    props: [
      { name: "clients", type: "Client[]", description: "Lista klientów." },
      { name: "value", type: "string", description: "Id wybranego klienta." },
      { name: "onChange", type: "(id: string) => void", description: "Wybór." },
      { name: "onCreate", type: "() => void", description: "Akcja 'Nowy klient'." },
    ],
    classes: ["Command + Popover", "Check (wybrany)"],
    tokens: ["popover", "input", "accent"],
    states: { Normal: "Outline.", Hover: "bg-accent.", Focus: "Ring.", Active: "Lista otwarta." },
    dos: ["Ten sam wzorzec co ProjectPicker – zachowaj spójność."],
    donts: ["Nie używaj natywnego <select>."],
    swiftui: {
      view: "FTClientPicker",
      structure: "Picker(.menu) + przycisk 'Nowy klient'.",
      props: [
        { react: "clients", swift: "clients", type: "[Client]" },
        { react: "value / onChange", swift: "selection", type: "Binding<Client.ID>" },
      ],
      snippet: `Picker("Klient", selection: $clientId) {
    ForEach(clients) { Text($0.name).tag($0.id) }
}
.pickerStyle(.menu).tint(FT.Colors.foreground)`,
    },
  },
  {
    name: "BudgetBar",
    category: "Finanse",
    description: "Pasek zużycia budżetu projektu (godziny × stawka vs kwota). Ton: success → warning → destructive.",
    tags: ["budżet", "progress", "pasek", "finanse", "stawka", "limit"],
    file: "src/components/app/BudgetBar.tsx",
    importStatement: app("BudgetBar", "BudgetBar"),
    signature: "function BudgetBar(props: { amount: number | null | undefined; seconds: number; rate: number | null | undefined; compact?: boolean }): JSX.Element | null",
    props: [
      { name: "amount", type: "number | null | undefined", description: "Budżet w zł (brak = nie renderuje)." },
      { name: "seconds", type: "number", description: "Przepracowany czas." },
      { name: "rate", type: "number | null | undefined", description: "Stawka godzinowa." },
      { name: "compact", type: "boolean", default: "false", description: "Sam pasek bez opisu." },
    ],
    classes: ["h-1.5 rounded-full bg-muted", "bg-success / bg-warning / bg-destructive"],
    tokens: ["success", "warning", "destructive", "muted"],
    states: { Normal: "Wypełnienie wg progu." },
    dos: ["Kwoty przez formatMoney()."],
    donts: ["Nie używaj Progress z shadcn do budżetu."],
    swiftui: {
      view: "FTBudgetBar",
      structure: "GeometryReader z Capsule tła i wypełnienia.",
      props: [
        { react: "amount", swift: "budget", type: "Decimal" },
        { react: "seconds × rate", swift: "spent", type: "Decimal" },
        { react: "compact", swift: "compact", type: "Bool", default: "false" },
      ],
      snippet: `struct FTBudgetBar: View {
    let spent: Double
    let budget: Double
    var compact = false
    private var ratio: Double { budget > 0 ? spent / budget : 0 }
    private var tone: Color { ratio > 1 ? FT.Colors.destructive : ratio > 0.75 ? FT.Colors.warning : FT.Colors.success }
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !compact { Text("\\(spent.formatted(.currency(code: "PLN"))) / \\(budget.formatted(.currency(code: "PLN")))").font(FT.Typography.label).foregroundStyle(FT.Colors.mutedForeground) }
            GeometryReader { g in
                ZStack(alignment: .leading) {
                    Capsule().fill(FT.Colors.muted)
                    Capsule().fill(tone).frame(width: g.size.width * min(ratio, 1))
                }
            }.frame(height: 6)
        }
    }
}`,
    },
  },
  {
    name: "TimeSegment",
    category: "Timer",
    description: "Edytowalny segment czasu (HH / MM / SS) w timerze – klik zamienia w pole liczbowe.",
    tags: ["timer", "czas", "edycja", "godzina", "minuty"],
    file: "src/components/app/timer.tsx",
    importStatement: app("timer", "TimeSegment"),
    signature: "function TimeSegment(props: { value: number; max: number; label: string; onSave: (v: number) => void }): JSX.Element",
    props: [
      { name: "value", type: "number", description: "Wartość segmentu." },
      { name: "max", type: "number", description: "Maksimum (23 lub 59)." },
      { name: "label", type: "string", description: "aria-label." },
      { name: "onSave", type: "(v: number) => void", description: "Zapis nowej wartości." },
    ],
    classes: ["font-mono tabular-nums", "hover:text-primary"],
    tokens: ["primary", "timer-muted"],
    states: { Normal: "Cyfry mono.", Hover: "text-primary.", Focus: "Pole edycji.", Active: "Edycja." },
    dos: ["Czas zawsze font-mono tabular-nums."],
    donts: ["Nie renderuj czasu proporcjonalnym fontem – cyfry skaczą."],
    swiftui: {
      view: "FTTimeSegment",
      structure: "Text z .monospacedDigit(), tap → TextField.",
      props: [
        { react: "value / onSave", swift: "value", type: "Binding<Int>" },
        { react: "max", swift: "range", type: "ClosedRange<Int>" },
      ],
      snippet: `struct FTTimeSegment: View {
    @Binding var value: Int
    let range: ClosedRange<Int>
    @State private var editing = false
    var body: some View {
        if editing {
            TextField("", value: $value, format: .number).frame(width: 36).onSubmit { value = min(max(value, range.lowerBound), range.upperBound); editing = false }
        } else {
            Text(String(format: "%02d", value)).font(FT.Typography.mono).onTapGesture { editing = true }
        }
    }
}`,
    },
  },
  {
    name: "InlineEdit",
    category: "Formularze i daty",
    description: "Edycja w miejscu: tekst → pole po kliknięciu, zapis na Enter/blur. Z EditHint (ikona ołówka).",
    tags: ["inline", "edycja", "edit", "pole", "ołówek"],
    file: "src/components/app/inline.tsx",
    importStatement: app("inline", "InlineEdit, EditHint"),
    signature: 'function InlineEdit(props: {\n  value: string | number | null;\n  display?: ReactNode;\n  kind?: "text" | "number" | "date" | "textarea";\n  required?: boolean;\n  onSave: (v: string | number | null) => void;\n  className?: string;\n  inputClassName?: string;\n  align?: "left" | "right";\n  label?: string;\n}): JSX.Element',
    props: [
      { name: "value", type: "string | number | null", description: "Wartość." },
      { name: "kind", type: '"text" | "number" | "date" | "textarea"', default: '"text"', description: "Typ edytora." },
      { name: "onSave", type: "(v) => void", description: "Zapis." },
      { name: "required", type: "boolean", default: "false", description: "Pusta wartość odrzucona." },
      { name: "align", type: '"left" | "right"', default: '"left"', description: "Wyrównanie." },
      { name: "label", type: "string", description: "aria-label." },
    ],
    classes: ["group", "EditHint opacity na group-hover"],
    tokens: ["primary", "muted-foreground", "input"],
    states: { Normal: "Zwykły tekst.", Hover: "Pojawia się ołówek.", Focus: "Pole z ringiem.", Active: "Edycja." },
    dos: ["W wierszach szczegółów użyj EditableKV."],
    donts: ["Nie wstawiaj zawsze widocznych Inputów w widokach szczegółów."],
    swiftui: {
      view: "FTInlineEdit",
      structure: "Text ↔ TextField przełączane @State editing.",
      props: [
        { react: "value / onSave", swift: "text", type: "Binding<String>" },
        { react: "label", swift: "label", type: "String" },
      ],
      snippet: `struct FTInlineEdit: View {
    @Binding var text: String
    @State private var editing = false
    var body: some View {
        if editing {
            TextField("", text: $text).onSubmit { editing = false }.font(FT.Typography.body)
        } else {
            HStack(spacing: 6) { Text(text); Image(systemName: "pencil").foregroundStyle(FT.Colors.mutedForeground) }
                .font(FT.Typography.body).onTapGesture { editing = true }
        }
    }
}`,
    },
  },
  {
    name: "EditableKV",
    category: "Układ",
    description: "Wiersz etykieta–wartość z edycją inline (do ios-group). ClickKV – wiersz otwierający akcję.",
    tags: ["kv", "wiersz", "etykieta", "wartość", "szczegóły", "edycja"],
    file: "src/components/app/inline.tsx",
    importStatement: app("inline", "EditableKV, ClickKV"),
    signature: "function EditableKV(props: { label: string } & Omit<InlineEditProps, 'label' | 'align'>): JSX.Element\nfunction ClickKV(props: { label: string; value: ReactNode; onClick: () => void }): JSX.Element",
    props: [
      { name: "label", type: "string", description: "Etykieta po lewej." },
      { name: "...InlineEdit", type: "InlineEditProps", description: "value, kind, onSave…" },
    ],
    classes: ["min-h-14 px-5 py-3.5 text-[15px]", "text-muted-foreground (etykieta)"],
    tokens: ["muted-foreground", "separator"],
    states: { Normal: "Wiersz.", Hover: "Ołówek.", Focus: "Pole." },
    dos: ["Zawsze wewnątrz <div className=\"ios-group\">."],
    donts: ["Nie dodawaj własnych border-b między wierszami – robi to ios-group."],
    swiftui: {
      view: "FTKeyValueRow",
      structure: "HStack(label, Spacer, value) w Section listy.",
      props: [
        { react: "label", swift: "label", type: "String" },
        { react: "value / onSave", swift: "value", type: "Binding<String>" },
      ],
      snippet: `HStack { Text("Stawka").foregroundStyle(FT.Colors.mutedForeground); Spacer(); FTInlineEdit(text: $rate) }
    .font(FT.Typography.body).padding(.horizontal, 20).frame(minHeight: 56)`,
    },
  },
  {
    name: "Row",
    category: "Układ",
    description: "Wiersz grupy ios-group (min-h-14) z opcjonalnym chevronem. KV – wariant etykieta/wartość.",
    tags: ["row", "wiersz", "lista", "ios-group", "kv", "chevron", "karta"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "Row, KV"),
    signature: "function Row(props: { children: ReactNode; className?: string; chevron?: boolean }): JSX.Element\nfunction KV(props: { label: string; value: ReactNode }): JSX.Element",
    props: [
      { name: "children", type: "ReactNode", description: "Treść wiersza." },
      { name: "chevron", type: "boolean", default: "false", description: "Strzałka nawigacji po prawej." },
      { name: "className", type: "string", description: "Dodatkowe klasy." },
    ],
    classes: ["ios-group (kontener)", "flex min-h-14 items-center gap-3 px-5 py-3.5"],
    tokens: ["separator", "muted-foreground", "border"],
    states: { Normal: "Wiersz.", Hover: "Opcjonalnie hover:bg-accent/50 gdy klikalny." },
    dos: ["Grupuj wiersze w ios-group – separatory dodają się same."],
    donts: ["Nie owijaj w Card z shadcn – użyj ios-group / glass-card."],
    swiftui: {
      view: "List + Section (insetGrouped)",
      structure: "Odpowiednik ios-group to Section w List(.insetGrouped) z tłem FT.Gradients.card.",
      props: [
        { react: "children", swift: "content", type: "@ViewBuilder" },
        { react: "chevron", swift: "NavigationLink", type: "—", note: "chevron dodaje NavigationLink" },
      ],
      snippet: `List {
    Section {
        NavigationLink("Acme Sp. z o.o.") { ClientView() }
        LabeledContent("Stawka", value: "150 zł/h")
    }
    .listRowBackground(FT.Colors.card)
}
.listStyle(.insetGrouped)
.scrollContentBackground(.hidden)
.background(FT.Colors.background)`,
    },
  },
  {
    name: "PageTitle",
    category: "Układ",
    description: "Nagłówek strony: text-4xl/5xl font-light + podtytuł i akcja po prawej. SectionLabel – nagłówek sekcji.",
    tags: ["nagłówek", "tytuł", "heading", "strona", "sekcja", "section label"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "PageTitle, SectionLabel"),
    signature: "function PageTitle(props: { title: ReactNode; action?: ReactNode; subtitle?: ReactNode }): JSX.Element\nfunction SectionLabel(props: { children: ReactNode }): JSX.Element",
    props: [
      { name: "title", type: "ReactNode", description: "Tytuł." },
      { name: "subtitle", type: "ReactNode", description: "Podtytuł (muted)." },
      { name: "action", type: "ReactNode", description: "Przycisk po prawej." },
    ],
    classes: ["text-4xl md:text-5xl font-light tracking-tight", "mb-2 mt-8 px-1 text-sm font-medium text-muted-foreground"],
    tokens: ["foreground", "muted-foreground"],
    states: { Normal: "Statyczny." },
    dos: ["Jeden PageTitle na stronę."],
    donts: ["Nie używaj font-bold w nagłówkach – styl aplikacji to font-light."],
    swiftui: {
      view: "FTPageTitle",
      structure: "HStack(alignment: .bottom) z VStack tytułu i akcją.",
      props: [
        { react: "title", swift: "title", type: "String" },
        { react: "subtitle", swift: "subtitle", type: "String?" },
        { react: "action", swift: "action", type: "@ViewBuilder" },
      ],
      snippet: `struct FTPageTitle<Action: View>: View {
    let title: String
    var subtitle: String? = nil
    @ViewBuilder var action: () -> Action
    var body: some View {
        HStack(alignment: .bottom) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(FT.Typography.pageTitle).tracking(-0.5)
                if let subtitle { Text(subtitle).font(FT.Typography.caption).foregroundStyle(FT.Colors.mutedForeground) }
            }
            Spacer()
            action()
        }.foregroundStyle(FT.Colors.foreground)
    }
}`,
    },
  },
  {
    name: "Empty",
    category: "Układ",
    description: "Pusty stan listy: ios-group z jednym wierszem w muted-foreground.",
    tags: ["empty", "pusty", "brak danych", "placeholder", "lista"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "Empty"),
    signature: "function Empty(props: { children: ReactNode }): JSX.Element",
    props: [{ name: "children", type: "ReactNode", description: "Komunikat." }],
    classes: ["ios-group", "text-muted-foreground"],
    tokens: ["muted-foreground"],
    states: { Normal: "Statyczny." },
    dos: ["Krótki komunikat + ewentualnie Button akcji obok."],
    donts: ["Nie twórz ilustracji/ikon pustych stanów per widok."],
    swiftui: {
      view: "ContentUnavailableView",
      structure: "Natywny ContentUnavailableView albo Section z jednym Text.",
      props: [{ react: "children", swift: "message", type: "String" }],
      snippet: `Section { Text("Brak zadań").foregroundStyle(FT.Colors.mutedForeground) }
    .listRowBackground(FT.Colors.card)`,
    },
  },
  {
    name: "BackLink",
    category: "Nawigacja i przełączniki",
    description: "Link powrotu w stylu iOS: chevron + etykieta w kolorze primary.",
    tags: ["back", "powrót", "wstecz", "nawigacja", "link"],
    file: "src/components/app/ui.tsx",
    importStatement: app("ui", "BackLink"),
    signature: 'function BackLink(props: { to: "/praca/klienci" | "/praca/projekty"; label?: string }): JSX.Element',
    props: [
      { name: "to", type: '"/praca/klienci" | "/praca/projekty"', description: "Ścieżka powrotu." },
      { name: "label", type: "string", default: "t.common.back", description: "Etykieta." },
    ],
    classes: ["-ml-1.5 mb-2 inline-flex items-center text-[17px] text-primary"],
    tokens: ["primary"],
    states: { Normal: "Tekst primary.", Hover: "Bez zmian.", Focus: "Outline." },
    dos: ["Nad PageTitle na stronach szczegółów."],
    donts: ["Nie używaj Button variant=link dla powrotu."],
    swiftui: {
      view: "NavigationStack (natywny back)",
      structure: "Systemowy przycisk wstecz z .tint(FT.Colors.primary).",
      props: [{ react: "label", swift: ".navigationTitle / toolbar", type: "String" }],
      snippet: `NavigationStack { ProjectsView() }
    .tint(FT.Colors.primary)`,
    },
  },
  {
    name: "BoardTaskCreate",
    category: "Formularze i daty",
    description: "Szybkie dodawanie zadania w kolumnie kanban z tokenami #projekt i @data.",
    tags: ["szybkie dodawanie", "quick add", "zadanie", "kanban", "input", "nowe zadanie"],
    file: "src/components/app/BoardTaskCreate.tsx",
    importStatement: app("BoardTaskCreate", "BoardTaskCreate"),
    signature: "function BoardTaskCreate(props: {\n  status: TaskStatus;\n  onContinue: (draft) => void;\n  projects?: { id: string; name: string; color: string | null; clientName: string | null }[];\n  today?: string;\n  onQuickCreate?: (draft) => void;\n}): JSX.Element",
    props: [
      { name: "status", type: "TaskStatus", description: "Kolumna docelowa." },
      { name: "onContinue", type: "(draft) => void", description: "Otwórz pełny formularz z danymi." },
      { name: "projects", type: "{ id; name; color; clientName }[]", default: "[]", description: "Projekty do podpowiedzi #." },
      { name: "today", type: "string", default: '""', description: "Dzisiejsza data dla @dziś." },
      { name: "onQuickCreate", type: "(draft) => void", description: "Utwórz od razu (Enter)." },
    ],
    classes: ["Input", "podpowiedzi w popover"],
    tokens: ["input", "popover", "project-*"],
    states: { Normal: "Przycisk '+ Dodaj'.", Hover: "bg-accent.", Focus: "Pole z ringiem.", Active: "Podpowiedzi otwarte." },
    dos: ["Parsowanie przez parseQuickTask z @/lib/quickTask."],
    donts: ["Nie pisz drugiego parsera tokenów # i @."],
    swiftui: {
      view: "FTQuickTaskField",
      structure: "TextField z .onSubmit i parserem tokenów.",
      props: [
        { react: "status", swift: "status", type: "TaskStatus" },
        { react: "onQuickCreate", swift: "onCreate", type: "(QuickTask) -> Void" },
      ],
      snippet: `TextField("Nowe zadanie  #projekt  @jutro", text: $draft)
    .font(FT.Typography.caption)
    .padding(.horizontal, 12).frame(height: 36)
    .overlay(RoundedRectangle(cornerRadius: FT.Radius.md).stroke(FT.Colors.input))
    .onSubmit { onCreate(parseQuickTask(draft)); draft = "" }`,
    },
  },
];

export const CATEGORIES = Array.from(new Set(COMPONENTS.map((c) => c.category)));

export const slugify = (name: string) => name.toLowerCase();
export const findComponent = (name: string) => {
  const n = name.trim().toLowerCase();
  return COMPONENTS.find((c) => c.name.toLowerCase() === n);
};
