export const DEFAULT_CURRENCY = "PLN";
export const DEFAULT_TIMEZONE = "Europe/Warsaw";
export const DEFAULT_LOCALE = "pl-PL";

export function formatMoney(value: number | null | undefined, currency = DEFAULT_CURRENCY, locale = DEFAULT_LOCALE) {
  if (value == null) return "—";
  return new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" } as unknown as Intl.NumberFormatOptions).format(value);
}

export function formatDate(value: string | null | undefined, timeZone = DEFAULT_TIMEZONE, locale = DEFAULT_LOCALE) {
  if (!value) return "—";
  const d = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + "T12:00:00Z") : new Date(value);
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone }).format(d);
}

export const normalizeName = (s: string) => s.trim().toLocaleLowerCase("pl");

export function mapAuthError(message: string, dict: { errWeak: string; errInvalid: string; errExists: string; errUnconfirmed: string; errGeneric: string; errShort: string }) {
  const m = message.toLowerCase();
  if (m.includes("invalid login") || m.includes("invalid credentials")) return dict.errInvalid;
  if (m.includes("already registered") || m.includes("already exists")) return dict.errExists;
  if (m.includes("not confirmed")) return dict.errUnconfirmed;
  if (m.includes("weak") || m.includes("easy to guess") || m.includes("pwned")) return dict.errWeak;
  if (m.includes("at least 6") || m.includes("password should")) return dict.errShort;
  return dict.errGeneric;
}
