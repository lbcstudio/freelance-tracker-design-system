// Central UI strings. Add another locale object with the same keys to support more languages.
const pl = {
  appName: "FreelanceTracker",
  tabs: { summary: "Dashboard", work: "Zadania", timer: "Timer", calendar: "Plan", finance: "Finanse", reports: "Raporty", settings: "Ustawienia" },
  auth: {
    signIn: "Zaloguj się", signUp: "Zarejestruj się", email: "E-mail", password: "Hasło", confirmPassword: "Potwierdź hasło",
    noAccount: "Nie masz konta?", haveAccount: "Masz już konto?", signOut: "Wyloguj się",
    checkEmail: "Sprawdź skrzynkę e-mail i kliknij link, aby potwierdzić konto.",
    errInvalid: "Nieprawidłowy e-mail lub hasło", errExists: "Konto z tym adresem e-mail już istnieje",
    errMismatch: "Hasła nie są takie same", errShort: "Hasło musi mieć co najmniej 6 znaków",
    errUnconfirmed: "Potwierdź adres e-mail, zanim się zalogujesz", errGeneric: "Coś poszło nie tak. Spróbuj ponownie.",
    errWeak: "To hasło jest zbyt popularne i łatwe do odgadnięcia. Wybierz inne, silniejsze hasło.",
    errEmail: "Podaj poprawny adres e-mail",
  },
  common: { save: "Zapisz", cancel: "Anuluj", edit: "Edytuj", delete: "Usuń", archive: "Archiwizuj", restore: "Przywróć", search: "Szukaj", back: "Wstecz", active: "Aktywni", archived: "Zarchiwizowani", all: "Wszyscy", saved: "Zapisano", soon: "Ta sekcja pojawi się wkrótce." },
  billing: { hourly: "Godzinowy", fixed: "Fixed" },
  finance: {
    cols: { task: "Zadanie", project: "Projekt", hours: "Godziny", rate: "Stawka", net: "Netto", gross: "Brutto" },
    typeHourly: "Hourly", typeFixed: "Fixed",
    noValue: "—", mixedRates: "różne", realTime: "rzeczywisty", billableTime: "rozliczeniowy",
    incoming: "Przeniesienie przychodzące",
  },
  taskTabs: { task: "Zadanie", ai: "AI" },
  taskStatus: { change: "Zmień status", error: "Nie udało się zmienić statusu zadania." },
  datePicker: { choose: "Wybierz datę", clear: "Usuń datę" },
  taskDeadline: { label: "Deadline", add: "Dodaj deadline", change: "Zmień deadline", today: "Dzisiaj", tomorrow: "Jutro", clear: "Usuń deadline", error: "Nie udało się zmienić deadline'u." },
  taskDateFilter: { label: "Filtruj po dacie", placeholder: "Dowolna data", clear: "Usuń filtr daty", empty: "Brak zadań w tym dniu.", presets: "Szybki wybór", today: "Dziś", past: "Dziś i wcześniej", tomorrow: "Jutro", emptyToday: "Brak zadań na dziś.", emptyPast: "Brak zadań na dziś i wcześniej.", emptyTomorrow: "Brak zadań na jutro." },
  taskPlanned: { label: "Planowany termin", change: "Zmień planowany termin", add: "Dodaj planowany termin", addShort: "Dodaj plan", clear: "Usuń planowany termin", choose: "Wybierz dzień lub zakres", pickStart: "Kliknij dzień startu", pickEnd: "Kliknij dzień końca (ten sam dzień = jeden dzień)", error: "Nie udało się zmienić planowanego terminu." },
  projectPicker: { placeholder: "Wybierz projekt", none: "Najpierw dodaj projekt", search: "Szukaj projektu…", empty: "Brak projektów o tej nazwie", addNew: "Dodaj nowy projekt" },
  clientPicker: { placeholder: "Wybierz klienta", search: "Szukaj klienta…", empty: "Brak klientów o tej nazwie", addNew: "Dodaj nowego klienta" },
  timerBar: { choose: "Wybierz zadanie", search: "Szukaj zadania lub projektu…", empty: "Brak pasujących zadań", create: "Dodaj nowe zadanie", start: "Uruchom timer", expand: "Rozwiń timer", collapse: "Zwiń timer", startTime: "Start", endTime: "Koniec" },
  taskForm: {
    recognizedLabel: "Przypisana data",
    recognizedNone: "Brak daty",
    recognizedHint: "Cała kwota fixed zostanie przypisana do wybranego dnia — w Finansach trafi do jego miesiąca, a na Dashboardzie do tego dnia. Zmiana daty przenosi całą kwotę. Bez daty kwota zostanie przypisana automatycznie do dnia pierwszego uruchomienia timera.",
  },
  boardCreate: { add: "Dodaj zadanie", title: "Tytuł zadania", placeholder: "Tytuł #projekt @jutro", continue: "Dodaj zadanie (Enter)", project: "Projekt", date: "Data", clearProject: "Usuń projekt", clearDate: "Usuń datę", today: "Dziś", tomorrow: "Jutro", dayAfter: "Pojutrze", hint: "# projekt · @dziś, @jutro, @28.11 lub @28.11-30.11 · Enter dodaje", created: "Dodano zadanie" },
  shortcut: { newTask: "Nowe zadanie", key: "N", hint: "Skrót: n" },
};
export type Dict = typeof pl;
const dictionaries: Record<string, Dict> = { pl };
export const locale = "pl";
export const t: Dict = dictionaries[locale] ?? pl;
