"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { DotField } from "@/components/DotField";
import { InboxMock } from "@/components/mocks";
import { ProductFrame } from "@/components/ProductFrame";
import { ButtonLink } from "@/components/ui";
import { Disc, Wordmark } from "@/components/Wordmark";
import { hero, screens } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chipSpots = ["left-[3%] top-[56%]", "right-[3%] bottom-[13%]", "left-[6%] bottom-[15%]"];

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heroEl = root.current?.querySelector<HTMLElement>(".stage-hero");
      const fit = () => heroEl?.style.setProperty("--hero-top", `${Math.min(0, innerHeight - heroEl.offsetHeight)}px`);
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Card rises tilted, straightens and fills the screen. Finishes 0.35
        // of a screen after it reaches the top, then holds until covered.
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: ".stage-track",
              start: "top bottom",
              end: () => `+=${innerHeight * 1.35}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(".stage-card", { rotate: -7, scale: 0.74, yPercent: 0, borderRadius: 56 }, { rotate: 0, scale: 1, yPercent: 0, borderRadius: 0 }, 0)
          .fromTo(".stage-back-1", { rotate: 5, scale: 0.72, yPercent: -4 }, { rotate: 0, scale: 0.94, yPercent: 0 }, 0)
          .fromTo(".stage-back-2", { rotate: -10, scale: 0.7, yPercent: 0 }, { rotate: 0, scale: 0.9, yPercent: 0 }, 0)
          .fromTo(".stage-chip", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.07 }, 0.64)
          .fromTo(".hero-copy", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: 0.45 }, 0.05);
      });
      return () => ScrollTrigger.removeEventListener("refreshInit", fit);
    },
    { scope: root },
  );

  // Lets the disc catch the light from wherever the cursor is.
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--dx", `${20 + (e.clientX / innerWidth) * 60}%`);
    el.style.setProperty("--dy", `${15 + (e.clientY / innerHeight) * 55}%`);
  };

  return (
    <div ref={root} className="relative">
      <section onPointerMove={onPointerMove} className="stage-hero flex min-h-svh flex-col overflow-hidden">
        <DotField className="[mask-image:radial-gradient(60%_42%_at_50%_34%,rgb(0_0_0/0.12)_45%,black)]" />
        <div className="hero-copy wrap relative flex flex-1 flex-col items-center justify-center pb-8 pt-28 text-center">
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            <span className="sr-only">SalesFlow. </span>
            {hero.headline}
          </h1>
          <p className="lede mt-5 max-w-[36rem] text-muted">{hero.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="quiet">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
        <Wordmark animate className="relative pb-[2.2vw]" />
      </section>

      <div className="stage-track">
        <div className="stage-view">
          <div className="stage-back stage-back-2 absolute inset-0 rounded-[56px] bg-surface-2" />
          <div className="stage-back stage-back-1 absolute inset-0 rounded-[56px] bg-accent" />
          <div className="stage-card relative flex min-h-svh items-center justify-center overflow-hidden bg-deep px-4 pb-10 pt-24 will-change-transform sm:px-8">
            <DotField dot="--deep-line" base="--deep-line" />
            <ProductFrame
              screen={screens.inbox}
              className="relative h-[min(38rem,calc(100svh-9.5rem))] w-full max-w-[68rem]"
              aside={
                <span className="flex items-center gap-1.5">
                  <Disc className="h-2.5 w-2.5" />3 agents working
                </span>
              }
            >
              <InboxMock />
            </ProductFrame>
            {hero.chips.map((c, i) => (
              <p
                key={c}
                aria-hidden="true"
                className={`stage-chip absolute hidden items-center gap-2 rounded-full bg-deep-accent px-5 py-3 text-[0.9375rem] font-semibold text-deep shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)] lg:flex ${chipSpots[i]}`}
              >
                {c}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
