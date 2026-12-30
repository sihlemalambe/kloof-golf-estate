import type { Metadata } from "next";
import { Baskervville, Montserrat } from "next/font/google";
import "./globals.css";

const baskervville = Baskervville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-baskervville",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kloof Golf Estate | Centurion, Gauteng",
  description:
    "Centurion’s premier residential golf estate in Gauteng. Discover championship 18-hole golf, contemporary ridge residences, padel & wellness amenities, and tranquil Highveld kloof living.",
  keywords: [
    "Kloof Golf Estate",
    "Centurion golf estate",
    "Gauteng luxury estate",
    "South African residential estate",
    "golf estate living Pretoria",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${baskervville.variable} ${montserrat.variable}`}
    >
      <body className="font-sans bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
