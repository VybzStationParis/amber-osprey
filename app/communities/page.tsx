import Link from "next/link";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const communities = [
  { slug: "kompa", name: "Kompa", note: "Une culture, une histoire", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1400&q=88", meta: "MUSIQUE · DIASPORA · PARIS" },
  { slug: "bouyon", name: "Bouyon", note: "La nouvelle énergie caribéenne", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=88", meta: "MUSIQUE · ANTILLES · PARIS" },
  { slug: "afrobeats", name: "Afrobeats", note: "Les scènes en mouvement", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1400&q=88", meta: "AFRO · AMAPIANO · LIVE" },
  { slug: "dancehall", name: "Dancehall", note: "Le rythme, les corps, la scène", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=88", meta: "DANCEHALL · SOUND SYSTEM" },
];

export default function CommunitiesPage() {
  return <PlatformShell active="Communautés" eyebrow="SCÈNES · CULTURES · RENCONTRES" title="Trouve ton monde." lede="Des scènes musicales aux communautés locales, VYBZ rassemble les personnes qui font vivre la culture.">
    <DemoNotice />
    <section className="community-cover-grid">
      {communities.map((community, index) => <Link className={"community-cover community-cover-" + (index + 1)} href={"/communities/" + community.slug} key={community.slug}>
        <FeatureImage src={community.image} alt={community.name + " en concert"} label={community.meta} />
        <div><span className="platform-kicker">0{index + 1} / VYBZ COMMUNITY</span><h2>{community.name}<i>.</i></h2><p>{community.note}</p><b className="platform-arrow">EXPLORER LA SCÈNE ↗</b></div>
      </Link>)}
    </section>
    <section className="platform-editorial-row">
      <div><span className="platform-kicker">LES SCÈNES SE RENCONTRENT</span><h2>Une culture<br />ne vit jamais<br /><em>seule.</em></h2></div>
      <div className="platform-editorial-copy"><p>Découvre les artistes, collectifs, événements et lieux reliés à chaque univers. Les scènes évoluent, se croisent et s’inventent ensemble.</p><Link className="platform-text-link" href="/explorer">Voir les événements liés ↗</Link></div>
    </section>
  </PlatformShell>;
}
