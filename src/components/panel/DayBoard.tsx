"use client";

import { BookingStatus } from "@prisma/client";
import { useState, useTransition } from "react";
import { cancelBookingAction, updateStatusAction } from "@/app/actions/panel";
import { formatHour } from "@/lib/dates";
import { STATUS_CLASS, STATUS_LABEL } from "@/lib/status";

export type BoardBooking = {
  id: string;
  customerName: string;
  customerPhone: string;
  startHour: number;
  status: BookingStatus;
  serviceName: string;
};

export function DayBoard({ bookings }: { bookings: BoardBooking[] }) {
  if (bookings.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-12 text-center text-ink/60">
        Brak rezerwacji na ten dzień.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </ul>
  );
}

function BookingCard({ booking }: { booking: BoardBooking }) {
  const [error, setError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [pending, startTransition] = useTransition();
  const cancelled = booking.status === BookingStatus.CANCELLED;

  function run(action: () => Promise<{ ok: true } | { ok: false; error: string }>) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <li className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-3xl font-semibold tracking-wide text-steel">
            {formatHour(booking.startHour)}
          </p>
          <p className="mt-1 text-lg font-medium">{booking.customerName}</p>
          <p className="text-sm text-ink/60">{booking.customerPhone}</p>
          <p className="mt-2 text-sm">{booking.serviceName}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ring-1 ${STATUS_CLASS[booking.status]}`}
          >
            {STATUS_LABEL[booking.status]}
          </span>
          {!cancelled && (
            <div className="flex flex-wrap gap-2">
              {booking.status !== BookingStatus.CONFIRMED &&
                booking.status !== BookingStatus.DONE && (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      run(() => updateStatusAction(booking.id, BookingStatus.CONFIRMED))
                    }
                    className="rounded-full border border-steel/20 px-3 py-1.5 text-sm hover:border-steel"
                  >
                    Potwierdź
                  </button>
                )}
              {booking.status !== BookingStatus.DONE && (
                <button
                  type="button"
                  disabled={pending}
                  onClick={() =>
                    run(() => updateStatusAction(booking.id, BookingStatus.DONE))
                  }
                  className="rounded-full border border-emerald-800/20 px-3 py-1.5 text-sm text-emerald-800 hover:border-emerald-800"
                >
                  Zrobione
                </button>
              )}
              <button
                type="button"
                disabled={pending}
                onClick={() => setConfirmCancel(true)}
                className="rounded-full border border-rust/20 px-3 py-1.5 text-sm text-rust hover:border-rust"
              >
                Odwołaj
              </button>
              {confirmCancel && (
                <>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => run(() => cancelBookingAction(booking.id))}
                    className="rounded-full bg-rust px-3 py-1.5 text-sm text-white"
                  >
                    Na pewno odwołać
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => setConfirmCancel(false)}
                    className="rounded-full border border-steel/20 px-3 py-1.5 text-sm"
                  >
                    Zostaw
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-rust">{error}</p>}
    </li>
  );
}
