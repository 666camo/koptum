import type { Metadata } from "next";
import { openingHours, totalLocations, visitArea } from "./koptum-info";
import "./globals.css";
import "./design-system.css";
import "./brand-layout.css";
import "leaflet/dist/leaflet.css";

export const metadata: Metadata = {
  title: "KopTum — Kopi Lintas Generasi",
  description:
    `Kopi lintas generasi: rasa klasik, harga asik. Temui KopTum di ${totalLocations} titik ngopi ${visitArea}. Buka setiap hari ${openingHours}.`,
  keywords: ["koptum", "kopi", "Bukittinggi", "Pasaman", "tuamuda kopi"],
  openGraph: {
    title: "KopTum — Kopi Lintas Generasi",
    description: "Kopi lintas generasi di Bukittinggi–Pasaman. Rasa klasik, harga asik.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('koptum-theme')==='dark'?'dark':'light'}catch(e){}})()` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
