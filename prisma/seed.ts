import { PrismaClient, BookingStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function dateOnly(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

/** YYYY-MM-DD for "today + offset" as seen in Europe/Warsaw. */
function warsawDateOffset(daysFromToday: number): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const base = new Date(`${parts}T00:00:00.000Z`);
  base.setUTCDate(base.getUTCDate() + daysFromToday);
  return base.toISOString().slice(0, 10);
}

async function main() {
  await prisma.slotLock.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.user.deleteMany();
  await prisma.service.deleteMany();
  await prisma.workshop.deleteMany();

  const workshop = await prisma.workshop.create({
    data: {
      name: "Slot Warsztat",
      timezone: "Europe/Warsaw",
      openHour: 8,
      closeHour: 16,
      slotMinutes: 60,
    },
  });

  const [oil, tires, inspection] = await Promise.all([
    prisma.service.create({
      data: {
        workshopId: workshop.id,
        name: "Wymiana oleju",
        description: "Olej silnikowy i filtr. Około godziny na stanowisku.",
        durationMin: 60,
        sortOrder: 1,
      },
    }),
    prisma.service.create({
      data: {
        workshopId: workshop.id,
        name: "Wymiana opon",
        description: "Sezonowa zmiana kół albo opon na felgach.",
        durationMin: 60,
        sortOrder: 2,
      },
    }),
    prisma.service.create({
      data: {
        workshopId: workshop.id,
        name: "Przegląd",
        description: "Kontrola podstawowa przed sezonem albo dłuższą trasą.",
        durationMin: 60,
        sortOrder: 3,
      },
    }),
  ]);

  const passwordHash = await bcrypt.hash("haslo123", 10);

  await prisma.user.create({
    data: {
      workshopId: workshop.id,
      email: "mechanik@slot.dev",
      passwordHash,
      name: "Marek Mechanik",
      role: "MECHANIC",
    },
  });

  const today = warsawDateOffset(0);
  const tomorrow = warsawDateOffset(1);

  const demoBookings = [
    {
      serviceId: oil.id,
      customerName: "Jan Kowalski",
      customerPhone: "+48500100200",
      date: today,
      startHour: 10,
      status: BookingStatus.NEW,
    },
    {
      serviceId: inspection.id,
      customerName: "Anna Nowak",
      customerPhone: "+48501111222",
      date: today,
      startHour: 14,
      status: BookingStatus.CONFIRMED,
    },
    {
      serviceId: tires.id,
      customerName: "Piotr Zieliński",
      customerPhone: "+48600200300",
      date: tomorrow,
      startHour: 9,
      status: BookingStatus.NEW,
    },
  ];

  for (const row of demoBookings) {
    const booking = await prisma.booking.create({
      data: {
        workshopId: workshop.id,
        serviceId: row.serviceId,
        customerName: row.customerName,
        customerPhone: row.customerPhone,
        date: dateOnly(row.date),
        startHour: row.startHour,
        status: row.status,
      },
    });

    await prisma.slotLock.create({
      data: {
        workshopId: workshop.id,
        date: dateOnly(row.date),
        startHour: row.startHour,
        bookingId: booking.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    const message = String(error);
    if (message.includes("P1001") || message.includes("Can't reach database server")) {
      console.error(`
Cannot reach Postgres at DATABASE_URL (Prisma P1001).

This machine has no database on localhost:5432 unless Docker (or Postgres) is running.

Without Docker:
  1. npm run db:up
  2. Copy the printed postgres:// URL into .env as DATABASE_URL
     (if queries fail with "prepared statement already exists", append &pgbouncer=true&connection_limit=1)
  3. npx prisma migrate deploy
  4. npm run db:seed

With Docker:
  docker compose up -d
  then migrate + seed as in the README.
`);
    } else {
      console.error(error);
    }
    await prisma.$disconnect();
    process.exit(1);
  });
