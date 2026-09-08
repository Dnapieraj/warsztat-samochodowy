import Link from "next/link";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { auth } from "@/auth";
import { logoutAction } from "@/app/actions/auth";
import { DayBoard } from "@/components/panel/DayBoard";
import { getWorkshop, listBookingsForDay } from "@/lib/booking";
import { addDaysToDateKey, isDateKey, todayDateKey } from "@/lib/dates";

export const dynamic = "force-dynamic";

export default async function PanelPage({
  searchParams,
}: {
  searchParams: Promise<{ dzien?: string }>;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const params = await searchParams;
  const requested = typeof params.dzien === "string" ? params.dzien : todayDateKey();
  const dateKey = isDateKey(requested) ? requested : todayDateKey();

  const workshop = await getWorkshop();
  const bookings = await listBookingsForDay(session.user.workshopId, dateKey);
  const dateLabel = format(new Date(`${dateKey}T12:00:00`), "EEEE, d MMMM yyyy", { locale: pl });

  const prev = addDaysToDateKey(dateKey, -1);
  const next = addDaysToDateKey(dateKey, 1);
  const isToday = dateKey === todayDateKey();

  const active = bookings.filter((b) => b.status !== "CANCELLED").length;

  return (
    <div className="shell py-40">
      <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">{workshop.name}</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] font-semibold uppercase">
            Grafik dnia
          </h1>
          <p className="mt-3 capitalize text-fg-dim">{dateLabel}</p>
          <p className="font-mono text-xs text-fg-mute">
            Zalogowano: {session.user.name} · {active} aktywnych rezerwacji
          </p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            data-cursor="hot"
            className="rounded-full border border-line-strong px-5 py-2.5 font-mono text-xs tracking-widest uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Wyloguj
          </button>
        </form>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <Link
          href={`/panel?dzien=${prev}`}
          className="rounded-full border border-line px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:border-line-strong"
        >
          ← Poprzedni
        </Link>
        <Link
          href={`/panel?dzien=${todayDateKey()}`}
          className={`rounded-full px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors ${
            isToday ? "bg-accent text-bg" : "border border-line hover:border-line-strong"
          }`}
        >
          Dzisiaj
        </Link>
        <Link
          href={`/panel?dzien=${next}`}
          className="rounded-full border border-line px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:border-line-strong"
        >
          Następny →
        </Link>
      </div>

      <div className="mt-10">
        <DayBoard
          bookings={bookings.map((booking) => ({
            id: booking.id,
            customerName: booking.customerName,
            customerPhone: booking.customerPhone,
            startHour: booking.startHour,
            status: booking.status,
            serviceName: booking.service.name,
            note: booking.note,
          }))}
        />
      </div>
    </div>
  );
}
