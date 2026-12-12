import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const organizers: Record<string, { name: string; image: string; intro: string }> = {
  "collectif-horizon": { name: "Collectif Horizon", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=88", intro: "Un collectif indépendant qui imagine des rendez-vous entre musique, culture et rencontres à Paris." },
};

export function generateStaticParams() { return Object.keys(organizers).map((slug) => ({ slug })); }

export default function OrganizerPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<div className="platform-route-fallback">VYBZ <span>Chargement du collectif…</span></div>}><OrganizerContent params={params} /></Suspense>;
}

async function OrganizerContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const organizer = organizers[slug];
  if (!organizer) notFound();
  return <PlatformShell active="" eyebrow="VYBZ NETWORK · COLLECTIF" title={organizer.name + "."} lede="Organisateur · Paris, France">
    <DemoNotice>Profil professionnel de démonstration · coordonnées et calendrier ne sont pas encore connectés.</DemoNotice>
    <section className="organizer-profile-hero"><FeatureImage src={organizer.image} alt="Public réuni dans une salle" label="COLLECTIF · PARIS"/><div><span className="platform-kicker">VYBZ ORGANIZER / FRANCE</span><h2>La culture<br />se construit<br /><em>ensemble.</em></h2><p>{organizer.intro}</p><div className="event-tags"><span>MUSIQUE</span><span>CULTURE</span><span>PARIS</span></div></div></section>
    <section className="organizer-profile-grid"><div><span className="platform-kicker">À PROPOS</span><h2>Faire place<br />aux scènes.</h2><p>Le collectif rassemble artistes, lieux et communautés autour d&apos;expériences qui donnent envie de se retrouver.</p></div><div className="organizer-profile-events"><span className="platform-kicker">ÉVÉNEMENTS ASSOCIÉS</span><Link href="/events/nuits-tropicales"><strong>Nuits Tropicales</strong><small>CARIBÉEN · PARIS · DATE À CONFIRMER</small><i>↗</i></Link><Link href="/events/afro-house-session"><strong>Afro House Session</strong><small>AFRO HOUSE · PARIS · À VENIR</small><i>↗</i></Link></div></section>
  </PlatformShell>;
}
