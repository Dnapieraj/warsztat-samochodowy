export const WARSAW_TIMEZONE = "Europe/Warsaw";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function warsawParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: WARSAW_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    hour: read("hour"),
    minute: read("minute"),
  };
}

/** Calendar date in Europe/Warsaw as YYYY-MM-DD. */
export function toDateKey(date: Date): string {
  const { year, month, day } = warsawParts(date);
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function todayDateKey(): string {
  return toDateKey(new Date());
}

export function isDateKey(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/** Persist a calendar date as UTC midnight (PostgreSQL DATE). */
export function dateKeyToUtcDate(dateKey: string): Date {
  if (!isDateKey(dateKey)) {
    throw new Error("Nieprawidłowa data.");
  }
  return new Date(`${dateKey}T00:00:00.000Z`);
}

export function utcDateToDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const date = dateKeyToUtcDate(dateKey);
  date.setUTCDate(date.getUTCDate() + days);
  return utcDateToDateKey(date);
}

export function listUpcomingDateKeys(count: number, from = todayDateKey()): string[] {
  return Array.from({ length: count }, (_, index) => addDaysToDateKey(from, index));
}

export function currentWarsawHour(): number {
  return warsawParts().hour;
}

export function formatHour(hour: number): string {
  return `${pad(hour)}:00`;
}
