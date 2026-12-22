"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

declare global {
  interface Window {
    __sfReady?: boolean;
  }
}

/** Page-wide motion: light smooth scrolling, and reveal-on-scroll for [data-reveal]. */
export function PageMotion() {
  useEffect(() => {
    window.__sfReady = true;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.16, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
