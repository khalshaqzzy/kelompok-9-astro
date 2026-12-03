import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz", "wdth"],
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Malam Langit Semeru · Studi Kelayakan Astrowisata Ranu Kumbolo",
  description:
    "Seberapa gelap langit Ranu Kumbolo, seberapa cepat ia memudar, dan apakah layak menjadi destinasi astrowisata. Proyek kolaborasi AS3106 × AS3107, Kelompok 9.",
  openGraph: {
    title: "Malam Langit Semeru",
    description: "Studi kelayakan astrowisata Ranu Kumbolo, dengan TWA Ruteng sebagai pembanding.",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#e8ece3" }],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${bricolage.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
