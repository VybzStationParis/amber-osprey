"use client";

import Link from "next/link";
import { useState } from "react";
import { DemoNotice, PlatformShell } from "@/components/platform";

const pins = [
  { x: "31%", y: "42%", title: "Nuits Tropicales", type: "MUSIQUE", category: "Musique", period: "weekend", date: "VEN. · PARIS 11E", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=360&q=80", slug: "nuits-tropicales" },
  { x: "61%", y: "28%", title: "Afro House Session", type: "LIVE", category: "Musique", period: "weekend", date: "SAM. · PARIS 10E", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=360&q=80", slug: "afro-house-session" },
  { x: "73%", y: "67%", title: "Paris Fashion Week", type: "MODE", category: "Mode", period: "week", date: "CETTE SEMAINE", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=360&q=80", slug: "paris-fashion-week" },
  { x: "43%", y: "74%", title: "L'art dans la ville", type: "CULTURE", category: "Culture", period: "week", date: "PARIS · CULTURE", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=360&q=80", slug: "art-dans-la-ville" },
];

export default function MapPage() {
  const [category, setCategory] = useState("Tout");
  const [period, setPeriod] = useState("Tout");
  const visiblePins = pins.filter((pin) => (category === "Tout" || pin.category === category) && (period === "Tout" || pin.period === period));

  return <PlatformShell active="Carte LIVE" eyebrow="VYBZ LIVE · EXPLORATION LOCALE" title="La ville en temps réel." lede="Repère les scènes, les lieux et les événements qui se passent autour de toi.">
    <DemoNotice>Carte de démonstration · les repères ne correspondent pas à des événements confirmés.</DemoNotice>
    <div className="map-controls"><span className="map-city-pill">⌖ PARIS & ÎLE-DE-FRANCE</span><label>DATE <select value={period} onChange={(event) => setPeriod(event.target.value)}><option>Tout</option><option value="week">Cette semaine</option><option value="weekend">Ce week-end</option></select></label><label>UNIVERS <select value={category} onChange={(event) => setCategory(event.target.value)}><option>Tout</option><option>Musique</option><option>Mode</option><option>Culture</option></select></label></div>
    <section className="city-map" aria-label="Carte de démonstration de Paris">
      <div className="map-map-hud"><span><i />CARTE LIVE · DÉMO</span><strong>PARIS <em>/ 75</em></strong><small>48°51&apos;N&nbsp; 2°21&apos;E</small></div>
      <svg className="map-district-boundaries" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
        <path className="district-perimeter" d="M102 354 C139 262 220 205 310 184 C399 139 480 158 543 188 C647 116 751 123 841 157 C952 151 1048 214 1095 291 C1132 365 1096 464 1040 518 C970 578 885 589 813 555 C739 607 650 592 587 548 C498 586 410 566 352 520 C261 541 177 484 141 427 C111 405 96 382 102 354Z"/>
        <path className="district-boundary" d="M178 315 C259 337 319 362 399 351 C471 338 519 293 582 270 C650 245 710 246 776 280 C844 315 899 341 1000 333"/>
        <path className="district-boundary" d="M235 463 C301 416 339 372 363 302 C384 242 424 202 480 175"/>
        <path className="district-boundary" d="M474 552 C498 488 525 432 585 393 C648 351 714 347 781 371 C849 397 911 452 1036 477"/>
        <path className="district-boundary" d="M757 164 C732 225 733 278 760 329 C793 389 803 448 785 554"/>
        <path className="district-zone-active" d="M449 284 C493 246 546 231 602 246 C653 260 681 295 675 337 C669 378 622 406 564 398 C503 390 452 356 438 322 C432 306 436 294 449 284Z"/>
        <circle className="district-marker" cx="599" cy="321" r="8"/><circle className="district-marker-halo" cx="599" cy="321" r="18"/>
      </svg>
      <svg className="map-routes" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="routeGlow" x1="0" x2="1"><stop offset="0" stopColor="#ff5a2f" stopOpacity=".08"/><stop offset=".48" stopColor="#ff5a2f" stopOpacity=".95"/><stop offset="1" stopColor="#ffb08e" stopOpacity=".12"/></linearGradient><filter id="routeBlur"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <path className="route-glow" d="M80 395 C205 335 205 270 360 285 S500 365 620 230 S760 190 850 260 S1030 320 1120 215"/>
        <path className="route-core" d="M80 395 C205 335 205 270 360 285 S500 365 620 230 S760 190 850 260 S1030 320 1120 215"/>
        <path className="route-secondary" d="M240 82 C340 170 440 195 515 304 S670 445 750 520 S935 600 1090 520"/>
        <circle className="route-node" cx="360" cy="285" r="5"/><circle className="route-node" cx="620" cy="230" r="5"/><circle className="route-node" cx="850" cy="260" r="5"/>
      </svg>
      <div className="map-water water-one"/><div className="map-water water-two"/>
      <div className="map-district district-one"><i>03<sup>e</sup></i><span>RÉPUBLIQUE</span><b>SCÈNE · NUIT</b></div><div className="map-district district-two"><i>04<sup>e</sup></i><span>LE MARAIS</span><b>ARTS · CULTURE</b></div><div className="map-district district-three"><i>11<sup>e</sup></i><span>BASTILLE</span><b>LIVE · CLUBS</b></div><div className="map-district district-four"><i>18<sup>e</sup></i><span>MONTMARTRE</span><b>CRÉATION</b></div><div className="map-district district-five"><i>20<sup>e</sup></i><span>BELLEVILLE</span><b>SCÈNES · COLLECTIFS</b></div>
      {visiblePins.map((pin, index) => <Link className={"map-event-pin map-pin-" + (index + 1)} href={"/events/" + pin.slug} style={{ left: pin.x, top: pin.y }} key={pin.title} aria-label={`Ouvrir ${pin.title}`}><i>✦</i><span className="map-event-preview"><span className="map-preview-image" style={{ backgroundImage: `url("${pin.image}")` }}/><span className="map-preview-copy"><small>{pin.type} · 0{index + 1}</small><strong>{pin.title}</strong><em>{pin.date}</em></span><b>↗</b></span></Link>)}
      <div className="map-live-legend"><span><i/> {visiblePins.length.toString().padStart(2,"0")} POINTS SÉLECTIONNÉS</span><span><b/> SCÈNE & CULTURE</span></div>
      <span className="map-compass">N<br />↑</span><span className="map-scale"><i/> 0 ━━━━━ 2 KM</span>
    </section>
    <section className="map-bottom-row"><div><span className="platform-kicker">PARIS · CETTE SEMAINE</span><h2>La scène prend<br />forme ici.</h2></div><div className="map-upcoming">{visiblePins.length ? visiblePins.map((pin, index) => <Link href={"/events/" + pin.slug} key={pin.slug}><span>0{index + 1}</span><strong>{pin.title}</strong><i>↗</i></Link>) : <p>Aucun événement dans ces filtres.</p>}</div></section>
  </PlatformShell>;
}
