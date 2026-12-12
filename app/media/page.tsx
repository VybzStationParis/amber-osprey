import Link from "next/link";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const stories = [
  { tag: "VYBZ ORIGINALS · REPORTAGE", title: "Au cœur des nuits parisiennes", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=88", type: "Long format" },
  { tag: "BACKSTAGE · 08 MIN", title: "Avant l'ouverture des portes", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=88", type: "Coulisses" },
  { tag: "PORTRAIT · 12 MIN", title: "Les collectifs font la ville", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=88", type: "Portrait" },
];

export default function MediaPage() {
  return <PlatformShell active="VYBZ Media" eyebrow="VYBZ MEDIA · THE CULTURE DESK" title="La culture, en mouvement." lede="Des voix, des images et des histoires racontées depuis les scènes qui font vibrer les villes.">
    <DemoNotice>Concept éditorial VYBZ · les vidéos et reportages ci-dessous sont des exemples de présentation.</DemoNotice>
    <Link href="/explorer" className="media-lead">
      <FeatureImage src={stories[0].image} alt="Public au milieu d'un concert" label="VYBZ ORIGINALS · 01" />
      <div className="media-lead-copy"><span className="platform-kicker">SÉRIE DOCUMENTAIRE · PARIS</span><h2>La nuit<br />nous rassemble.</h2><p>Dans les coulisses d&apos;une scène qui se construit collectivement.</p><b>VOIR LA SÉLECTION ↗</b></div>
      <span className="media-play" aria-hidden="true">▶</span>
    </Link>
    <section className="media-rail"><div className="platform-section-heading"><div><span className="platform-kicker">À L&apos;ÉCRAN</span><h2>Histoires de scène.</h2></div><span>01 — 03</span></div>
      <div className="media-grid">{stories.map((story, index) => <Link href="/communities" className="media-card" key={story.title}><FeatureImage src={story.image} alt={story.title} label={story.type} /><span className="platform-kicker">{story.tag}</span><h3>{story.title}</h3><span className="media-card-index">0{index + 1} / VYBZ FILM</span></Link>)}</div>
    </section>
  </PlatformShell>;
}
