"use server";

import { createPublicBooking, getDaySlots, getWorkshop } from "@/lib/booking";
import { isDateKey } from "@/lib/dates";
import { BookingError } from "@/lib/errors";
import type { PublicBookingInput } from "@/lib/validations";

export type SlotDto = {
  startHour: number;
  available: boolean;
  reason: "ok" | "taken" | "past";
};

export async function fetchSlotsAction(dateKey: string): Promise<SlotDto[]> {
  if (!isDateKey(dateKey)) {
    throw new Error("Nieprawidłowa data.");
  }
  const workshop = await getWorkshop();
  return getDaySlots(workshop.id, dateKey);
}

export async function createBookingAction(input: PublicBookingInput) {
  try {
    const booking = await createPublicBooking(input);
    return { ok: true as const, token: booking.publicToken };
  } catch (error) {
    if (error instanceof BookingError) {
      return { ok: false as const, error: error.message };
    }
    return { ok: false as const, error: "Nie udało się zapisać rezerwacji. Spróbuj jeszcze raz." };
  }
}
