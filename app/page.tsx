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
const events = [
  {date:"15",month:"MAR",name:"KOMPA NIGHT",place:"Le Cabaret Sauvage · Paris",time:"23H — 05H",image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85"},
  {date:"22",month:"MAR",name:"DANCEHALL VOLUME",place:"La Bellevilloise · Paris",time:"22H — 04H",image:"https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85"},
  {date:"29",month:"MAR",name:"AFRO VYBZ",place:"Dock B · Pantin",time:"21H — 03H",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85"}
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
        <a href="/artistes">05 <span>Artistes</span></a>\n        <a href="/discussions">06 <span>Discussions</span></a>\n        <a href="/abonnes">07 <span>Abonnés</span></a>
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
        <div className="new-section-head"><div><span>03 / LE CALENDRIER VYBZ</span><h2>ON SE RETROUVE<br/><em>OÙ CE SOIR ?</em></h2></div><a href="/explorer#agenda">TOUS LES ÉVÉNEMENTS ↗</a></div>
        <div className="event-feature-row">
          <a className="event-main" href="/explorer" style={{backgroundImage:"linear-gradient(0deg,#080706 0%,transparent 100%),url("+events[0].image+")"}}><span className="event-kicker">À LA UNE · PARIS</span><h3>KOMPA<br/>NIGHT</h3><p>15 MARS · LE CABARET SAUVAGE</p><b>RÉSERVER / DÉCOUVRIR ↗</b></a>
          <div className="event-list">{events.slice(1).map((e)=><a className="event-list-row" href="/explorer" key={e.name}><div className="event-date"><b>{e.date}</b><span>{e.month}</span></div><div><b>{e.name}</b><small>{e.place}</small><small>{e.time}</small></div><i>↗</i></a>)}<a className="event-map-link" href="/map"><span>VOIR CE QUI SE PASSE AUTOUR DE TOI</span><b>OUVRIR LA CARTE LIVE ↗</b></a></div>
        </div>
      </section>
      <section className="new-artist-band">
        <div className="artist-band-image"/>
        <div><span>04 / VYBZ ORIGINALS · FOCUS ARTISTE</span><h2>LES VISAGES<br/>DE <em>LA SCÈNE.</em></h2><p>Découvre les artistes, DJs et collectifs qui façonnent le son d'aujourd'hui.</p><a href="/artistes">RENCONTRER LES ARTISTES ↗</a></div>
        <a className="artist-band-card" href="/artistes"><span>ARTISTE À DÉCOUVRIR</span><b>SHENSEEA</b><small>DANCEHALL · JAMAÏQUE</small><i>↗</i></a>
      </section>
      <MotionConcepts variant="feed"/>\n      <footer className="new-footer"><a className="new-brand" href="/">VYBZ<span>STATION FRANCE</span></a><span>PARIS · FRANCE · DIASPORA</span><span>© 2026 VYBZ STATION FRANCE</span></footer>
    </div>
  </main>
}