"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function MotionRuntime() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const media = gsap.matchMedia();
    let lenis: Lenis | undefined;
    let lenisTick: ((time: number) => void) | undefined;

    media.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        motionOK: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { reduceMotion } = context.conditions as {
          reduceMotion: boolean;
          motionOK: boolean;
        };

        if (reduceMotion) {
          gsap.set(
            ".manifesto, .new-scenes, .new-events, .new-artist-band, .motion-design-stage, .motion-concepts, .social-hub, .new-scene, .event-list-row",
            { clearProps: "all" },
          );
          return;
        }

        lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false });
        lenis.on("scroll", ScrollTrigger.update);
        lenisTick = (time) => lenis?.raf(time * 1000);
        gsap.ticker.add(lenisTick);
        gsap.ticker.lagSmoothing(0);

        const targets = gsap.utils.toArray<HTMLElement>(
          ".manifesto, .new-scenes, .new-events, .new-artist-band, .motion-design-stage, .motion-concepts, .social-hub",
        );

        targets.forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 42, filter: "blur(8px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

        gsap.fromTo(
          ".new-scene, .event-list-row",
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.075,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".new-scenes, .new-events",
              start: "top 82%",
              once: true,
            },
          },
        );

        return () => {
          ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
          gsap.killTweensOf(
            ".manifesto, .new-scenes, .new-events, .new-artist-band, .motion-design-stage, .motion-concepts, .social-hub, .new-scene, .event-list-row",
          );
        };
      },
    );

    return () => {\n      if (lenisTick) gsap.ticker.remove(lenisTick);\n      lenis?.destroy();\n      media.revert();\n    };
  }, []);

  return (
    <motion.div
      className="vybz-scroll-progress"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden="true"
    />
  );
}
