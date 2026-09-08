import { Star } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/WhyUs";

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
      "Podobało mi się, że od razu widziałam, które godziny są zajęte. Nie musiałam dzwonić i pytać — po prostu wybrałam wolny slot.",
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
    <section id="opinie" className="scroll-mt-24 bg-steel py-20 text-paper sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Opinie klientów"
            title="Zaufali nam kierowcy z Warszawy"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.name} delay={index * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                <div className="flex gap-1 text-rust" aria-hidden>
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-paper/80">
                  „{review.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-4 text-sm">
                  <span className="font-semibold text-paper">{review.name}</span>
                  <span className="text-paper/50"> · {review.car}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
