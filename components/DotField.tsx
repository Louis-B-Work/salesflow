"use client";

import { useEffect, useRef } from "react";

const GAP = 15;

/**
 * Halftone dot field with two currents running through it.
 * Reads its colours from the theme, eases towards the cursor, and stops when
 * off screen, in a hidden tab, or with reduced motion (one still frame).
 * Touch screens also hold the frame while scrolling, to keep the scroll quick.
 */
export function DotField({ dot = "--dot", base = "--line", className = "" }: { dot?: string; base?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let last = 0;
    let clock = still ? 4000 : performance.now(); // only runs while drawing, so a pause never jumps
    let heldUntil = 0;
    let colours = { dot: "", base: "" };
    const pointer = { x: -999, y: -999, tx: -999, ty: -999 };

    const readColours = () => {
      const s = getComputedStyle(document.documentElement);
      colours = { dot: s.getPropertyValue(dot), base: s.getPropertyValue(base) };
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      ctx.clearRect(0, 0, w, h);

      const flow = new Path2D();
      const rest = new Path2D();
      for (let x = GAP / 2; x < w; x += GAP) {
        const u = x / w;
        const a = h * (0.46 + 0.2 * Math.sin(u * 4.2 - t * 0.55) + 0.06 * Math.sin(u * 9 + t * 0.4));
        const b = h * (0.62 + 0.24 * Math.sin(u * 3.1 - t * 0.4 + 2.2));
        const wa = h * (0.09 + 0.05 * Math.sin(u * 5 - t * 0.7));
        const wb = h * 0.05;
        for (let y = GAP / 2; y < h; y += GAP) {
          const da = (y - a) / wa;
          const db = (y - b) / wb;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const near = Math.exp(-(dx * dx + dy * dy) / 9000);
          const v = Math.exp(-da * da) + 0.6 * Math.exp(-db * db) + near * 0.7;
          if (v > 0.12) {
            const r = Math.min(1, v) * 4.4 + 0.5;
            flow.moveTo(x + r, y);
            flow.arc(x, y, r, 0, 6.283);
          } else {
            rest.rect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
      ctx.fillStyle = colours.base;
      ctx.fill(rest);
      ctx.fillStyle = colours.dot;
      ctx.fill(flow);
    };

    const loop = (ms: number) => {
      // 30fps is plenty for a slow drift and halves the work.
      if (ms - last > 32 && ms > heldUntil) {
        clock += Math.min(ms - last, 50);
        last = ms;
        draw(clock);
      }
      raf = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (still) draw(clock);
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(clock);
    };
    const onScroll = () => {
      heldUntil = performance.now() + 150;
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (pointer.x < -900) Object.assign(pointer, { x: pointer.tx, y: pointer.ty });
    };

    readColours();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      readColours();
      draw(clock);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
    document.addEventListener("visibilitychange", update);
    if (!still) addEventListener("pointermove", onMove, { passive: true });
    if (matchMedia("(pointer: coarse)").matches) addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", update);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
    };
  }, [dot, base]);

  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
