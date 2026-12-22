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

// Same heights and the same gap on both sides, so the chips stay evenly spaced.
const chipRows = ["top-[13%]", "top-[40%]", "top-[67%]"];
const chipSides = {
  left: "right-full mr-3.5 2xl:mr-8 min-[112rem]:mr-14",
  right: "left-full ml-3.5 2xl:ml-8 min-[112rem]:ml-14",
};

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heroEl = root.current?.querySelector<HTMLElement>(".stage-hero");
      const fit = () => heroEl?.style.setProperty("--hero-top", `${Math.min(0, innerHeight - heroEl.offsetHeight)}px`);
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", phone: "(width < 48rem)" }, ({ conditions }) => {
        if (!conditions?.motion) return;
        // Card rises tilted, straightens and fills the screen. Finishes 0.35
        // of a screen after it reaches the top, then holds until covered.
        // On phones it stays a rounded card above the wordmark. It starts moving with
        // the first swipe, travels a little faster than the page and settles sooner.
        const { phone } = conditions;
        const card = root.current?.querySelector<HTMLElement>(".stage-card");
        const restScale = () => {
          const view = card?.closest(".stage-view");
          if (!phone || !card || !view) return 1;
          const { paddingTop, paddingBottom } = getComputedStyle(view);
          return Math.min(1, (innerHeight - parseFloat(paddingTop) - parseFloat(paddingBottom)) / card.offsetHeight);
        };
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: ".stage-track",
              start: phone ? 0 : "top bottom",
              end: () => `+=${innerHeight * (phone ? 0.68 : 1.35)}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(".stage-card", { rotate: -7, scale: 0.74, yPercent: phone ? 25 : 0, borderRadius: phone ? 36 : 56 }, { rotate: 0, scale: restScale, yPercent: 0, borderRadius: phone ? 28 : 0 }, 0)
          .fromTo(".stage-back-1", { rotate: 5, scale: 0.72, yPercent: phone ? 21 : -4 }, { rotate: 0, scale: () => 0.94 * restScale(), yPercent: 0 }, 0)
          .fromTo(".stage-back-2", { rotate: -10, scale: 0.7, yPercent: phone ? 25 : 0 }, { rotate: 0, scale: () => 0.9 * restScale(), yPercent: 0 }, 0)
          .fromTo(".stage-chip", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.035 }, 0.64)
          .fromTo(".hero-copy", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: 0.45 }, 0.05);
      });
      return () => ScrollTrigger.removeEventListener("refreshInit", fit);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <section className="stage-hero flex min-h-svh flex-col overflow-hidden">
        <DotField className="[mask-image:radial-gradient(60%_42%_at_50%_34%,rgb(0_0_0/0.12)_45%,black)]" />
        <div className="hero-copy wrap relative flex flex-1 flex-col items-center justify-center pb-10 pt-32 text-center">
          <h1 className="whitespace-nowrap text-[clamp(1.4rem,min(7.1vw,1.4rem+2.7vw),4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
            <span className="sr-only">SalesFlow. </span>
            {hero.headline}
          </h1>
          <p className="lede mt-5 max-w-[26em] text-balance text-muted">{hero.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="quiet">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
        <Wordmark animate className="relative" />
      </section>

      <div className="stage-track">
        <div id="crm" className="stage-rest" />
        <div className="stage-view">
          <div className="stage-deck">
            <div className="stage-back stage-back-2 absolute inset-0 rounded-[36px] bg-surface-2 md:rounded-[56px]" />
            <div className="stage-back stage-back-1 absolute inset-0 rounded-[36px] bg-accent md:rounded-[56px]" />
            <div className="stage-card relative flex items-center justify-center overflow-hidden bg-deep p-3.5 will-change-transform max-md:rounded-[28px] md:min-h-svh md:px-8 md:pb-10 md:pt-24">
              {/* Phones have no room around the window for these */}
              <DotField dot="--deep-line" base="--deep-line" className="max-md:hidden" />
              {/* From xl, leaves room either side for the chips */}
              <div className="relative w-full max-w-[68rem] xl:max-w-[min(68rem,calc(100vw-23.75rem))] 2xl:max-w-[min(68rem,calc(100vw-31rem))]">
                <ProductFrame
                  screen={screens.inbox}
                  className="md:h-[min(38rem,calc(100svh-9.5rem))]"
                  aside={
                    <span className="flex items-center gap-1.5">
                      <Disc className="h-2.5 w-2.5" />3 agents working
                    </span>
                  }
                >
                  <InboxMock />
                </ProductFrame>
                {(["left", "right"] as const).map((side) =>
                  hero.chips[side].map((c, i) => (
                    <p
                      key={c}
                      aria-hidden="true"
                      className={`stage-chip absolute hidden whitespace-nowrap rounded-full bg-deep-accent px-3.5 py-3 text-[0.875rem] font-semibold text-deep shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)] xl:block 2xl:px-5 2xl:text-base ${chipSides[side]} ${chipRows[i]}`}
                    >
                      {c}
                    </p>
                  )),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
