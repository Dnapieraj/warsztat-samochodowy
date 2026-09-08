import { CalendarClock, MonitorSmartphone, ShieldCheck, Wrench } from "lucide-react";
import { CountUp } from "@/components/site/CountUp";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";

const FEATURES = [
  {
    icon: MonitorSmartphone,
    title: "Rezerwacja online",
    description:
      "Bez dzwonienia i czekania na odbiór telefonu. Usługa, dzień, godzina — potwierdzenie od razu.",
  },
  {
    icon: Wrench,
    title: "Jedno stanowisko",
    description:
      "Nie rozdzielamy uwagi na kilka aut naraz. Twój samochód ma zarezerwowaną godzinę i mechanika.",
  },
  {
    icon: CalendarClock,
    title: "Status na żywo",
    description:
      "Nowa, potwierdzona, zrobiona — mechanik aktualizuje status w panelu, więc wiesz, na czym stoisz.",
  },
];

export function WhyUs() {
  return (
    <Section id="dlaczego-my" className="border-t border-line bg-bg-raise">
      <SectionHeading
        eyebrow="Dlaczego Slot Warsztat"
        title="Mniej czekania, więcej jasności"
        description="Prosty proces rezerwacji, żeby umówienie wizyty zajmowało minutę, nie pół dnia telefonowania."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:row-span-2">
          <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-line-strong bg-accent p-8 text-bg">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-bg/20"
            />
            <p className="font-mono text-xs tracking-[0.24em] uppercase">
              Zero podwójnych rezerwacji
            </p>
            <div>
              <p className="font-display text-7xl font-semibold leading-none">
                <CountUp value={100} suffix="%" />
              </p>
              <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-bg/80">
                Każda godzina trafia do bazy w momencie rezerwacji — dwie osoby
                nigdy nie wpadną na ten sam slot.
              </p>
            </div>
            <ShieldCheck className="h-8 w-8" strokeWidth={1.5} aria-hidden />
          </div>
        </Reveal>

        {FEATURES.map(({ icon: Icon, title, description }, index) => (
          <Reveal key={title} delay={index * 90}>
            <div
              data-cursor="hot"
              className="group h-full rounded-3xl border border-line bg-bg p-8 transition-colors duration-500 hover:border-line-strong hover:bg-surface"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-bg">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-wide uppercase">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
