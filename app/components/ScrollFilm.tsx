"use client";

import { useEffect, useRef } from "react";

const FILM = "https://player.vimeo.com/external/342571552.hd.mp4?s=6aa6f164de3812abadff3dde86d19f7a074a8a66&profile_id=175&oauth2_token_id=57447761";

export default function ScrollFilm() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const root = section.current;
    const media = video.current;
    if (!root || !media || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        const travel = root.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
        if (media.readyState >= 2 && Number.isFinite(media.duration)) {
          const next = Math.min(media.duration - 0.08, Math.max(0, progress * media.duration));
          if (Math.abs(media.currentTime - next) > 0.04) media.currentTime = next;
        }
        root.style.setProperty("--film-progress", String(progress));
      });
    };
    media.pause();
    media.addEventListener("loadedmetadata", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      media.removeEventListener("loadedmetadata", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <section className="scroll-film" ref={section} aria-label="Film VYBZ contrôlé par le défilement">
    <div className="scroll-film-pin">
      <video ref={video} className="scroll-film-video" muted playsInline preload="metadata" poster="https://images.pexels.com/videos/2499611/free-video-2499611.jpg?auto=compress&cs=tinysrgb&w=1800">
        <source src={FILM} type="video/mp4"/>
      </video>
      <div className="scroll-film-shade"/>
      <div className="scroll-film-top"><span className="eyebrow"><i/> VYBZ STATION FRANCE</span><span className="film-count">PARIS · CARAÏBES · AFRIQUE</span></div>
      <div className="scroll-film-copy">
        <p className="film-kicker">UNE CULTURE. DES MILLIERS DE VOIX.</p>
        <h1>ON NE SUIT PAS<br/>LA CULTURE.<br/><em>ON LA FAIT.</em></h1>
        <p className="film-sub">LES SONS NOUS RASSEMBLENT. LES LIEUX NOUS CONNECTENT. LES VYBZ NOUS FONT AVANCER.</p>
        <a className="film-cta" href="/explorer">ENTRER DANS L'UNIVERS <span>↗</span></a>
      </div>
      <div className="film-stamp">VYBZ<br/><b>FRANCE</b><i>✳</i></div>
      <div className="film-bottom"><span>FAIS DÉFILER POUR VIVRE L'EXPÉRIENCE</span><div className="film-progress"><i/></div><span>SCROLL ↓</span></div>
    </div>
  </section>;
}
