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
  const letters = (word: string, from: number) =>
    [...word].map((l, i) => (
      <span
        key={i}
        className={`inline-block ${animate ? "wave" : ""}`}
        style={{ "--i": from + i } as CSSProperties}
      >
        {l}
      </span>
    ));

  return (
    <div className={`wordmark-box wordmark-stack ${className}`} aria-hidden="true">
      <div className="wordmark">
        <span>{letters("sales", 0)}</span>
        <span>
          {letters("flow", 5)}
        </span>
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <span className="block pb-[0.12em] text-[1.75rem] font-semibold leading-none tracking-[-0.045em] xl:text-[2rem]">salesflow</span>
  );
}
