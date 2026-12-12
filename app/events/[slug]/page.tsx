import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const events: Record<string, { title: string; tag: string; image: string; date: string; venue: string; city: string; description: string; artists: string[]; host: string }> = {
  "nuits-tropicales": { title: "Nuits Tropicales", tag: "MUSIQUE · CARIBÉEN", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90", date: "VEN. — SAM. · DATE À CONFIRMER", venue: "Lieu à confirmer", city: "Paris, France", description: "Une nuit dédiée aux sonorités caribéennes, aux collectifs et aux nouvelles scènes. Un rendez-vous imaginé autour de la musique, de la danse et des rencontres.", artists: ["Naya K.", "DJs & collectifs caribéens"], host: "Collectif Horizon" },
  "afro-house-session": { title: "Afro House Session", tag: "MUSIQUE · AFRO HOUSE", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=90", date: "CE WEEK-END · DATE À CONFIRMER", venue: "Lieu à confirmer", city: "Paris, France", description: "Une sélection entre Afro House, Amapiano et nouvelles tendances électroniques, portée par les DJs et performers de la scène.", artists: ["Naya K.", "DJs & performers"], host: "Collectif Horizon" },
  "paris-fashion-week": { title: "Paris Fashion Week", tag: "MODE · CRÉATION", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=90", date: "CETTE SEMAINE · PROGRAMME À CONFIRMER", venue: "Plusieurs lieux", city: "Paris, France", description: "Défilés, présentations, pop-up stores et rendez-vous créatifs dans la capitale.", artists: ["Designers & créateurs"], host: "Scène créative parisienne" },
  "art-dans-la-ville": { title: "L'art dans la ville", tag: "CULTURE · ARTS VISUELS", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=2000&q=90", date: "CETTE SEMAINE · DATE À CONFIRMER", venue: "Lieu à confirmer", city: "Lyon, France", description: "Expositions, créations visuelles et rencontres autour des cultures contemporaines.", artists: ["Artistes & collectifs"], host: "Collectif Horizon" },
  "street-food-experience": { title: "Street Food Experience", tag: "FOOD · RENCONTRES", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=2000&q=90", date: "À VENIR · DATE À CONFIRMER", venue: "Lieu à confirmer", city: "Paris, France", description: "Une exploration de la cuisine urbaine, des saveurs et des créateurs indépendants.", artists: ["Chefs & créateurs food"], host: "Scène culinaire locale" },
  "urban-culture-festival": { title: "Urban Culture Festival", tag: "FESTIVAL · CULTURE", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=2000&q=90", date: "À VENIR · DATE À CONFIRMER", venue: "Lieu à confirmer", city: "Marseille, France", description: "Musique, photographie, danse et cultures urbaines réunies dans un même lieu.", artists: ["Scènes & talents locaux"], host: "Collectifs marseillais" },
};

export function generateStaticParams() { return Object.keys(events).map((slug) => ({ slug })); }

export default function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<div className="platform-route-fallback">VYBZ <span>Chargement de la fiche…</span></div>}><EventContent params={params} /></Suspense>;
}

async function EventContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events[slug];
  if (!event) notFound();
  return <PlatformShell active="Explorer" eyebrow="VYBZ EVENT FILE · PARIS & FRANCE" title={event.title + "."} lede={event.tag}>
    <DemoNotice>Fiche éditoriale de démonstration · dates, lieux et programmation restent à confirmer.</DemoNotice>
    <section className="event-detail-hero"><FeatureImage src={event.image} alt={"Visuel de l’événement " + event.title} label={event.tag} /><div className="event-detail-title"><span className="platform-kicker">VYBZ SELECTS · 0{Object.keys(events).indexOf(slug) + 1}</span><h2>{event.title}<i>.</i></h2><p>{event.date}</p></div></section>
    <section className="event-detail-grid"><article className="event-story"><span className="platform-kicker">À PROPOS</span><p>{event.description}</p><p>L&apos;événement est un point de départ vers les artistes, les collectifs et les cultures qui lui donnent vie.</p><div className="event-tags"><span>{event.tag}</span><span>VYBZ · SÉLECTION</span></div></article>
      <aside className="event-facts"><div><span>DATE & HORAIRES</span><strong>{event.date}</strong></div><div><span>LIEU</span><strong>{event.venue}</strong><small>{event.city}</small></div><div><span>ORGANISATION</span><Link href="/organizers/collectif-horizon">{event.host} ↗</Link></div><Link className="event-explore-link" href="/map">VOIR SUR LA CARTE ↗</Link></aside>
    </section>
    <section className="event-related"><div className="platform-section-heading"><div><span className="platform-kicker">LES PERSONNES DERRIÈRE LA SCÈNE</span><h2>Les voix du moment.</h2></div></div><div className="event-artist-list">{event.artists.map((artist, index) => <Link href="/artists/naya-k" key={artist}><span>0{index + 1}</span><strong>{artist}</strong><i>ARTISTE / DJ ↗</i></Link>)}</div></section>
    <section className="event-last-cta"><span className="platform-kicker">DANS LE MÊME UNIVERS</span><h2>Continue<br />l&apos;exploration.</h2><Link href="/explorer">DÉCOUVRIR D&apos;AUTRES ÉVÉNEMENTS ↗</Link></section>
  </PlatformShell>;
}
