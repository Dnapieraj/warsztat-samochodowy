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
  const dateLabel = format(new Date(`${dateKey}T12:00:00`), "EEEE, d MMMM yyyy", {
    locale: pl,
  });

  const prev = addDaysToDateKey(dateKey, -1);
  const next = addDaysToDateKey(dateKey, 1);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-rust uppercase">
            {workshop.name}
          </p>
          <h1 className="mt-2 font-display text-5xl font-semibold tracking-wide uppercase">
            Grafik dnia
          </h1>
          <p className="mt-2 capitalize text-ink/70">{dateLabel}</p>
          <p className="text-sm text-ink/50">Zalogowano: {session.user.name}</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-full border border-steel/20 px-4 py-2 text-sm hover:border-rust hover:text-rust"
          >
            Wyloguj
          </button>
        </form>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <Link
          href={`/panel?dzien=${prev}`}
          className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-steel"
        >
          Poprzedni
        </Link>
        <Link
          href={`/panel?dzien=${todayDateKey()}`}
          className="rounded-full bg-steel px-4 py-2 text-sm text-paper"
        >
          Dzisiaj
        </Link>
        <Link
          href={`/panel?dzien=${next}`}
          className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-steel"
        >
          Następny
        </Link>
      </div>

      <div className="mt-8">
        <DayBoard
          bookings={bookings.map((booking) => ({
            id: booking.id,
            customerName: booking.customerName,
            customerPhone: booking.customerPhone,
            startHour: booking.startHour,
            status: booking.status,
            serviceName: booking.service.name,
          }))}
        />
      </div>
    </div>
  );
}
