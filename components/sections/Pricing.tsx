import type { CSSProperties } from "react";
import { Fold } from "@/components/Fold";
import { Sentences } from "@/components/ui";
import { pricing as c } from "@/content/site";

export function Pricing() {
  return (
    <section id="pricing" className="section-y wrap grid gap-8 md:gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h2 data-reveal className="h-display">
          {c.headline}
        </h2>
        <p data-reveal className="lede mt-6 max-w-[32rem] text-muted">
          <Sentences of={c.body} phone={1} />
        </p>
      </div>
      <ul className="lg:col-span-5 lg:col-start-8">
        {c.points.map((p, i) => (
          <li key={p.title} data-reveal style={{ "--i": i } as CSSProperties} className="border-t border-line py-2 first:border-t-0 md:py-7 md:first:pt-2">
            <Fold title={p.title} className="text-xl font-semibold tracking-[-0.025em] md:text-2xl">
              <p className="mt-1.5 text-muted max-md:mt-0 max-md:pb-3">{p.text}</p>
            </Fold>
          </li>
        ))}
      </ul>
    </section>
  );
}
