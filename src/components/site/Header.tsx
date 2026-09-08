import Link from "next/link";
import { auth } from "@/auth";
import { HeaderShell } from "@/components/site/HeaderShell";
import { MobileNav } from "@/components/site/MobileNav";
import { Magnetic } from "@/components/motion/Magnetic";
import { WrenchMark } from "@/components/site/WrenchMark";

export const NAV_ITEMS = [
  { href: "/#uslugi", label: "Usługi" },
  { href: "/#dlaczego-my", label: "Dlaczego my" },
  { href: "/#jak-to-dziala", label: "Proces" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#kontakt", label: "Kontakt" },
];

export async function Header() {
  const session = await auth();
  const authLink = session?.user
    ? { href: "/panel", label: "Panel mechanika" }
    : { href: "/login", label: "Logowanie" };

  return (
    <HeaderShell>
      <div className="shell flex items-center justify-between py-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Slot Warsztat — strona główna"
        >
          <WrenchMark className="h-7 w-7 text-accent transition-transform duration-500 group-hover:rotate-[-18deg]" />
          <span className="font-display text-xl font-semibold tracking-[0.22em] uppercase">
            Slot<span className="text-accent">/</span>Warsztat
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-[0.8rem] font-medium tracking-wide text-fg-dim lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-sweep py-1 transition-colors hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={authLink.href}
            className="link-sweep text-[0.8rem] font-medium tracking-wide text-fg-dim transition-colors hover:text-fg"
          >
            {authLink.label}
          </Link>
          <Magnetic>
            <Link
              href="/#rezerwacja"
              data-cursor="hot"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-sm font-semibold tracking-[0.16em] text-bg uppercase transition-colors hover:bg-accent-bright"
            >
              Zarezerwuj
              <span aria-hidden>→</span>
            </Link>
          </Magnetic>
        </div>

        <MobileNav navItems={NAV_ITEMS} authLink={authLink} />
      </div>
    </HeaderShell>
  );
}
