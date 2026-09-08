import Link from "next/link";
import { CarSilhouette } from "@/components/site/CarSilhouette";
import { WrenchMark } from "@/components/site/WrenchMark";

const NAV_COLUMN = [
  { href: "/#uslugi", label: "Usługi" },
  { href: "/#dlaczego-my", label: "Dlaczego my" },
  { href: "/#jak-to-dziala", label: "Jak to działa" },
  { href: "/#opinie", label: "Opinie" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-steel text-paper">
      <div aria-hidden className="bg-grain pointer-events-none absolute inset-0 opacity-25" />
      <CarSilhouette className="pointer-events-none absolute -top-6 -right-20 h-40 w-auto text-white/[0.05]" />

      <div className="relative border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-12 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-orange-200 uppercase">
            Wolny slot czeka
          </p>
          <h2 className="font-display max-w-xl text-3xl leading-tight font-semibold tracking-wide uppercase sm:text-4xl">
            Gotowy na szybszy termin w warsztacie?
          </h2>
          <Link
            href="/#rezerwacja"
            className="inline-flex items-center justify-center rounded-full bg-rust px-8 py-4 font-display text-lg font-semibold tracking-[0.12em] text-white uppercase shadow-[0_16px_32px_-12px_rgba(194,74,22,0.55)] transition hover:-translate-y-0.5 hover:bg-rust-dark"
          >
            Zarezerwuj termin
          </Link>
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-display text-2xl font-semibold tracking-[0.14em] uppercase">
            <WrenchMark className="h-7 w-7 text-rust" />
            Slot Warsztat
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/65">
            Warsztat samochodowy z jednym stanowiskiem i rezerwacją online. Wymiana
            oleju, opon i przeglądy — bez telefonów i czekania w kolejce.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-paper/50 uppercase">
            Nawigacja
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_COLUMN.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/75 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="#rezerwacja" className="text-paper/75 hover:text-paper">
                Rezerwacja
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-paper/50 uppercase">
            Kontakt
          </p>
          <ul className="mt-4 space-y-2 text-sm text-paper/75">
            <li>ul. Garażowa 8, Warszawa</li>
            <li>
              <a href="tel:+48225550123" className="hover:text-paper">
                +48 22 555 01 23
              </a>
            </li>
            <li>
              <a href="mailto:kontakt@slotwarsztat.pl" className="hover:text-paper">
                kontakt@slotwarsztat.pl
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-paper/50 uppercase">
            Godziny
          </p>
          <ul className="mt-4 space-y-2 text-sm text-paper/75">
            <li>Pon–pt: 8:00–16:00</li>
            <li>Sob–niedz: zamknięte</li>
            <li className="pt-2">
              <Link href="/login" className="text-paper/60 hover:text-paper">
                Panel mechanika →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {year} Slot Warsztat. Projekt demonstracyjny.</p>
          <p>Next.js · TypeScript · Prisma · PostgreSQL · NextAuth</p>
        </div>
      </div>
    </footer>
  );
}
