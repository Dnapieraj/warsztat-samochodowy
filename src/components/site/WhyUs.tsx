import { CalendarClock, MonitorSmartphone, ShieldCheck, Wrench } from "lucide-react";
import { CountUp } from "@/components/site/CountUp";
import { Reveal } from "@/components/site/Reveal";
import { WrenchMark } from "@/components/site/WrenchMark";

const FEATURES = [
  {
    icon: MonitorSmartphone,
    title: "Rezerwacja online",
    description:
      "Bez dzwonienia i czekania na odbiór telefonu. Wybierasz usługę, dzień i godzinę w formularzu — masz potwierdzenie od razu.",
  },
  {
    icon: Wrench,
    title: "Jedno stanowisko, pełna uwaga",
    description:
      "Nie rozdzielamy uwagi na kilka aut na raz. Twój samochód ma zarezerwowaną godzinę i mechanika, który się nim zajmuje.",
  },
  {
    icon: CalendarClock,
    title: "Status na żywo",
    description:
      "Nowa, potwierdzona, zrobiona — mechanik aktualizuje status Twojej rezerwacji w panelu, więc wiesz, na czym stoisz.",
  },
];

export function WhyUs() {
  return (
    <section id="dlaczego-my" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Dlaczego Slot Warsztat"
            title="Mniej czekania, więcej jasności"
            description="Zbudowaliśmy prosty proces rezerwacji, żeby umówienie wizyty zajmowało minutę, nie pół dnia telefonowania."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl bg-steel p-7 text-paper shadow-[0_30px_60px_-30px_rgba(20,25,26,0.55)]">
              <div aria-hidden className="bg-grain pointer-events-none absolute inset-0 opacity-30" />
              <WrenchMark className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 text-white/[0.06]" />
              <div className="relative">
                <p className="text-xs font-semibold tracking-[0.2em] text-orange-200 uppercase">
                  Zero podwójnych rezerwacji
                </p>
                <p className="mt-3 font-display text-6xl font-semibold">
                  <CountUp value={100} suffix="%" />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">
                  Każda godzina jest zajęta w bazie w momencie rezerwacji — dwie osoby
                  nigdy nie wpadną na ten sam slot.
                </p>
              </div>
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rust text-white">
                <ShieldCheck className="h-5 w-5" strokeWidth={2} aria-hidden />
              </span>
            </div>
          </Reveal>

          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 90}>
              <div className="group h-full rounded-3xl border border-line bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-rust/40 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(36,48,53,0.3)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-steel text-paper transition-colors duration-300 group-hover:bg-rust">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-wide text-ink uppercase">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold tracking-[0.2em] text-rust uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-wide text-ink uppercase sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-ink/65">{description}</p>
      )}
    </div>
  );
}
