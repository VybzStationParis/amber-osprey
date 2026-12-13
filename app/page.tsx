import ScrollFilm from "./components/ScrollFilm";
import MotionDesignStage from "./components/MotionDesignStage";
import MotionConcepts from "./components/MotionConcepts";
import VybzOrbitalScene from "./components/VybzOrbitalScene";
import SpotlightCard from "./components/reactbits/SpotlightCard";

const scenes = [
  {name:"KOMPA",sub:"HAÏTI · DIASPORA",image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",href:"/communautes/kompa"},
  {name:"BOUYON",sub:"ANTILLES",image:"https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85",href:"/communautes/bouyon"},
  {name:"DANCEHALL",sub:"JAMAÏQUE · GLOBAL",image:"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",href:"/communautes/dancehall"},
  {name:"ZOUK",sub:"CULTURE CRÉOLE",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",href:"/communautes/zouk"},
  {name:"AMAPIANO",sub:"AFRIQUE DU SUD",image:"https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",href:"/communautes/amapiano"},
  {name:"AFRO",sub:"AFRIQUE · DIASPORA",image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",href:"/communautes/afro"}
];

export default function Home(){
  return <main className="vybz-new">
    <aside className="new-rail">
      <a className="new-brand" href="/">VYBZ<span>STATION<br/>FRANCE</span><i/></a>
      <nav aria-label="Navigation principale">
        <a className="selected" href="/">01 <span>Accueil</span></a>
        <a href="/explorer">02 <span>Explorer</span></a>
        <a href="/map">03 <span>Carte LIVE</span></a>
        <a href="/communautes">04 <span>Communautés</span></a>
        <a href="/artistes">05 <span>Artistes</span></a>
        <a href="/discussions">06 <span>Discussions</span></a>
        <a href="/abonnes">07 <span>Abonnés</span></a>
      </nav>
      <div className="rail-social"><span>PARIS / FRANCE</span><span>LES CULTURES SE VIVENT ENSEMBLE.</span></div>
      <a className="rail-profile" href="/profil"><b>L</b><span>DJ LACRYS<small>ESPACE PERSONNEL</small></span><i>↗</i></a>
    </aside>
    <div className="new-main">
      <header className="new-top"><a href="/explorer">DÉCOUVRIR</a><span>UNE PLATEFORME · MILLE CULTURES</span><div><a href="/discussions">DISCUSSIONS</a><a href="/messages">MESSAGES</a><a href="/profil">LACRYS ◉</a></div></header>
      <ScrollFilm/>
      <MotionDesignStage/>
      <section className="vybz-orbital-section"><div className="vybz-orbital-copy"><span>VYBZ / DIGITAL SCULPTURE 002</span><h2>THE SOUND<br/><em>TAKES SHAPE.</em></h2><p>Une identité vivante, entre énergie caribéenne, mouvement et culture digitale.</p></div><VybzOrbitalScene/><div className="vybz-orbital-caption">48°51 N · 02°21 E <i/> CULTURE IN MOTION</div></section>
      <section className="manifesto">
        <div className="manifesto-index">01 / NOTRE MOUVEMENT</div>
        <div><p>VYBZ, C'EST PLUS QU'UN SON.</p><h2>UNE SCÈNE.<br/><em>UNE FAMILLE.</em><br/>UN MOUVEMENT.</h2></div>
        <div className="manifesto-side"><p>Des soirées de Paris aux rythmes des Caraïbes. Des artistes émergents aux communautés qui font vivre la culture. Tout commence ici.</p><a href="/communautes">TROUVER TA COMMUNAUTÉ ↗</a></div>
      </section>
      <section className="new-scenes">
        <div className="new-section-head"><div><span>02 / EXPLORE LES UNIVERS</span><h2>LES SCÈNES<br/><em>SONT À NOUS.</em></h2></div><a href="/communautes">TOUTES LES COMMUNAUTÉS ↗</a></div>
        <div className="new-scene-grid">{scenes.map((s,i)=><SpotlightCard href={s.href} key={s.name} className="new-scene" style={{backgroundImage:"linear-gradient(0deg,#080706 0%,rgba(0,0,0,.05) 80%),url("+s.image+")"}}><small>0{i+1} / SCÈNE</small><b>{s.name}</b><span>{s.sub}</span><i>↗</i></SpotlightCard>)}</div>
      </section>
      <section className="new-events" id="agenda">
        <div className="new-section-head"><div><span>03 / LE CALENDRIER VYBZ</span><h2>LES PROCHAINES<br/><em>VIBRATIONS.</em></h2></div><a href="/map">EXPLORER LA CARTE ↗</a></div>
        <div className="agenda-empty">
          <div className="agenda-empty-orbit" aria-hidden="true"><i/><i/><b>V</b></div>
          <div className="agenda-empty-copy"><span>AGENDA EN CONSTRUCTION</span><h3>LES RENDEZ-VOUS<br/>ARRIVENT ICI.</h3><p>Retrouve bientôt les soirées, concerts, DJ sets et événements des communautés VYBZ. Les événements affichés seront publiés par leurs organisateurs.</p><a href="/map">DÉCOUVRIR LES LIEUX ↗</a></div>
          <div className="agenda-empty-index"><b>03</b><span>EVENTS / FRANCE</span><i>✳</i></div>
        </div>
      </section>
      <section className="new-artist-band">
        <div className="artist-band-image"/>
        <div><span>04 / VYBZ ORIGINALS · FOCUS ARTISTE</span><h2>LES VISAGES<br/>DE <em>LA SCÈNE.</em></h2><p>Découvre les artistes, DJs et collectifs qui façonnent le son d'aujourd'hui.</p><a href="/artistes">RENCONTRER LES ARTISTES ↗</a></div>
        <a className="artist-band-card" href="/artistes"><span>LE RÉPERTOIRE VYBZ</span><b>LES VOIX<br/>DE LA SCÈNE.</b><small>DJS · ARTISTES · COLLECTIFS</small><i>↗</i></a>
      </section>
      <MotionConcepts variant="feed"/>
      <footer className="new-footer"><a className="new-brand" href="/">VYBZ<span>STATION FRANCE</span></a><span>PARIS · FRANCE · DIASPORA</span><span>© 2026 VYBZ STATION FRANCE</span></footer>
    </div>
  </main>
}