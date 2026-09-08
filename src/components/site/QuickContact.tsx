import { CalendarCheck, Phone } from "lucide-react";

/** Fixed quick-action stack, the "call us / book now" pattern real workshop sites use. */
export function QuickContact() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href="tel:+48225550123"
        aria-label="Zadzwoń: +48 22 555 01 23"
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-steel text-paper shadow-[0_16px_32px_-14px_rgba(20,25,26,0.6)] transition-all hover:gap-2 hover:pr-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <Phone className="h-5 w-5" strokeWidth={2} aria-hidden />
        </span>
        <span className="max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap opacity-0 transition-all group-hover:max-w-[9rem] group-hover:opacity-100">
          +48 22 555 01 23
        </span>
      </a>
      <a
        href="#rezerwacja"
        aria-label="Zarezerwuj termin"
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-rust text-white shadow-[0_16px_32px_-14px_rgba(194,74,22,0.65)] transition-all hover:gap-2 hover:pr-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <CalendarCheck className="h-5 w-5" strokeWidth={2} aria-hidden />
        </span>
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-all group-hover:max-w-[7rem] group-hover:opacity-100">
          Zarezerwuj
        </span>
      </a>
    </div>
  );
}
