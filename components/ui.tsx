import type { ReactNode } from "react";
import { nav } from "@/content/site";

const styles = {
  primary: "bg-primary text-on-primary hover:opacity-90",
  quiet: "border border-line bg-surface text-ink hover:bg-surface-2",
  onDeep: "bg-deep-accent text-deep hover:opacity-90",
  quietOnDeep: "border border-deep-line text-on-deep hover:bg-deep-line",
  onAccent: "bg-on-accent text-accent hover:opacity-90",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-base font-semibold transition duration-200 active:scale-[0.98] ${styles[variant]}`;

export function ButtonLink({ href, variant, className = "", children }: { href: string; variant?: keyof typeof styles; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </a>
  );
}

/** Section title made of phrases that stay whole. The last one always starts a new line. */
export function PhraseTitle({ phrases, endClass = "" }: { phrases: string[]; endClass?: string }) {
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

/** Paragraph sentences. Phones show only the one at index `phone`, to keep the page short. */
export function Sentences({ of, phone = 0 }: { of: string[]; phone?: number }) {
  return of.map((s, i) => (
    <span key={s} className={i === phone ? undefined : "max-md:hidden"}>
      {i > 0 && " "}
      {s}
    </span>
  ));
}

/** Closing line of a section with a demo button beside it. */
export function CtaRow({ text }: { text: string }) {
  return (
    <div data-reveal className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between lg:pt-10">
      <p className="text-balance text-[clamp(1.5rem,2vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em]">{text}</p>
      <div className="shrink-0">
        <ButtonLink href={nav.cta.href}>{nav.cta.label}</ButtonLink>
      </div>
    </div>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m3 8.5 3.2 3.2L13 4.8" />
    </svg>
  );
}

export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}
