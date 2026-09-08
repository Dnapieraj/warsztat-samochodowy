import { afterEach, describe, expect, it, vi } from "vitest";
import {
  addDaysToDateKey,
  currentWarsawHour,
  dateKeyToUtcDate,
  formatHour,
  isDateKey,
  listUpcomingDateKeys,
  toDateKey,
  todayDateKey,
  utcDateToDateKey,
} from "@/lib/dates";

afterEach(() => {
  vi.useRealTimers();
});

describe("toDateKey / todayDateKey (Europe/Warsaw)", () => {
  it("formats an instant as the Warsaw calendar date", () => {
    expect(toDateKey(new Date("2026-06-15T10:00:00Z"))).toBe("2026-06-15");
  });

  it("rolls over to the next day for late-evening UTC in summer", () => {
    // 23:30 UTC on the 15th = 01:30 on the 16th in Warsaw (CEST)
    expect(toDateKey(new Date("2026-06-15T23:30:00Z"))).toBe("2026-06-16");
  });

  it("todayDateKey uses the frozen clock", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-03-10T09:00:00Z"));
    expect(todayDateKey()).toBe("2026-03-10");
  });
});

describe("isDateKey", () => {
  it("accepts YYYY-MM-DD", () => {
    expect(isDateKey("2026-01-09")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isDateKey("2026-1-9")).toBe(false);
    expect(isDateKey("09-01-2026")).toBe(false);
    expect(isDateKey("nope")).toBe(false);
    expect(isDateKey("")).toBe(false);
  });
});

describe("dateKeyToUtcDate / utcDateToDateKey", () => {
  it("stores a calendar date as UTC midnight", () => {
    const d = dateKeyToUtcDate("2026-06-15");
    expect(d.toISOString()).toBe("2026-06-15T00:00:00.000Z");
  });

  it("round-trips", () => {
    expect(utcDateToDateKey(dateKeyToUtcDate("2026-12-31"))).toBe("2026-12-31");
  });

  it("throws on a malformed key", () => {
    expect(() => dateKeyToUtcDate("15.06.2026")).toThrow();
  });
});

describe("addDaysToDateKey", () => {
  it("adds days across a month boundary", () => {
    expect(addDaysToDateKey("2026-01-30", 3)).toBe("2026-02-02");
  });

  it("subtracts with a negative offset", () => {
    expect(addDaysToDateKey("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("handles a leap day", () => {
    expect(addDaysToDateKey("2028-02-28", 1)).toBe("2028-02-29");
  });
});

describe("listUpcomingDateKeys", () => {
  it("returns N consecutive days starting from `from`", () => {
    expect(listUpcomingDateKeys(3, "2026-06-15")).toEqual([
      "2026-06-15",
      "2026-06-16",
      "2026-06-17",
    ]);
  });
});

describe("currentWarsawHour", () => {
  it("is the Warsaw wall-clock hour for the frozen instant", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z")); // 14:00 CEST
    expect(currentWarsawHour()).toBe(14);
  });
});

describe("formatHour", () => {
  it("pads to HH:00", () => {
    expect(formatHour(8)).toBe("08:00");
    expect(formatHour(15)).toBe("15:00");
  });
});
