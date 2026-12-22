import { Timeline } from "@/components/Timeline";
import { ButtonLink } from "@/components/ui";
import { hero, nav, problem as c } from "@/content/site";

const labelClass = "w-fit rounded-full px-5 py-2 text-[clamp(1.0625rem,1.1vw,1.375rem)] font-semibold";

/** Section title made of phrases that stay whole. The last one always starts a new line. */
function PhraseTitle({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  return (
    <h2 data-reveal className={`h-display ${className}`}>
      {phrases.slice(0, -1).map((phrase) => (
        <span key={phrase}>
          <span className="inline-block whitespace-nowrap">{phrase}</span>{" "}
        </span>
      ))}
      <span className="block">{phrases.at(-1)}</span>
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
        <p data-reveal className={`mb-9 mt-14 border border-line bg-surface lg:mb-5 lg:mt-20 ${labelClass}`}>{c.label}</p>
        <Timeline label={c.label} steps={c.steps} breakLabel={c.breakLabel} />
      </section>

      <section className="bg-deep text-on-deep">
        <div className="section-y wrap">
          <p data-reveal className={`bg-deep-accent text-deep ${labelClass}`}>{c.solved.label}</p>
          <PhraseTitle phrases={c.solved.headline} className="mt-6 lg:mt-8" />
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
