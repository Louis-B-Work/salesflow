"use client";

import { useRef, useState } from "react";
import { StepScreen } from "@/components/StepScreen";
import { Disc } from "@/components/Wordmark";
import { howItWorks as c } from "@/content/site";

const last = c.steps.length - 1;

/**
 * The walkthrough as a plain list. On phones the steps sit side by side and
 * swipe sideways, with a line above that follows along. Scrolling down skips it.
 */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  /** Scroll position of each step. The last one stops at the end of the row. */
  const stops = () => {
    const el = list.current!;
    const items = [...el.children] as HTMLElement[];
    const end = el.scrollWidth - el.clientWidth;
    return items.map((li, i) => (i === last ? end : Math.min(end, li.offsetLeft - items[0].offsetLeft)));
  };

  const onScroll = () => {
    const at = stops();
    const x = list.current!.scrollLeft;
    let i = 0;
    while (i < last - 1 && x >= at[i + 1]) i++;
    const progress = i + Math.min(1, Math.max(0, (x - at[i]) / (at[i + 1] - at[i] || 1)));
    root.current!.style.setProperty("--p", String(progress / last));
    setActive(Math.round(progress));
  };

  const goTo = (i: number) =>
    list.current!.scrollTo({ left: stops()[i], behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div ref={root} className="mt-6 md:mt-12">
      <div className="journey-track mb-6">
        <p className="mb-2 text-[0.9375rem] font-semibold text-muted">{c.swipe}</p>
        <div className="relative -mx-3 flex h-11 items-center justify-between">
          <span className="absolute inset-x-[1.375rem] h-0.5 rounded bg-line" />
          <span className="absolute inset-x-[1.375rem] h-0.5 origin-left rounded bg-primary" style={{ transform: "scaleX(var(--p, 0))" }} />
          {c.steps.map((s, i) => (
            <button key={s.title} type="button" onClick={() => goTo(i)} aria-label={`Step ${i + 1}: ${s.title}`} aria-current={active === i ? "step" : undefined} className="relative grid h-11 w-11 place-items-center rounded-full">
              <span className={`h-3 w-3 rounded-full border-2 transition-colors duration-200 ${i <= active ? "border-primary bg-primary" : "border-muted bg-surface-2"}`} />
            </button>
          ))}
          <span className="pointer-events-none absolute inset-x-[1.375rem]">
            <Disc className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2" style={{ left: "calc(var(--p, 0) * 100%)" }} />
          </span>
        </div>
      </div>

      <ol ref={list} onScroll={onScroll} className="journey md:space-y-16">
        {c.steps.map((step) => (
          <li key={step.title} data-reveal className="items-center md:grid md:grid-cols-2 md:gap-10">
            <div>
              <p className="flex items-center gap-2 text-[0.9375rem] font-semibold max-md:hidden">
                <Disc className="h-4 w-4" />
                {step.agent}
              </p>
              <h3 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] md:mt-3 md:text-[1.75rem]">{step.title}</h3>
              {/* On phones the chat below tells it */}
              <p className="mt-2 text-muted max-md:hidden">{step.text}</p>
            </div>
            <StepScreen step={step} className="max-md:h-full max-md:shadow-none" />
          </li>
        ))}
      </ol>
    </div>
  );
}
