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

  const dateLabel = format(
    new Date(`${utcDateToDateKey(booking.date)}T12:00:00`),
    "EEEE, d MMMM yyyy",
    { locale: pl },
  );

  return (
    <div className="shell flex flex-1 items-center py-40">
      <div className="mx-auto w-full max-w-xl">
        <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">Potwierdzenie</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.9] font-semibold uppercase">
          Jesteś w grafiku
        </h1>
        <p className="mt-5 text-fg-dim">
          Zapisz godzinę — warsztat widzi tę rezerwację od razu.
        </p>

        <article className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-surface">
          <div className="flex items-start justify-between gap-4 border-b border-line p-8">
            <div>
              <p className="font-display text-5xl font-semibold text-accent tabular-nums">
                {formatHour(booking.startHour)}
              </p>
              <p className="mt-1 capitalize text-fg-dim">{dateLabel}</p>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-mono text-[0.6rem] font-semibold tracking-widest uppercase ring-1 ${STATUS_CLASS[booking.status]}`}
            >
              {STATUS_LABEL[booking.status]}
            </span>
          </div>
          <dl className="divide-y divide-line">
            <Row label="Usługa" value={booking.service.name} />
            <Row label="Warsztat" value={booking.workshop.name} />
            <Row label="Imię" value={booking.customerName} />
            <Row label="Telefon" value={booking.customerPhone} />
            <Row label="Numer" value={booking.publicToken.slice(0, 8).toUpperCase()} mono />
          </dl>
          {booking.note && (
            <div className="border-t border-line px-8 py-5">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">
                Twoje zgłoszenie
              </p>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-fg-dim">
                {booking.note}
              </p>
            </div>
          )}
        </article>

        <Link
          href="/"
          className="link-sweep mt-10 inline-block font-display text-sm font-semibold tracking-[0.16em] text-accent uppercase"
        >
          Umów kolejny termin →
        </Link>
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 px-8 py-4">
      <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">{label}</dt>
      <dd className={`text-fg ${mono ? "font-mono text-sm" : "font-medium"}`}>{value}</dd>
    </div>
  );
}
