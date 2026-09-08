import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildDaySlots,
  isSlotInThePast,
  isValidSlotHour,
  listSlotStartHours,
} from "@/lib/slots";

afterEach(() => {
  vi.useRealTimers();
});

/** Freeze the clock at a given instant in UTC (so Europe/Warsaw is +1h in winter). */
function freezeClock(iso: string) {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
}

describe("listSlotStartHours", () => {
  it("returns every whole hour from open to close, close exclusive", () => {
    expect(listSlotStartHours(8, 16)).toEqual([8, 9, 10, 11, 12, 13, 14, 15]);
  });

  it("last start is one hour before closing (so a 60-min job still fits)", () => {
    const hours = listSlotStartHours(8, 16);
    expect(hours.at(-1)).toBe(15);
  });

  it("throws when the workshop hours are inverted or empty", () => {
    expect(() => listSlotStartHours(16, 8)).toThrow();
    expect(() => listSlotStartHours(10, 10)).toThrow();
  });
});

describe("isValidSlotHour", () => {
  it("accepts hours inside the grid", () => {
    expect(isValidSlotHour(8, 8, 16)).toBe(true);
    expect(isValidSlotHour(15, 8, 16)).toBe(true);
  });

  it("rejects the closing hour and anything outside", () => {
    expect(isValidSlotHour(16, 8, 16)).toBe(false);
    expect(isValidSlotHour(7, 8, 16)).toBe(false);
    expect(isValidSlotHour(20, 8, 16)).toBe(false);
  });
});

describe("isSlotInThePast (Europe/Warsaw)", () => {
  it("a slot on an earlier calendar day is always past", () => {
    freezeClock("2026-06-15T12:00:00Z");
    expect(isSlotInThePast("2026-06-14", 15)).toBe(true);
  });

  it("a slot on a later calendar day is never past", () => {
    freezeClock("2026-06-15T12:00:00Z");
    expect(isSlotInThePast("2026-06-16", 8)).toBe(false);
  });

  it("today: the current hour and earlier are past, later hours are open", () => {
    // 12:00 UTC in June = 14:00 in Warsaw (CEST, +2h)
    freezeClock("2026-06-15T12:00:00Z");
    expect(isSlotInThePast("2026-06-15", 13)).toBe(true);
    expect(isSlotInThePast("2026-06-15", 14)).toBe(true);
    expect(isSlotInThePast("2026-06-15", 15)).toBe(false);
  });
});

describe("buildDaySlots", () => {
  const base = { dateKey: "2099-01-01", openHour: 8, closeHour: 16 };

  it("marks every hour free on a far-future day with no locks", () => {
    const slots = buildDaySlots({ ...base, takenHours: [] });
    expect(slots).toHaveLength(8);
    expect(slots.every((s) => s.available && s.reason === "ok")).toBe(true);
  });

  it("locked hours come back as taken and unavailable", () => {
    const slots = buildDaySlots({ ...base, takenHours: [10, 13] });
    const ten = slots.find((s) => s.startHour === 10)!;
    expect(ten).toMatchObject({ available: false, reason: "taken" });
    expect(slots.find((s) => s.startHour === 11)!.available).toBe(true);
  });

  it("a taken hour stays taken even if it is also in the past", () => {
    freezeClock("2026-06-15T12:00:00Z");
    const slots = buildDaySlots({
      dateKey: "2026-06-15",
      openHour: 8,
      closeHour: 16,
      takenHours: [9],
    });
    expect(slots.find((s) => s.startHour === 9)!.reason).toBe("taken");
    expect(slots.find((s) => s.startHour === 8)!.reason).toBe("past");
  });
});
