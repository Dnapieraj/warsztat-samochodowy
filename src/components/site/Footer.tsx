import Link from "next/link";
import { Marquee } from "@/components/site/Marquee";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";
import { WrenchMark } from "@/components/site/WrenchMark";

const NAV_COLUMN = [
  { href: "/#uslugi", label: "Usługi" },
  { href: "/#dlaczego-my", label: "Dlaczego my" },
  { href: "/#jak-to-dziala", label: "Proces" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#rezerwacja", label: "Rezerwacja" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div className="border-b border-line">
        <div className="shell flex flex-col items-center gap-8 py-20 text-center sm:items-start sm:py-28 sm:text-left">
          <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">
            Wolny slot czeka
          </p>
          <TextReveal
            as="h2"
            text="Gotowy na szybszy termin?"
            className="block max-w-4xl font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9] font-semibold tracking-[-0.01em] uppercase"
          />
          <Magnetic strength={0.2}>
            <Link
              href="/#rezerwacja"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-display text-base font-semibold tracking-[0.16em] text-bg uppercase transition-colors hover:bg-accent-bright"
            >
              Zarezerwuj termin
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Magnetic>
        </div>
      </div>

      <div className="border-b border-line">
        <Marquee
          items={["Slot Warsztat", "Rezerwacja online", "08:00 — 16:00", "Pełen serwis", "Bez telefonu"]}
          duration={40}
        />
      </div>

      <div className="shell grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-[0.2em] uppercase">
            <WrenchMark className="h-6 w-6 text-accent" />
            Slot<span className="text-accent">/</span>Warsztat
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-mute">
            Warsztat samochodowy z jednym stanowiskiem i rezerwacją online. Wymiana
            oleju, opon i przeglądy — bez telefonów i kolejek.
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">
            Nawigacja
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_COLUMN.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-sweep text-fg-dim hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">
            Kontakt
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-fg-dim">
            <li>ul. Warsztatowa 12</li>
            <li>
              <a href="tel:+48500000000" className="link-sweep hover:text-fg">
                +48 500 000 000
              </a>
            </li>
            <li>
              <a href="mailto:kontakt@slotwarsztat.pl" className="link-sweep hover:text-fg">
                kontakt@slotwarsztat.pl
              </a>
            </li>
            <li className="pt-2">
              <Link href="/login" className="link-sweep text-fg-mute hover:text-fg">
                Panel mechanika →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 font-mono text-[0.7rem] tracking-wide text-fg-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Slot Warsztat — projekt demonstracyjny</p>
          <p>Next.js · TypeScript · Prisma · PostgreSQL · Auth.js</p>
        </div>
      </div>
    </footer>
  );
}
