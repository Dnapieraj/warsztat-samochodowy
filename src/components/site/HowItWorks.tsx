import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";

const STEPS = [
  {
    title: "Wybierz usługę",
    description: "Od oleju po rozrząd — każda z jasno podanym czasem na stanowisku.",
  },
  {
    title: "Wybierz dzień i godzinę",
    description:
      "Siatka godzin 08:00–16:00. Zajęte i minione sloty są wyłączone — nie da się w nie kliknąć.",
  },
  {
    title: "Zostaw dane",
    description: "Imię i telefon. Bez konta, bez hasła, bez zakładania profilu.",
  },
  {
    title: "Masz potwierdzenie",
    description:
      "Rezerwacja trafia do mechanika od razu. Status zobaczysz przy odbiorze albo przez telefon.",
  },
];

export function HowItWorks() {
  return (
    <Section id="jak-to-dziala" className="border-t border-line">
      <SectionHeading
        eyebrow="Proces"
        title="Jak to działa"
        description="Cztery kroki, żadnych niejasności co do wolnych terminów."
      />

      <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 90}>
            <div className="flex h-full flex-col gap-10 bg-bg p-8">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 translate-y-[-0.4rem] bg-line" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-wide uppercase">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                  {step.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
