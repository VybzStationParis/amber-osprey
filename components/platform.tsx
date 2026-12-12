import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  ["Accueil", "/", "⌂"],
  ["Explorer", "/explorer", "⌕"],
  ["Carte LIVE", "/map", "◎"],
  ["Communautés", "/communities", "◉"],
  ["VYBZ Media", "/media", "▷"],
  ["Messages", "/messages", "↗"],
];

export function PlatformShell({
  active,
  eyebrow,
  title,
  lede,
  children,
}: {
  active: string;
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <main className="platform-shell">
      <aside className="platform-sidebar">
        <Link className="platform-brand" href="/" aria-label="VYBZ STATION, accueil">
          <span className="platform-mark">V.</span>
          <span><strong>VYBZ STATION</strong><small>FRANCE · CULTURE · EVENTS</small></span>
        </Link>
        <p className="platform-nav-label">LA PLATEFORME</p>
        <nav className="platform-nav" aria-label="Navigation principale">
          {navigation.map(([label, href, icon]) => (
            <Link key={href} href={href} className={active === label ? "is-active" : ""}>
              <span className="platform-nav-icon">{icon}</span>{label}
              {label === "Messages" && <i className="platform-unread">2</i>}
            </Link>
          ))}
        </nav>
        <div className="platform-sidebar-rule" />
        <p className="platform-nav-label">TES UNIVERS</p>
        <div className="platform-universes">
          <Link href="/communities/kompa"><i className="universe-chip chip-amber">K</i> Kompa</Link>
          <Link href="/communities/bouyon"><i className="universe-chip chip-lilac">B</i> Bouyon</Link>
          <Link href="/communities/afrobeats"><i className="universe-chip chip-blue">A</i> Afrobeats</Link>
        </div>
        <div className="platform-sidebar-bottom">
          <span>VYBZ NETWORK</span>
          <strong>La scène se construit ensemble.</strong>
          <Link href="/professionals">Espace professionnel <b>↗</b></Link>
        </div>
      </aside>

      <section className="platform-main">
        <header className="platform-topbar">
          <span className="platform-location"><i /> PARIS, FRANCE <small>· ÎLE-DE-FRANCE</small></span>
          <form className="platform-search-form" action="/explorer" method="get" role="search">
            <label htmlFor="platform-search">⌕</label>
            <input id="platform-search" type="search" name="q" placeholder="Événement, artiste, lieu, communauté…" />
            <kbd>↵</kbd>
          </form>
          <Link className="platform-profile-link" href="/profile">TON ESPACE <b>↗</b></Link>
        </header>
        <div className="platform-content">
          <div className="platform-page-heading">
            <div><span className="platform-kicker">{eyebrow}</span><h1>{title}</h1><p>{lede}</p></div>
            <span className="platform-issue">VYBZ<br /><b>FR</b></span>
          </div>
          {children}
          <footer className="platform-footer"><strong>VYBZ STATION</strong><span>DISCOVER · CONNECT · EXPERIENCE</span><span>PARIS · FRANCE · 2026</span></footer>
        </div>
      </section>
      <nav className="platform-mobile-nav" aria-label="Navigation mobile">
        {navigation.slice(0, 5).map(([label, href, icon]) => (
          <Link key={href} href={href} className={active === label ? "is-active" : ""}><span>{icon}</span><small>{label}</small></Link>
        ))}
      </nav>
    </main>
  );
}

export function DemoNotice({ children = "Sélection éditoriale VYBZ · données d’exemple, non confirmées." }: { children?: ReactNode }) {
  return <p className="platform-demo-notice"><i />{children}</p>;
}

export function FeatureImage({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return <div className="platform-feature-image" role="img" aria-label={alt} style={{ backgroundImage: "linear-gradient(0deg,rgba(0,0,0,.7),transparent 65%),url(\"" + src + "\")" }}>{label && <span>{label}</span>}</div>;
}
