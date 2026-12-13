import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import "lenis/dist/lenis.css";
import ScrollEffects from "./components/ScrollEffects";
import MotionRuntime from "./components/MotionRuntime";

export const metadata: Metadata = {
  title: "VYBZ STATION FRANCE — La culture se vit ensemble",
  description: "Le réseau culturel afro-caribéen : communautés, événements, artistes, DJ sets et découvertes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><MotionRuntime /><Suspense fallback={null}><ScrollEffects /></Suspense>{children}</body></html>;
}
