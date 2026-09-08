"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBookingAction, fetchSlotsAction, type SlotDto } from "@/app/actions/booking";
import { useRovingRadio } from "@/components/booking/useRovingRadio";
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

const weekdayFormatter = new Intl.DateTimeFormat("pl-PL", { weekday: "short", timeZone: "UTC" });
const dayNumberFormatter = new Intl.DateTimeFormat("pl-PL", { day: "numeric", timeZone: "UTC" });
const monthFormatter = new Intl.DateTimeFormat("pl-PL", { month: "short", timeZone: "UTC" });

function labelForDateKey(dateKey: string) {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  return {
    weekday: weekdayFormatter.format(date).replace(".", ""),
    dayNumber: dayNumberFormatter.format(date),
    month: monthFormatter.format(date).replace(".", ""),
  };
}

export function BookingForm({ services, initialDateKey, initialSlots, openHour, closeHour }: Props) {
  const router = useRouter();
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [dateKey, setDateKey] = useState(initialDateKey);
  const [startHour, setStartHour] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [note, setNote] = useState("");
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
  const freeCount = slots?.filter((s) => s.available).length ?? 0;
  const selectedService = services.find((s) => s.id === serviceId);
  const noteRequired = /inn[ey]|opisz|diagnost|uster/i.test(selectedService?.name ?? "");
  const noteTrimmed = note.trim();

  function pickDay(day: string) {
    setDateKey(day);
    setStartHour(null);
  }

  const serviceRadio = useRovingRadio({
    values: services.map((s) => s.id),
    selected: serviceId || null,
    onSelect: setServiceId,
  });
  const dayRadio = useRovingRadio({
    values: days,
    selected: dateKey,
    onSelect: pickDay,
  });
  const hourRadio = useRovingRadio<number>({
    values: (slots ?? []).map((s) => s.startHour),
    selected: startHour,
    onSelect: setStartHour,
    isDisabled: (h) =>
      pending || !(slots ?? []).find((s) => s.startHour === h)?.available,
  });

  useEffect(() => {
    if (slotCache[dateKey]) return;
    let cancelled = false;
    fetchSlotsAction(dateKey)
      .then((next) => {
        if (!cancelled) setSlotCache((prev) => ({ ...prev, [dateKey]: next }));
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

    if (!serviceId) return setFormError("Wybierz usługę.");
    if (startHour === null) return setFormError("Wybierz wolną godzinę.");
    if (noteRequired && noteTrimmed.length < 10) {
      return setFormError("Opisz krótko, co się dzieje z autem (min. 10 znaków).");
    }

    startTransition(async () => {
      const result = await createBookingAction({
        serviceId,
        dateKey,
        startHour,
        customerName,
        customerPhone,
        note: noteTrimmed || undefined,
      });

      if (!result.ok) {
        setFormError(result.error);
        const next = await fetchSlotsAction(dateKey);
        setSlotCache((prev) => ({ ...prev, [dateKey]: next }));
        setStartHour(null);
        return;
      }

      router.push(`/rezerwacja/potwierdzenie/${result.token}`);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-12 text-left">
      {/* 1 — service */}
      <fieldset>
        <StepHeading
          step={1}
          title="Usługa"
          hint={selectedService ? `${selectedService.durationMin} min na stanowisku` : undefined}
        />
        <div
          {...serviceRadio.groupProps}
          aria-label="Usługa"
          className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const selected = service.id === serviceId;
            return (
              <button
                key={service.id}
                type="button"
                {...serviceRadio.getRadioProps(service.id)}
                onClick={() => setServiceId(service.id)}
                className={`flex flex-col rounded-2xl border p-4 text-left transition-colors duration-300 ${
                  selected
                    ? "border-accent bg-accent/10"
                    : "border-line bg-surface hover:border-line-strong"
                }`}
              >
                <span className="font-display text-base font-semibold tracking-wide uppercase">
                  {service.name}
                </span>
                <span className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-fg-dim">
                  {service.description}
                </span>
                <span className="mt-3 font-mono text-[0.6rem] tracking-widest text-accent uppercase">
                  {service.durationMin} min
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 2 — day */}
      <fieldset>
        <StepHeading step={2} title="Dzień" />
        <div
          {...dayRadio.groupProps}
          aria-label="Dzień"
          data-lenis-prevent
          className="-mx-1 mt-4 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {days.map((day) => {
            const selected = day === dateKey;
            const label = labelForDateKey(day);
            return (
              <button
                key={day}
                type="button"
                {...dayRadio.getRadioProps(day)}
                onClick={() => pickDay(day)}
                className={`flex w-14 shrink-0 snap-start flex-col items-center gap-0.5 rounded-xl border py-2.5 transition-colors duration-300 ${
                  selected
                    ? "border-accent bg-accent text-bg"
                    : "border-line bg-surface hover:border-line-strong"
                }`}
              >
                <span className="font-mono text-[0.55rem] tracking-wide uppercase opacity-60">
                  {label.weekday}
                </span>
                <span className="font-display text-xl font-semibold leading-none">
                  {label.dayNumber}
                </span>
                <span className="font-mono text-[0.55rem] uppercase opacity-60">
                  {label.month}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 3 — hour */}
      <fieldset>
        <StepHeading
          step={3}
          title={`Godzina · ${formatHour(openHour)}–${formatHour(closeHour)}`}
          hint={slots ? `${freeCount} wolnych` : "ładuję…"}
        />
        <p className="mt-2 text-xs text-fg-mute">Zajęty albo miniony slot nie da się kliknąć.</p>
        <div
          {...hourRadio.groupProps}
          aria-label="Godzina"
          className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4"
        >
          {!slots &&
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-[4.75rem] animate-pulse rounded-xl border border-line bg-surface" />
            ))}
          {(slots ?? []).map((slot) => {
            const selected = startHour === slot.startHour;
            return (
              <button
                key={slot.startHour}
                type="button"
                {...hourRadio.getRadioProps(slot.startHour)}
                disabled={!slot.available || pending}
                onClick={() => setStartHour(slot.startHour)}
                className={`rounded-xl border px-3 py-3 font-display text-lg font-semibold tracking-wide transition-colors duration-200 ${
                  !slot.available
                    ? "cursor-not-allowed border-line bg-bg text-fg-mute/40 line-through"
                    : selected
                      ? "border-accent bg-accent text-bg"
                      : "border-line bg-surface hover:border-accent"
                }`}
              >
                {formatHour(slot.startHour)}
                {!slot.available && (
                  <span className="mt-1 block font-mono text-[0.55rem] font-medium tracking-widest no-underline uppercase">
                    {slot.reason === "taken" ? "zajęte" : "minęło"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 4 — details */}
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <StepHeading step={4} title="Twoje dane" className="sm:col-span-2" />
        <Field label="Imię" name="customerName" autoComplete="name" placeholder="Jan Kowalski" value={customerName} onChange={setCustomerName} />
        <Field label="Telefon" name="customerPhone" autoComplete="tel" inputMode="tel" placeholder="500 123 456" value={customerPhone} onChange={setCustomerPhone} />

        <label className="block sm:col-span-2">
          <span className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">
            <span>
              {noteRequired ? "Opis usterki" : "Co się dzieje z autem?"}
              {noteRequired ? (
                <span className="text-accent"> — wymagane</span>
              ) : (
                <span className="text-fg-mute"> — opcjonalnie</span>
              )}
            </span>
            <span className={noteTrimmed.length > 1000 ? "text-accent" : "text-fg-mute/60"}>
              {noteTrimmed.length}/1000
            </span>
          </span>
          <textarea
            name="note"
            rows={noteRequired ? 4 : 3}
            maxLength={1200}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              noteRequired
                ? "Np. stuka w przednim zawieszeniu przy wybojach, od tygodnia, głównie z lewej strony."
                : "Objawy, od kiedy, co już było robione — cokolwiek pomoże mechanikowi się przygotować."
            }
            className="mt-2 w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-fg outline-none transition-colors placeholder:text-fg-mute/50 focus:border-accent"
          />
        </label>
      </fieldset>

      {formError && (
        <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent-bright" role="alert">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 font-display text-lg font-semibold tracking-[0.16em] text-bg uppercase transition-colors hover:bg-accent-bright disabled:opacity-60"
      >
        {pending ? "Zapisuję…" : "Rezerwuję termin"}
        {!pending && <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
      </button>
    </form>
  );
}

function StepHeading({
  step,
  title,
  hint,
  className = "",
}: {
  step: number;
  title: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 ${className}`}>
      <h3 className="flex items-center gap-3 font-display text-xl font-semibold tracking-wide uppercase">
        <span className="font-mono text-sm text-accent">{String(step).padStart(2, "0")}</span>
        {title}
      </h3>
      {hint && <span className="font-mono text-[0.65rem] tracking-widest text-fg-mute uppercase">{hint}</span>}
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  autoComplete,
  inputMode,
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  inputMode?: "tel";
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">{label}</span>
      <input
        required
        name={name}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-fg outline-none transition-colors placeholder:text-fg-mute/50 focus:border-accent"
      />
    </label>
  );
}
