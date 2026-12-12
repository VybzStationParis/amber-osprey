"use client";

const events = [
  { day: "14", month: "DÉC", genre: "KOMPA · PARIS", title: "Nuit Créole", place: "La Bellevilloise · Paris 20e", time: "22:00 — 05:00", tone: "event-orange" },
  { day: "19", month: "DÉC", genre: "BOUYON · LIVE", title: "Bouyon Frequency", place: "Dock B · Pantin", time: "20:00 — 02:00", tone: "event-violet" },
  { day: "27", month: "DÉC", genre: "AFRO · AMAPIANO", title: "The New Wave", place: "Communiqué par l’organisateur", time: "À confirmer", tone: "event-lime" },
];

const communities = [
  ["KOMPA", "La cadence, le lien, l’élégance."],
  ["BOUYON", "L’énergie brute des îles."],
  ["ZOUK", "Les émotions en mouvement."],
  ["DANCEHALL", "La culture en première ligne."],
  ["SOCA", "Le carnaval toute l’année."],
  ["AFRO & AMAPIANO", "Les sons qui traversent les frontières."],
];

export default function Home() {
  return (
    <main className="vybz-shell">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Vybz Station France, accueil">VYBZ<span>STATION</span><i>FR</i></a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#explorer">Explorer</a><a href="#communities">Communautés</a><a href="#agenda">Agenda</a><a href="#media">VYBZ Media</a>
        </nav>
        <a className="top-cta" href="#join">Rejoindre le mouvement <span>↗</span></a>
      </header>

      <section className="scroll-film" aria-label="Introduction VYBZ">
        <div className="film-sticky">
          <div className="film-backdrop" />
          <div className="film-orb orb-one" /><div className="film-orb orb-two" />
          <div className="film-grid" />
          <div className="film-copy">
            <p className="eyebrow"><span className="live-dot" /> LA CULTURE EN MOUVEMENT · FRANCE</p>
            <h1>La culture<br /><em>nous rassemble.</em></h1>
            <p className="film-sub">Les sons, les lieux, les gens. Toute une scène à découvrir, vivre et faire grandir.</p>
            <a className="round-link" href="#explorer">Explorer VYBZ <span>↓</span></a>
          </div>
          <div className="film-side-note">SCROLL TO FEEL THE VYBZ <span>↓</span></div>
          <div className="film-bottom"><span>01 — 03</span><span>PARIS · FRANCE · PARTOUT</span><span>EST. 2026</span></div>
          <div className="film-sticker">CULTURE<br/>IS<br/><b>ALIVE</b></div>
        </div>
      </section>

      <section className="intro-strip" id="explorer">
        <p className="eyebrow dark-eyebrow">01 / BIENVENUE DANS LE MOUVEMENT</p>
        <div className="intro-grid">
          <h2>Pas juste des<br/><em>événements.</em><br/>Un univers.</h2>
          <div className="intro-text"><p>VYBZ connecte celles et ceux qui font vibrer les cultures afro-caribéennes et les scènes qui les entourent.</p><p>Découvre les soirées, les artistes, les collectifs et les communautés qui font battre le rythme — près de chez toi et partout ailleurs.</p><a className="text-link" href="#communities">Entrer dans les communautés <span>↗</span></a></div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-image">
          <div className="image-label">LES CULTURES NE SONT PAS DES TENDANCES.</div>
          <div className="image-caption">ELLES SONT VIVANTES.</div>
        </div>
        <div className="editorial-aside"><p className="eyebrow">02 / EXPLORER SANS FRONTIÈRES</p><h2>Une scène.<br/><em>Mille façons</em><br/>de la vivre.</h2><p>Des dancefloors aux scènes live, des studios aux coulisses : retrouve les histoires qui font la culture d’aujourd’hui.</p><a className="text-link" href="#media">Découvrir les histoires <span>↗</span></a><span className="vertical-index">VYBZ / 002</span></div>
      </section>

      <section className="community-section" id="communities">
        <div className="section-heading"><div><p className="eyebrow">03 / TROUVE TA COMMUNAUTÉ</p><h2>Quel est ton <em>VYBZ ?</em></h2></div><p>Des univers différents.<br/>La même énergie.</p></div>
        <div className="community-grid">{communities.map(([name, desc], i) => <a className={"community-tile tile-" + i} href="#join" key={name}><span className="tile-number">0{i + 1}</span><span className="tile-name">{name}</span><span className="tile-desc">{desc}</span><span className="tile-arrow">↗</span></a>)}</div>
      </section>

      <section className="agenda-section" id="agenda">
        <div className="section-heading agenda-heading"><div><p className="eyebrow">04 / LE PROCHAIN RENDEZ-VOUS</p><h2>Ça se passe <em>où ?</em></h2></div><a className="text-link" href="#join">Voir l’agenda complet <span>↗</span></a></div>
        <div className="event-list">{events.map((event) => <article className="event-row" key={event.title}><div className={"event-date " + event.tone}><b>{event.day}</b><span>{event.month}</span></div><div className="event-main"><p className="eyebrow">{event.genre}</p><h3>{event.title}</h3><p>{event.place}</p></div><div className="event-time">{event.time}</div><a href="#join" className="event-arrow" aria-label={"Découvrir " + event.title}>↗</a></article>)}</div>
        <p className="demo-note">Aperçu de démonstration — les événements affichés ne constituent pas des annonces confirmées.</p>
      </section>

      <section className="media-section" id="media">
        <div className="media-art"><span className="media-play">▶</span><span className="media-art-label">VYBZ<br/>MEDIA</span></div>
        <div className="media-copy"><p className="eyebrow">05 / AU-DELÀ DU DANCEFLOOR</p><h2>La culture<br/>a aussi <em>son récit.</em></h2><p>DJ sets, interviews, backstage, portraits et découvertes. Les voix et les images de celles et ceux qui font la scène.</p><a className="round-link dark-round" href="#join">Bientôt sur VYBZ <span>↗</span></a></div>
      </section>

      <section className="join-section" id="join"><p className="eyebrow">LE MOUVEMENT COMMENCE ICI</p><h2>Ta culture.<br/><em>Ton réseau.</em><br/>Ton VYBZ.</h2><a href="mailto:hello@vybzstation.fr" className="join-button">Rejoindre le mouvement <span>↗</span></a><div className="join-orbit" /></section>
      <footer className="footer"><a className="wordmark footer-mark" href="#">VYBZ<span>STATION</span><i>FR</i></a><p>Les cultures se vivent ensemble.</p><span>© 2026 VYBZ STATION FRANCE</span></footer>
    </main>
  );
}
