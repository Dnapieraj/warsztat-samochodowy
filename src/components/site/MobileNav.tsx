"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

type NavItem = { href: string; label: string };

export function MobileNav({
  navItems,
  authLink,
}: {
  navItems: NavItem[];
  authLink: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Zamknij menu" : "Otwórz menu"}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-steel/20 text-steel"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-paper/98 px-4 py-4 shadow-[0_20px_40px_-25px_rgba(36,48,53,0.35)] backdrop-blur">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-ink/80 hover:bg-white hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={authLink.href}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-steel px-3 py-2.5 text-base font-medium text-paper"
            >
              {authLink.label}
            </Link>
            <Link
              href="#rezerwacja"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-rust px-3 py-2.5 text-center text-base font-semibold tracking-wide text-white uppercase"
            >
              Zarezerwuj termin
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
