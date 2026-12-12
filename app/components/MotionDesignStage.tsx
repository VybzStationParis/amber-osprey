"use client";

import { useEffect, useRef } from "react";

export default function MotionDesignStage() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--pointer-x", ((event.clientX - rect.left) / rect.width * 100) + "%");
        node.style.setProperty("--pointer-y", ((event.clientY - rect.top) / rect.height * 100) + "%");
      });
    };
    node.addEventListener("pointermove", move);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", move);
    };
  }, []);

  return <section className="motion-design-stage" ref={stage} aria-label="Univers visuel animé VYBZ">
    <div className="motion-stage-noise"/>
    <div className="motion-stage-top"><span>VYBZ MOTION SYSTEM / 001</span><span>SON · MOUVEMENT · COMMUNAUTÉ</span></div>
    <div className="motion-stage-core">
      <div className="motion-orbit motion-orbit-one"><i/><i/><i/></div>
      <div className="motion-orbit motion-orbit-two"><i/><i/></div>
      <div className="motion-core-word"><small>THE CULTURE IN MOTION</small><strong>FEEL<br/><em>THE VYBZ.</em></strong><span>PARIS — CARAÏBES — AFRIQUE</span></div>
      <div className="motion-soundwave" aria-hidden="true">{Array.from({length:36},(_,i)=><i key={i} style={{"--bar-index":i} as React.CSSProperties}/>)}</div>
      <span className="motion-coordinate motion-coordinate-left">48°51' N<br/>02°21' E</span>
      <span className="motion-coordinate motion-coordinate-right">BASS / CULTURE<br/>EST. 2026</span>
    </div>
    <div className="motion-marquee" aria-hidden="true"><div>{Array.from({length:4},(_,i)=><span key={i}>NO BORDERS <b>✳</b> JUST RHYTHM <b>✳</b> ONE CULTURE <b>✳</b> MANY VYBZ <b>✳</b></span>)}</div></div>
  </section>;
}
