import type { CSSProperties } from "react";
import { Cross, Tick } from "@/components/ui";

type Step = { time: string; title: string; text: string };

/** Text above the line. Shared so the labels match in size and sit level with each other. */
export const timelineLabel = "text-[clamp(1.5rem,2vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em]";

const BREAK = 1; // index of the step where the broken flow stops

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

function Node({ step, broken }: { step: number; broken: boolean }) {
  const base = "h-8 w-8 shrink-0 rounded-full";
  if (!broken)
    return (
      <span className={`${base} grid place-items-center bg-deep-accent text-deep`}>
        <Tick />
      </span>
    );
  if (step < BREAK) return <span className={`${base} bg-primary`} />;
  if (step === BREAK)
    return (
      <span className={`${base} grid place-items-center bg-danger text-bg`}>
        <Cross />
      </span>
    );
  return <span className={`${base} border-2 border-dashed border-danger`} />;
}

/**
 * Four steps joined by a line: across the page on large screens, down the side on small ones.
 * With `breakLabel` the line breaks at the second step and runs out. Without it the line never
 * stops, and the colours are the ones for a deep background.
 */
export function Timeline({ label, steps, breakLabel }: { label: string; steps: Step[]; breakLabel?: string }) {
  const broken = breakLabel !== undefined;
  const last = steps.length - 1;
  const muted = broken ? "text-muted" : "text-on-deep-muted";

  const sideLine = (i: number) => {
    if (!broken) return "top-8 bottom-0 w-0.5 bg-deep-accent";
    return `top-10 bottom-2 ${i < BREAK ? "w-0.5 bg-primary" : "border-l-2 border-dotted border-danger"}`;
  };

  return (
    <ol aria-label={label} className="lg:grid lg:grid-cols-4">
      {steps.map((s, i) => (
        <li
          key={s.title}
          data-reveal
          style={{ "--i": i * 3 } as CSSProperties}
          className={`relative grid grid-cols-[2rem_1fr] gap-x-5 lg:block ${i < last ? "pb-8 md:pb-12 lg:pb-0" : ""}`}
        >
          {i < last && <span aria-hidden="true" className={`absolute left-[0.9375rem] lg:hidden ${sideLine(i)}`} />}
          <div aria-hidden="true" className="flex items-start lg:items-center">
            <Node step={i} broken={broken} />
            <span className="hidden flex-1 lg:flex">
              {!broken && <span className="flow-line h-0.5 flex-1 bg-deep-accent" />}
              {broken && i < BREAK && <span className="flow-line mx-3 h-0.5 flex-1 bg-primary" />}
              {broken && i === BREAK && <FadingFlow from={9} to={5} />}
              {broken && i > BREAK && i < last && <FadingFlow from={5} to={1.5} />}
            </span>
          </div>
          <div className="lg:mt-7 lg:pr-10">
            {broken && i === BREAK && (
              <p className={`mb-3 whitespace-nowrap text-danger lg:absolute lg:bottom-[calc(100%+1.5rem)] lg:left-0 lg:mb-0 ${timelineLabel}`}>
                {breakLabel}
              </p>
            )}
            <p className={`text-[clamp(1rem,0.95vw,1.25rem)] font-semibold ${muted}`}>{s.time}</p>
            <h3 className={`mt-1 text-[clamp(1.5rem,1.7vw,2.15rem)] font-semibold leading-tight tracking-[-0.03em] ${broken && i === BREAK ? "text-danger" : ""}`}>
              {s.title}
            </h3>
            {/* On phones the walkthrough further down already tells the unbroken version in full */}
            <p className={`mt-2 max-w-[24em] text-[clamp(1.0625rem,1vw,1.3125rem)] ${muted} ${broken ? "" : "max-md:hidden"}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
