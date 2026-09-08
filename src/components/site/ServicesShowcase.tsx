import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { iconForService } from "@/lib/service-icons";

type ServiceItem = {
  id: string;
  name: string;
  description: string;
  durationMin: number;
};

export function ServicesShowcase({ services }: { services: ServiceItem[] }) {
  return (
    <Section id="uslugi" className="border-t border-line">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Zakres usług"
          title="Co zarezerwujesz online"
          description="Najczęściej umawiane prace — z konkretną godziną na stanowisku. Większe naprawy wyceniamy po oględzinach; umów wtedy przegląd albo diagnostykę."
        />
        <Reveal delay={150}>
          <Link
            href="#rezerwacja"
            className="link-sweep inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold tracking-[0.16em] text-accent uppercase"
          >
            Przejdź do rezerwacji →
          </Link>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = iconForService(service.name);
          return (
            <Reveal as="li" key={service.id} delay={index * 70}>
              <div
                data-cursor="hot"
                className="group relative flex h-full flex-col justify-between gap-10 bg-bg p-7 transition-colors duration-500 hover:bg-surface"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-fg-mute">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold tracking-wide uppercase text-balance">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-[0.8rem] leading-relaxed text-fg-dim">
                    {service.description}
                  </p>
                  <p className="mt-5 flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-fg-mute uppercase">
                    <span className="h-px w-6 bg-accent" />
                    {service.durationMin} min na stanowisku
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}

        {/* Fills the last grid row and doubles as a soft CTA. */}
        <Reveal as="li" className="sm:col-span-2 lg:col-span-2" delay={services.length * 70}>
          <Link
            href="#rezerwacja"
            data-cursor="hot"
            className="group flex h-full flex-col justify-between gap-10 bg-accent p-7 text-bg transition-colors duration-500 hover:bg-accent-bright"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-bg/25">
                <ArrowUpRight className="h-5 w-5" strokeWidth={2} aria-hidden />
              </span>
              <span className="font-mono text-xs text-bg/60">→</span>
            </div>
            <div>
              <h3 className="max-w-md font-display text-xl font-semibold tracking-wide uppercase">
                Nie widzisz swojej naprawy?
              </h3>
              <p className="mt-2.5 max-w-md text-[0.8rem] leading-relaxed text-bg/75">
                Umów przegląd albo diagnostykę, opisz usterkę w formularzu — resztę
                ustalimy na miejscu i wycenimy przed robotą.
              </p>
              <p className="mt-5 flex items-center gap-2 font-mono text-[0.65rem] tracking-widest uppercase">
                <span className="h-px w-6 bg-bg" />
                Zarezerwuj termin
              </p>
            </div>
          </Link>
        </Reveal>
      </ul>
    </Section>
  );
}
