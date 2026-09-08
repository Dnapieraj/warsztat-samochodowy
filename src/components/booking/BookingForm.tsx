"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBookingAction, fetchSlotsAction, type SlotDto } from "@/app/actions/booking";
import { addDaysToDateKey, formatHour, todayDateKey } from "@/lib/dates";

type ServiceOption = {
  id: string;
  name: string;
  description: string;
  durationMin: number;
};

type Props = {
  services: ServiceOption[];
  initialDateKey: string;
  initialSlots: SlotDto[];
  openHour: number;
  closeHour: number;
};

const DAY_COUNT = 14;

const weekdayFormatter = new Intl.DateTimeFormat("pl-PL", {
  weekday: "short",
  timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("pl-PL", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function labelForDateKey(dateKey: string) {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  return {
    weekday: weekdayFormatter.format(date).replace(".", ""),
    day: dayFormatter.format(date),
  };
}

export function BookingForm({
  services,
  initialDateKey,
  initialSlots,
  openHour,
  closeHour,
}: Props) {
  const router = useRouter();
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [dateKey, setDateKey] = useState(initialDateKey);
  const [startHour, setStartHour] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [slotCache, setSlotCache] = useState<Record<string, SlotDto[]>>({
    [initialDateKey]: initialSlots,
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const days = useMemo(() => {
    const today = todayDateKey();
    return Array.from({ length: DAY_COUNT }, (_, index) => addDaysToDateKey(today, index));
  }, []);

  const slots = slotCache[dateKey];

  useEffect(() => {
    if (slotCache[dateKey]) return;

    let cancelled = false;
    fetchSlotsAction(dateKey)
      .then((next) => {
        if (!cancelled) {
          setSlotCache((prev) => ({ ...prev, [dateKey]: next }));
        }
      })
      .catch(() => {
        if (!cancelled) setFormError("Nie udało się pobrać wolnych godzin.");
      });

    return () => {
      cancelled = true;
    };
  }, [dateKey, slotCache]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!serviceId) {
      setFormError("Wybierz usługę.");
      return;
    }
    if (startHour === null) {
      setFormError("Wybierz wolną godzinę.");
      return;
    }

    startTransition(async () => {
      const result = await createBookingAction({
        serviceId,
        dateKey,
        startHour,
        customerName,
        customerPhone,
      });

      if (!result.ok) {
        setFormError(result.error);
        const next = await fetchSlotsAction(dateKey);
        setSlotCache((prev) => ({ ...prev, [dateKey]: next }));
        setStartHour(null);
        return;
      }

      router.push(`/rezerwacja/potwierdzenie/${result.bookingId}`);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <section>
        <StepHeading step={1} title="Usługa" />
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {services.map((service) => {
            const selected = service.id === serviceId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setServiceId(service.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-rust bg-white shadow-[0_8px_24px_rgba(194,74,22,0.12)]"
                    : "border-line bg-white/70 hover:border-rust/40"
                }`}
              >
                <p className="font-display text-xl font-semibold tracking-wide uppercase">
                  {service.name}
                </p>
                <p className="mt-1 text-sm text-ink/70">{service.description}</p>
                <p className="mt-3 text-xs font-medium tracking-wide text-rust uppercase">
                  {service.durationMin} min
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <StepHeading step={2} title="Dzień" />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {days.map((day) => {
            const selected = day === dateKey;
            const label = labelForDateKey(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => {
                  setDateKey(day);
                  setStartHour(null);
                }}
                className={`min-w-[4.75rem] rounded-2xl border px-3 py-3 text-center ${
                  selected
                    ? "border-steel bg-steel text-paper"
                    : "border-line bg-white/70 text-ink hover:border-steel/40"
                }`}
              >
                <span className="block text-[11px] uppercase tracking-wide opacity-70">
                  {label.weekday}
                </span>
                <span className="font-display text-lg font-semibold">{label.day}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <StepHeading
          step={3}
          title={`Godzina · ${formatHour(openHour)}–${formatHour(closeHour)}`}
        />
        <p className="mt-1 text-sm text-ink/60">Zajęty albo miniony slot nie da się kliknąć.</p>
        {!slots && (
          <p className="mt-3 text-sm text-ink/50">Ładuję godziny…</p>
        )}
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {(slots ?? []).map((slot) => {
            const selected = startHour === slot.startHour;
            return (
              <button
                key={slot.startHour}
                type="button"
                disabled={!slot.available || pending}
                onClick={() => setStartHour(slot.startHour)}
                className={`rounded-xl border px-3 py-3 font-display text-lg font-semibold tracking-wide ${
                  !slot.available
                    ? "cursor-not-allowed border-line bg-sand/60 text-ink/35 line-through"
                    : selected
                      ? "border-rust bg-rust text-white"
                      : "border-line bg-white hover:border-rust"
                }`}
              >
                {formatHour(slot.startHour)}
                {!slot.available && (
                  <span className="mt-1 block text-[10px] font-sans font-medium tracking-wide no-underline uppercase">
                    {slot.reason === "taken" ? "zajęte" : "minęło"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <StepHeading step={4} title="Twoje dane" className="sm:col-span-2" />
        <label className="block">
          <span className="text-sm font-medium">Imię</span>
          <input
            required
            name="customerName"
            autoComplete="name"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 outline-none ring-rust/30 focus:ring-2"
            placeholder="Jan Kowalski"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Telefon</span>
          <input
            required
            name="customerPhone"
            autoComplete="tel"
            inputMode="tel"
            value={customerPhone}
            onChange={(event) => setCustomerPhone(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 outline-none ring-rust/30 focus:ring-2"
            placeholder="500 123 456"
          />
        </label>
      </section>

      {formError && (
        <p className="rounded-xl border border-rust/30 bg-rust/10 px-4 py-3 text-sm text-rust-dark">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-rust px-6 py-4 font-display text-xl font-semibold tracking-[0.14em] text-white uppercase hover:bg-rust-dark disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Zapisuję…" : "Rezerwuję termin"}
      </button>
    </form>
  );
}

function StepHeading({
  step,
  title,
  className = "",
}: {
  step: number;
  title: string;
  className?: string;
}) {
  return (
    <h2 className={`flex items-center gap-3 font-display text-2xl font-semibold tracking-wide uppercase ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-steel text-sm text-paper">
        {step}
      </span>
      {title}
    </h2>
  );
}
