import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { iconForService } from "@/lib/service-icons";

type ServiceItem = {
  id: string;
  name: string;
  description: string;
  durationMin: number;
};

export function ServicesShowcase({ services }: { services: ServiceItem[] }) {
  return (
    <section id="uslugi" className="scroll-mt-24 bg-sand/40 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.2em] text-rust uppercase">
                Zakres usług
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-wide text-ink uppercase sm:text-5xl">
                Trzy usługi, jedna godzina każda
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/65">
                Utrzymujemy zakres wąski, żeby każdy slot 60-minutowy był realistyczny —
                bez niedoszacowanych wycen i przesuwających się terminów.
              </p>
            </div>
            <Link
              href="#rezerwacja"
              className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold tracking-[0.14em] text-rust uppercase transition hover:gap-3 hover:text-rust-dark"
            >
              Przejdź do rezerwacji
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconForService(service.name);
            return (
              <Reveal key={service.id} delay={index * 100}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_45px_-30px_rgba(36,48,53,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(36,48,53,0.35)]">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-rust to-rust-dark"
                  />
                  <span
                    aria-hidden
                    className="font-display pointer-events-none absolute -top-3 -right-2 text-[6rem] leading-none font-semibold text-ink/[0.04] transition-colors duration-300 group-hover:text-rust/[0.08]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex flex-1 flex-col p-7">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-rust text-white shadow-[0_12px_24px_-8px_rgba(194,74,22,0.5)] transition-transform duration-300 group-hover:-rotate-6">
                      <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-wide text-ink uppercase">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">
                      {service.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
                      <span className="text-xs font-semibold tracking-[0.16em] text-rust uppercase">
                        {service.durationMin} min na stanowisku
                      </span>
                      <Link
                        href="#rezerwacja"
                        className="text-sm font-medium text-steel transition hover:text-rust"
                      >
                        Umów →
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
