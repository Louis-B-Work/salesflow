"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState, type KeyboardEvent } from "react";
import { mocks } from "@/components/mocks";
import { ProductFrame } from "@/components/ProductFrame";
import { salesCrm as c, screens } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const last = c.views.length - 1;
// Matches the .crm-track rules in globals.css.
const pinned = "(prefers-reduced-motion: no-preference) and (min-width: 48rem) and (min-height: 620px)";

/** Scroll distance to screen position (0 to 2), resting briefly on each screen. */
const settle = (t: number) => {
  const i = Math.min(last - 1, Math.floor(t));
  const f = Math.min(1, Math.max(0, (t - i - 0.12) / 0.76));
  return i + f * f * (3 - 2 * f);
};

/**
 * How the CRM itself helps the team sell: three screens in a row. From tablets
 * up the row holds still while scrolling down slides it sideways. On phones,
 * and with reduced motion, it is a row to swipe.
 */
export function SalesCrm() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const show = (x: number) => {
    root.current?.style.setProperty("--x", x.toFixed(4));
    setActive(Math.round(x));
  };
  const pinTop = () => parseFloat(getComputedStyle(pin.current!).top);
  const room = () => track.current!.offsetHeight - pin.current!.offsetHeight;

  useGSAP(
    () => {
      gsap.matchMedia().add(pinned, () => {
        row.current!.scrollLeft = 0;
        ScrollTrigger.create({
          trigger: track.current,
          start: () => `top ${pinTop()}px`,
          end: () => `+=${room()}`,
          onUpdate: ({ progress }) => show(settle(progress * last)),
          onRefresh: ({ progress }) => show(settle(progress * last)),
        });
        return () => show(0);
      });
    },
    { scope: root },
  );

  /** Distance between two screens in the swipeable row. */
  const stride = () => (row.current!.children[1] as HTMLElement).offsetLeft - (row.current!.children[0] as HTMLElement).offsetLeft;

  const goTo = (i: number) => {
    if (matchMedia(pinned).matches) {
      const top = track.current!.getBoundingClientRect().top + scrollY - pinTop();
      scrollTo({ top: top + (room() * i) / last, behavior: "smooth" });
    } else {
      row.current!.scrollTo({ left: stride() * i, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };

  const onSwipe = () => {
    if (!matchMedia(pinned).matches) show(Math.min(last, Math.max(0, row.current!.scrollLeft / stride())));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + c.views.length) % c.views.length;
    goTo(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section ref={root} id="sales-crm" className="section-y overflow-x-clip">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 data-reveal className="h-display lg:col-span-6">
            {c.headline}
          </h2>
          <p data-reveal className="intro text-balance text-muted lg:col-span-6 lg:pb-2">
            {c.body}
          </p>
        </div>

        <div ref={track} className="crm-track mt-8 md:mt-12 lg:mt-16">
          <div ref={pin} className="crm-pin">
            {/* Phones: the screen names. From md up: what each screen does for the team. */}
            <div data-reveal role="tablist" aria-label={c.headline} onKeyDown={onKeyDown} className="crm-tabs relative flex shrink-0 justify-between md:grid md:grid-cols-3">
              {c.views.map((v, i) => (
                <button
                  key={v.screen}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`crm-tab-${v.screen}`}
                  aria-selected={active === i}
                  aria-controls={`crm-view-${v.screen}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => goTo(i)}
                  className={`text-left transition-colors duration-200 max-md:h-11 max-md:rounded-full max-md:px-[clamp(0.3125rem,calc(6vw-0.86rem),0.875rem)] max-md:text-[clamp(0.8125rem,3.7vw,0.9375rem)] max-md:font-semibold md:flex md:flex-col md:border-t-2 md:border-line md:pt-4 ${
                    active === i ? "max-md:bg-primary max-md:text-on-primary" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="md:hidden">{v.tab}</span>
                  <span className="block text-xl font-semibold leading-tight tracking-[-0.025em] max-md:hidden lg:text-2xl">{v.title}</span>
                  <span className="crm-text mt-2 block text-[0.9375rem] text-muted max-md:hidden lg:text-base">{v.text}</span>
                </button>
              ))}
              <span aria-hidden="true" className="crm-line absolute top-0 h-0.5 bg-primary max-md:hidden" />
            </div>

            <div data-reveal className="mt-5 min-h-0 md:mt-8 md:flex-1">
              <div ref={row} onScroll={onSwipe} className="crm-row">
                {c.views.map((v, i) => {
                  const Mock = mocks[v.screen];
                  return (
                    <div key={v.screen} role="tabpanel" id={`crm-view-${v.screen}`} aria-labelledby={`crm-tab-${v.screen}`} aria-hidden={active !== i}>
                      <p className="mb-4 text-[1.375rem] font-semibold leading-tight tracking-[-0.03em] md:hidden">{v.title}</p>
                      <ProductFrame screen={screens[v.screen]} className="crm-frame">
                        <Mock />
                      </ProductFrame>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
