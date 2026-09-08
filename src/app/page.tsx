import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { ContactSection } from "@/components/site/ContactSection";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Reveal } from "@/components/site/Reveal";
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
      error instanceof BookingError
        ? error.message
        : "Nie udało się wczytać grafiku.";
  }

  if (loadError || !workshop) {
    return (
      <div className="mx-auto flex flex-1 max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold uppercase">Brak bazy</h1>
        <p className="mt-4 text-ink/70">{loadError}</p>
        <p className="mt-2 text-sm text-ink/50">
          Postgres → <code>npm run db:deploy</code> → <code>npm run db:seed</code>
        </p>
        <Link href="/" className="mt-6 inline-block text-rust underline">
          Odśwież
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

      <section id="rezerwacja" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-rust uppercase">
              <CalendarCheck className="h-4 w-4" aria-hidden />
              Rezerwacja online
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-wide text-ink uppercase sm:text-5xl">
              Godzina na stanowisku, bez konta
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/65">
              Wybierz usługę, dzień i wolny slot. Zajęte godziny są wyłączone — nikt
              nie wpadnie Ci w ten sam termin.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-10 rounded-[2rem] border border-line bg-white/70 p-5 shadow-[0_30px_70px_-35px_rgba(36,48,53,0.25)] sm:p-8">
            <BookingForm
              services={workshop.services}
              initialDateKey={dateKey}
              initialSlots={slots}
              openHour={workshop.openHour}
              closeHour={workshop.closeHour}
            />
          </Reveal>
        </div>
      </section>

      <Testimonials />
      <ContactSection />
    </>
  );
}
