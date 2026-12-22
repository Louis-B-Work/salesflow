import { Timeline } from "@/components/Timeline";
import { ButtonLink } from "@/components/ui";
import { hero, nav, problem as c } from "@/content/site";

/** Section title made of phrases that stay whole. The last one always starts a new line. */
function PhraseTitle({ phrases, endClass = "" }: { phrases: string[]; endClass?: string }) {
  return (
    <h2 data-reveal className="h-display">
      {phrases.slice(0, -1).map((phrase) => (
        <span key={phrase}>
          <span className="inline-block whitespace-nowrap">{phrase}</span>{" "}
        </span>
      ))}
      <span className={`block ${endClass}`}>{phrases.at(-1)}</span>
    </h2>
  );
}

/** The same Sunday night twice: the flow breaks without SalesFlow, then holds with it. */
export function Problem() {
  return (
    <>
      <section className="section-y wrap">
        <PhraseTitle phrases={c.headline} />
        <p data-reveal className="lede mt-6 max-w-[42em] text-muted lg:mt-8">
          {c.body}
        </p>
        <p data-reveal className="mb-8 mt-14 text-[clamp(1.5rem,2vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em] lg:mb-6 lg:mt-24">
          {c.label}
        </p>
        <Timeline label={c.label} steps={c.steps} breakLabel={c.breakLabel} />
      </section>

      <section className="bg-deep text-on-deep">
        <div className="section-y wrap">
          <PhraseTitle phrases={c.solved.headline} endClass="text-deep-accent" />
          <div className="mt-14 lg:mt-20">
            <Timeline label={c.solved.label} steps={c.solved.steps} />
          </div>
          <div data-reveal className="mt-14 flex flex-wrap gap-3 lg:mt-20">
            <ButtonLink href={nav.cta.href} variant="onDeep">
              {nav.cta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="quietOnDeep">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
