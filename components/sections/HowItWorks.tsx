"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { Journey } from "@/components/Journey";
import { StepScreen } from "@/components/StepScreen";
import { CtaRow } from "@/components/ui";
import { Disc } from "@/components/Wordmark";
import { howItWorks as c } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const last = c.steps.length - 1;

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Matches the CSS that swaps the list for the pinned version.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 620px)", () => {
        ScrollTrigger.create({
          trigger: ".how-track",
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => {
            setActive(Math.min(last, Math.floor(progress * c.steps.length)));
            root.current?.style.setProperty("--p", String(progress));
          },
        });
      });
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const track = root.current?.querySelector<HTMLElement>(".how-track");
    if (!track) return;
    const top = track.getBoundingClientRect().top + scrollY;
    const room = track.offsetHeight - innerHeight;
    scrollTo({ top: top + (room * (i + 0.5)) / c.steps.length, behavior: "smooth" });
  };

  return (
    <section ref={root} id="how-it-works" className="bg-surface-2">
      {/* Pinned version: desktop, motion allowed */}
      <div className="how-pinned">
        <div className="how-track h-[340svh]">
          <div className="sticky top-0 flex h-svh items-center">
            <div className="wrap grid grid-cols-2 items-center gap-16 pt-16 xl:gap-24">
              <div>
                <h2 className="text-[clamp(2.25rem,min(4vw,6.4svh),3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{c.headline}</h2>
                <div className="relative mt-[5svh] pl-12">
                  <span className="absolute bottom-3 left-[0.6875rem] top-3 w-0.5 rounded bg-line" />
                  <span className="absolute bottom-3 left-[0.6875rem] top-3 w-0.5 origin-top rounded bg-primary" style={{ transform: "scaleY(var(--p, 0))" }} />
                  <span className="absolute bottom-3 left-0 top-3">
                    <Disc className="absolute left-0 h-6 w-6 -translate-y-1/2" style={{ top: "calc(var(--p, 0) * 100%)" }} />
                  </span>
                  <ol className="space-y-[2.4svh]">
                    {c.steps.map((s, i) => (
                      <li key={s.title}>
                        <button type="button" onClick={() => goTo(i)} aria-current={active === i ? "step" : undefined} className="block w-full text-left">
                          <span className={`block text-xl font-semibold leading-snug transition-colors duration-300 ${active === i ? "text-ink" : "text-muted"}`}>{s.title}</span>
                          <span className="block text-[0.9375rem] text-muted">{s.when}</span>
                        </button>
                        <div className={`grid transition-[grid-template-rows,opacity] duration-400 ease-flow ${active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                          <p className="max-w-[30rem] overflow-hidden text-muted">
                            <span className="block pt-2">{s.text}</span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              {/* Each step fades in over the last, so the CRM stays put and only the record changes */}
              <div className="relative h-[min(34rem,70svh)]">
                {c.steps.map((s, i) => (
                  <div
                    key={s.screen}
                    aria-hidden={active !== i}
                    className={`absolute inset-0 transition-opacity duration-400 ease-flow ${i <= active ? "" : "opacity-0"}`}
                  >
                    <StepScreen step={s} className={`h-full ${i ? "shadow-none" : ""}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plain list: small screens, reduced motion, no JavaScript */}
      <div className="how-list section-y wrap max-md:pb-8">
        <h2 data-reveal className="h-display max-w-[14ch]">
          {c.headline}
        </h2>
        <p data-reveal className="lede mt-5 max-w-[34rem] text-muted max-md:hidden">
          {c.body}
        </p>
        <Journey />
      </div>

      <div className="wrap pb-12 md:pb-16 lg:pb-24">
        <CtaRow text={c.cta} />
      </div>
    </section>
  );
}
