import type { CSSProperties } from "react";
import { ButtonLink, CtaRow, Cross } from "@/components/ui";
import { hero, problem as c } from "@/content/site";

const BREAK = 1; // index of the step where the flow breaks
const last = c.steps.length - 1;

/** Dots that shrink from one size to another: the flow running out. */
function FadingFlow({ from, to }: { from: number; to: number }) {
  const count = 14;
  return (
    <span className="flex flex-1 items-center justify-between px-3">
      {Array.from({ length: count }, (_, i) => {
        const size = from + ((to - from) * i) / (count - 1);
        return <span key={i} className="flow-dot rounded-full bg-danger" style={{ width: size, height: size, "--d": i } as CSSProperties} />;
      })}
    </span>
  );
}

function Node({ step }: { step: number }) {
  if (step < BREAK) return <span className="h-8 w-8 shrink-0 rounded-full bg-primary" />;
  if (step === BREAK)
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-danger text-bg">
        <Cross />
      </span>
    );
  return <span className="h-8 w-8 shrink-0 rounded-full border-2 border-dashed border-danger" />;
}

export function Problem() {
  const [headEnd, ...headStart] = [...c.headline].reverse();

  return (
    <section className="section-y wrap">
      <h2 data-reveal className="text-[clamp(2.35rem,5.6vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
        {headStart.reverse().map((phrase) => (
          <span key={phrase}>
            <span className="inline-block whitespace-nowrap">{phrase}</span>{" "}
          </span>
        ))}
        <span className="block">{headEnd}</span>
      </h2>
      <p data-reveal className="lede mt-6 max-w-[42em] text-muted lg:mt-8">
        {c.body}
      </p>

      <ol className="mt-14 lg:mt-32 lg:grid lg:grid-cols-4">
        {c.steps.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            style={{ "--i": i * 3 } as CSSProperties}
            className={`relative grid grid-cols-[2rem_1fr] gap-x-5 lg:block ${i < last ? "pb-12 lg:pb-0" : ""}`}
          >
            {/* Down the side on small screens */}
            {i < last && (
              <span
                aria-hidden="true"
                className={`absolute bottom-2 left-[0.9375rem] top-10 lg:hidden ${i < BREAK ? "w-0.5 bg-primary" : "border-l-2 border-dotted border-danger"}`}
              />
            )}
            <div aria-hidden="true" className="flex items-start lg:items-center">
              <Node step={i} />
              {/* Across the page on large screens */}
              <span className="hidden flex-1 lg:flex">
                {i < BREAK && <span className="flow-line mx-3 h-0.5 flex-1 bg-primary" />}
                {i === BREAK && <FadingFlow from={9} to={5} />}
                {i > BREAK && i < last && <FadingFlow from={5} to={1.5} />}
              </span>
            </div>
            <div className="lg:mt-7 lg:pr-10">
              {i === BREAK && (
                <p className="mb-3 w-fit rounded-full bg-danger px-4 py-1.5 text-[0.9375rem] font-semibold text-bg lg:absolute lg:bottom-[calc(100%+1rem)] lg:left-0 lg:mb-0">
                  {c.breakLabel}
                </p>
              )}
              <p className="text-[clamp(1rem,0.95vw,1.25rem)] font-semibold text-muted">{s.time}</p>
              <h3 className={`mt-1 text-[clamp(1.5rem,1.7vw,2.15rem)] font-semibold leading-tight tracking-[-0.03em] ${i === BREAK ? "text-danger" : ""}`}>{s.title}</h3>
              <p className="mt-2 max-w-[24em] text-[clamp(1.0625rem,1vw,1.3125rem)] text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 lg:mt-24">
        <CtaRow text={c.cta}>
          <ButtonLink href={hero.secondary.href} variant="quiet">
            {hero.secondary.label}
          </ButtonLink>
        </CtaRow>
      </div>
    </section>
  );
}
