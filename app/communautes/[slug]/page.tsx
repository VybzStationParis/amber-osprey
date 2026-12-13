import type { CSSProperties } from "react";

const scenes: Record<string, { name: string; sub: string; desc: string; tone: string; bg: string; origin: string; style: string; members: string; quote: string; topics: string[] }> = {
  amapiano: { name: "AMAPIANO", sub: "SOUTH AFRICAN GROOVE", desc: "Les log drums roulent, les pianos respirent et les danseurs racontent le rythme. De Johannesburg à Paris, la communauté partage les sons, les soirées et les nouveaux talents.", tone: "#e7ff42", bg: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90", origin: "AFRIQUE DU SUD", style: "PRIVATE SCHOOL · LOG DRUM · BACARDI", members: "18,2 K", quote: "THE GROOVE IS A LANGUAGE.", topics: ["New Amapiano", "Log Drum", "Dance challenges", "DJ sets"] },
  gqom: { name: "GQOM", sub: "DURBAN UNDERGROUND", desc: "Une scène électronique radicale, minimaliste et percussive. Un espace pour les producteurs, DJs, danseurs et passionnés.", tone: "#c5ff49", bg: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=90", origin: "DURBAN · AFRIQUE DU SUD", style: "RAW · BASS · TAXI KICK", members: "6,8 K", quote: "NO RULES. JUST RHYTHM.", topics: ["Gqom underground", "Durban sound", "Producer corner", "Club sessions"] },
  dancehall: { name: "DANCEHALL", sub: "JAMAICA TO THE WORLD", desc: "Du sound system aux nouvelles générations, Dancehall est une culture complète : musique, danse, style et rassemblement.", tone: "#ffc72c", bg: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90", origin: "JAMAÏQUE", style: "DANCE · REGGAE · SOUND SYSTEM", members: "21,4 K", quote: "ONE CULTURE. ONE DANCE.", topics: ["Dancehall news", "Sound system", "Dancehall steps", "New releases"] },
  soca: { name: "SOCA", sub: "CARNIVAL ENERGY", desc: "La saison carnaval ne s'arrête jamais. Soca connecte Trinidad, les îles et la diaspora à travers les fêtes et les traditions.", tone: "#ff8a24", bg: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=90", origin: "TRINIDAD & TOBAGO", style: "SOCA · GROOVY · POWER · CARNIVAL", members: "9,6 K", quote: "WE LIVE FOR THE FETE.", topics: ["Carnival season", "Power Soca", "Groovy Soca", "Fete calendar"] },
  bouyon: { name: "BOUYON", sub: "THE CARIBBEAN PULSE", desc: "Né en Dominique et porté par une énergie sans filtre, le Bouyon rassemble les sound systems, les danseurs et les nouvelles scènes caribéennes.", tone: "#ff542b", bg: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2000&q=90", origin: "DOMINIQUE · ANTILLES", style: "BOUYON · SHATTA · GWADA · MADININA", members: "12,7 K", quote: "TURN UP THE ISLANDS.", topics: ["Bouyon new wave", "Shatta", "Antilles sessions", "Sound systems"] },
  "trap-rap": { name: "TRAP / RAP", sub: "BARS, BEATS & VISIONS", desc: "Freestyles, studios, punchlines et nouvelles productions. Un espace pour les artistes, beatmakers et auditeurs.", tone: "#b5a4ff", bg: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=2000&q=90", origin: "SCÈNES URBAINES", style: "TRAP · DRILL · RAP · HIP-HOP", members: "24,1 K", quote: "MAKE YOUR OWN LANE.", topics: ["Freestyles", "Beatmakers", "Rap releases", "Studio sessions"] },
  rnb: { name: "R&B", sub: "SOUL IN MOTION", desc: "Des voix qui touchent, des productions délicates et des émotions sans filtre. Du R&B contemporain à la neo soul.", tone: "#ed8ec7", bg: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2000&q=90", origin: "SCÈNES INTERNATIONALES", style: "R&B · NEO SOUL · ALTÉ · SLOW JAMS", members: "11,3 K", quote: "FEEL EVERY NOTE.", topics: ["New R&B", "Neo soul", "Slow jams", "Vocal sessions"] },
  kompa: { name: "KOMPA", sub: "HAITI IN THE RHYTHM", desc: "Une culture musicale riche, des orchestres aux nouvelles générations. Le Kompa fait danser, voyager et relie les diasporas.", tone: "#ff704b", bg: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90", origin: "HAÏTI", style: "KOMPA · GOUYAD · LIVE · ORCHESTRA", members: "15,8 K", quote: "SE KONPA KI LANMOU.", topics: ["Kompa classics", "Gouyad", "Live bands", "New generation"] },
  zouk: { name: "ZOUK", sub: "ISLAND LOVE & LEGACY", desc: "Des Antilles aux scènes internationales, le Zouk rassemble les générations autour de ses mélodies, de ses voix et de ses histoires.", tone: "#74d6d1", bg: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90", origin: "ANTILLES", style: "ZOUK · ZOUK LOVE · RETRO · NEW WAVE", members: "8,9 K", quote: "LA MUSIQUE NOUS RELIE.", topics: ["Zouk classics", "Zouk love", "New releases", "Live sessions"] },
  afro: { name: "AFRO", sub: "ONE CONTINENT, MANY SOUNDS", desc: "Afrobeats, afro-fusion et scènes hybrides : découvre les sons, artistes et cultures du continent et de sa diaspora.", tone: "#ff9b43", bg: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=90", origin: "AFRIQUE & DIASPORA", style: "AFROBEATS · AFRO-FUSION · ALTÉ", members: "18,2 K", quote: "SOUNDS WITHOUT BORDERS.", topics: ["Afrobeats", "Afro-fusion", "New African sound", "Dance & culture"] },
};

const gallery = [
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=85",
];

export const instant = false;
export function generateStaticParams() { return Object.keys(scenes).map((slug) => ({ slug })); }

export default async function CommunityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scene = scenes[slug] ?? scenes.amapiano;
  return (
    <main className="scene-world" style={{ "--scene": scene.tone } as CSSProperties}>
      <header className="scene-world-nav">
        <a href="/communautes" className="scene-back">↖ <span>TOUTES LES SCÈNES</span></a>
        <a href="/" className="scene-wordmark">VYBZ<span>STATION FRANCE</span></a>
        <a href="/explorer" className="scene-menu">EXPLORER <b>↗</b></a>
      </header>

      <section className="scene-cover" style={{ backgroundImage: "linear-gradient(90deg,rgba(0,0,0,.68),rgba(0,0,0,.05) 72%),linear-gradient(0deg,rgba(0,0,0,.68),transparent 58%),url(" + scene.bg + ")" }}>
        <div className="scene-cover-top"><span>VYBZ COMMUNITY / 0{Object.keys(scenes).indexOf(slug) + 1}</span><span>{scene.origin}</span></div>
        <div className="scene-cover-copy">
          <span className="scene-kicker">THE SOUND OF THE ISLANDS · VYBZ CULTURE</span>
          <h1>{scene.name}</h1>
          <p>{scene.sub}</p>
        </div>
        <div className="scene-cover-bottom"><span>{scene.style}</span><span>{scene.members} <small>MEMBRES</small></span><a href="#scene-join">REJOINDRE LA SCÈNE ↗</a></div>
      </section>

      <section className="scene-gallery" aria-label="Ambiance de la communauté">
        {gallery.map((image, index) => <div className={"scene-gallery-card scene-gallery-" + index} key={image} style={{ backgroundImage: "linear-gradient(0deg,#09080766,transparent),url(" + image + ")" }}><span>0{index + 1} / VYBZ CULTURE</span></div>)}
      </section>

      <div className="scene-marquee"><div>{Array.from({ length: 4 }, (_, i) => <span key={i}>{scene.name} IS A MOVEMENT <i>✳</i> FEEL THE VYBZ <i>✳</i> {scene.origin} <i>✳</i> </span>)}</div></div>

      <section className="scene-intro">
        <div className="scene-index">01 / THE MOVEMENT<br/>VYBZ STATION FRANCE</div>
        <div className="scene-intro-main"><span className="scene-kicker">A CULTURE. A COMMUNITY. A SOUND.</span><h2>PLUS QU'UN SON.<br/><em>UN MOUVEMENT.</em></h2><p>{scene.desc}</p><blockquote>“{scene.quote}”</blockquote></div>
        <aside className="scene-intro-aside"><span>SCÈNE / {scene.origin}</span><b>{scene.name}</b><small>{scene.style}</small><a href={"/communautes/" + slug + "/discussions"}>ENTRER DANS LA CONVERSATION ↗</a></aside>
      </section>

      <section className="scene-community" id="scene-join">
        <div className="scene-community-head"><div><span className="scene-kicker">02 / CONNECTE-TOI À LA SCÈNE</span><h2>LA CULTURE<br/><em>SE PARTAGE.</em></h2></div><p>Rencontre celles et ceux qui font vivre {scene.name}. Découvre les discussions, les membres et les actualités de la communauté.</p></div>
        <div className="scene-link-grid">
          <a href={"/communautes/" + slug + "/discussions"} className="scene-link-card scene-link-main"><span>01 / DISCUSSIONS</span><b>TA VOIX.<br/>TON ESPACE.</b><i>↗</i><small>PARTAGE TES SONS, TES IDÉES ET TES DÉCOUVERTES.</small></a>
          <a href="/abonnes" className="scene-link-card"><span>02 / MEMBRES</span><b>RENCONTRE<br/>LA FAMILLE.</b><i>↗</i><small>EXPLORE LA COMMUNAUTÉ.</small></a>
          <a href="/messages" className="scene-link-card"><span>03 / MESSAGES</span><b>RESTE<br/>CONNECTÉ.</b><i>↗</i><small>PROLONGE LES RENCONTRES.</small></a>
        </div>
      </section>

      <section className="scene-topics"><div><span className="scene-kicker">03 / EXPLORE LES SUJETS</span><h2>WHAT'S THE<br/><em>VYBZ?</em></h2></div><div className="scene-topic-list">{scene.topics.map((topic, index) => <a href={"/communautes/" + slug + "/discussions"} key={topic}><span>0{index + 1}</span><b>{topic}</b><i>↗</i></a>)}</div></section>

      <footer className="scene-world-footer"><a href="/">VYBZ<span>STATION FRANCE</span></a><span>PARIS · CARAÏBES · AFRIQUE · DIASPORA</span><a href="/communautes">ALL COMMUNITIES ↗</a></footer>
    </main>
  );
}
