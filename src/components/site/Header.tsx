import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import { auth } from "@/auth";
import { MobileNav } from "@/components/site/MobileNav";
import { WrenchMark } from "@/components/site/WrenchMark";

const NAV_ITEMS = [
  { href: "/#uslugi", label: "Usługi" },
  { href: "/#dlaczego-my", label: "Dlaczego my" },
  { href: "/#jak-to-dziala", label: "Jak to działa" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#kontakt", label: "Kontakt" },
];

export async function Header() {
  const session = await auth();
  const authLink = session?.user
    ? { href: "/panel", label: "Panel mechanika" }
    : { href: "/login", label: "Logowanie" };

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="hidden border-b border-line/60 bg-steel text-paper/80 md:block">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-2 text-xs tracking-wide">
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-rust" aria-hidden />
            Pon–pt 8:00–16:00 · sob–niedz zamknięte
          </span>
          <a href="tel:+48225550123" className="flex items-center gap-2 hover:text-paper">
            <Phone className="h-3.5 w-3.5 text-rust" aria-hidden />
            +48 22 555 01 23
          </a>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <WrenchMark className="h-8 w-8 text-rust" />
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-steel uppercase">
              Slot
            </span>
            <span className="font-display text-2xl font-semibold tracking-[0.12em] text-rust uppercase">
              Warsztat
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/70 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={authLink.href}
            className="rounded-full border border-steel/20 px-4 py-2 text-sm font-medium text-steel hover:border-steel hover:bg-white"
          >
            {authLink.label}
          </Link>
          <Link
            href="#rezerwacja"
            className="rounded-full bg-rust px-5 py-2 text-sm font-semibold tracking-wide text-white uppercase hover:bg-rust-dark"
          >
            Zarezerwuj
          </Link>
        </div>

        <MobileNav navItems={NAV_ITEMS} authLink={authLink} />
      </div>
    </header>
  );
}
