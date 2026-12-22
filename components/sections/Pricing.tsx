import type { CSSProperties } from "react";
import { pricing as c } from "@/content/site";

export function Pricing() {
  return (
    <section id="pricing" className="section-y wrap grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h2 data-reveal className="h-display">
          {c.headline}
        </h2>
        <p data-reveal className="lede mt-6 max-w-[32rem] text-muted">
          {c.body}
        </p>
      </div>
      <ul className="lg:col-span-5 lg:col-start-8">
        {c.points.map((p, i) => (
          <li key={p.title} data-reveal style={{ "--i": i } as CSSProperties} className="border-t border-line py-7 first:border-t-0 first:pt-2">
            <h3 className="text-2xl font-semibold tracking-[-0.025em]">{p.title}</h3>
            <p className="mt-1.5 text-muted">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
