import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { prisma } from "@/lib/prisma";
import { formatHour, utcDateToDateKey } from "@/lib/dates";
import { STATUS_CLASS, STATUS_LABEL } from "@/lib/status";

export const dynamic = "force-dynamic";

/** One query shared by generateMetadata and the page render. Looked up by the
 *  unguessable publicToken, never by the primary key. */
const getBooking = cache((token: string) =>
  prisma.booking.findUnique({
    where: { publicToken: token },
    include: { service: true, workshop: true },
  }),
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const booking = await getBooking(token);
  return {
    title: booking ? `Potwierdzenie · ${formatHour(booking.startHour)}` : "Potwierdzenie",
  };
}

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const booking = await getBooking(token);

  if (!booking) notFound();

  const dateLabel = format(new Date(`${utcDateToDateKey(booking.date)}T12:00:00`), "EEEE, d MMMM yyyy", {
    locale: pl,
  });

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16">
      <p className="text-sm font-medium tracking-[0.2em] text-rust uppercase">Potwierdzenie</p>
      <h1 className="mt-2 font-display text-5xl font-semibold tracking-wide uppercase">
        Jesteś w grafiku
      </h1>
      <p className="mt-3 text-ink/70">Zapisz godzinę — warsztat widzi tę rezerwację od razu.</p>

      <article className="mt-8 rounded-[2rem] border border-line bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-4xl font-semibold text-steel">
              {formatHour(booking.startHour)}
            </p>
            <p className="mt-1 capitalize">{dateLabel}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ring-1 ${STATUS_CLASS[booking.status]}`}
          >
            {STATUS_LABEL[booking.status]}
          </span>
        </div>
        <dl className="mt-6 space-y-3 text-sm">
          <Row label="Usługa" value={booking.service.name} />
          <Row label="Warsztat" value={booking.workshop.name} />
          <Row label="Imię" value={booking.customerName} />
          <Row label="Telefon" value={booking.customerPhone} />
          <Row label="Numer" value={booking.publicToken.slice(0, 8).toUpperCase()} />
        </dl>
      </article>

      <Link
        href="/"
        className="mt-8 inline-flex rounded-full border border-steel/20 px-5 py-3 text-sm font-medium hover:border-rust hover:text-rust"
      >
        Umów kolejny termin
      </Link>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-t border-line/70 pt-3">
      <dt className="text-ink/50">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
