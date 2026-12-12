"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const content = [...items, ...items];

  return (
    <div className="vybz-magic-marquee" aria-label={items.join(" · ")}>
      <motion.div
        className="vybz-magic-marquee-track"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={reduce ? undefined : { duration: 24, ease: "linear", repeat: Infinity }}
      >
        {content.map((item, index) => (
          <span key={index}>{item}<i aria-hidden="true">✳</i></span>
        ))}
      </motion.div>
    </div>
  );
}
