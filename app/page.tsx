const events = [
  { date: "15 MAR", name: "Kompa Night", place: "Le Cabaret Sauvage · Paris", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85", time: "23H — 05H" },
  { date: "22 MAR", name: "Dancehall Volume", place: "La Bellevilloise · Paris", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85", time: "22H — 04H" },
  { date: "29 MAR", name: "Afro Vybz", place: "Dock B · Pantin", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85", time: "21H — 03H" },
];
const genres = [
  ["KOMPA","HAÏTI & DIASPORA","https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=700&q=80"],
  ["BOUYON","ANTILLES","https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80"],
  ["DANCEHALL","JAMAÏQUE","https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80"],
  ["ZOUK","CULTURE CRÉOLE","https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80"],
  ["AMAPIANO","AFRIQUE DU SUD","https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=80"],
  ["AFRO","AFRIQUE & DIASPORA","https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80"],
  ["R&B","SOUL & ALTÉ","https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=700&q=80"],
  ["HIP-HOP","RAP & CULTURE","https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=80"],
];
export default function Home() {
  return <main className="vybz-app">
    <aside className="side-rail">
      <a className="logo" href="/">VYBZ<span>STATION<br/>FRANCE</span></a>
      <nav aria-label="Navigation principale">
        <a className="nav-active" href="/">⌂ <span>Accueil</span></a>
        <a href="/explorer">⌕ <span>Explorer</span></a>
        <a href="/map">⌖ <span>Carte LIVE</span></a>
        <a href="/communautes">♧ <span>Communautés</span></a>
        <a href="/explorer#media">▷ <span>VYBZ Media</span></a>
        <a href="/explorer#agenda">▣ <span>Événements</span></a>
        <a href="/espace-pro">▤ <span>Espace Pro</span></a>
      </nav>
      <div className="rail-campaign"><span>VYBZ ORIGINALS</span><b>LA CULTURE<br/>EST VIVANTE.</b><a href="/explorer#media">DÉCOUVRIR ↗</a></div>
      <div className="rail-bottom"><span className="rail-avatar">L</span><b>DJ Lacrys</b><small>Voir mon profil</small><span className="online-dot"/></div>
    </aside>
    <section className="home-canvas">
      <header className="topbar home-topbar">
        <div className="eyebrow"><i/> VYBZ STATION FRANCE <span className="topbar-divider">/</span> LA CULTURE EN MOUVEMENT</div>
        <div className="search-pill"><span>⌕</span> Rechercher un artiste, un événement, un lieu...</div>
        <div className="top-actions"><a href="/messages" aria-label="Messages">▢</a><a href="/notifications" aria-label="Notifications">♧<i/></a><a className="top-avatar" href="/profil">L</a></div>
      </header>
      <section className="home-hero">
        <div className="hero-photo" style={{backgroundImage:"linear-gradient(90deg,rgba(0,0,0,.92) 0%,rgba(0,0,0,.54) 45%,rgba(0,0,0,.06) 100%),linear-gradient(0deg,#080807 0%,transparent 35%),url(https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2200&q=90)"}}/>
        <div className="hero-copy"><span className="eyebrow">PARIS · FRANCE · DIASPORA</span><h1>LA CULTURE<br/>QUI NOUS<br/><em>RASSEMBLE.</em></h1><p>MUSIQUE　·　ÉVÉNEMENTS　·　ARTISTES　·　COMMUNAUTÉS</p><div className="hero-actions"><a className="orange-button" href="/explorer">▶　DÉCOUVRIR VYBZ</a><a className="text-button" href="/map">Explorer la carte ↗</a></div></div>
        <div className="hero-sideword">MUSIQUE<br/>PEUPLES<br/>LIEUX<br/>ÉVÉNEMENTS</div><span className="hero-index">01 <i/> 04</span>
      </section>
      <section className="home-editorial-grid">
        <a className="home-event-feature" href="/explorer" style={{backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.04) 85%),url("+events[0].image+")"}}>
          <span className="tag">ÉVÉNEMENT À LA UNE</span><span className="feature-kicker">VYBZ SELECTS / PARIS</span><h2>KOMPA<br/>NIGHT</h2><p>15 MARS　·　LE CABARET SAUVAGE</p><b className="feature-arrow">↗</b>
        </a>
        <a className="home-artist-feature" href="/artistes/kalash-b" style={{backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.05) 90%),url(https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85)"}}>
          <span className="tag">FOCUS ARTISTE</span><span className="feature-kicker">VYBZ ORIGINALS / 001</span><h2>KALASH B</h2><p>DANCEHALL · AFRO-CARIBÉEN</p><b className="feature-play">▶</b>
        </a>
        <aside className="home-agenda">
          <div className="section-mini-head"><span className="eyebrow">À NE PAS MANQUER</span><a href="/explorer#agenda">VOIR TOUT ↗</a></div>
          <h3>PROCHAINS<br/>ÉVÉNEMENTS.</h3>
          {events.map((event,i)=><a className="agenda-row" href="/explorer" key={event.name}><b className="agenda-date">{event.date.split(" ")[0]}<strong>{event.date.split(" ")[1]}</strong></b><span>{event.name}<small>{event.place}</small></span><i>↗</i></a>)}
        </aside>
      </section>
      <section className="home-community-section">
        <div className="home-section-heading"><div><span className="eyebrow">01 / LES SCÈNES MUSICALES</span><h2>UN MOUVEMENT.<br/><em>MILLE CULTURES.</em></h2></div><a href="/communautes">TOUTES LES COMMUNAUTÉS ↗</a></div>
        <div className="home-genre-grid">{genres.map((g,i)=><a href="/communautes" className="home-genre-card" key={g[0]} style={{backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.88),rgba(0,0,0,.04) 80%),url("+g[2]+")"}}><span>0{i+1} / SCÈNE</span><b>{g[0]}</b><small>{g[1]}</small></a>)}</div>
      </section>
      <section className="home-lower-grid">
        <div className="home-feed">
          <div className="section-mini-head"><span className="eyebrow">02 / DANS LA VIBE</span><a href="/explorer#media">VOIR LE FEED ↗</a></div>
          <article className="feed-card"><div className="feed-author"><span className="feed-avatar">V</span><span><b>VYBZ STATION</b><small>ÉDITORIAL · IL Y A 2 H</small></span><i>•••</i></div><h3>Les cultures se vivent ensemble. La prochaine histoire s’écrit avec vous. 🔥</h3><div className="feed-image" style={{backgroundImage:"url(https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85)"}}/><div className="feed-actions"><span>♡　 248</span><span>◯　 32 commentaires</span><a href="/communautes">PARTICIPER ↗</a></div></article>
        </div>
        <div className="home-map-card"><div className="section-mini-head"><span className="eyebrow">03 / AUTOUR DE TOI</span><a href="/map">OUVRIR LA CARTE ↗</a></div><div className="mini-map-art"><span className="map-orbit orbit-a"/><span className="map-orbit orbit-b"/><i className="mini-pin pin-a">♫</i><i className="mini-pin pin-b">✦</i><i className="mini-pin pin-c">♫</i><b>PARIS<br/><em>EN VYBZ.</em></b><small>ÉVÉNEMENTS · LIEUX · CULTURE</small></div><a className="map-card-link" href="/map">EXPLORER LA CARTE LIVE <span>↗</span></a></div>
        <aside className="home-trending"><div className="section-mini-head"><span className="eyebrow">04 / TENDANCES VYBZ</span><span className="trend-arrow">↗</span></div><h3>LES SONS<br/>QUI MONTENT.</h3>{["Kompa","Bouyon","Amapiano","Dancehall","Zouk"].map((name,i)=><a className="trend-row" href="/communautes" key={name}><span>0{i+1}</span><b>{name}</b><small>SCÈNE</small></a>)}</aside>
      </section>
      <footer className="site-footer">VYBZ STATION FRANCE © 2026 <span>LES CULTURES SE VIVENT ENSEMBLE.</span><a href="/explorer">EXPLORER ↗</a></footer>
    </section>
  </main>;
}