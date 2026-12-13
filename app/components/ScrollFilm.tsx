"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollFilm() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const context = gsap.context(() => {
      gsap.set(".film-kicker, .scroll-film-copy h1, .film-sub, .film-cta", { autoAlpha: 0, y: 24 });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(".film-kicker", { autoAlpha: 1, y: 0, duration: 0.55 })
        .to(".scroll-film-copy h1", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, "-=0.2")
        .to(".film-sub, .film-cta", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, "-=0.35")
        .from(".film-record-wrap", { autoAlpha: 0, scale: 0.72, rotate: -18, duration: 1.15, ease: "back.out(1.35)" }, "-=0.8")
        .from(".film-stamp", { autoAlpha: 0, scale: 0.7, rotate: -16, duration: 0.65 }, "-=0.8");

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => root.style.setProperty("--film-progress", String(self.progress)),
      });
      gsap.to(".film-record-wrap", {
        y: -54,
        rotate: 8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      gsap.to(".scroll-film-copy", {
        y: -85,
        autoAlpha: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
    }, root);

    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        root.style.setProperty("--pointer-x", ((event.clientX - rect.left) / rect.width * 100) + "%");
        root.style.setProperty("--pointer-y", ((event.clientY - rect.top) / rect.height * 100) + "%");
      });
    };
    root.addEventListener("pointermove", move);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      context.revert();
    };
  }, []);

  return (
    <section className="scroll-film" ref={section} aria-label="VYBZ, expérience musicale animée">
      <div className="scroll-film-pin">
        <div className="scroll-film-ambience" aria-hidden="true"/>
        <div className="scroll-film-top">
          <span className="eyebrow"><i /> VYBZ STATION FRANCE</span>
          <span className="film-count">PARIS · CARAÏBES · AFRIQUE</span>
        </div>
        <div className="scroll-film-copy">
          <p className="film-kicker">UNE CULTURE. DES MILLIERS DE VOIX.</p>
          <h1>ON NE SUIT PAS<br/>LA CULTURE.<br/><em>ON LA FAIT.</em></h1>
          <p className="film-sub">LES SONS NOUS RASSEMBLENT. LES LIEUX NOUS CONNECTENT. LES VYBZ NOUS FONT AVANCER.</p>
          <a className="film-cta" href="/explorer">ENTRER DANS L'UNIVERS <span>↗</span></a>
        </div>
        <div className="film-visual" aria-hidden="true">
          <div className="film-glow"/>
          <div className="film-record-wrap">
            <div className="film-record">
              <div className="film-record-grooves"/>
              <div className="film-record-label"><b>VYBZ</b><span>STATION FRANCE</span><i/></div>
            </div>
            <div className="film-record-shine"/>
          </div>
          <div className="film-tonearm"><i/><b/></div>
          <div className="film-deck-line"/>
          <div className="film-float-note note-one">BASS<br/><b> CULTURE</b></div>
          <div className="film-float-note note-two">48°51 N<br/><b>02°21 E</b></div>
          <div className="film-pulse pulse-one"/><div className="film-pulse pulse-two"/>
        </div>
        <div className="film-stamp">VYBZ<br/><b>FRANCE</b><i>✳</i></div>
        <div className="film-bottom">
          <span>FAIS DÉFILER POUR VIVRE L'EXPÉRIENCE</span>
          <div className="film-progress"><i /></div>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}
