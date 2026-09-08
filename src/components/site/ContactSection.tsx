import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CarSilhouette } from "@/components/site/CarSilhouette";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/WhyUs";

export function ContactSection() {
  return (
    <section id="kontakt" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="Kontakt" title="Wpadnij albo zarezerwuj online" />
        </Reveal>

        <Reveal delay={100} className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <ContactRow
              icon={MapPin}
              label="Adres"
              value="ul. Garażowa 8, 00-000 Warszawa"
              href="https://www.google.com/maps/search/?api=1&query=ul.+Gara%C5%BCowa+8+Warszawa"
            />
            <ContactRow
              icon={Phone}
              label="Telefon"
              value="+48 22 555 01 23"
              href="tel:+48225550123"
            />
            <ContactRow
              icon={Mail}
              label="E-mail"
              value="kontakt@slotwarsztat.pl"
              href="mailto:kontakt@slotwarsztat.pl"
            />
            <div className="flex items-start gap-4 rounded-2xl border border-line bg-white/70 p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-rust" aria-hidden />
              <div className="text-sm">
                <p className="font-semibold text-ink">Godziny pracy</p>
                <p className="mt-1 text-ink/65">Poniedziałek–piątek, 8:00–16:00</p>
                <p className="text-ink/50">Sobota, niedziela — zamknięte</p>
              </div>
            </div>

            <Link
              href="#rezerwacja"
              className="inline-flex items-center justify-center rounded-full bg-rust px-6 py-3.5 font-display text-base font-semibold tracking-[0.12em] text-white uppercase hover:bg-rust-dark"
            >
              Zarezerwuj termin online
            </Link>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-steel">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(194,74,22,0.28),transparent_45%)]"
            />
            <div aria-hidden className="bg-grain pointer-events-none absolute inset-0 opacity-30" />
            <svg
              viewBox="0 0 400 320"
              className="absolute inset-0 h-full w-full text-white/10"
              aria-hidden
            >
              <path
                d="M0 120 C60 90, 120 150, 180 110 S 300 60, 400 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M0 220 C80 200, 140 260, 220 220 S 340 180, 400 220"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M40 0 C60 80, 20 160, 60 320"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              <path
                d="M340 0 C320 100, 360 200, 320 320"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
            </svg>
            <CarSilhouette className="pointer-events-none absolute -right-10 -bottom-6 h-32 w-auto text-white/10" />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/95 px-6 py-5 text-center shadow-[0_20px_45px_-25px_rgba(0,0,0,0.5)] backdrop-blur">
                <MapPin className="h-6 w-6 text-rust" aria-hidden />
                <p className="font-display text-lg font-semibold tracking-wide text-ink uppercase">
                  Slot Warsztat
                </p>
                <p className="text-sm text-ink/60">ul. Garażowa 8, Warszawa</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-start gap-4 rounded-2xl border border-line bg-white/70 p-5 transition hover:border-rust/40 hover:bg-white"
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-rust" aria-hidden />
      <div className="text-sm">
        <p className="font-semibold text-ink">{label}</p>
        <p className="mt-1 text-ink/65">{value}</p>
      </div>
    </a>
  );
}
