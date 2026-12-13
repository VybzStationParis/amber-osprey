"use client";

import { useRef, type CSSProperties, type ReactNode, type PointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export default function SpotlightCard({ href, className = "", style, children }: Props) {
  const card = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (reduce || !card.current) return;
    const rect = card.current.getBoundingClientRect();
    card.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <motion.a
      ref={card}
      href={href}
      className={`vybz-spotlight-card ${className}`}
      style={style}
      onPointerMove={move}
      whileHover={reduce ? undefined : { y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
    >
      {children}
    </motion.a>
  );
}
