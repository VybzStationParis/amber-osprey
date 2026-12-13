import MotionConcepts from "../components/MotionConcepts";

const scenes = [
  { name: "KOMPA", description: "Rythmes, héritage et nouvelle génération", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1100&q=85", href: "/communautes/kompa", number: "01", origin: "HAÏTI · ANTILLES", tone: "#ff704b" },
  { name: "BOUYON", description: "L'énergie brute des Antilles", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85", href: "/communautes/bouyon", number: "02", origin: "DOM-TOM · CARAÏBES", tone: "#ff9b55" },
  { name: "DANCEHALL", description: "La scène qui fait vibrer les nuits", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85", href: "/communautes/dancehall", number: "03", origin: "JAMAÏQUE · MONDE", tone: "#d98a54" },
  { name: "ZOUK", description: "Les sons et les émotions", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85", href: "/communautes/zouk", number: "04", origin: "ANTILLES · GUYANE", tone: "#d7a17c" },
  { name: "AMAPIANO", description: "Les nouvelles vibrations africaines", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85", href: "/communautes/amapiano", number: "05", origin: "AFRIQUE DU SUD · MONDE", tone: "#e9a45f" },
  { name: "AFRO", description: "Une scène sans frontières", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85", href: "/communautes/afro", number: "06", origin: "AFRIQUE · DIASPORA", tone: "#ff704b" },
];

const quickLinks = [
  ["01", "BOUYON", "/communautes/bouyon"],
  ["02", "DANCEHALL", "/communautes/dancehall"],
  ["03", "AFRO", "/communautes/afro"],
  ["04", "ZOUK", "/communautes/zouk"],
];

export default function Explorer() {
  return (
    <main className="vybz-app explorer-redesign">
      <aside className="side-rail">
        <a className="logo" href="/">VYBZ<span>STATION<br />FRANCE</span></a>
        <nav aria-label="Navigation principale">
          <a href="/">⌂　Accueil</a>
          <a className="nav-active" href="/explorer" aria-current="page">◉　Explorer</a>
          <a href="/map">⌖　Carte LIVE</a>
          <a href="/communautes">♧　Communautés</a>
          <a href="/discussions">◌　Discussions</a>
          <a href="/messages">✉　Messages</a>
          <a href="#originals">▷　VYBZ Media</a>
          <a href="/communautes">▣　Événements</a>
          <a href="/profil">▤　Professionnel</a>
        </nav>
        <div className="rail-bottom"><span className="rail-avatar">L</span><b>DJ Lacrys</b><small>Voir mon profil</small></div>
      </aside>

      <section className="explore-canvas">
        <header className="topbar explore-topbar">
          <div className="eyebrow">CULTURE <i /> SCÈNES <i /> ARTISTES <i /> COMMUNAUTÉS</div>
          <a className="search-pill" href="/map">⌕　Explorer les lieux et événements</a>
          <div className="top-actions"><a href="/notifications" aria-label="Notifications">◉</a></div>
        </header>

        <section className="explore-hero explore-hero-v2">
          <div className="explore-backdrop" />
          <div className="explore-hero-grain" />
          <div className="explore-title explore-title-v2">
            <span className="eyebrow">VYBZ STATION FRANCE　/　CULTURE INDEX — 001</span>
            <p className="explore-overline">LES CULTURES QUI NOUS RASSEMBLENT</p>
            <h1>EXPLORE<br /><em>THE VYBZ.</em></h1>
            <p className="explore-description">Des sons, des scènes et des communautés. Découvre les cultures afro-caribéennes qui font vibrer Paris et bien au-delà.</p>
            <div className="explore-hero-actions">
              <a className="orange-button" href="#scenes">Explorer les scènes <span>↗</span></a>
              <a className="explore-secondary-link" href="/communautes">Toutes les communautés <span>＋</span></a>
            </div>
          </div>
          <div className="explore-side explore-side-v2"><span>48°51' N</span><span>02°21' E</span><b>PARIS / FRANCE</b></div>
          <div className="explore-hero-index"><span>01</span><i /> CULTURE IN MOTION</div>
        </section>

        <div className="explore-signalbar">
          <span>UN MÊME MOUVEMENT</span><b>✳</b><span>PLUSIEURS CULTURES</span><b>✳</b><span>UNE SCÈNE SANS FRONTIÈRES</span>
        </div>

        <MotionConcepts variant="explorer" />

        <section className="explore-feature-layout" aria-label="Sélection éditoriale">
          <a className="explore-feature-card" href="/communautes/kompa">
            <div className="explore-feature-image" />
            <div className="explore-feature-shade" />
            <div className="explore-feature-meta"><span>À LA UNE　/　SCÈNE 001</span><span>HAÏTI · ANTILLES</span></div>
            <div className="explore-feature-copy"><span className="tag">CULTURE À DÉCOUVRIR</span><h2>LE<br /><em>KOMPA.</em></h2><p>Une histoire, une identité, un mouvement qui traverse les générations.</p><b className="explore-round-arrow">↗</b></div>
          </a>
          <div className="explore-quick-panel">
            <div className="explore-panel-heading"><span className="eyebrow">PARCOURIR LES SCÈNES</span><span>02 — 05</span></div>
            <h2>CHOISIS<br />TON <em>UNIVERS.</em></h2>
            <div className="explore-quick-list">
              {quickLinks.map(([number, name, href]) => <a href={href} key={name}><span>{number}</span><b>{name}</b><small>DÉCOUVRIR</small><i>↗</i></a>)}
            </div>
            <a className="explore-all-link" href="/communautes">VOIR TOUTES LES COMMUNAUTÉS <span>↗</span></a>
          </div>
        </section>

        <section className="scenes-section explore-scenes-v2" id="scenes">
          <div className="section-head">
            <div><span className="eyebrow">06 UNIVERS　/　INFINIES VIBRATIONS</span><h2>LES SCÈNES<br /><em>MUSICALES.</em></h2></div>
            <p>Chaque scène a son histoire.<br />Trouve celle qui te ressemble.</p>
          </div>
          <div className="scene-grid explore-scene-grid-v2">
            {scenes.map((scene) => (
              <a className="scene-card explore-scene-card-v2" href={scene.href} key={scene.name} style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.04) 76%),url(${scene.image})`, ["--scene-accent" as string]: scene.tone }}>
                <div className="explore-scene-top"><span>{scene.number} / CULTURE</span><i>↗</i></div>
                <div><small>{scene.origin}</small><b>{scene.name}</b><p>{scene.description}</p></div>
              </a>
            ))}
          </div>
        </section>

        <section className="explore-originals" id="originals">
          <div className="explore-originals-copy"><span className="eyebrow">VYBZ ORIGINALS　/　CULTURE EN MOUVEMENT</span><h2>LES HISTOIRES<br />DERRIÈRE <em>LE SON.</em></h2><p>Portraits, DJ sets, backstage et récits de celles et ceux qui font vivre les scènes.</p><a href="/artistes">Explorer les artistes <span>↗</span></a></div>
          <div className="explore-originals-stamp"><span>VYBZ</span><b>FRANCE</b><i>EST. 2026</i></div>
        </section>

        <footer className="site-footer">VYBZ STATION FRANCE © 2026 <span>EXPLORER · DÉCOUVRIR · PARTAGER</span></footer>
      </section>
    </main>
  );
}
