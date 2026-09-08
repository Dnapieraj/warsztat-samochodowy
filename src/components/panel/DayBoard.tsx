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
  note: string | null;
};

export function DayBoard({ bookings }: { bookings: BoardBooking[] }) {
  if (bookings.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center font-mono text-sm text-fg-mute">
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
    <li
      className={`rounded-2xl border border-line bg-surface p-5 transition-opacity sm:p-6 ${
        cancelled ? "opacity-55" : ""
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-5">
          <span className="font-display text-3xl font-semibold text-accent tabular-nums">
            {formatHour(booking.startHour)}
          </span>
          <span className="h-full w-px bg-line" />
          <div>
            <p className="text-lg font-medium text-fg">{booking.customerName}</p>
            <a
              href={`tel:${booking.customerPhone}`}
              className="link-sweep font-mono text-xs text-fg-mute hover:text-fg"
            >
              {booking.customerPhone}
            </a>
            <p className="mt-2 text-sm text-fg-dim">{booking.serviceName}</p>
            {booking.note && (
              <p className="mt-3 max-w-prose rounded-lg border-l-2 border-accent/50 bg-bg px-3 py-2 text-sm leading-relaxed whitespace-pre-line text-fg-dim">
                {booking.note}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span
            className={`rounded-full px-3 py-1 font-mono text-[0.6rem] font-semibold tracking-widest uppercase ring-1 ${STATUS_CLASS[booking.status]}`}
          >
            {STATUS_LABEL[booking.status]}
          </span>

          {!cancelled && (
            <div className="flex flex-wrap gap-2">
              {booking.status !== BookingStatus.CONFIRMED && booking.status !== BookingStatus.DONE && (
                <ActionButton
                  onClick={() => run(() => updateStatusAction(booking.id, BookingStatus.CONFIRMED))}
                  disabled={pending}
                >
                  Potwierdź
                </ActionButton>
              )}
              {booking.status !== BookingStatus.DONE && (
                <ActionButton
                  tone="ok"
                  onClick={() => run(() => updateStatusAction(booking.id, BookingStatus.DONE))}
                  disabled={pending}
                >
                  Zrobione
                </ActionButton>
              )}
              {!confirmCancel ? (
                <ActionButton tone="accent" onClick={() => setConfirmCancel(true)} disabled={pending}>
                  Odwołaj
                </ActionButton>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => run(() => cancelBookingAction(booking.id))}
                    className="rounded-full bg-accent px-3 py-1.5 font-mono text-[0.65rem] tracking-widest text-bg uppercase"
                  >
                    Na pewno
                  </button>
                  <ActionButton onClick={() => setConfirmCancel(false)} disabled={pending}>
                    Zostaw
                  </ActionButton>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {error && <p className="mt-3 font-mono text-xs text-accent-bright">{error}</p>}
    </li>
  );
}

function ActionButton({
  children,
  onClick,
  disabled,
  tone = "default",
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tone?: "default" | "ok" | "accent";
}) {
  const toneClass = {
    default: "border-line-strong text-fg-dim hover:border-fg hover:text-fg",
    ok: "border-ok/30 text-ok hover:border-ok",
    accent: "border-accent/30 text-accent hover:border-accent",
  }[tone];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-cursor="hot"
      className={`rounded-full border px-3 py-1.5 font-mono text-[0.65rem] tracking-widest uppercase transition-colors disabled:opacity-50 ${toneClass}`}
    >
      {children}
    </button>
  );
}
