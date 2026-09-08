import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope, JetBrains_Mono } from "next/font/google";
import { Cursor } from "@/components/motion/Cursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { QuickContact } from "@/components/site/QuickContact";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://slot-warsztat.example"),
  title: {
    default: "Slot Warsztat — warsztat samochodowy z rezerwacją online",
    template: "%s · Slot Warsztat",
  },
  description:
    "Umów mechanika na konkretną godzinę — olej, hamulce, rozrząd, klimatyzacja, diagnostyka i więcej. Online, bez telefonu. Zajęte i minione sloty są zablokowane automatycznie.",
  openGraph: {
    title: "Slot Warsztat — rezerwacja terminu w warsztacie",
    description:
      "Wybierz usługę, dzień i godzinę. Zajęte sloty są zablokowane, potwierdzenie od razu.",
    locale: "pl_PL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pl"
      className={`${manrope.variable} ${barlow.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-bg text-fg">
        <div className="grain-layer" aria-hidden />
        <ScrollProgress />
        <Cursor />
        <SmoothScroll>
          <div className="flex min-h-dvh flex-col">
            <Header />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </div>
          <QuickContact />
        </SmoothScroll>
      </body>
    </html>
  );
}
