import type { CSSProperties } from "react";
import { Fold } from "@/components/Fold";
import { PipelineMock } from "@/components/mocks";
import { ProductFrame } from "@/components/ProductFrame";
import { ButtonLink, Sentences, Tick } from "@/components/ui";
import { Disc } from "@/components/Wordmark";
import { nav, screens, whatYouGet as c } from "@/content/site";

/** Small picture of what each agent does, in the same order as the copy. */
const vignettes = [
  <div key="lead" className="flex w-full items-center gap-3">
    <span className="rounded-2xl rounded-bl-md bg-surface-2 px-4 py-2.5 text-sm">Is it still available?</span>
    <span className="h-px flex-1 bg-line" />
    <span className="flex items-center gap-2 text-sm font-semibold">
      <Disc className="h-4 w-4" />
      6 seconds
    </span>
  </div>,
  <div key="chat" className="flex w-full flex-wrap gap-2 text-sm font-semibold">
    {["Stock", "Finance", "Part-exchange"].map((t) => (
      <span key={t} className="rounded-full border border-line px-4 py-2">
        {t}
      </span>
    ))}
  </div>,
  <div key="follow" className="flex w-full items-center">
    {[0, 1, 2].map((n) => (
      <span key={n} className="flex flex-1 items-center">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2">
          <Tick />
        </span>
        <span className="h-px flex-1 bg-line" />
      </span>
    ))}
    <span className="rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-on-accent">Sam steps in</span>
  </div>,
];

export function WhatYouGet() {
  return (
    <section id="what-you-get" className="section-y wrap">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <h2 data-reveal className="h-display lg:col-span-6">
          {c.headline}
        </h2>
        <p data-reveal className="intro text-muted lg:col-span-6 lg:pb-2">
          <Sentences of={c.body} />
        </p>
      </div>

      <div className="mt-8 grid gap-3 md:mt-12 md:gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
        <article data-reveal className="grid gap-6 overflow-hidden md:gap-10 rounded-[1.75rem] bg-surface-2 p-6 sm:p-10 lg:col-span-3 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-[clamp(1.6rem,2.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">{c.crm.title}</h3>
            <p className="mt-2 text-muted">{c.crm.body}</p>
            <ul className="mt-5 divide-y md:mt-8 divide-line border-y border-line">
              {c.crm.points.map((p) => (
                <li key={p.title} className="py-1.5 md:py-4">
                  <Fold as="h4" title={p.title} className="text-lg font-semibold leading-snug">
                    <p className="text-muted max-md:pb-3">{p.text}</p>
                  </Fold>
                </li>
              ))}
            </ul>
          </div>
          <ProductFrame screen={screens.pipeline} aside="This week" className="h-[17rem] md:h-auto md:min-h-[22rem] md:self-stretch">
            <PipelineMock />
          </ProductFrame>
        </article>

        {c.agents.map((a, i) => (
          <article key={a.title} data-reveal style={{ "--i": i } as CSSProperties} className="flex flex-col rounded-[1.75rem] border border-line bg-surface px-6 py-3 md:p-8">
            <div aria-hidden="true" className="mb-8 flex min-h-16 items-center max-md:hidden">
              {vignettes[i]}
            </div>
            <Fold title={a.title} defaultOpen={i === 0} className="text-xl font-semibold leading-tight tracking-[-0.025em] md:text-2xl">
              <p className="mt-2 text-muted max-md:mt-0 max-md:pb-3">{a.text}</p>
            </Fold>
          </article>
        ))}

        <div data-reveal className="flex flex-col justify-between gap-5 rounded-[1.75rem] bg-accent p-6 text-on-accent sm:p-8 lg:col-span-3 lg:flex-row lg:items-center">
          <div>
            <p className="text-2xl font-semibold leading-tight tracking-[-0.025em]">{c.rule.title}</p>
            <p className="mt-1.5 text-[1.0625rem]">{c.rule.text}</p>
          </div>
          <ButtonLink href={nav.cta.href} variant="onAccent">
            {nav.cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
