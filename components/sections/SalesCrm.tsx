"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { mocks } from "@/components/mocks";
import { ProductFrame } from "@/components/ProductFrame";
import { salesCrm as c, screens } from "@/content/site";

/** How the CRM itself helps the team sell: four screens to flick between. */
export function SalesCrm() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + c.views.length) % c.views.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="sales-crm" className="section-y wrap">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <h2 data-reveal className="h-display lg:col-span-6">
          {c.headline}
        </h2>
        <p data-reveal className="intro text-muted lg:col-span-6 lg:pb-2">
          {c.body}
        </p>
      </div>

      <div data-reveal className="mt-8 md:mt-12 lg:mt-16">
        {/* Phones: the screen names. From md up: what each screen does for the team. */}
        <div role="tablist" aria-label={c.headline} onKeyDown={onKeyDown} className="flex justify-between md:grid md:grid-cols-4 md:gap-6 lg:gap-10">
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
              onClick={() => setActive(i)}
              className={`text-left transition-colors duration-200 max-md:h-11 max-md:rounded-full max-md:px-[clamp(0.3125rem,calc(6vw-0.86rem),0.875rem)] max-md:text-[clamp(0.8125rem,3.7vw,0.9375rem)] max-md:font-semibold md:border-t-2 md:pt-4 ${
                active === i ? "border-primary max-md:bg-primary max-md:text-on-primary" : "border-line text-muted hover:text-ink"
              }`}
            >
              <span className="md:hidden">{v.tab}</span>
              <span className="block text-xl font-semibold leading-tight tracking-[-0.025em] max-md:hidden lg:text-2xl">{v.title}</span>
              <span className="mt-2 block text-[0.9375rem] text-muted max-md:hidden lg:text-base">{v.text}</span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid md:mt-8 lg:mt-10">
          {c.views.map((v, i) => {
            const Mock = mocks[v.screen];
            return (
              <div
                key={v.screen}
                role="tabpanel"
                id={`crm-view-${v.screen}`}
                aria-labelledby={`crm-tab-${v.screen}`}
                className={`min-w-0 [grid-area:1/1] transition-[opacity,visibility] duration-300 ${active === i ? "" : "invisible opacity-0"}`}
              >
                <p className="mb-4 text-[1.375rem] font-semibold leading-tight tracking-[-0.03em] md:hidden">{v.title}</p>
                <ProductFrame screen={screens[v.screen]} className="h-[25rem] md:h-[36rem] lg:h-[38rem]">
                  <Mock />
                </ProductFrame>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
