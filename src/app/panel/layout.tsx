import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grafik mechanika",
};

export default function PanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
