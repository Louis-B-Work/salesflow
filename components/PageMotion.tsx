"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { meta } from "@/content/site";

declare global {
  interface Window {
    __sfReady?: boolean;
  }
}

/** Page-wide motion: light smooth scrolling, and reveal-on-scroll for [data-reveal]. */
export function PageMotion() {
  useEffect(() => {
    window.__sfReady = true;
    document.title = meta.tab;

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
    // Touch screens scroll natively. Lenis's own touch listeners would make the
    // browser wait for the page on every swipe, so they go on an unused element
    // and it only runs the scrolls that links start.
    const touch = matchMedia("(pointer: coarse)").matches;
    const lenis = new Lenis({ lerp: 0.16, anchors: true, ...(touch && { eventsTarget: document.createElement("div") }) });
    const onTouch = () => {
      if (lenis.isScrolling !== "smooth") return;
      lenis.stop(); // a finger down takes over from a link's scroll
      lenis.start();
    };
    if (touch) addEventListener("touchstart", onTouch, { passive: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // The hero button plays the card animation on the way, so it eases in and out.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target as Element).closest?.('a[href="#crm"]')) return;
      e.preventDefault();
      e.stopPropagation();
      lenis.scrollTo("#crm", { duration: matchMedia("(width < 48rem)").matches ? 0.8 : 1.3, easing: gsap.parseEase("sine.inOut") });
    };
    document.addEventListener("click", onClick);

    return () => {
      io.disconnect();
      document.removeEventListener("click", onClick);
      removeEventListener("touchstart", onTouch);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
