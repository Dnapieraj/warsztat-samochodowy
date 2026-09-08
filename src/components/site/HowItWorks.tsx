import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/WhyUs";

const STEPS = [
  {
    title: "Wybierz usługę",
    description: "Olej, opony albo przegląd — każda ma jasno podany czas na stanowisku.",
  },
  {
    title: "Wybierz dzień i godzinę",
    description:
      "Widzisz siatkę godzin 8:00–16:00. Zajęte i minione sloty są wyłączone, nie da się w nie kliknąć.",
  },
  {
    title: "Zostaw dane kontaktowe",
    description: "Imię i telefon — bez konta, bez hasła, bez zakładania profilu.",
  },
  {
    title: "Masz potwierdzenie",
    description:
      "Rezerwacja trafia do mechanika od razu. Status zobaczysz przy odbiorze albo przez telefon.",
  },
];

export function HowItWorks() {
  return (
    <section id="jak-to-dziala" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Proces"
            title="Jak to działa"
            description="Cztery kroki, żadnych niejasności co do wolnych terminów."
          />
        </Reveal>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <span
            aria-hidden
            className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />

          {STEPS.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 100} className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rust font-display text-lg font-semibold text-white shadow-[0_10px_24px_-8px_rgba(194,74,22,0.55)]">
                  {index + 1}
                </span>
                <span
                  aria-hidden
                  className="font-display select-none text-5xl font-semibold text-ink/[0.06]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-wide text-ink uppercase">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
