import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";

const REVIEWS = [
  {
    name: "Michał K.",
    car: "Wymiana oleju",
    quote:
      "Zarezerwowałem godzinę w przerwie na kawie, przyjechałem punktualnie i auto było gotowe zgodnie z planem. Żadnego czekania w kolejce.",
  },
  {
    name: "Kasia N.",
    car: "Wymiana opon",
    quote:
      "Od razu widziałam, które godziny są zajęte. Nie musiałam dzwonić i pytać — po prostu wybrałam wolny slot.",
  },
  {
    name: "Tomek R.",
    car: "Przegląd",
    quote:
      "Prosty formularz, konkretna godzina, potwierdzenie z numerem rezerwacji. Dokładnie tego mi brakowało w innych warsztatach.",
  },
];

export function Testimonials() {
  return (
    <Section id="opinie" className="border-t border-line bg-bg-raise">
      <SectionHeading eyebrow="Opinie klientów" title="Zaufali nam kierowcy z Warszawy" />

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {REVIEWS.map((review, index) => (
          <Reveal key={review.name} delay={index * 90}>
            <figure className="flex h-full flex-col justify-between rounded-3xl border border-line bg-bg p-8">
              <blockquote className="font-display text-xl leading-snug tracking-wide text-fg">
                <span className="text-accent">“</span>
                {review.quote}
                <span className="text-accent">”</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-between border-t border-line pt-5 font-mono text-xs tracking-wider text-fg-mute uppercase">
                <span className="text-fg-dim">{review.name}</span>
                <span>{review.car}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
