"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";

type EventItem = {
  id: number;
  slug: string;
  title: string;
  category: string;
  city: string;
  venue: string;
  period: "week" | "weekend" | "later";
  image: string;
  description: string;
  tag: string;
  dateLabel: string;
  artist: string;
};

const events: EventItem[] = [
  {
    id: 1,
    slug: "nuits-tropicales",
    title: "Nuits Tropicales",
    category: "Caribéen",
    city: "Paris",
    venue: "Paris · lieu à confirmer",
    period: "weekend",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=88",
    description: "Une nuit dédiée aux sonorités caribéennes, aux collectifs et aux nouvelles scènes.",
    tag: "MUSIQUE",
    dateLabel: "VEN. — SAM.",
    artist: "DJs & collectifs caribéens",
  },
  {
    id: 2,
    slug: "paris-fashion-week",
    title: "Paris Fashion Week",
    category: "Mode",
    city: "Paris",
    venue: "Paris · plusieurs lieux",
    period: "week",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=88",
    description: "Défilés, présentations, pop-up stores et rendez-vous créatifs dans la capitale.",
    tag: "MODE",
    dateLabel: "CETTE SEMAINE",
    artist: "Designers & créateurs",
  },
  {
    id: 3,
    slug: "afro-house-session",
    title: "Afro House Session",
    category: "Concerts",
    city: "Paris",
    venue: "Paris · lieu à confirmer",
    period: "weekend",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1100&q=88",
    description: "Une sélection entre Afro House, Amapiano et nouvelles tendances électroniques.",
    tag: "MUSIQUE",
    dateLabel: "CE WEEK-END",
    artist: "DJs & performers",
  },
  {
    id: 4,
    slug: "art-dans-la-ville",
    title: "L'art dans la ville",
    category: "Culture",
    city: "Lyon",
    venue: "Lyon · lieu à confirmer",
    period: "week",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=88",
    description: "Expositions, créations visuelles et rencontres autour des cultures contemporaines.",
    tag: "CULTURE",
    dateLabel: "CETTE SEMAINE",
    artist: "Artistes & collectifs",
  },
  {
    id: 5,
    slug: "street-food-experience",
    title: "Street Food Experience",
    category: "Food",
    city: "Paris",
    venue: "Paris · lieu à confirmer",
    period: "later",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=88",
    description: "Une exploration de la cuisine urbaine, des saveurs et des créateurs indépendants.",
    tag: "FOOD",
    dateLabel: "À VENIR",
    artist: "Chefs & créateurs food",
  },
  {
    id: 6,
    slug: "urban-culture-festival",
    title: "Urban Culture Festival",
    category: "Culture",
    city: "Marseille",
    venue: "Marseille · lieu à confirmer",
    period: "later",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1100&q=88",
    description: "Musique, photographie, danse et cultures urbaines réunies dans un même lieu.",
    tag: "FESTIVAL",
    dateLabel: "À VENIR",
    artist: "Scènes & talents locaux",
  },
];

const categories = ["Tout", "Caribéen", "Concerts", "Mode", "Culture", "Food"];
const subscribeToSearchQuery = () => () => {};
const getSearchQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";
const getServerSearchQuery = () => "";

const communityItems = [
  {
    name: "BOUYON",
    slug: "bouyon",
    sub: "La nouvelle énergie",
    members: "Scène caribéenne",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    className: "community-bouyon",
  },
  {
    name: "KOMPA",
    slug: "kompa",
    sub: "Une culture, une histoire",
    members: "Culture & musique",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=85",
    className: "community-kompa",
  },
  {
    name: "ZOUK",
    slug: "kompa",
    sub: "Les sons et les émotions",
    members: "La scène zouk",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",
    className: "community-zouk",
  },
  {
    name: "AFROBEATS",
    slug: "afrobeats",
    sub: "Les scènes en mouvement",
    members: "Afro & amapiano",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=85",
    className: "community-afro",
  },
];

