import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const artists: Record<string, { name: string; role: string; image: string; portrait: string; bio: string; tags: string[] }> = {
  "naya-k": { name: "Naya K.", role: "DJ · AFRO / AMAPIANO", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1800&q=88", portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=88", bio: "DJ et curatrice, Naya K. explore les croisements entre Afro House, Amapiano et scènes électroniques contemporaines.", tags: ["AFRO HOUSE", "AMAPIANO", "PARIS"] },
};

export function generateStaticParams() { return Object.keys(artists).map((slug) => ({ slug })); }

export default function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<div className="platform-route-fallback">VYBZ <span>Chargement du profil…</span></div>}><ArtistContent params={params} /></Suspense>;
}

async function ArtistContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = artists[slug];
  if (!artist) notFound();
  return <PlatformShell active="Communautés" eyebrow="VYBZ CREATOR PROFILE · 001" title={artist.name + "."} lede={artist.role}>
    <DemoNotice>Profil de démonstration · les abonnements et publications ne sont pas reliés à un compte.</DemoNotice>
    <section className="profile-cover"><FeatureImage src={artist.image} alt="Scène musicale et public" label="VYBZ CREATOR / PARIS" /><img src={artist.portrait} alt={artist.name} /><span className="profile-verified">VYBZ CREATOR</span></section>
    <section className="profile-intro"><div><span className="platform-kicker">ARTISTE · DJ · PARIS</span><h2>{artist.name}<i>.</i></h2><p>{artist.bio}</p><div className="event-tags">{artist.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><Link className="profile-follow-link" href="/messages">ENTRER EN CONTACT ↗</Link></section>
    <section className="profile-work"><div className="platform-section-heading"><div><span className="platform-kicker">SUR VYBZ</span><h2>Scène & collaborations.</h2></div></div><div className="artist-work-grid"><Link href="/events/afro-house-session"><FeatureImage src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85" alt="DJ set" label="PROCHAINE DATE"/><strong>Afro House Session</strong><small>ÉVÉNEMENT · PARIS ↗</small></Link><Link href="/communities/afrobeats"><FeatureImage src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85" alt="Festival et scène" label="UNIVERS"/><strong>Afrobeats</strong><small>COMMUNAUTÉ · VYBZ ↗</small></Link></div></section>
  </PlatformShell>;
}
