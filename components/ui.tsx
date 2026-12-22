import type { ReactNode } from "react";

const styles = {
  primary: "bg-primary text-on-primary hover:opacity-90",
  quiet: "border border-line bg-surface text-ink hover:bg-surface-2",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-base font-semibold transition duration-200 active:scale-[0.98] ${styles[variant]}`;

export function ButtonLink({ href, variant, children }: { href: string; variant?: keyof typeof styles; children: ReactNode }) {
  return (
    <a href={href} className={buttonClass(variant)}>
      {children}
    </a>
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
