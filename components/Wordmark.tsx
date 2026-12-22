import type { CSSProperties } from "react";

/** Accent disc: marks agent activity and progress. */
export function Disc({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`disc ${className}`} style={style} />;
}

/**
 * Full-bleed wordmark. Runs slightly off the left, right and bottom edges, so
 * its parent must clip overflow. Decorative: the name is given in text elsewhere.
 */
export function Wordmark({ animate = false, className = "" }: { animate?: boolean; className?: string }) {
  return (
    <div className={`wordmark-box ${className}`} aria-hidden="true">
      <div className="wordmark">
        {[..."salesflow"].map((letter, i) => (
          <span key={i} className={animate ? "wave" : undefined} style={{ "--i": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <span className="block pb-[0.12em] text-[1.75rem] font-semibold leading-none tracking-[-0.045em] max-[23rem]:text-[1.5rem] xl:text-[2rem]">salesflow</span>
  );
}
