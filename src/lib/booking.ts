import { cache } from "react";
import { BookingStatus, Prisma } from "@prisma/client";
import { dateKeyToUtcDate, todayDateKey } from "@/lib/dates";
import { BookingError, SlotTakenError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { buildDaySlots, isValidSlotHour } from "@/lib/slots";
import {
  normalizePhone,
  publicBookingSchema,
  type PublicBookingInput,
} from "@/lib/validations";

/** Deduped per request: Header, page body and slot lookup all share one query. */
export const getWorkshop = cache(async () => {
  const workshop = await prisma.workshop.findFirst({
    include: {
      services: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!workshop) {
    throw new BookingError(
      "Brak danych warsztatu. Uruchom migracje i seed (npm run db:deploy && npm run db:seed).",
    );
  }

  return workshop;
});

export async function getDaySlots(workshopId: string, dateKey: string) {
  const workshop = await getWorkshop();

  if (workshop.id !== workshopId) {
    throw new BookingError("Nie znaleziono warsztatu.");
  }

  const locks = await prisma.slotLock.findMany({
    where: {
      workshopId,
      date: dateKeyToUtcDate(dateKey),
    },
    select: { startHour: true },
  });

  return buildDaySlots({
    dateKey,
    openHour: workshop.openHour,
    closeHour: workshop.closeHour,
    takenHours: locks.map((lock) => lock.startHour),
  });
}

export async function createPublicBooking(raw: PublicBookingInput) {
  const parsed = publicBookingSchema.safeParse(raw);
  if (!parsed.success) {
    throw new BookingError(parsed.error.issues[0]?.message ?? "Niepoprawne dane.");
  }

  const { serviceId, dateKey, startHour, customerName, note } = parsed.data;
  const customerPhone = normalizePhone(parsed.data.customerPhone);

  if (dateKey < todayDateKey()) {
    throw new BookingError("Nie można rezerwować dnia z przeszłości.");
  }

  const workshop = await getWorkshop();
  const service = workshop.services.find((item) => item.id === serviceId);

  if (!service) {
    throw new BookingError("Nieznana usługa.");
  }

  if (!isValidSlotHour(startHour, workshop.openHour, workshop.closeHour)) {
    throw new BookingError("Ta godzina nie jest w grafiku warsztatu.");
  }

  const slots = await getDaySlots(workshop.id, dateKey);
  const slot = slots.find((item) => item.startHour === startHour);

  if (!slot?.available) {
    if (slot?.reason === "taken") {
      throw new SlotTakenError();
    }
    throw new BookingError("Ta godzina jest już niedostępna.");
  }

  try {
    return await prisma.$transaction(async (tx) => {
      const booking = await tx.booking.create({
        data: {
          workshopId: workshop.id,
          serviceId: service.id,
          customerName,
          customerPhone,
          note: note ?? null,
          date: dateKeyToUtcDate(dateKey),
          startHour,
          status: BookingStatus.NEW,
        },
      });

      await tx.slotLock.create({
        data: {
          workshopId: workshop.id,
          date: dateKeyToUtcDate(dateKey),
          startHour,
          bookingId: booking.id,
        },
      });

      return booking;
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new SlotTakenError();
    }
    throw error;
  }
}

export async function listBookingsForDay(workshopId: string, dateKey: string) {
  return prisma.booking.findMany({
    where: {
      workshopId,
      date: dateKeyToUtcDate(dateKey),
    },
    include: { service: true },
    orderBy: [{ startHour: "asc" }, { createdAt: "asc" }],
  });
}

export async function changeBookingStatus(input: {
  workshopId: string;
  bookingId: string;
  status: BookingStatus;
}) {
  const booking = await prisma.booking.findFirst({
    where: { id: input.bookingId, workshopId: input.workshopId },
  });

  if (!booking) {
    throw new BookingError("Nie znaleziono rezerwacji.");
  }

  if (booking.status === BookingStatus.CANCELLED) {
    throw new BookingError("Odwołanej rezerwacji nie da się już zmienić.");
  }

  if (input.status === BookingStatus.CANCELLED) {
    return cancelBooking(input);
  }

  if (booking.status === BookingStatus.DONE) {
    throw new BookingError("Zrobioną rezerwację można już tylko odwołać.");
  }

  if (booking.status === input.status) {
    return booking;
  }

  return prisma.booking.update({
    where: { id: booking.id },
    data: { status: input.status },
  });
}

export async function cancelBooking(input: {
  workshopId: string;
  bookingId: string;
}) {
  const booking = await prisma.booking.findFirst({
    where: { id: input.bookingId, workshopId: input.workshopId },
  });

  if (!booking) {
    throw new BookingError("Nie znaleziono rezerwacji.");
  }

  if (booking.status === BookingStatus.CANCELLED) {
    return booking;
  }

  return prisma.$transaction(async (tx) => {
    await tx.slotLock.deleteMany({ where: { bookingId: booking.id } });
    return tx.booking.update({
      where: { id: booking.id },
      data: { status: BookingStatus.CANCELLED },
    });
  });
}
