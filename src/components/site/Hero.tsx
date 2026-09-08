import Link from "next/link";
import { CalendarCheck, ShieldCheck, Timer } from "lucide-react";
import { CarSilhouette } from "@/components/site/CarSilhouette";
import { CountUp } from "@/components/site/CountUp";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";

const STATS = [
  { icon: Timer, value: 60, suffix: " s", label: "Tyle trwa rezerwacja online" },
  { icon: ShieldCheck, value: 0, suffix: "", label: "Podwójnych rezerwacji na ten sam slot" },
  { icon: CalendarCheck, value: 8, suffix: "–16", label: "Godziny pracy, co godzinę nowy slot" },
];

const TICKER_ITEMS = [
  "Wymiana oleju",
  "Wymiana opon",
  "Przegląd",
  "Poniedziałek–piątek 8:00–16:00",
  "Bez telefonu, bez czekania",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-steel">
      {/* Base dark gradient + film grain, so the section reads as a photographed space rather than a flat gradient. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_15%,rgba(194,74,22,0.28),transparent_45%),radial-gradient(circle_at_88%_85%,rgba(255,255,255,0.06),transparent_40%),linear-gradient(180deg,#1a2327_0%,#182024_55%,#141b1e_100%)]"
      />
      <div aria-hidden className="bg-grain pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <CarSilhouette className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-[46%] w-auto min-w-[520px] text-white/[0.06] sm:h-[58%] lg:h-[64%]" />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-16 pb-14 sm:px-6 sm:pt-20 sm:pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-orange-200 uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-rust" />
              Warsztat w Warszawie · jedno stanowisko
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-6xl leading-[0.95] font-semibold tracking-wide text-paper uppercase sm:text-7xl">
              Umów auto
              <br />
              <span className="text-rust">bez telefonu</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
              Wymiana oleju, opon albo przegląd — wybierasz usługę, dzień i konkretną
              godzinę online. Widzisz od razu, które terminy są wolne. Zajęty slot po
              prostu nie da się kliknąć.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#rezerwacja"
                className="inline-flex items-center justify-center rounded-full bg-rust px-7 py-4 font-display text-lg font-semibold tracking-[0.12em] text-white uppercase shadow-[0_16px_32px_-12px_rgba(194,74,22,0.55)] transition hover:-translate-y-0.5 hover:bg-rust-dark"
              >
                Zarezerwuj termin
              </Link>
              <Link
                href="#uslugi"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-4 font-display text-lg font-semibold tracking-[0.12em] text-paper uppercase backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                Zobacz usługi
              </Link>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:max-w-lg">
              {STATS.map(({ icon: Icon, value, suffix, label }) => (
                <div key={label}>
                  <Icon className="h-5 w-5 text-rust" strokeWidth={2} aria-hidden />
                  <dd className="mt-2 font-display text-3xl font-semibold text-paper">
                    <CountUp value={value} suffix={suffix} />
                  </dd>
                  <dt className="mt-1 text-xs leading-snug text-paper/50">{label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={220} className="relative mx-auto w-full max-w-sm">
          <div className="animate-float-slow relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.1] [background-image:repeating-linear-gradient(135deg,white_0px,white_1px,transparent_1px,transparent_14px)]"
            />
            <div className="relative flex h-full flex-col justify-between text-paper">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-paper/60 uppercase">
                  Podgląd panelu
                </p>
                <p className="mt-2 font-display text-2xl font-semibold uppercase">
                  Grafik dnia
                </p>
              </div>

              <ul className="space-y-3 text-sm">
                <PreviewRow time="09:00" name="Piotr Z." status="Nowa" tone="rust" />
                <PreviewRow time="11:00" name="Ewa W." status="Potwierdzona" tone="sky" />
                <PreviewRow time="14:00" name="Anna N." status="Zrobiona" tone="green" />
              </ul>

              <p className="text-xs text-paper/50">
                Mechanik widzi każdą rezerwację od razu — bez SMS-ów i telefonów.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-line bg-white px-5 py-3 shadow-[0_20px_40px_-20px_rgba(36,48,53,0.35)] sm:-left-8">
            <p className="font-display text-2xl font-semibold text-rust">100%</p>
            <p className="text-xs text-ink/60">terminów bez podwójnych rezerwacji</p>
          </div>
        </Reveal>
      </div>

      <Marquee items={TICKER_ITEMS} />
    </section>
  );
}

function PreviewRow({
  time,
  name,
  status,
  tone,
}: {
  time: string;
  name: string;
  status: string;
  tone: "rust" | "sky" | "green";
}) {
  const toneClass = {
    rust: "bg-orange-400/25 text-orange-200",
    sky: "bg-sky-400/25 text-sky-200",
    green: "bg-emerald-400/25 text-emerald-200",
  }[tone];

  return (
    <li className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2.5 backdrop-blur">
      <span className="flex items-center gap-3">
        <span className="font-display text-base font-semibold">{time}</span>
        <span className="text-paper/70">{name}</span>
      </span>
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${toneClass}`}>
        {status}
      </span>
    </li>
  );
}
