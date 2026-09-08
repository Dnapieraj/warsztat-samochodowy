"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = { href: string; label: string };

export function MobileNav({
  navItems,
  authLink,
}: {
  navItems: NavItem[];
  authLink: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    return () => document.documentElement.classList.remove("lenis-stopped");
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Zamknij menu" : "Otwórz menu"}
        className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[5px]"
      >
        <span
          className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
        />
        <span className={`h-px w-6 bg-fg transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
        <span
          className={`h-px w-6 bg-fg transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
        />
      </button>

      <div
        className={`fixed inset-0 z-50 bg-bg transition-[opacity,visibility] duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="grain-layer" aria-hidden />
        <nav className="shell flex h-full flex-col justify-center gap-1">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-display text-4xl font-semibold tracking-wide uppercase transition-colors hover:text-accent"
              style={{
                transitionDelay: open ? `${120 + i * 45}ms` : "0ms",
                transform: open ? "none" : "translateY(20px)",
                opacity: open ? 1 : 0,
                transitionProperty: "transform, opacity, color",
                transitionDuration: "600ms",
                transitionTimingFunction: "var(--ease-out-expo)",
              }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href={authLink.href}
              onClick={() => setOpen(false)}
              className="rounded-full border border-line-strong px-5 py-3 text-center font-display text-sm font-semibold tracking-[0.16em] uppercase"
            >
              {authLink.label}
            </Link>
            <Link
              href="/#rezerwacja"
              onClick={() => setOpen(false)}
              className="rounded-full bg-accent px-5 py-3 text-center font-display text-sm font-semibold tracking-[0.16em] text-bg uppercase"
            >
              Zarezerwuj termin
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
