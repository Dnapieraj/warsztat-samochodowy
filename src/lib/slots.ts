import { currentWarsawHour, todayDateKey } from "@/lib/dates";

export type SlotView = {
  startHour: number;
  available: boolean;
  reason: "ok" | "taken" | "past";
};

export function listSlotStartHours(openHour: number, closeHour: number): number[] {
  if (closeHour <= openHour) {
    throw new Error("Godziny warsztatu są nieprawidłowe.");
  }

  const hours: number[] = [];
  for (let hour = openHour; hour < closeHour; hour += 1) {
    hours.push(hour);
  }
  return hours;
}

export function isValidSlotHour(
  startHour: number,
  openHour: number,
  closeHour: number,
): boolean {
  return listSlotStartHours(openHour, closeHour).includes(startHour);
}

export function isSlotInThePast(dateKey: string, startHour: number): boolean {
  const today = todayDateKey();
  if (dateKey < today) return true;
  if (dateKey > today) return false;
  return startHour <= currentWarsawHour();
}

/**
 * Builds the day's hour grid.
 * Taken hours come from SlotLock — cancelled bookings are absent from that table.
 */
export function buildDaySlots(input: {
  dateKey: string;
  openHour: number;
  closeHour: number;
  takenHours: number[];
}): SlotView[] {
  const taken = new Set(input.takenHours);

  return listSlotStartHours(input.openHour, input.closeHour).map((startHour) => {
    if (taken.has(startHour)) {
      return { startHour, available: false, reason: "taken" };
    }
    if (isSlotInThePast(input.dateKey, startHour)) {
      return { startHour, available: false, reason: "past" };
    }
    return { startHour, available: true, reason: "ok" };
  });
}
