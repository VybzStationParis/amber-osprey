import type { Metadata } from "next";
import { Manrope, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import "./platform.css";
import "./art-direction.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VYBZ STATION FRANCE — Discover. Connect. Experience.",
  description:
    "Découvre les événements, les artistes, les lieux, les communautés et les expériences partout en France.",
  applicationName: "VYBZ STATION FRANCE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${manrope.variable} ${barlowCondensed.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
