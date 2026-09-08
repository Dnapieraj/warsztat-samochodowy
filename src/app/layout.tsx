import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { QuickContact } from "@/components/site/QuickContact";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Slot Warsztat — warsztat samochodowy z rezerwacją online",
    template: "%s · Slot Warsztat",
  },
  description:
    "Umów wymianę oleju, opon albo przegląd na konkretną godzinę — online, bez telefonu. Zajęte i minione sloty są zablokowane automatycznie.",
  openGraph: {
    title: "Slot Warsztat — rezerwacja terminu w warsztacie",
    description:
      "Wybierz usługę, dzień i godzinę. Zajęte sloty są zablokowane, potwierdzenie od razu.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${sourceSans.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-ink">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <QuickContact />
      </body>
    </html>
  );
}
