"use client";

import { useMemo, useState } from "react";

const categories = ["Tout", "Kompa", "Bouyon", "Zouk", "Dancehall", "Afro", "Amapiano"];
const stories = [
  { name: "Kréyol Vibes", tag: "KOMPA", color: "coral", initials: "KV" },
  { name: "Bouyon 97", tag: "BOUYON", color: "violet", initials: "97" },
  { name: "Zouk Nation", tag: "ZOUK", color: "sand", initials: "ZN" },
  { name: "Afro District", tag: "AFRO", color: "lime", initials: "AD" },
  { name: "Soca People", tag: "SOCA", color: "blue", initials: "SP" },
];
const events = [
  { day: "14", month: "DÉC", title: "Nuit Créole", place: "La Bellevilloise · Paris", genre: "KOMPA", color: "coral", status: "À découvrir" },
  { day: "19", month: "DÉC", title: "Bouyon Frequency", place: "Dock B · Pantin", genre: "BOUYON", color: "violet", status: "À découvrir" },
  { day: "27", month: "DÉC", title: "The New Wave", place: "Lieu communiqué par l’organisateur", genre: "AFRO", color: "lime", status: "À confirmer" },
];
const posts = [
  { id: 1, user: "VYBZ MEDIA", handle: "@vybzmedia", time: "Il y a 2 h", type: "CULTURE / PLAYLIST", title: "Les sons qui font vibrer la nouvelle scène caribéenne.", body: "Une sélection entre Kompa, Bouyon et nouvelles influences. À écouter, partager et faire tourner.", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85", likes: "248", comments: "32", category: "Kompa" },
  { id: 2, user: "STUDIO 972", handle: "@studio972", time: "Il y a 5 h", type: "DANS LES COULISSES", title: "La scène se construit aussi loin des projecteurs.", body: "Studios, collectifs, répétitions : les histoires de celles et ceux qui font avancer le mouvement.", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1400&q=85", likes: "96", comments: "14", category: "Bouyon" },
];
export default function Home() {
  const [active, setActive] = useState("Tout");
  const [liked, setLiked] = useState<number[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const visiblePosts = useMemo(() => active === "Tout" ? posts : posts.filter(p => p.category === active), [active]);
  const toggleLike = (id: number) => setLiked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const toggleFollow = (name: string) => setFollowing(old => old.includes(name) ? old.filter(x => x !== name) : [...old, name]);
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">V</span><span>VYBZ<small>STATION FRANCE</small></span></a>
        <div className="side-label">TON ESPACE</div>
        <nav className="side-nav">
          <a className="side-link selected" href="#feed"><span>⌂</span> Fil d’actualité</a>
          <a className="side-link" href="#explorer"><span>◈</span> Explorer</a>
          <a className="side-link" href="#agenda"><span>▦</span> Événements</a>
          <a className="side-link" href="#communities"><span>◎</span> Communautés</a>
          <a className="side-link" href="#media"><span>▷</span> VYBZ Media</a>
          <a className="side-link" href="#map"><span>⌖</span> Carte LIVE <i className="live-pill">LIVE</i></a>
        </nav>
        <div className="side-label side-label-spaced">TES COMMUNAUTÉS</div>
        <a className="mini-community" href="#communities"><i className="mini-dot coral-dot"/> Kompa lovers <span>↗</span></a>
        <a className="mini-community" href="#communities"><i className="mini-dot violet-dot"/> Bouyon 972 <span>↗</span></a>
        <a className="mini-community" href="#communities"><i className="mini-dot lime-dot"/> Afro vibes <span>↗</span></a>
        <a className="discover-link" href="#communities">+ Découvrir les communautés</a>
        <div className="sidebar-bottom"><div className="avatar avatar-user">L</div><div><b>Ton espace</b><small>Créer un profil VYBZ</small></div><span className="more">···</span></div>
      </aside>

      <section className="main-column">
        <header className="mobile-header"><a className="brand" href="#"><span className="brand-mark">V</span><span>VYBZ<small>STATION FRANCE</small></span></a><button aria-label="Notifications">♧</button></header>
        <div className="feed-top"><div><p className="kicker">SAMEDI 12 DÉCEMBRE 2026 <span className="status-dot"/> LA CULTURE EST EN MOUVEMENT</p><h1>Le mouvement<br/><em>se vit ensemble.</em></h1></div><button className="create-button" onClick={() => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" })}>＋ <span>Créer</span></button></div>
        <section className="stories-block" id="communities">
          <div className="block-heading"><div><span className="section-index">01 / COMMUNAUTÉS</span><h2>Les univers à suivre</h2></div><a href="#communities">Tout voir ↗</a></div>
          <div className="stories-row">{stories.map((s) => <button className="story" key={s.name} onClick={() => toggleFollow(s.name)}><span className={"story-ring " + s.color}><span>{s.initials}</span></span><b>{s.name}</b><small>{following.includes(s.name) ? "Abonné ✓" : s.tag}</small></button>)}</div>
        </section>
        <section className="feed-section" id="feed">
          <div className="block-heading feed-heading"><div><span className="section-index">02 / TON FIL</span><h2>À la une pour toi</h2></div><button className="filter-button">⌘ Personnalisé</button></div>
          <div className="category-tabs" role="group" aria-label="Filtrer par culture">{categories.map(c => <button key={c} className={active === c ? "active" : ""} onClick={() => setActive(c)}>{c}</button>)}</div>
          {visiblePosts.length ? visiblePosts.map(p => <article className="post-card" key={p.id}><div className="post-head"><div className="avatar avatar-brand">V</div><div className="post-author"><b>{p.user}</b><small>{p.handle} · {p.time}</small></div><button className="post-more" aria-label="Plus d’options">···</button></div><div className="post-copy"><span className="post-type">{p.type}</span><h3>{p.title}</h3><p>{p.body}</p></div><div className="post-image" style={{ backgroundImage: "linear-gradient(0deg,rgba(0,0,0,.38),transparent 55%),url(" + p.image + ")" }}><span>VYBZ / CULTURE</span><b>SCÈNE<br/>VIVANTE.</b></div><div className="post-actions"><button onClick={() => toggleLike(p.id)} className={liked.includes(p.id) ? "liked" : ""}>{liked.includes(p.id) ? "♥" : "♡"} <span>{liked.includes(p.id) ? Number(p.likes) + 1 : p.likes}</span></button><button>◯ <span>{p.comments}</span></button><button>↗ <span>Partager</span></button><button className="save-action">⌑ <span>Enregistrer</span></button></div></article>) : <div className="empty-feed">Pas encore de publication dans cet univers. Explore les autres communautés.</div>}
        </section>
        <section className="media-banner" id="media"><div><span className="section-index">03 / VYBZ MEDIA</span><h2>Les histoires<br/>derrière <em>le son.</em></h2><p>DJ sets, portraits, interviews et coulisses de la scène.</p><a href="#join">Explorer VYBZ Media ↗</a></div><div className="media-disc"><span>VYBZ<br/>MEDIA</span><i>▶</i></div></section>
        <footer className="main-footer"><span>VYBZ STATION FRANCE © 2026</span><span>LES CULTURES SE VIVENT ENSEMBLE.</span></footer>
      </section>

      <aside className="right-column">
        <div className="right-top"><button aria-label="Rechercher">⌕</button><button aria-label="Notifications">♧<i/></button></div>
        <section className="welcome-card"><span className="section-index">BIENVENUE DANS LE MOUVEMENT</span><h2>Ta culture.<br/><em>Ton réseau.</em></h2><p>Un espace pour découvrir, partager et faire grandir les scènes qui te ressemblent.</p><a href="#join">Créer mon profil ↗</a></section>
        <section className="agenda-widget" id="agenda"><div className="widget-heading"><div><span className="section-index">À VENIR</span><h2>Les rendez-vous</h2></div><a href="#agenda">Tout voir</a></div>{events.map(e => <article className="event-mini" key={e.title}><div className={"event-date-mini " + e.color}><b>{e.day}</b><small>{e.month}</small></div><div><span>{e.genre}</span><b>{e.title}</b><small>{e.place}</small></div><a href="#agenda" aria-label={"Voir " + e.title}>↗</a></article>)}<p className="demo-disclaimer">Événements de démonstration — informations non confirmées.</p></section>
        <section className="map-widget" id="map"><div className="map-top"><span className="section-index">VYBZ / LIVE MAP</span><span className="map-live"><i/> BIENTÔT</span></div><div className="map-visual"><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-river"/><span className="map-pin pin-a">✦</span><span className="map-pin pin-b">✦</span><span className="map-pin pin-c">✦</span><span className="map-city">PARIS</span></div><b>La scène autour de toi.</b><p>Les lieux, les événements et les communautés à portée de carte.</p></section>
        <section className="join-card" id="join"><span className="section-index">FAIS PARTIE DU MOUVEMENT</span><h2>La suite<br/>s’écrit <em>avec toi.</em></h2><a href="mailto:hello@vybzstation.fr">Rejoindre VYBZ ↗</a></section>
        <div className="right-footer">À PROPOS　·　CONTACT　·　CONFIDENTIALITÉ</div>
      </aside>
    </main>
  );
}
