import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex flex-1 flex-col items-center justify-center py-40 text-center">
      <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">404</p>
      <h1 className="mt-4 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.85] font-semibold uppercase">
        Nie znaleziono
      </h1>
      <p className="mt-5 text-fg-dim">Ta strona albo rezerwacja nie istnieje.</p>
      <Link
        href="/"
        className="link-sweep mt-8 inline-block font-display text-sm font-semibold tracking-[0.16em] text-accent uppercase"
      >
        Wróć do rezerwacji →
      </Link>
    </div>
  );
}
