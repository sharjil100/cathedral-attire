import { Anton, Archivo, Permanent_Marker } from "next/font/google";
import "./globals.css";

/* ----------------------------------------------------------------------------
   Fonts (self-hosted at build time via next/font — no layout shift, no FOUT).
   - Anton            → oversized condensed display headlines
   - Archivo          → grotesque body / UI text
   - Permanent Marker → graffiti scrawl accents
---------------------------------------------------------------------------- */
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  display: "swap",
});

export const metadata = {
  title: "CATHEDRAL ATTIRE — Streetwear that never lies",
  description:
    "Premium streetwear for the faithful. Tees, hoodies, and seasonal drops. Earn your crown.",
  openGraph: {
    title: "CATHEDRAL ATTIRE",
    description: "Streetwear that never lies.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${marker.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
