import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYBZ STATION FRANCE — La culture se vit ensemble",
  description: "Le réseau culturel afro-caribéen : communautés, événements, artistes, DJ sets et découvertes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
