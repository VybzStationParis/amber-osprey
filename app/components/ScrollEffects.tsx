"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTORS = [
  ".manifesto", ".new-scenes", ".new-events", ".new-artist-band",
  ".community-mosaic > *", ".artist-real-card", ".scene-card",
  ".editorial-grid > *", ".media-wide", ".map-create-panel", ".map-events-panel"
].join(",");

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
    document.documentElement.classList.add("motion-ready");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    nodes.forEach((node, index) => {
      node.setAttribute("data-reveal", "");
      node.style.setProperty("--reveal-delay", Math.min(index % 5, 4) * 65 + "ms");
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [pathname]);

  return <div className="vybz-scroll-progress" aria-hidden="true" />;
}
