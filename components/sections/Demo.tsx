import { DemoForm } from "@/components/DemoForm";
import { ButtonLink, Sentences, Tick } from "@/components/ui";
import { demo as c, nav } from "@/content/site";

export function Demo() {
  return (
    <section id="demo" className="wrap pb-[clamp(4rem,11vw,10rem)]">
      <div className="grid gap-8 rounded-[2rem] bg-surface-2 p-6 sm:p-10 md:gap-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        <div data-reveal>
          <h2 className="h-display">{c.headline}</h2>
          <p className="lede mt-6 max-w-[30rem] text-muted">
            <Sentences of={c.body} />
          </p>
          <ul className="mt-6 space-y-3 font-semibold md:mt-8">
            {c.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Tick className="shrink-0" />
                {p}
              </li>
            ))}
          </ul>
          {/* Phones: opens the form as a card over the page (DemoDialog) */}
          <ButtonLink href={nav.cta.href} className="demo-open mt-8 w-full">
            {nav.cta.label}
          </ButtonLink>
        </div>

        <div data-reveal className="demo-inline rounded-3xl bg-surface p-6 sm:p-8">
          <DemoForm id="demo" className="gap-5" />
        </div>
      </div>
    </section>
  );
}
