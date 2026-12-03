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

/** URL produksi untuk tautan Open Graph. Vercel mengisi VERCEL_PROJECT_PRODUCTION_URL saat build. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Malam Langit Semeru, Studi Kelayakan Astrowisata Ranu Kumbolo",
  description:
    "Studi kelayakan astrowisata Ranu Kumbolo: kualitas langit malam, laju polusi cahaya, dan cara menjaganya.",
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
