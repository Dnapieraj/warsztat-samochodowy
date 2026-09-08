import Link from "next/link";
import { BookingForm } from "@/components/booking/BookingForm";
import { ContactSection } from "@/components/site/ContactSection";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHeading } from "@/components/site/Section";
import { ServicesShowcase } from "@/components/site/ServicesShowcase";
import { Testimonials } from "@/components/site/Testimonials";
import { WhyUs } from "@/components/site/WhyUs";
import { getDaySlots, getWorkshop } from "@/lib/booking";
import { todayDateKey } from "@/lib/dates";
import { BookingError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let loadError: string | null = null;
  let workshop: Awaited<ReturnType<typeof getWorkshop>> | null = null;
  let dateKey = todayDateKey();
  let slots: Awaited<ReturnType<typeof getDaySlots>> = [];

  try {
    workshop = await getWorkshop();
    dateKey = todayDateKey();
    slots = await getDaySlots(workshop.id, dateKey);
  } catch (error) {
    loadError =
      error instanceof BookingError ? error.message : "Nie udało się wczytać grafiku.";
  }

  if (loadError || !workshop) {
    return (
      <div className="shell flex flex-1 flex-col items-center justify-center py-40 text-center">
        <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">Błąd</p>
        <h1 className="mt-4 font-display text-6xl font-semibold uppercase">Brak bazy</h1>
        <p className="mt-4 max-w-md text-fg-dim">{loadError}</p>
        <p className="mt-2 font-mono text-xs text-fg-mute">
          Postgres → <code className="text-fg-dim">npm run db:deploy</code> →{" "}
          <code className="text-fg-dim">npm run db:seed</code>
        </p>
        <Link
          href="/"
          className="link-sweep mt-8 inline-block font-display text-sm font-semibold tracking-[0.16em] text-accent uppercase"
        >
          Odśwież →
        </Link>
      </div>
    );
  }

  return (
    <>
      <Hero />
      <ServicesShowcase services={workshop.services} />
      <WhyUs />
      <HowItWorks />

      <Section id="rezerwacja" className="border-t border-line bg-bg-raise">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            align="center"
            eyebrow="Rezerwacja online"
            title="Godzina na stanowisku, bez konta"
            description="Wybierz usługę, dzień i wolny slot. Zajęte godziny są wyłączone — nikt nie wpadnie Ci w ten sam termin."
          />
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-14 max-w-3xl rounded-[2rem] border border-line bg-bg p-5 sm:p-10">
            <BookingForm
              services={workshop.services}
              initialDateKey={dateKey}
              initialSlots={slots}
              openHour={workshop.openHour}
              closeHour={workshop.closeHour}
            />
          </div>
        </Reveal>
      </Section>

      <Testimonials />
      <ContactSection />
    </>
  );
}
