import type { CSSProperties } from "react";

/** The accent disc: the "o" in flow, the logo mark and the agent status dot. */
export function Disc({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`disc ${className}`} style={style} />;
}

/** Full-bleed wordmark. Decorative: the page name is given in text elsewhere. */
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
          {letters("fl", 5)}
          <Disc className={animate ? "drop-in" : ""} />
          {letters("w", 8)}
        </span>
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-baseline text-[1.6rem] font-semibold leading-none tracking-[-0.045em]">
      salesfl
      <Disc className="mx-[0.05em] h-[0.53em] w-[0.53em]" />w
    </span>
  );
}
