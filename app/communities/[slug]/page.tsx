import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const scenes: Record<string, { name: string; line: string; image: string; color: string; intro: string }> = {
  kompa: { name: "Kompa", line: "Une culture, une histoire", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1800&q=90", color: "#d8a26b", intro: "Des rythmes, des mémoires et des rencontres qui relient les générations et les territoires." },
  bouyon: { name: "Bouyon", line: "La nouvelle énergie caribéenne", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=90", color: "#b59bf0", intro: "Une scène vivante portée par ses artistes, ses collectifs et ses publics." },
  afrobeats: { name: "Afrobeats", line: "Les scènes en mouvement", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1800&q=90", color: "#72b6c8", intro: "Afrobeats, amapiano et nouvelles expressions de la scène afro contemporaine." },
  dancehall: { name: "Dancehall", line: "Le rythme, les corps, la scène", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=90", color: "#e17c55", intro: "Sound systems, danse et cultures qui font vibrer les scènes locales." },
};

export function generateStaticParams() { return Object.keys(scenes).map((slug) => ({ slug })); }

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scene = scenes[slug];
  if (!scene) notFound();
  return <PlatformShell active="Communautés" eyebrow="VYBZ COMMUNITY · PARIS & FRANCE" title={scene.name + "."} lede={scene.line}>
    <DemoNotice />
    <section className="scene-hero" style={{ "--scene-accent": scene.color } as React.CSSProperties}>
      <FeatureImage src={scene.image} alt={scene.name + " community"} label="SCÈNE CULTURELLE · APERÇU VYBZ" />
      <div className="scene-hero-copy"><span className="platform-kicker">VYBZ COMMUNITY / 001</span><h2>{scene.name}<br /><em>en mouvement.</em></h2><p>{scene.intro}</p><Link href="/explorer" className="platform-solid-link">DÉCOUVRIR LES ÉVÉNEMENTS ↗</Link></div>
    </section>
    <section className="scene-links"><div><span className="platform-kicker">CONNECTE-TOI À LA SCÈNE</span><h2>Les personnes,<br />les sons, les lieux.</h2></div><div className="scene-link-list"><Link href="/artists/naya-k"><span>ARTISTE À DÉCOUVRIR</span><strong>Naya K. <i>↗</i></strong></Link><Link href="/organizers/collectif-horizon"><span>COLLECTIF</span><strong>Collectif Horizon <i>↗</i></strong></Link><Link href="/events/nuits-tropicales"><span>PROCHAINE SORTIE</span><strong>Nuits Tropicales <i>↗</i></strong></Link></div></section>
  </PlatformShell>;
}
