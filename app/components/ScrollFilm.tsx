"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FILM = "https://player.vimeo.com/external/342571552.hd.mp4?s=6aa6f164de3812abadff3dde86d19f7a074a8a66&profile_id=175&oauth2_token_id=57447761";

export default function ScrollFilm() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    const media = video.current;
    if (!root || !media) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      media.pause();
      return;
    }

    let tween: gsap.core.Tween | undefined;
    let context: gsap.Context | undefined;

    const setup = () => {
      if (!Number.isFinite(media.duration) || media.duration <= 0) return;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      media.pause();
      media.currentTime = 0;

      tween = gsap.to(media, {
        currentTime: Math.max(0, media.duration - 0.08),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            root.style.setProperty("--film-progress", String(self.progress));
            if (progress.current) {
              progress.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      context = gsap.context(() => {
        const intro = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
            once: true,
          },
        });
        intro.from(".film-kicker", { y: 18, autoAlpha: 0, duration: 0.5, ease: "power3.out" })
          .from(".scroll-film-copy h1", { y: 55, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power4.out" }, "-=0.2")
          .from(".film-sub, .film-cta", { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.12 }, "-=0.35")
          .from(".film-stamp", { scale: 0.72, rotation: -18, autoAlpha: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.65");
      }, root);

      ScrollTrigger.refresh();
    };

    media.addEventListener("loadedmetadata", setup);
    if (media.readyState >= 1) setup();

    return () => {
      media.removeEventListener("loadedmetadata", setup);
      tween?.scrollTrigger?.kill();
      tween?.kill();
      context?.revert();
    };
  }, []);

  return (
    <section className="scroll-film" ref={section} aria-label="Film VYBZ contrôlé par le défilement">
      <div className="scroll-film-pin">
        <video
          ref={video}
          className="scroll-film-video"
          muted
          playsInline
          preload="auto"
          poster="https://images.pexels.com/videos/2499611/free-video-2499611.jpg?auto=compress&cs=tinysrgb&w=1800"
        >
          <source src={FILM} type="video/mp4" />
        </video>
        <div className="scroll-film-shade" />
        <div className="scroll-film-top">
          <span className="eyebrow"><i /> VYBZ STATION FRANCE</span>
          <span className="film-count">PARIS · CARAÏBES · AFRIQUE</span>
        </div>
        <div className="scroll-film-copy">
          <p className="film-kicker">UNE CULTURE. DES MILLIERS DE VOIX.</p>
          <h1>ON NE SUIT PAS<br />LA CULTURE.<br /><em>ON LA FAIT.</em></h1>
          <p className="film-sub">LES SONS NOUS RASSEMBLENT. LES LIEUX NOUS CONNECTENT. LES VYBZ NOUS FONT AVANCER.</p>
          <a className="film-cta" href="/explorer">ENTRER DANS L'UNIVERS <span>↗</span></a>
        </div>
        <div className="film-stamp">VYBZ<br /><b>FRANCE</b><i>✳</i></div>
        <div className="film-bottom">
          <span>FAIS DÉFILER POUR VIVRE L'EXPÉRIENCE</span>
          <div className="film-progress"><i ref={progress} /></div>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}
