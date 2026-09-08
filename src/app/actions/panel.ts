"use server";

import { BookingStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { cancelBooking, changeBookingStatus } from "@/lib/booking";
import { BookingError } from "@/lib/errors";

async function requireMechanic() {
  const session = await auth();
  if (!session?.user?.workshopId) {
    throw new BookingError("Musisz być zalogowany.");
  }
  return session.user;
}

export async function updateStatusAction(bookingId: string, status: BookingStatus) {
  try {
    const user = await requireMechanic();
    await changeBookingStatus({
      workshopId: user.workshopId,
      bookingId,
      status,
    });
    revalidatePath("/panel");
    return { ok: true as const };
  } catch (error) {
    if (error instanceof BookingError) {
      return { ok: false as const, error: error.message };
    }
    return { ok: false as const, error: "Nie udało się zmienić statusu." };
  }
}

export async function cancelBookingAction(bookingId: string) {
  try {
    const user = await requireMechanic();
    await cancelBooking({
      workshopId: user.workshopId,
      bookingId,
    });
    revalidatePath("/panel");
    return { ok: true as const };
  } catch (error) {
    if (error instanceof BookingError) {
      return { ok: false as const, error: error.message };
    }
    return { ok: false as const, error: "Nie udało się odwołać rezerwacji." };
  }
}