export default function ExplorerPage() {
  const [category, setCategory] = useState("Tout");
  const [period, setPeriod] = useState("all");
  const [city, setCity] = useState("Toutes les villes");
  const searchQuery = useSyncExternalStore(subscribeToSearchQuery, getSearchQuery, getServerSearchQuery);
  const [search, setSearch] = useState<string | null>(null);
  const searchValue = search ?? searchQuery;
  const [savedEvents, setSavedEvents] = useState<number[]>([]);
  const [notice, setNotice] = useState("");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory = category === "Tout" || event.category === category;
      const matchesPeriod = period === "all" || event.period === period;
      const matchesCity = city === "Toutes les villes" || event.city === city;
      const query = searchValue.trim().toLowerCase();
      const searchable = `${event.title} ${event.category} ${event.city} ${event.venue} ${event.description} ${event.artist}`.toLowerCase();

      return matchesCategory && matchesPeriod && matchesCity && (!query || searchable.includes(query));
    });
  }, [category, period, city, searchValue]);

  const toggleSaved = (id: number) => {
    setSavedEvents((current) =>
      current.includes(id) ? current.filter((saved) => saved !== id) : [...current, id]
    );
  };

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  };

  const scrollToEvents = () => {
    document.getElementById("explorer-events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="explorer-shell">
      <aside className="explorer-sidebar">
        <Link className="explorer-brand" href="/">
          <span className="explorer-logo">V</span>
          <span className="explorer-brand-copy">
            <strong>VYBZ STATION</strong>
            <small>FRANCE · CULTURE · EVENTS</small>
          </span>
        </Link>

        <div className="explorer-side-title">NAVIGATION</div>

        <nav className="explorer-nav" aria-label="Navigation principale">
          <Link href="/">⌂ <span>Accueil</span></Link>
          <Link className="active" href="/explorer">⌕ <span>Explorer</span></Link>
          <Link href="/map">◎ <span>Carte LIVE</span></Link>
          <Link href="/communities">◉ <span>Communautés</span></Link>
          <Link href="/media">▷ <span>VYBZ Media</span></Link>
          <Link href="/messages">✉ <span>Messages</span></Link>
          <Link href="/professionals">↗ <span>Organisateurs</span></Link>
        </nav>

        <div className="explorer-separator" />

        <div className="explorer-side-heading">
          <div className="explorer-side-title">TES UNIVERS</div>
          <span>+</span>
        </div>

        <div className="explorer-univers">
          <a href="#explorer-communities"><i className="universe-purple">B</i> Bouyon</a>
          <a href="#explorer-communities"><i className="universe-orange">K</i> Kompa</a>
          <a href="#explorer-communities"><i className="universe-pink">Z</i> Zouk</a>
          <a href="#explorer-communities"><i className="universe-blue">A</i> Afrobeats</a>
        </div>

        <div className="explorer-sidebar-bottom">
          <span className="sidebar-bottom-mark">V.</span>
          <strong>La ville est à toi.</strong>
          <small>Discover. Connect. Experience.</small>
        </div>
      </aside>

      <section className="explorer-main">
        <header className="explorer-topbar">
          <div className="explorer-breadcrumb">VYBZ STATION <span>/</span> EXPLORER</div>
          <div className="explorer-top-actions">
            <span className="online-indicator" />
            <span>PARIS, FRANCE</span>
          <Link href="/profile">MON ESPACE ↗</Link>
          </div>
        </header>

        <div className="explorer-content">
          <section className="explorer-hero">
            <div className="explorer-hero-image" />
            <div className="hero-vertical-label">VYBZ CITY GUIDE · 2026</div>

            <div className="explorer-hero-copy">
              <div className="explorer-eyebrow"><span>VYBZ CITY GUIDE</span><i /> PARIS</div>
              <h1>LA VILLE<br />EST <span>À TOI.</span></h1>
              <p>Des événements aux nouvelles scènes culturelles. Découvre les personnes, les lieux et les expériences qui font vibrer la ville.</p>
              <button className="hero-discover-button" onClick={scrollToEvents}>
                EXPLORER LA SÉLECTION <span>↗</span>
              </button>
            </div>

            <div className="hero-stamp">
              <span>VYBZ</span>
              <strong>75</strong>
              <small>PARIS<br />FRANCE</small>
            </div>

            <div className="hero-bottom-label">DISCOVER <i /> CONNECT <i /> EXPERIENCE</div>
            <div className="hero-side-number"><span>01</span> / 04</div>
          </section>

          <section className="explorer-search-section">
            <div className="search-heading">
              <span className="explorer-section-kicker">TA PROCHAINE SORTIE</span>
              <h2>Qu&apos;est-ce qui t&apos;intéresse<span> ?</span></h2>
            </div>

            <label className="explorer-search">
              <span>⌕</span>
              <input
                value={searchValue}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Un événement, un DJ, un lieu, une expérience…"
                aria-label="Rechercher sur VYBZ"
              />
              <span className="search-shortcut">SEARCH ↵</span>
            </label>
          </section>

          <section className="explorer-selection" id="explorer-selection">
            <div className="explorer-section-heading">
              <div>
                <span className="explorer-section-kicker">LE GUIDE VYBZ</span>
                <h2>Explore les univers<span>.</span></h2>
              </div>
              <span className="editorial-index">01 <i /> DISCOVERY</span>
            </div>

            <div className="explorer-category-mosaic">
              <button className="category-tile tile-nightlife" onClick={() => { setCategory("Caribéen"); scrollToEvents(); }}>
                <span className="tile-index">01 / MUSIC & NIGHTLIFE</span>
                <span className="tile-title">NIGHTLIFE<br /><em>& MUSIC.</em></span>
                <span className="tile-caption">La nuit, les scènes, les artistes.</span>
                <span className="tile-arrow">↗</span>
                <span className="tile-bottom-note">FIND YOUR NEXT VIBE</span>
              </button>

              <button className="category-tile tile-fashion" onClick={() => { setCategory("Mode"); scrollToEvents(); }}>
                <span className="tile-index">02 / FASHION</span>
                <span className="tile-title">FASHION<br /><em>& STYLE.</em></span>
                <span className="tile-caption">Défilés, pop-up stores et tendances.</span>
                <span className="tile-arrow">↗</span>
              </button>

              <button className="category-tile tile-culture" onClick={() => { setCategory("Culture"); scrollToEvents(); }}>
                <span className="tile-index">03 / ART & CULTURE</span>
                <span className="tile-title">CULTURE.</span>
                <span className="tile-caption">Art, expos & nouvelles scènes.</span>
                <span className="tile-arrow">↗</span>
              </button>

              <button className="category-tile tile-food" onClick={() => { setCategory("Food"); scrollToEvents(); }}>
                <span className="tile-index">04 / FOOD & LIFESTYLE</span>
                <span className="tile-title">FOOD<br /><em>MATTERS.</em></span>
                <span className="tile-caption">Tables, saveurs et rencontres.</span>
                <span className="tile-arrow">↗</span>
              </button>
            </div>
          </section>

          <section className="explorer-events" id="explorer-events">
            <div className="explorer-section-heading event-heading">
              <div>
                <span className="explorer-section-kicker">FRESH DISCOVERIES</span>
                <h2>À découvrir<span>.</span></h2>
                <p>Une sélection d&apos;expériences à explorer.</p>
              </div>
              <span className="editorial-index">{String(filteredEvents.length).padStart(2, "0")} SÉLECTIONS</span>
            </div>

            <div className="event-controls">
              <div className="event-category-filters">
                {categories.map((item) => (
                  <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>
                    {item}
                  </button>
                ))}
              </div>

              <select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Choisir une ville">
                <option>Toutes les villes</option>
                <option>Paris</option>
                <option>Lyon</option>
                <option>Marseille</option>
              </select>
            </div>

            <div className="event-periods">
              <button className={period === "all" ? "selected" : ""} onClick={() => setPeriod("all")}>Tout</button>
              <button className={period === "week" ? "selected" : ""} onClick={() => setPeriod("week")}>Cette semaine</button>
              <button className={period === "weekend" ? "selected" : ""} onClick={() => setPeriod("weekend")}>Ce week-end</button>
              <button className={period === "later" ? "selected" : ""} onClick={() => setPeriod("later")}>À venir</button>
            </div>

            <div className="demo-warning"><span>●</span> CONCEPT VISUEL — ÉVÉNEMENTS EXEMPLES, NON CONFIRMÉS.</div>

            {filteredEvents.length > 0 ? (
              <div className="explorer-event-grid">
                {filteredEvents.map((event, index) => (
                  <article className={`explorer-event-card event-card-${index + 1}`} key={event.id}>
                    <div className="event-card-image" style={{ backgroundImage: `url("${event.image}")` }}>
                      <span className="event-card-tag">{event.tag}</span>
                      <span className="event-card-date">{event.dateLabel}</span>
                      <button
                        className={`save-event ${savedEvents.includes(event.id) ? "saved" : ""}`}
                        aria-label="Enregistrer l'événement"
                        onClick={() => {
                          toggleSaved(event.id);
                          showNotice(savedEvents.includes(event.id) ? "Événement retiré des favoris." : "Événement ajouté à tes favoris.");
                        }}
                      >
                        {savedEvents.includes(event.id) ? "♥" : "♡"}
                      </button>
                      <span className="event-card-number">0{index + 1}</span>
                      {index === 0 && <span className="featured-label">VYBZ SELECTS</span>}
                    </div>

                    <div className="event-card-body">
                      <div className="event-card-meta">
                        <span>{event.city.toUpperCase()}</span>
                        <span>{event.category.toUpperCase()}</span>
                      </div>
                      <h3><Link href={`/events/${event.slug}`}>{event.title}</Link></h3>
                      <p>{event.description}</p>
                      <div className="event-card-footer">
                        <span>⌖ {event.venue}</span>
                        <Link href={`/events/${event.slug}`}>DÉCOUVRIR ↗</Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="explorer-empty">
                <strong>Aucun résultat pour cette recherche.</strong>
                <span>Essaie une autre catégorie, une autre ville ou un autre mot-clé.</span>
                <button onClick={() => { setSearch(""); setCategory("Tout"); setCity("Toutes les villes"); setPeriod("all"); }}>
                  RÉINITIALISER LES FILTRES
                </button>
              </div>
            )}
          </section>

          <section className="editorial-banner" id="explorer-media">
            <div className="editorial-banner-image" />
            <div className="banner-issue">VYBZ<br /><strong>001</strong></div>
            <div className="editorial-banner-copy">
              <span className="explorer-section-kicker">VYBZ ORIGINALS · THE CULTURE ISSUE</span>
              <h2>CULTURE.<br />MUSIC.<br /><span>PEOPLE.</span></h2>
              <p>Les artistes, les nouvelles scènes et les histoires qui méritent d&apos;être racontées.</p>
              <a href="#explorer-communities">DÉCOUVRIR NOS UNIVERS <b>↗</b></a>
            </div>
            <span className="editorial-banner-caption">A NEW CULTURAL EXPERIENCE — PARIS, FRANCE</span>
          </section>

          <section className="communities-section" id="explorer-communities">
            <div className="explorer-section-heading">
              <div>
                <span className="explorer-section-kicker">FIND YOUR PEOPLE</span>
                <h2>Trouve ton univers<span>.</span></h2>
              </div>
              <span className="editorial-index">02 <i /> COMMUNITY</span>
            </div>

            <div className="community-editorial-grid">
              {communityItems.map((community, index) => (
                <a
                  className={`community-card ${community.className}`}
                  href={`/communities/${community.slug}`}
                  key={community.name}
                  style={{ backgroundImage: `url("${community.image}")` }}
                >
                  <span className="community-index">0{index + 1} / VYBZ COMMUNITY</span>
                  <span className="community-name">{community.name}</span>
                  <span className="community-sub">{community.sub}</span>
                  <span className="community-open">↗</span>
                  <span className="community-members">{community.members}</span>
                </a>
              ))}
            </div>
          </section>

          <section className="organizer-section" id="explorer-organizers">
            <div className="organizer-copy">
              <span className="explorer-section-kicker">BUILD WITH US · VYBZ NETWORK</span>
              <h2>La scène se construit<br /><em>ensemble.</em></h2>
              <p>Organisateurs, DJs, collectifs, lieux et créateurs : donnez de la visibilité à vos projets sur VYBZ.</p>
              <Link href="/professionals">REJOINDRE LE RÉSEAU <b>↗</b></Link>
            </div>
            <div className="organizer-art"><span>V.</span><i>PARIS<br />FRANCE</i></div>
            <div className="organizer-index">VYBZ<br />NETWORK — 001</div>
          </section>

          <footer className="explorer-footer">
            <strong>VYBZ STATION</strong>
            <span>DISCOVER. CONNECT. EXPERIENCE.</span>
            <span>PARIS · FRANCE</span>
          </footer>
        </div>
      </section>

      <aside className="explorer-right">
        <div className="right-column-top">
          <span>YOUR CITY GUIDE</span>
          <span className="right-live-dot" />
          LIVE GUIDE
        </div>

        <div className="right-city-card">
          <div className="city-card-image" />
          <div className="city-card-content">
            <span>VILLE SÉLECTIONNÉE</span>
            <strong>Paris<span>.</span></strong>
            <p>La culture ne s&apos;arrête jamais.</p>
            <div>FRANCE <b>↗</b></div>
          </div>
        </div>

        <div className="right-rail-section">
          <span className="explorer-section-kicker">À EXPLORER</span>
          <h3>Les univers du moment<span>.</span></h3>
          <a href="#explorer-selection"><span>01</span><strong>Fashion Week</strong><i>↗</i></a>
          <a href="#explorer-selection"><span>02</span><strong>Scènes caribéennes</strong><i>↗</i></a>
          <a href="#explorer-selection"><span>03</span><strong>Culture urbaine</strong><i>↗</i></a>
          <a href="#explorer-selection"><span>04</span><strong>Live music</strong><i>↗</i></a>
        </div>

        <div className="right-rail-feature" id="explorer-map">
          <div className="map-feature-heading"><span>VYBZ LIVE</span><span>APERÇU</span></div>
          <div className="live-map-art">
            <div className="map-label map-label-one">RÉPUBLIQUE</div>
            <div className="map-label map-label-two">LE MARAIS</div>
            <div className="map-label map-label-three">BASTILLE</div>
            <i className="map-pin pin-one" />
            <i className="map-pin pin-two" />
            <i className="map-pin pin-three" />
            <b>PARIS</b>
          </div>
          <h3>La ville en temps réel<span>.</span></h3>
          <p>Repère les lieux, les événements et les expériences autour de toi.</p>
          <Link className="coming-label" href="/map">EXPLORER LA CARTE ↗</Link>
        </div>

        <div className="right-rail-note">
          <span className="explorer-section-kicker">THE CITY IS YOURS</span>
          <p>Un espace pour les événements, les créateurs et les cultures qui font vivre les villes.</p>
          <strong>VYBZ STATION <span>© 2026</span></strong>
        </div>
      </aside>

      {notice && (
        <div className="explorer-toast" role="status">
          <span>✓</span>
          {notice}
          <button onClick={() => setNotice("")} aria-label="Fermer">×</button>
        </div>
      )}

      <style jsx global>{`
        .explorer-shell {
          --ex-bg: #090807;
          --ex-panel: #12100e;
          --ex-line: #2c2520;
          --ex-text: #f4efe9;
          --ex-muted: #a89c93;
          --ex-orange: #f45b32;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 238px minmax(0, 1fr) 292px;
          background: var(--ex-bg);
          color: var(--ex-text);
          font-family: var(--font-manrope), Arial, sans-serif;
        }

        .explorer-shell * { box-sizing: border-box; }
        .explorer-shell a { color: inherit; text-decoration: none; }
        .explorer-shell button, .explorer-shell input, .explorer-shell select { font: inherit; }

        .explorer-sidebar {
          position: sticky;
          top: 0;
          height: 100vh;
          min-height: 700px;
          display: flex;
          flex-direction: column;
          padding: 27px 18px;
          border-right: 1px solid var(--ex-line);
          background: #0c0b0a;
        }

        .explorer-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 48px;
        }

        .explorer-logo {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 4px 14px 4px 14px;
          background: var(--ex-orange);
          color: #fff;
          font-family: var(--font-barlow-condensed), Impact, sans-serif;
          font-size: 28px;
          font-weight: 800;
        }

        .explorer-brand-copy { display: flex; flex-direction: column; gap: 5px; }
        .explorer-brand-copy strong { font-size: 15px; font-weight: 800; letter-spacing: 1.35px; }
        .explorer-brand-copy small { color: #84766d; font-size: 7px; letter-spacing: 1.2px; }
        .explorer-side-title { margin: 0 0 13px 10px; color: #877970; font-size: 9px; font-weight: 800; letter-spacing: 1.6px; }
        .explorer-nav { display: flex; flex-direction: column; gap: 5px; }
        .explorer-nav a { min-height: 43px; display: flex; align-items: center; gap: 13px; padding: 0 12px; border-radius: 5px; color: #aaa19a; font-size: 12px; font-weight: 600; transition: background .2s, color .2s; }
        .explorer-nav a:hover, .explorer-nav a.active { background: rgba(244,91,50,.1); color: #ff8964; }
        .explorer-nav a.active { box-shadow: inset 2px 0 0 var(--ex-orange); }
        .explorer-separator { height: 1px; margin: 25px 3px; background: var(--ex-line); }
        .explorer-side-heading { display: flex; justify-content: space-between; }
        .explorer-side-heading > span { margin-right: 8px; color: #ff8964; }
        .explorer-univers { display: flex; flex-direction: column; gap: 10px; }
        .explorer-univers a { display: flex; align-items: center; gap: 10px; color: #c9bfb7; font-size: 11px; }
        .explorer-univers i { width: 27px; height: 27px; display: grid; place-items: center; border-radius: 6px; color: white; font-size: 10px; font-style: normal; font-weight: 800; }
        .universe-purple { background: #795b9f; }
        .universe-orange { background: #ad623b; }
        .universe-pink { background: #9c4a70; }
        .universe-blue { background: #426d91; }
        .explorer-sidebar-bottom { display: flex; flex-direction: column; gap: 7px; margin-top: auto; padding: 17px 5px 0; border-top: 1px solid var(--ex-line); }
        .sidebar-bottom-mark { color: var(--ex-orange); font-family: var(--font-barlow-condensed), Impact, sans-serif; font-size: 28px; font-weight: 800; }
        .explorer-sidebar-bottom strong { font-size: 11px; }
        .explorer-sidebar-bottom small { color: #82756e; font-size: 9px; }

        .explorer-main { min-width: 0; }
        .explorer-topbar { height: 68px; position: sticky; top: 0; z-index: 15; display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 0 34px; border-bottom: 1px solid rgba(255,255,255,.07); background: rgba(9,8,7,.94); backdrop-filter: blur(18px); }
        .explorer-breadcrumb { color: #b7aaa1; font-size: 9px; font-weight: 800; letter-spacing: 1.4px; }
        .explorer-breadcrumb span { padding: 0 9px; color: var(--ex-orange); }
        .explorer-top-actions { display: flex; align-items: center; gap: 10px; color: #a99c93; font-size: 9px; letter-spacing: 1px; }
        .explorer-top-actions a { margin-left: 15px; padding: 9px 12px; border: 1px solid #3b2b23; border-radius: 4px; color: #ff916a; font-weight: 700; }
        .online-indicator { width: 6px; height: 6px; border-radius: 50%; background: var(--ex-orange); }

        .explorer-content { width: 100%; max-width: 1120px; margin: 0 auto; padding: 27px 34px 52px; }
        .explorer-hero { height: 460px; position: relative; overflow: hidden; isolation: isolate; border-radius: 4px; background: #35150d; }
        .explorer-hero-image { position: absolute; z-index: -2; inset: 0; background-image: linear-gradient(90deg,rgba(15,6,3,.94),rgba(22,8,4,.58) 48%,rgba(10,8,7,.08)),url("https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1900&q=90"); background-position: center 48%; background-size: cover; transform: scale(1.02); animation: editorialImageMove 26s ease-in-out infinite alternate; }
        .explorer-hero:after { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(0deg,rgba(9,8,7,.4),transparent 42%); }
        .hero-vertical-label { position: absolute; top: 27px; right: 24px; writing-mode: vertical-rl; color: rgba(255,239,229,.75); font-size: 8px; font-weight: 800; letter-spacing: 2px; }
        .explorer-hero-copy { position: absolute; top: 72px; left: 54px; width: min(590px,76%); }
        .explorer-eyebrow, .explorer-section-kicker { color: #ff9a76; font-size: 9px; font-weight: 800; letter-spacing: 1.7px; }
        .explorer-eyebrow { display: flex; align-items: center; gap: 10px; }
        .explorer-eyebrow span { padding: 6px 8px; border: 1px solid rgba(255,255,255,.25); background: rgba(0,0,0,.2); }
        .explorer-eyebrow i { width: 4px; height: 4px; border-radius: 50%; background: #ff8155; }
        .explorer-hero h1 { margin: 27px 0 17px; font-family: var(--font-barlow-condensed), Impact, sans-serif; font-size: clamp(78px,8.2vw,116px); font-weight: 800; letter-spacing: -.055em; line-height: .76; }
        .explorer-hero h1 span { color: #ff6439; }
        .explorer-hero-copy p { max-width: 395px; margin: 24px 0; color: #e3d5cc; font-size: 13px; line-height: 1.75; }
        .hero-discover-button { min-height: 43px; display: inline-flex; align-items: center; gap: 27px; padding: 0 16px; border: 0; border-radius: 2px; background: #f4efe9; color: #17100d; font-size: 9px; font-weight: 900; letter-spacing: .8px; cursor: pointer; transition: transform .2s, background .2s; }
        .hero-discover-button:hover { transform: translateY(-2px); background: #ffb08e; }
        .hero-discover-button span { font-size: 16px; }
        .hero-stamp { position: absolute; right: 39px; bottom: 47px; width: 104px; height: 104px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,.46); border-radius: 50%; transform: rotate(-12deg); color: #fff0e7; text-align: center; }
        .hero-stamp span { font-size: 8px; font-weight: 800; letter-spacing: 2px; }
        .hero-stamp strong { font-family: var(--font-barlow-condensed), sans-serif; font-size: 39px; line-height: .92; }
        .hero-stamp small { margin-top: 5px; font-size: 6px; line-height: 1.2; letter-spacing: 1.5px; }
        .hero-bottom-label, .hero-side-number { position: absolute; bottom: 22px; color: #d3b6a7; font-size: 8px; font-weight: 800; letter-spacing: 1.5px; }
        .hero-bottom-label { left: 25px; }
        .hero-bottom-label i { display: inline-block; width: 3px; height: 3px; margin: 0 8px 2px; border-radius: 50%; background: var(--ex-orange); }
        .hero-side-number { right: 23px; }
        .hero-side-number span { color: #ff916a; font-size: 14px; }

        .explorer-search-section { display: flex; align-items: flex-end; justify-content: space-between; gap: 22px; margin: 48px 0 58px; }
        .explorer-search-section h2 { margin: 9px 0 0; font-size: clamp(25px,3vw,34px); font-weight: 800; letter-spacing: -1.6px; }
        .explorer-search-section h2 span, .explorer-section-heading h2 span { color: var(--ex-orange); }
        .explorer-search { width: 52%; height: 50px; display: flex; align-items: center; gap: 11px; padding: 0 14px; border: 1px solid #39312a; border-radius: 3px; background: #141210; color: #ff916a; }
        .explorer-search:focus-within { border-color: var(--ex-orange); box-shadow: 0 0 0 3px rgba(244,91,50,.08); }
        .explorer-search input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: #f5f1ec; font-size: 11px; }
        .explorer-search input::placeholder { color: #92857c; }
        .search-shortcut { color: #82756d; font-size: 7px; letter-spacing: 1px; white-space: nowrap; }

        .explorer-section-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 22px; }
        .explorer-section-heading h2 { margin: 9px 0 0; font-size: clamp(25px,3vw,34px); font-weight: 800; letter-spacing: -1.6px; line-height: 1.05; }
        .editorial-index { color: #887a70; font-size: 8px; font-weight: 800; letter-spacing: 1.4px; white-space: nowrap; }
        .editorial-index i { display: inline-block; width: 19px; height: 1px; margin: 0 6px 3px; background: var(--ex-orange); }

        .explorer-category-mosaic { display: grid; grid-template-columns: 1.25fr .88fr .88fr; grid-template-rows: 205px 155px; gap: 10px; }
        .category-tile { position: relative; min-width: 0; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 8px; padding: 20px; border: 0; border-radius: 3px; color: white; text-align: left; background-color: #25130d; background-position: center; background-size: cover; cursor: pointer; isolation: isolate; transition: transform .24s ease,filter .24s ease; }
        .category-tile:before { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(0deg,rgba(0,0,0,.88),rgba(0,0,0,.05) 80%); }
        .category-tile:after { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(125deg,rgba(244,91,50,.16),transparent 56%); }
        .category-tile:hover { transform: translateY(-3px); filter: brightness(1.1); }
        .tile-nightlife { grid-row: span 2; background-image: url("https://images.unsplash.com/photo-1571266028243-d220c9c3b4d7?auto=format&fit=crop&w=1100&q=88"); background-position: 55% center; }
        .tile-fashion { grid-column: span 2; background-image: url("https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=88"); background-position: center 39%; }
        .tile-culture { background-image: url("https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=88"); }
        .tile-food { background-image: url("https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=88"); }
        .tile-index, .tile-title, .tile-caption, .tile-arrow, .tile-bottom-note { position: relative; z-index: 1; }
        .tile-index { color: #ffb08e; font-size: 8px; font-weight: 850; letter-spacing: 1.5px; }
        .tile-title { font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: clamp(29px,3vw,43px); font-weight: 800; letter-spacing: -.7px; line-height: .86; }
        .tile-title em { color: #ff7549; font-style: normal; }
        .tile-caption { color: #e0d1c8; font-size: 10px; }
        .tile-arrow { position: absolute; top: 16px; right: 17px; font-size: 18px; }
        .tile-bottom-note { margin-top: 9px; color: #e9b19a; font-size: 7px; font-weight: 800; letter-spacing: 1.5px; }

        .explorer-events { margin-top: 67px; scroll-margin-top: 90px; }
        .event-heading { margin-bottom: 22px; }
        .event-heading p { margin: 9px 0 0; color: #a69a92; font-size: 11px; }
        .event-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .event-category-filters, .event-periods { display: flex; flex-wrap: wrap; gap: 6px; }
        .event-category-filters button, .event-periods button { min-height: 32px; padding: 0 12px; border: 1px solid #39312a; border-radius: 2px; background: #141210; color: #b5a69c; font-size: 9px; font-weight: 650; cursor: pointer; transition: .18s; }
        .event-category-filters button.selected, .event-periods button.selected { border-color: var(--ex-orange); background: var(--ex-orange); color: white; }
        .event-controls select { min-height: 32px; max-width: 150px; padding: 0 9px; border: 1px solid #39312a; border-radius: 2px; outline: 0; background: #141210; color: #f3eae3; font-size: 9px; }
        .event-periods { margin: 13px 0; }
        .event-periods button { min-height: 28px; border-radius: 20px; }
        .demo-warning { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; padding: 10px 12px; border-left: 2px solid var(--ex-orange); background: rgba(244,91,50,.055); color: #d99a7e; font-size: 8px; font-weight: 800; letter-spacing: .7px; }
        .demo-warning span { color: var(--ex-orange); }

        .explorer-event-grid { display: grid; grid-template-columns: repeat(12,minmax(0,1fr)); gap: 22px 13px; }
        .explorer-event-card { grid-column: span 4; min-width: 0; overflow: hidden; border: 1px solid rgba(255,255,255,.09); border-radius: 3px; background: #11100f; transition: transform .24s,border-color .24s; }
        .explorer-event-card:hover { transform: translateY(-4px); border-color: #75412b; }
        .explorer-event-card.event-card-1 { grid-column: span 7; }
        .explorer-event-card.event-card-2 { grid-column: span 5; }
        .event-card-image { height: 190px; position: relative; overflow: hidden; background-position: center; background-size: cover; background-color: #28170f; }
        .event-card-1 .event-card-image, .event-card-2 .event-card-image { height: 285px; }
        .event-card-image:after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg,rgba(0,0,0,.3),transparent 37%,rgba(0,0,0,.12)); pointer-events: none; }
        .event-card-tag, .event-card-date, .event-card-number, .save-event, .featured-label { position: absolute; z-index: 1; }
        .event-card-tag { top: 13px; left: 13px; padding: 6px 8px; border: 1px solid rgba(255,255,255,.25); background: rgba(14,10,8,.7); color: #ffb18e; font-size: 8px; font-weight: 800; letter-spacing: 1px; }
        .event-card-date { top: 13px; right: 51px; color: #fff4ec; font-size: 8px; font-weight: 800; letter-spacing: 1px; }
        .save-event { top: 8px; right: 10px; width: 32px; height: 32px; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.45); border-radius: 50%; background: rgba(0,0,0,.26); color: white; font-size: 17px; cursor: pointer; }
        .save-event.saved { border-color: var(--ex-orange); background: var(--ex-orange); color: white; }
        .event-card-number { right: 13px; bottom: 11px; color: rgba(255,255,255,.87); font-family: var(--font-barlow-condensed),sans-serif; font-size: 17px; }
        .featured-label { bottom: 15px; left: 14px; padding: 6px 8px; background: var(--ex-orange); color: white; font-size: 8px; font-weight: 850; letter-spacing: 1px; }
        .event-card-body { padding: 15px 15px 13px; }
        .event-card-meta, .event-card-footer { display: flex; justify-content: space-between; gap: 10px; color: #a18d81; font-size: 8px; font-weight: 750; letter-spacing: .8px; }
        .event-card-body h3 { margin: 10px 0 7px; font-size: 18px; font-weight: 800; letter-spacing: -.6px; }
        .event-card-body p { min-height: 35px; margin: 0 0 13px; color: #a99d95; font-size: 10px; line-height: 1.65; }
        .event-card-footer { align-items: center; padding-top: 11px; border-top: 1px solid #30251f; color: #b4a69e; font-size: 8px; letter-spacing: 0; }
        .event-card-footer button { padding: 0; border: 0; background: transparent; color: #ff916a; font-size: 8px; font-weight: 850; letter-spacing: .6px; cursor: pointer; }
        .explorer-empty { display: flex; flex-direction: column; align-items: center; gap: 9px; padding: 35px 20px; border: 1px solid #37302b; background: #13110f; text-align: center; }
        .explorer-empty strong { font-size: 13px; }
        .explorer-empty span { color: #a99d95; font-size: 10px; }
        .explorer-empty button { margin-top: 6px; padding: 8px 12px; border: 1px solid #72402c; background: transparent; color: #ff916a; font-size: 10px; cursor: pointer; }

        .editorial-banner { min-height: 390px; position: relative; display: flex; align-items: center; overflow: hidden; isolation: isolate; margin-top: 71px; border-radius: 3px; background: #23100b; scroll-margin-top: 90px; }
        .editorial-banner-image { position: absolute; z-index: -2; inset: 0; background: linear-gradient(90deg,rgba(10,6,4,.94),rgba(20,8,4,.48) 56%,rgba(0,0,0,.05)),url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=88") center/cover; }
        .banner-issue { position: absolute; top: 20px; right: 23px; display: flex; flex-direction: column; align-items: center; color: #e8c7b7; font-size: 8px; font-weight: 800; letter-spacing: 2px; }
        .banner-issue strong { font-family: var(--font-barlow-condensed),sans-serif; font-size: 25px; }
        .editorial-banner-copy { width: 65%; padding: 39px; }
        .editorial-banner h2 { margin: 20px 0 15px; font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: clamp(70px,7vw,94px); font-weight: 800; letter-spacing: -2px; line-height: .76; }
        .editorial-banner h2 span { color: var(--ex-orange); }
        .editorial-banner p { max-width: 330px; color: #c5b7ad; font-size: 11px; line-height: 1.7; }
        .editorial-banner-copy a { display: inline-flex; align-items: center; gap: 15px; margin-top: 15px; color: #ff916a; font-size: 9px; font-weight: 850; letter-spacing: 1px; }
        .editorial-banner-copy a b { font-size: 16px; }
        .editorial-banner-caption { position: absolute; right: 19px; bottom: 17px; color: #c2a89a; font-size: 7px; font-weight: 750; letter-spacing: 1.4px; }

        .communities-section { margin-top: 69px; scroll-margin-top: 90px; }
        .community-editorial-grid { display: grid; grid-template-columns: 1.12fr .88fr .88fr; grid-template-rows: 180px 150px; gap: 9px; }
        .community-card { position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 6px; padding: 17px; background-color: #21130f; background-size: cover; background-position: center; border-radius: 2px; isolation: isolate; transition: transform .24s; }
        .community-card:before { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(0deg,rgba(0,0,0,.88),rgba(0,0,0,.05) 83%); }
        .community-card:hover { transform: translateY(-3px); }
        .community-bouyon { grid-row: span 2; }
        .community-kompa { grid-column: span 2; }
        .community-index, .community-name, .community-sub, .community-open, .community-members { position: relative; z-index: 1; }
        .community-index { position: absolute; top: 14px; left: 15px; color: #ffb08e; font-size: 7px; font-weight: 800; letter-spacing: 1px; }
        .community-name { font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: 30px; font-weight: 800; letter-spacing: .5px; }
        .community-sub { color: #e2d0c5; font-size: 9px; }
        .community-open { position: absolute; top: 12px; right: 14px; font-size: 16px; }
        .community-members { margin-top: 4px; color: #c8aaa0; font-size: 8px; letter-spacing: .8px; }

        .organizer-section { min-height: 280px; position: relative; display: flex; align-items: center; overflow: hidden; margin-top: 68px; padding: 36px; border: 1px solid #49251a; border-radius: 3px; background: linear-gradient(110deg,#24120d,#100c0a 70%); scroll-margin-top: 90px; }
        .organizer-copy { position: relative; z-index: 2; }
        .organizer-section h2 { margin: 14px 0; font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: 52px; font-weight: 800; line-height: .88; letter-spacing: -1px; }
        .organizer-section h2 em { color: var(--ex-orange); font-style: normal; }
        .organizer-section p { max-width: 370px; color: #b5a49a; font-size: 11px; line-height: 1.7; }
        .organizer-section a { display: inline-flex; align-items: center; gap: 12px; margin-top: 15px; color: #ff916a; font-size: 9px; font-weight: 850; letter-spacing: 1px; }
        .organizer-section a b { font-size: 15px; }
        .organizer-art { position: absolute; right: 35px; top: 50%; width: 210px; height: 210px; display: grid; place-items: center; border: 1px solid rgba(255,120,77,.26); border-radius: 50%; transform: translateY(-50%); background: radial-gradient(circle,rgba(244,91,50,.18),transparent 70%); }
        .organizer-art span { color: rgba(255,114,70,.8); font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: 135px; font-weight: 800; }
        .organizer-art i { position: absolute; right: -11px; bottom: 22px; padding: 8px 10px; border: 1px solid #573025; background: #150d09; color: #ffb08e; font-size: 7px; font-style: normal; line-height: 1.4; letter-spacing: 1px; }
        .organizer-index { position: absolute; right: 16px; top: 15px; color: #80665b; font-size: 7px; font-weight: 800; line-height: 1.6; letter-spacing: 1.2px; text-align: right; }
        .explorer-footer { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-top: 42px; padding-top: 16px; border-top: 1px solid #30251f; color: #82766f; font-size: 8px; font-weight: 750; letter-spacing: 1px; }
        .explorer-footer strong { color: #e7ddd5; font-size: 11px; letter-spacing: 1.5px; }

        .explorer-right { position: sticky; top: 0; height: 100vh; min-height: 700px; overflow-y: auto; padding: 27px 17px; border-left: 1px solid var(--ex-line); background: #0c0b0a; scrollbar-width: thin; }
        .right-column-top { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; color: #8e8077; font-size: 8px; font-weight: 800; letter-spacing: 1.2px; }
        .right-live-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--ex-orange); margin-left: auto; }
        .right-city-card { overflow: hidden; border: 1px solid #35251d; border-radius: 3px; background: #14100d; }
        .city-card-image { height: 116px; background: linear-gradient(0deg,rgba(15,9,6,.45),transparent),url("https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85") center 55%/cover; }
        .city-card-content { padding: 14px; }
        .city-card-content>span { color: #ff916a; font-size: 7px; font-weight: 850; letter-spacing: 1.4px; }
        .city-card-content strong { display: block; margin-top: 9px; font-family: var(--font-barlow-condensed),Impact,sans-serif; font-size: 42px; line-height: 1; }
        .city-card-content strong span { color: var(--ex-orange); }
        .city-card-content p { margin: 6px 0 13px; color: #b5a49a; font-size: 10px; }
        .city-card-content div { display: flex; justify-content: space-between; padding-top: 10px; border-top: 1px solid #493026; color: #a58e80; font-size: 8px; letter-spacing: 1px; }
        .city-card-content div b { color: #ff916a; }
        .right-rail-section { margin-top: 34px; }
        .right-rail-section h3, .right-rail-feature h3 { margin: 9px 0 13px; font-size: 16px; font-weight: 800; letter-spacing: -.6px; }
        .right-rail-section h3 span, .right-rail-feature h3 span { color: var(--ex-orange); }
        .right-rail-section>a { display: flex; align-items: center; gap: 9px; padding: 12px 0; border-top: 1px solid #2e2520; }
        .right-rail-section>a>span { color: #ff8155; font-family: var(--font-barlow-condensed),sans-serif; font-size: 15px; }
        .right-rail-section>a strong { flex: 1; font-size: 10px; font-weight: 650; }
        .right-rail-section>a i { color: #ff916a; font-style: normal; }
        .right-rail-feature { margin-top: 29px; padding: 13px; border: 1px solid #30251f; border-radius: 3px; background: #13100e; scroll-margin-top: 90px; }
        .map-feature-heading { display: flex; justify-content: space-between; color: #ff916a; font-size: 8px; font-weight: 850; letter-spacing: 1.3px; }
        .map-feature-heading span+span { color: #89796f; }
        .live-map-art { height: 145px; position: relative; overflow: hidden; margin-top: 12px; background-color: #1d1714; background-image: linear-gradient(35deg,transparent 46%,#634438 47%,#634438 48%,transparent 49%),linear-gradient(145deg,transparent 37%,#563b30 38%,#563b30 39%,transparent 40%),linear-gradient(75deg,transparent 59%,#51382d 60%,#51382d 61%,transparent 62%),repeating-linear-gradient(90deg,transparent 0 34px,rgba(140,90,65,.2) 35px 36px),repeating-linear-gradient(0deg,transparent 0 27px,rgba(140,90,65,.2) 28px 29px); }
        .live-map-art:before { content: ""; position: absolute; top: 36%; left: 40%; width: 39px; height: 39px; border: 1px solid rgba(255,90,47,.65); border-radius: 50%; background: rgba(255,90,47,.17); box-shadow: 0 0 35px rgba(255,90,47,.25); }
        .map-label { position: absolute; z-index: 1; color: #c4a99a; font-size: 6px; letter-spacing: .5px; }
        .map-label-one { top: 17%; left: 8%; }
        .map-label-two { top: 13%; right: 9%; }
        .map-label-three { bottom: 13%; right: 14%; }
        .map-pin { position: absolute; z-index: 2; width: 6px; height: 6px; border: 1px solid #24130d; border-radius: 50%; background: #ff8155; box-shadow: 0 0 0 4px rgba(255,90,47,.14); }
        .pin-one { top: 24%; left: 23%; }
        .pin-two { top: 68%; left: 71%; }
        .pin-three { top: 29%; left: 79%; }
        .live-map-art>b { position: absolute; top: 47%; left: 46%; color: #ffb08e; font-size: 8px; letter-spacing: 1px; }
        .right-rail-feature h3 { margin-bottom: 6px; }
        .right-rail-feature p { color: #a99a90; font-size: 10px; line-height: 1.6; }
        .coming-label { display: inline-block; margin-top: 5px; padding: 6px 8px; border: 1px solid #60311f; border-radius: 2px; color: #ff916a; font-size: 7px; font-weight: 800; letter-spacing: .8px; }
        .right-rail-note { margin-top: 28px; padding-top: 15px; border-top: 1px solid #30251f; }
        .right-rail-note p { color: #aa9b91; font-size: 10px; line-height: 1.7; }
        .right-rail-note strong { display: block; margin-top: 15px; color: #d5c7be; font-size: 8px; letter-spacing: 1px; }
        .right-rail-note strong span { float: right; color: #81736a; font-weight: 500; }
        .explorer-toast { position: fixed; z-index: 80; right: 25px; bottom: 25px; display: flex; align-items: center; gap: 12px; max-width: min(420px,calc(100vw - 32px)); padding: 13px 15px; border: 1px solid #5b321f; border-radius: 4px; background: #21140f; color: #f3e7df; box-shadow: 0 12px 35px rgba(0,0,0,.4); font-size: 11px; }
        .explorer-toast>span { color: #ff916a; }
        .explorer-toast button { border: 0; background: transparent; color: #b7bbc3; font-size: 18px; cursor: pointer; }

        @keyframes editorialImageMove { from { transform: scale(1.02); } to { transform: scale(1.075); } }

        @media(max-width:1370px) {
          .explorer-shell { grid-template-columns: 220px minmax(0,1fr) 265px; }
          .explorer-content { padding-right: 25px; padding-left: 25px; }
          .explorer-topbar { padding: 0 25px; }
          .explorer-category-mosaic { grid-template-rows: 190px 145px; }
        }

        @media(max-width:1120px) {
          .explorer-shell { grid-template-columns: 215px minmax(0,1fr); }
          .explorer-right { display: none; }
          .explorer-content { max-width: 1000px; }
          .explorer-category-mosaic { grid-template-columns: 1.15fr .9fr .9fr; }
        }

        @media(max-width:850px) {
          .explorer-shell { grid-template-columns: 185px minmax(0,1fr); }
          .explorer-sidebar { padding-right: 12px; padding-left: 12px; }
          .explorer-content { padding-right: 19px; padding-left: 19px; }
          .explorer-topbar { padding-right: 19px; padding-left: 19px; }
          .explorer-hero { height: 390px; }
          .explorer-hero-copy { left: 34px; top: 52px; }
          .explorer-hero h1 { font-size: 82px; }
          .explorer-category-mosaic { grid-template-columns: 1fr 1fr; grid-template-rows: 190px 145px 145px; }
          .tile-nightlife { grid-row: span 2; }
          .tile-fashion { grid-column: span 1; }
          .tile-culture, .tile-food { grid-column: span 1; }
          .explorer-event-card.event-card-1, .explorer-event-card.event-card-2, .explorer-event-card { grid-column: span 6; }
          .event-card-1 .event-card-image, .event-card-2 .event-card-image { height: 220px; }
          .community-editorial-grid { grid-template-columns: 1fr 1fr; grid-template-rows: 160px 140px; }
          .community-bouyon, .community-kompa, .community-zouk, .community-afro { grid-column: span 1; grid-row: span 1; }
        }

        @media(max-width:650px) {
          .explorer-shell { display: block; padding-bottom: 24px; }
          .explorer-sidebar, .explorer-right { display: none; }
          .explorer-topbar { height: 57px; padding: 0 15px; }
          .explorer-top-actions { font-size: 8px; }
          .explorer-top-actions a { margin-left: 4px; padding: 7px; }
          .explorer-content { padding: 15px 13px 28px; }
          .explorer-hero { height: 390px; }
          .explorer-hero-copy { top: 43px; left: 22px; width: 85%; }
          .explorer-hero h1 { font-size: 70px; }
          .explorer-hero-copy p { max-width: 285px; font-size: 11px; }
          .hero-stamp { right: 17px; bottom: 47px; width: 78px; height: 78px; }
          .hero-stamp strong { font-size: 30px; }
          .hero-stamp small { font-size: 5px; }
          .hero-bottom-label { font-size: 7px; }
          .explorer-search-section { align-items: stretch; flex-direction: column; margin: 34px 0 40px; }
          .explorer-search { width: 100%; }
          .search-shortcut { display: none; }
          .explorer-section-heading h2 { font-size: 26px; }
          .explorer-category-mosaic { grid-template-columns: 1fr 1fr; grid-template-rows: 190px 145px 145px; gap: 7px; }
          .tile-nightlife { grid-column: span 2; grid-row: span 1; }
          .tile-fashion, .tile-culture, .tile-food { grid-column: span 1; }
          .category-tile { padding: 14px; }
          .tile-title { font-size: 30px; }
          .explorer-events { margin-top: 45px; }
          .event-controls { align-items: flex-start; flex-direction: column; }
          .event-category-filters { flex-wrap: nowrap; max-width: 100%; overflow-x: auto; padding-bottom: 4px; }
          .event-category-filters button { flex: 0 0 auto; }
          .event-periods { flex-wrap: nowrap; max-width: 100%; overflow-x: auto; padding-bottom: 4px; }
          .event-periods button { flex: 0 0 auto; }
          .explorer-event-grid { grid-template-columns: 1fr; gap: 15px; }
          .explorer-event-card, .explorer-event-card.event-card-1, .explorer-event-card.event-card-2 { grid-column: span 1; }
          .event-card-image, .event-card-1 .event-card-image, .event-card-2 .event-card-image { height: 225px; }
          .event-card-body h3 { font-size: 17px; }
          .editorial-banner { min-height: 340px; margin-top: 48px; }
          .editorial-banner-copy { width: 90%; padding: 24px; }
          .editorial-banner h2 { font-size: 72px; }
          .banner-issue { right: 15px; }
          .editorial-banner-caption { font-size: 6px; }
          .communities-section { margin-top: 47px; }
          .community-editorial-grid { grid-template-columns: 1fr 1fr; grid-template-rows: 150px 140px; gap: 7px; }
          .community-card { padding: 12px; }
          .community-name { font-size: 25px; }
          .organizer-section { min-height: 250px; margin-top: 48px; padding: 22px; }
          .organizer-section h2 { font-size: 39px; }
          .organizer-art { right: -60px; width: 170px; height: 170px; }
          .organizer-art span { font-size: 110px; }
          .organizer-index { font-size: 6px; }
          .explorer-footer { flex-wrap: wrap; gap: 9px; font-size: 7px; }
          .explorer-footer strong { width: 100%; }
          .explorer-toast { right: 12px; bottom: 12px; }
        }

        @media(prefers-reduced-motion:reduce) {
          .explorer-shell *, .explorer-shell *:before, .explorer-shell *:after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
