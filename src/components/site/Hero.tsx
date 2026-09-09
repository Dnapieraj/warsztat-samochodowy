import Link from "next/link";
import { CarSilhouette } from "@/components/site/CarSilhouette";
import { HeroParallax } from "@/components/site/HeroParallax";
import { Marquee } from "@/components/site/Marquee";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";

const TICKER = [
  "Olej i filtry",
  "Hamulce",
  "Klimatyzacja",
  "Diagnostyka",
  "Opony",
  "Przegląd",
  "Pon–pt 08:00–16:00",
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      {/* backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(120% 90% at 12% -10%, rgba(255,90,31,0.20), transparent 55%), radial-gradient(90% 80% at 100% 110%, rgba(124,196,255,0.05), transparent 50%), #0a0a0b",
        }}
      />
      <HeroParallax
        className="pointer-events-none absolute -right-[8%] top-1/2 -z-10 w-[68%] min-w-[560px] -translate-y-1/2 text-fg/[0.045]"
        speed={0.1}
      >
        <CarSilhouette className="h-auto w-full" />
      </HeroParallax>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13] [background-image:linear-gradient(var(--line-strong)_1px,transparent_1px),linear-gradient(90deg,var(--line-strong)_1px,transparent_1px)] [background-size:4.5rem_4.5rem] [mask-image:radial-gradient(circle_at_25%_35%,black,transparent_78%)]"
      />

      <div className="shell relative flex flex-1 flex-col justify-center pt-32 pb-16 text-center sm:text-left">
        <div className="flex items-center justify-center gap-2.5 font-mono text-[0.7rem] tracking-[0.14em] text-fg-mute uppercase sm:justify-start sm:text-xs sm:tracking-[0.24em]">
          <span className="inline-block h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-accent" />
          Warsztat samochodowy · rezerwacja online
        </div>

        <h1 className="mt-8 font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.88] font-semibold tracking-[-0.015em] uppercase">
          <TextReveal text="Umów auto" className="block" immediate />
          <TextReveal text="bez telefonu" className="block text-accent" delay={140} immediate />
        </h1>

        <div className="mt-12 flex flex-col items-center gap-10 border-t border-line pt-8 sm:items-stretch md:flex-row md:items-start md:justify-between">
          <p className="max-w-md text-base leading-relaxed text-fg-dim">
            Wybierasz usługę, dzień i konkretną godzinę. Widzisz od razu, co jest
            wolne — zajęty slot po prostu nie da się kliknąć. Potwierdzenie
            dostajesz w tej samej sekundzie.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Magnetic strength={0.22} className="max-sm:w-full">
              <Link
                href="#rezerwacja"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 font-display text-base font-semibold tracking-[0.14em] text-bg uppercase transition-colors hover:bg-accent-bright sm:w-auto"
              >
                Zarezerwuj termin
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
            <Link
              href="#uslugi"
              className="inline-flex w-full items-center justify-center rounded-full border border-line-strong px-7 py-4 font-display text-base font-semibold tracking-[0.14em] uppercase transition-colors hover:border-fg hover:bg-fg hover:text-bg sm:w-auto"
            >
              Zobacz usługi
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-y border-line">
        <Marquee items={TICKER} />
      </div>
    </section>
  );
}
