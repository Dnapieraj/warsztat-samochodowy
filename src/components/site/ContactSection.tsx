import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { Magnetic } from "@/components/motion/Magnetic";

const ROWS = [
  {
    icon: MapPin,
    label: "Adres",
    value: "ul. Garażowa 8, 00-000 Warszawa",
    href: "https://www.google.com/maps/search/?api=1&query=ul.+Gara%C5%BCowa+8+Warszawa",
  },
  { icon: Phone, label: "Telefon", value: "+48 22 555 01 23", href: "tel:+48225550123" },
  { icon: Mail, label: "E-mail", value: "kontakt@slotwarsztat.pl", href: "mailto:kontakt@slotwarsztat.pl" },
];

export function ContactSection() {
  return (
    <Section id="kontakt" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading eyebrow="Kontakt" title="Wpadnij albo zarezerwuj online" />

        <div className="grid gap-3">
          {ROWS.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 70}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                data-cursor="hot"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg px-6 py-5 transition-colors hover:border-line-strong hover:bg-surface"
              >
                <span className="flex items-center gap-4">
                  <Icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
                  <span>
                    <span className="block font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-fg">{value}</span>
                  </span>
                </span>
                <span className="text-fg-mute transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={220}>
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-bg px-6 py-5">
              <Clock className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
              <div className="text-sm">
                <p className="text-fg">Poniedziałek–piątek, 08:00–16:00</p>
                <p className="text-fg-mute">Sobota, niedziela — zamknięte</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <Magnetic strength={0.2}>
              <Link
                href="#rezerwacja"
                data-cursor="hot"
                className="mt-2 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-display text-sm font-semibold tracking-[0.16em] text-bg uppercase transition-colors hover:bg-accent-bright"
              >
                Zarezerwuj termin online →
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
