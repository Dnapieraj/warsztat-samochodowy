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

/** Curated workshop menu. One 60-minute bay, so `durationMin` is the planned
 *  time on the lift — the booking grid still books whole hours. */
const SERVICES = [
  {
    name: "Wymiana oleju i filtrów",
    description: "Olej silnikowy, filtr oleju, w razie potrzeby filtr powietrza i kabinowy.",
    durationMin: 45,
  },
  {
    name: "Wymiana opon i wyważanie",
    description: "Sezonowa zmiana kół albo przełożenie opon na felgach z wyważeniem.",
    durationMin: 60,
  },
  {
    name: "Przegląd okresowy",
    description: "Kontrola stanu technicznego przed sezonem albo dłuższą trasą.",
    durationMin: 60,
  },
  {
    name: "Klocki i tarcze hamulcowe",
    description: "Wymiana klocków lub kompletu z tarczami na osi, kontrola płynu i przewodów.",
    durationMin: 90,
  },
  {
    name: "Serwis klimatyzacji",
    description: "Odgrzybianie, kontrola szczelności i uzupełnienie czynnika.",
    durationMin: 60,
  },
  {
    name: "Diagnostyka komputerowa",
    description: "Odczyt błędów, kasowanie, jazda testowa z rejestratorem parametrów.",
    durationMin: 45,
  },
  {
    name: "Inne — opisz usterkę",
    description: "Nie wiesz, co to? Opisz objawy, a mechanik zdiagnozuje problem na miejscu.",
    durationMin: 60,
  },
];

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

  const services = await Promise.all(
    SERVICES.map((service, index) =>
      prisma.service.create({
        data: {
          workshopId: workshop.id,
          name: service.name,
          description: service.description,
          durationMin: service.durationMin,
          sortOrder: index + 1,
        },
      }),
    ),
  );

  const byName = (needle: string) =>
    services.find((s) => s.name.toLowerCase().includes(needle.toLowerCase())) ?? services[0];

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
      serviceId: byName("olej").id,
      customerName: "Jan Kowalski",
      customerPhone: "+48500100200",
      date: today,
      startHour: 10,
      status: BookingStatus.NEW,
    },
    {
      serviceId: byName("klocki").id,
      customerName: "Anna Nowak",
      customerPhone: "+48501111222",
      date: today,
      startHour: 12,
      status: BookingStatus.CONFIRMED,
    },
    {
      serviceId: byName("klimatyzacji").id,
      customerName: "Piotr Zieliński",
      customerPhone: "+48600200300",
      date: today,
      startHour: 14,
      status: BookingStatus.DONE,
    },
    {
      serviceId: byName("opon").id,
      customerName: "Ewa Wójcik",
      customerPhone: "+48512333444",
      date: tomorrow,
      startHour: 9,
      status: BookingStatus.NEW,
    },
    {
      serviceId: byName("diagnostyka").id,
      customerName: "Michał Lewandowski",
      customerPhone: "+48505666777",
      date: tomorrow,
      startHour: 11,
      status: BookingStatus.CONFIRMED,
      note: "Kontrolka silnika świeci od wczoraj, auto szarpie przy przyspieszaniu na niskich obrotach.",
    },
    {
      serviceId: byName("inne").id,
      customerName: "Katarzyna Mazur",
      customerPhone: "+48511777888",
      date: tomorrow,
      startHour: 13,
      status: BookingStatus.NEW,
      note: "Piszczy przy hamowaniu, głównie na zimno. Klocki wymieniane rok temu. Słychać z przodu z prawej.",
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
        note: "note" in row ? row.note : null,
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
