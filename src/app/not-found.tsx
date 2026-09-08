import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="font-display text-5xl font-semibold uppercase">Nie znaleziono</h1>
      <p className="mt-3 text-ink/70">Ta strona albo rezerwacja nie istnieje.</p>
      <Link href="/" className="mt-6 inline-block text-rust underline">
        Wróć do rezerwacji
      </Link>
    </div>
  );
}
