"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarCheck, Phone } from "lucide-react";

/** Fixed call / book stack — appears after the hero, the pattern real workshop sites use. */
export function QuickContact() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 transition-all duration-500 sm:right-6 sm:bottom-6 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href="tel:+48225550123"
        aria-label="Zadzwoń: +48 22 555 01 23"
        data-cursor="hot"
        className="group flex items-center gap-0 overflow-hidden rounded-full border border-line-strong bg-surface text-fg transition-all hover:gap-2 hover:pr-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap opacity-0 transition-all group-hover:max-w-[9rem] group-hover:opacity-100">
          +48 22 555 01 23
        </span>
      </a>
      <Link
        href="/#rezerwacja"
        aria-label="Zarezerwuj termin"
        data-cursor="hot"
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-accent text-bg transition-all hover:gap-2 hover:pr-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <CalendarCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-all group-hover:max-w-[7rem] group-hover:opacity-100">
          Zarezerwuj
        </span>
      </Link>
    </div>
  );
}
