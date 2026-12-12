"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";

type IconName =
  | "home" | "compass" | "map" | "users" | "message" | "bookmark"
  | "calendar" | "plus" | "search" | "chevron" | "bell" | "more"
  | "heart" | "send" | "play" | "music" | "spark" | "filter"
  | "arrow" | "check" | "close" | "camera" | "globe" | "user"
  | "ticket" | "building" | "settings" | "external" | "info";

function Icon({ name, size = 18, strokeWidth = 1.8 }: { name: IconName; size?: number; strokeWidth?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5M9 21v-7h6v7"/></>,
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2 5.2-2.4Z"/></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
    bookmark: <><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    heart: <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
    play: <path d="m8 5 12 7-12 7V5Z"/>,
    music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
    filter: <><path d="M4 6h16M7 12h10M10 18h4"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    camera: <><path d="M14 4H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V9"/><circle cx="11" cy="12" r="3"/><path d="m16 5 2-2 2 2 2-2"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    ticket: <><path d="M4 7a2 2 0 0 0 0 4v2a2 2 0 0 0 0 4h16v-4a2 2 0 0 1 0-4V5H4v2Z"/><path d="M13 5v2M13 11v2M13 17v2"/></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" transform="translate(-1 -1) scale(1.08)"/></>,
    external: <><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

type Post = {
  id: number;
  name: string;
  handle: string;
  role: string;
  avatar: string;
  time: string;
  text: string;
  image?: string;
  kind: "moment" | "event" | "creator";
  category: string;
  likes: number;
  comments: number;
  location?: string;
  eventTitle?: string;
  eventSlug?: string;
  eventDate?: string;
  label?: string;
};

const photo = {
  hero: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=85",
  dj: "https://images.unsplash.com/photo-1571266028243-d220c9c3b4c9?auto=format&fit=crop&w=1000&q=85",
  crowd: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85",
  fashion: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  art: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
  food: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
  portrait1: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  portrait2: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  portrait3: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
  portrait4: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
};

const initialPosts: Post[] = [
  {
    id: 1,
    name: "Naya K.",
    handle: "@naya.kmusic",
    role: "DJ · AFRO / AMAPIANO",
    avatar: photo.portrait1,
    time: "Il y a 18 min",
    text: "Quelques images de mon dernier set. Paris, vous avez mis le feu. Le prochain rendez-vous arrive bientôt. 🔊",
    image: photo.dj,
    kind: "creator",
    category: "Musique",
    likes: 284,
    comments: 19,
    label: "PUBLICATION DE DÉMO",
  },
  {
    id: 2,
    name: "Collectif Horizon",
    handle: "@collectif.horizon",
    role: "ORGANISATEUR · PARIS",
    avatar: photo.portrait2,
    time: "Il y a 42 min",
    text: "Une nouvelle rencontre entre musique, culture et communauté. Retrouvez les informations et les artistes sur notre page événement.",
    image: photo.crowd,
    kind: "event",
    category: "Soirées",
    likes: 167,
    comments: 12,
    location: "Paris · Île-de-France",
    eventTitle: "HORIZON — CULTURE & SOUND",
    eventSlug: "nuits-tropicales",
    eventDate: "SAMEDI · EXEMPLE DE DATE",
    label: "ÉVÉNEMENT DE DÉMONSTRATION",
  },
  {
    id: 3,
    name: "Studio N°8",
    handle: "@studio.numero8",
    role: "MÉDIA · CULTURE",
    avatar: photo.portrait3,
    time: "Il y a 1 h",
    text: "La mode, la musique et l'image se croisent. Notre sélection des rendez-vous créatifs à suivre cette semaine.",
    image: photo.fashion,
    kind: "moment",
    category: "Mode & culture",
    likes: 96,
    comments: 8,
    label: "PUBLICATION DE DÉMO",
  },
];

const stories = [
  { name: "Bouyon", image: photo.crowd, type: "community" },
  { name: "Naya K.", image: photo.portrait1, type: "profile" },
  { name: "Fashion", image: photo.fashion, type: "topic" },
  { name: "Kompa", image: photo.dj, type: "community" },
  { name: "Studio 8", image: photo.portrait3, type: "profile" },
  { name: "Culture", image: photo.art, type: "topic" },
];

const categories = ["Tout", "Soirées", "Musique", "Mode", "Culture", "Food", "Festivals", "Sport", "Expériences"];

const suggestedProfiles = [
  { name: "Naya K.", handle: "@naya.kmusic", role: "DJ · Afro / Amapiano", image: photo.portrait1 },
  { name: "Collectif Horizon", handle: "@collectif.horizon", role: "Organisateur", image: photo.portrait2 },
  { name: "Studio N°8", handle: "@studio.numero8", role: "Média culturel", image: photo.portrait3 },
];

function Avatar({ src, size = 42, ring = false }: { src: string; size?: number; ring?: boolean }) {
  return (
    <span className={ring ? "avatar-ring" : "avatar-wrap"} style={{ width: size, height: size }}>
      <img src={src} alt="" style={{ width: size, height: size }} />
    </span>
  );
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("Accueil");
  const [activeFeed, setActiveFeed] = useState("Pour toi");
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [search, setSearch] = useState("");
  const [followed, setFollowed] = useState<string[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerText, setComposerText] = useState("");
  const [composerKind, setComposerKind] = useState<"moment" | "event">("moment");
  const [notice, setNotice] = useState("");

  const visiblePosts = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "Tout" || post.category.toLowerCase().includes(activeCategory.toLowerCase());
      const matchesSearch = !normalized || `${post.name} ${post.handle} ${post.text} ${post.category} ${post.eventTitle ?? ""}`.toLowerCase().includes(normalized);
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, search]);

  function toggleFollow(handle: string) {
    setFollowed((current) => current.includes(handle) ? current.filter((item) => item !== handle) : [...current, handle]);
  }

  function toggleLike(id: number) {
    setLiked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleSave(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function submitPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!composerText.trim()) return;
    const newPost: Post = {
      id: Date.now(),
      name: "Ton profil",
      handle: "@tonprofil",
      role: "MEMBRE VYBZ",
      avatar: photo.portrait4,
      time: "À l'instant",
      text: composerText.trim(),
      kind: composerKind,
      category: composerKind === "event" ? "Soirées" : "Communauté",
      likes: 0,
      comments: 0,
      label: "APERÇU LOCAL · NON ENREGISTRÉ",
      ...(composerKind === "event" ? { eventTitle: "Nouvel événement", eventDate: "Informations à compléter" } : {}),
    };
    setPosts((current) => [newPost, ...current]);
    setComposerText("");
    setComposerOpen(false);
    setNotice("Publication ajoutée à cet aperçu. Elle n'est pas encore enregistrée sur un serveur.");
    window.setTimeout(() => setNotice(""), 4200);
  }

  function handleNav(label: string) {
    setActiveNav(label);
    const destinations: Record<string, string> = {
      Accueil: "/", Explorer: "/explorer", "Carte LIVE": "/map",
      Communautés: "/communities", Messages: "/messages", "VYBZ Media": "/media",
    };
    window.location.assign(destinations[label] ?? "/");
  }

  return (
    <main className="vybz-app">
      <aside className="left-rail">
        <a className="brand" href="#home" onClick={() => handleNav("Accueil")} aria-label="VYBZ STATION accueil">
          <span className="brand-symbol">V</span>
          <span className="brand-copy"><strong>VYBZ</strong><small>STATION FRANCE</small></span>
        </a>

        <button className="city-switch" type="button" onClick={() => setNotice("Le choix de ville sera connecté à la recherche géographique.") }>
          <span className="city-dot" />
          <span><small>TON ESPACE</small><strong>Paris, France</strong></span>
          <Icon name="chevron" size={15}/>
        </button>

        <div className="side-label">DÉCOUVRIR</div>
        <nav className="main-nav" aria-label="Navigation principale">
          {[
            ["Accueil", "home", "/"], ["Explorer", "compass", "/explorer"], ["Carte LIVE", "map", "/map"],
            ["Communautés", "users", "/communities"], ["VYBZ Media", "play", "/media"], ["Messages", "message", "/messages"],
          ].map(([label, icon, href]) => (
            <a key={label} href={href} className={`nav-item ${activeNav === label ? "active" : ""}`}>
              <Icon name={icon as IconName}/><span>{label}</span>{label === "Messages" && <i className="nav-count">2</i>}
            </a>
          ))}
        </nav>

        <div className="side-divider" />
        <div className="side-label">MA BIBLIOTHÈQUE</div>
        <nav className="main-nav">
          <button type="button" className="nav-item" onClick={() => setNotice("Tes événements enregistrés apparaîtront ici.")}><Icon name="bookmark"/><span>Enregistrés</span></button>
          <button type="button" className="nav-item" onClick={() => setNotice("Ton agenda personnel apparaîtra ici.")}><Icon name="calendar"/><span>Mon agenda</span></button>
        </nav>

        <div className="side-divider" />
        <div className="side-heading-row"><div className="side-label">TES UNIVERS</div><button className="tiny-icon" type="button" aria-label="Ajouter un univers" onClick={() => setNotice("La découverte des communautés sera disponible dans Explorer.")}><Icon name="plus" size={15}/></button></div>
        <div className="universe-list">
          <button type="button" onClick={() => { setActiveCategory("Musique"); setActiveNav("Accueil"); }}><span className="universe-dot dot-purple">B</span>Bouyon Community</button>
          <button type="button" onClick={() => { setActiveCategory("Musique"); setActiveNav("Accueil"); }}><span className="universe-dot dot-orange">K</span>Kompa Community</button>
          <button type="button" onClick={() => { setActiveCategory("Musique"); setActiveNav("Accueil"); }}><span className="universe-dot dot-pink">A</span>Afrobeats</button>
        </div>

        <div className="pro-card">
          <div className="pro-icon"><Icon name="spark" size={17}/></div>
          <strong>Tu fais partie de la scène ?</strong>
          <p>Crée ta page et développe ton réseau sur VYBZ.</p>
          <Link href="/professionals">Rejoindre le réseau <Icon name="arrow" size={14}/></Link>
        </div>

        <Link className="profile-mini" href="/profile">
          <Avatar src={photo.portrait4} size={36}/>
          <span><strong>Ton profil</strong><small>Membre VYBZ</small></span>
          <Icon name="more" size={18}/>
        </Link>
      </aside>

      <section className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-symbol">V</span><strong>VYBZ</strong></div>
          <div className="global-search"><Icon name="search" size={18}/><input aria-label="Recherche VYBZ" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un événement, un DJ, un lieu, une communauté…"/><kbd>⌘ K</kbd></div>
          <div className="top-actions">
            <button type="button" className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice("Tes notifications apparaîtront ici.")}><Icon name="bell"/><i /></button>
            <button type="button" className="top-avatar" onClick={() => setNotice("Menu de ton compte à construire.")}><Avatar src={photo.portrait4} size={34}/><Icon name="chevron" size={14}/></button>
          </div>
        </header>

        <div className="content-wrap">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot"/> LA SCÈNE BOUGE À PARIS</div>
              <h1>La ville est à toi<span>.</span></h1>
              <p>Découvre les événements, les personnes et les univers qui font vibrer ta ville.</p>
            </div>
            <button className="create-button" type="button" onClick={() => { setComposerKind("moment"); setComposerOpen(true); }}><Icon name="plus" size={17}/> Créer</button>
          </div>

          <section className="hero-feature" aria-label="À la une">
            <div className="hero-photo" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,7,6,.96) 0%, rgba(38,13,7,.76) 43%, rgba(18,8,5,.10) 100%), url(${photo.hero})` }} />
            <div className="hero-content">
              <div className="hero-kicker"><span>VYBZ SPOTLIGHT</span><i/> SÉLECTION ÉDITORIALE</div>
              <h2>Les nuits ont<br/>leur propre scène.</h2>
              <p>Des sons, des visages, des lieux et des événements à découvrir cette semaine.</p>
              <Link href="/explorer" className="hero-link">Explorer la sélection <Icon name="arrow" size={16}/></Link>
            </div>
            <div className="hero-index"><strong>01</strong><span>/</span><span>04</span></div>
            <span className="hero-note">VISUEL D&apos;AMBIANCE · APERÇU</span>
          </section>

          <section className="stories-section">
            <div className="section-head compact"><div><span className="eyebrow">À SUIVRE</span><h2>Les univers du moment</h2></div><Link className="text-link" href="/communities">Tout explorer <Icon name="arrow" size={14}/></Link></div>
            <div className="stories-row">
              {stories.map((story, index) => <button className="story" type="button" key={story.name} onClick={() => { setActiveCategory(story.type === "topic" ? story.name === "Fashion" ? "Mode" : "Culture" : "Musique"); setNotice(`${story.name} : sélection de démonstration.`); window.setTimeout(() => setNotice(""), 3000); }}>
                <span className={`story-ring story-ring-${index % 3}`}><img src={story.image} alt=""/><i>{story.type === "community" ? "✦" : story.type === "profile" ? "+" : "↗"}</i></span>
                <span>{story.name}</span>
              </button>)}
            </div>
          </section>

          <section className="quick-categories" aria-label="Catégories">
            {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? "selected" : ""} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </section>

          <section className="feed-section">
            <div className="section-head feed-heading">
              <div><span className="eyebrow">TON RÉSEAU</span><h2>Le fil VYBZ</h2></div>
              <button type="button" className="filter-button" onClick={() => setNotice("Les filtres avancés seront ajoutés avec les préférences et abonnements du compte.")}><Icon name="filter" size={16}/> Filtres</button>
            </div>
            <div className="feed-tabs">
              {["Pour toi", "Abonnements", "Communautés"].map((tab) => <button type="button" key={tab} onClick={() => setActiveFeed(tab)} className={activeFeed === tab ? "current" : ""}>{tab}</button>)}
            </div>

            <button className="composer-trigger" type="button" onClick={() => { setComposerKind("moment"); setComposerOpen(true); }}>
              <Avatar src={photo.portrait4} size={42}/><span>Quoi de neuf dans ta scène ?</span><i><Icon name="camera" size={18}/></i>
            </button>

            {activeFeed !== "Pour toi" && <div className="feed-note"><Icon name="spark" size={15}/>{activeFeed === "Abonnements" ? "Les publications des profils que tu suivras apparaîtront dans ce fil." : "Les actualités des communautés que tu rejoindras apparaîtront ici."}</div>}

            <div className="posts-list">
              {visiblePosts.map((post) => <article className="post-card" key={post.id}>
                <div className="post-top">
                  <Avatar src={post.avatar} size={44}/>
                  <div className="post-author"><strong>{post.name} <span className="verified-mark"><Icon name="check" size={10}/></span></strong><span>{post.role}</span><small>{post.time} · {post.handle}</small></div>
                  <button type="button" className="tiny-icon post-more" aria-label="Plus d'options" onClick={() => setNotice("Options de publication à construire.")}><Icon name="more"/></button>
                </div>
                {post.label && <div className="demo-label">{post.label}</div>}
                <p className="post-text">{post.text}</p>
                {post.image && <div className={`post-image ${post.kind === "creator" ? "creator-image" : ""}`} style={{ backgroundImage: `url(${post.image})` }}>
                  {post.kind === "creator" && <button className="play-button" type="button" aria-label="Lire la vidéo de démonstration" onClick={() => setNotice("Le lecteur vidéo sera connecté à VYBZ TV.")}><Icon name="play" size={22}/></button>}
                  {post.kind === "event" && <div className="image-overlay-tag">À DÉCOUVRIR SUR VYBZ</div>}
                </div>}
                {post.kind === "event" && <div className="event-preview">
                  <div><span className="eyebrow">ÉVÉNEMENT · {post.category.toUpperCase()}</span><h3>{post.eventTitle}</h3><p><Icon name="calendar" size={14}/> {post.eventDate}</p><p><Icon name="map" size={14}/> {post.location}</p></div>
                  <Link href={`/events/${post.eventSlug ?? "nuits-tropicales"}`}>Voir la fiche <Icon name="arrow" size={14}/></Link>
                </div>}
                <div className="post-actions">
                  <button type="button" className={liked.includes(post.id) ? "action-liked" : ""} onClick={() => toggleLike(post.id)}><Icon name="heart" size={18}/><span>{post.likes + (liked.includes(post.id) ? 1 : 0)}</span></button>
                  <button type="button" onClick={() => setNotice("Les commentaires seront disponibles avec les comptes utilisateurs.")}><Icon name="message" size={18}/><span>{post.comments}</span></button>
                  <button type="button" onClick={() => setNotice("Le partage de publication sera disponible prochainement.")}><Icon name="send" size={17}/><span>Partager</span></button>
                  <button type="button" className={`save-action ${saved.includes(post.id) ? "is-saved" : ""}`} aria-label="Enregistrer" onClick={() => toggleSave(post.id)}><Icon name="bookmark" size={18}/></button>
                </div>
              </article>)}
              {visiblePosts.length === 0 && <div className="empty-state"><Icon name="search" size={24}/><strong>Aucun résultat pour cette recherche.</strong><span>Essaie un autre mot ou une autre catégorie.</span><button type="button" onClick={() => { setSearch(""); setActiveCategory("Tout"); }}>Réinitialiser</button></div>}
            </div>
          </section>

          <footer className="main-footer"><span>VYBZ STATION FRANCE</span><span>DISCOVER · CONNECT · EXPERIENCE</span><span>APERÇU DE CONCEPTION</span></footer>
        </div>
      </section>

      <aside className="right-rail">
        <div className="right-topline"><span>TON ESPACE</span><button type="button" className="tiny-icon" onClick={() => setNotice("Paramètres du compte à construire.")}><Icon name="settings" size={17}/></button></div>

        <section className="right-panel profile-panel">
          <div className="panel-heading"><span>TON PROFIL</span><button type="button" className="text-link" onClick={() => setNotice("L'édition du profil sera construite avec l'authentification.")}>Modifier</button></div>
          <div className="profile-cover" />
          <div className="profile-info"><Avatar src={photo.portrait4} size={58}/><div><strong>Ton profil VYBZ</strong><span>@tonprofil</span></div></div>
          <div className="profile-stats"><div><strong>0</strong><span>Publications</span></div><div><strong>0</strong><span>Abonnés</span></div><div><strong>0</strong><span>Abonnements</span></div></div>
          <Link className="outline-wide" href="/profile">Voir mon profil <Icon name="arrow" size={14}/></Link>
        </section>

        <section className="right-panel suggestions-panel">
          <div className="panel-heading"><span>À DÉCOUVRIR</span><Link className="text-link" href="/communities">Voir tout</Link></div>
          <h3>Les profils à suivre</h3>
          <div className="suggestion-list">
            {suggestedProfiles.map((profile) => <div className="suggestion" key={profile.handle}>
              <Link className="suggestion-person" href={profile.handle === "@collectif.horizon" ? "/organizers/collectif-horizon" : "/artists/naya-k"}><Avatar src={profile.image} size={40}/><div className="suggestion-info"><strong>{profile.name}</strong><span>{profile.role}</span></div></Link>
              <button type="button" className={`follow-button ${followed.includes(profile.handle) ? "following" : ""}`} onClick={() => toggleFollow(profile.handle)}>{followed.includes(profile.handle) ? <Icon name="check" size={15}/> : <Icon name="plus" size={15}/>}</button>
            </div>)}
          </div>
        </section>

        <section className="right-panel trend-panel">
          <div className="panel-heading"><span>CE QUI BOUGE</span><span className="trend-live">LIVE <i/></span></div>
          <h3>Les univers du moment</h3>
          <button type="button" className="trend-row" onClick={() => setActiveCategory("Musique")}><span className="trend-number">01</span><span><strong>Scène caribéenne</strong><small>Kompa · Bouyon · Zouk</small></span><Icon name="arrow" size={15}/></button>
          <button type="button" className="trend-row" onClick={() => setActiveCategory("Musique")}><span className="trend-number">02</span><span><strong>Afro sounds</strong><small>Afrobeats · Amapiano</small></span><Icon name="arrow" size={15}/></button>
          <button type="button" className="trend-row" onClick={() => setActiveCategory("Mode")}><span className="trend-number">03</span><span><strong>Mode & création</strong><small>Fashion · Design · Art</small></span><Icon name="arrow" size={15}/></button>
        </section>

        <section className="organizer-callout">
          <div className="organizer-symbol"><Icon name="building" size={19}/></div>
          <span className="eyebrow">TU ORGANISES ?</span>
          <h3>Ta scène mérite<br/>d&apos;être visible.</h3>
          <p>Crée ton espace, publie tes événements et développe ta communauté.</p>
          <Link href="/professionals">Créer ma page pro <Icon name="arrow" size={15}/></Link>
        </section>

        <div className="right-footer"><span>À propos</span><span>Confidentialité</span><span>Conditions</span><small>© 2026 VYBZ STATION FRANCE</small></div>
      </aside>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        {[["Accueil", "home", "/"], ["Explorer", "compass", "/explorer"], ["Carte LIVE", "map", "/map"], ["Communautés", "users", "/communities"], ["VYBZ Media", "play", "/media"], ["Messages", "message", "/messages"]].map(([label, icon, href]) => <a href={href} key={label} className={activeNav === label ? "active" : ""}><Icon name={icon as IconName} size={19}/><span>{label}</span></a>)}
      </nav>

      {composerOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setComposerOpen(false); }}>
        <form className="composer-modal" onSubmit={submitPost}>
          <div className="modal-head"><div><span className="eyebrow">PARTAGER AVEC TON RÉSEAU</span><h2>Créer une publication</h2></div><button type="button" className="tiny-icon" aria-label="Fermer" onClick={() => setComposerOpen(false)}><Icon name="close"/></button></div>
          <div className="composer-profile"><Avatar src={photo.portrait4} size={42}/><div><strong>Ton profil</strong><span>Publication publique · Aperçu local</span></div></div>
          <div className="composer-types"><button type="button" className={composerKind === "moment" ? "chosen" : ""} onClick={() => setComposerKind("moment")}><Icon name="camera" size={16}/> Moment / actualité</button><button type="button" className={composerKind === "event" ? "chosen" : ""} onClick={() => setComposerKind("event")}><Icon name="calendar" size={16}/> Annonce événement</button></div>
          <textarea value={composerText} onChange={(event) => setComposerText(event.target.value)} placeholder={composerKind === "event" ? "Présente ton événement, les artistes, le lieu…" : "Partage une actualité, une vidéo, un moment de ta scène…"} rows={5}/>
          <div className="modal-note"><Icon name="info" size={15}/> Ceci est un prototype : la publication restera uniquement dans cet aperçu et disparaîtra au rechargement.</div>
          <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setComposerOpen(false)}>Annuler</button><button type="submit" className="publish-button" disabled={!composerText.trim()}>Ajouter à l&apos;aperçu <Icon name="arrow" size={15}/></button></div>
        </form>
      </div>}

      {notice && <div className="toast" role="status"><span>{notice}</span><button type="button" aria-label="Fermer" onClick={() => setNotice("")}><Icon name="close" size={15}/></button></div>}


    </main>
  );
}
