import type { CSSProperties } from "react";
import { CountUp } from "@/components/CountUp";
import { DotField } from "@/components/DotField";
import { ButtonLink } from "@/components/ui";
import { nav, proof as c } from "@/content/site";

export function Proof() {
  return (
    <section id="proof" className="relative overflow-hidden bg-deep text-on-deep">
      <DotField dot="--deep-line" base="--deep-line" className="[mask-image:linear-gradient(to_bottom,transparent_38%,black_70%)]" />
      <div className="section-y wrap relative">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 data-reveal className="h-display lg:col-span-7">
            {c.headline}
          </h2>
          <div data-reveal className="lg:col-span-5">
            <p className="lede text-balance text-on-deep-muted">{c.body}</p>
            <ButtonLink href={nav.cta.href} variant="onDeep" className="mt-6">
              {nav.cta.label}
            </ButtonLink>
          </div>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-16 md:grid-cols-[1.7fr_1fr_1fr] md:gap-10 lg:mt-28 lg:gap-14">
          {c.stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ "--i": i } as CSSProperties} className="flex flex-col-reverse justify-end max-md:first:col-span-2">
              <dt className="mt-3 max-w-[17rem] text-on-deep-muted">{s.label}</dt>
              <dd className="text-[clamp(3.75rem,8.4vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-deep-accent">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
