"use client";

import { useId, useState, type ReactNode } from "react";

/** Title that becomes a dropdown button on phones and stays a plain heading from md up. */
export function FoldTitle({ title, open, onToggle, controls }: { title: string; open: boolean; onToggle: () => void; controls: string }) {
  return (
    <>
      <span className="max-md:hidden">{title}</span>
      <button type="button" aria-expanded={open} aria-controls={controls} onClick={onToggle} className="flex min-h-11 w-full items-center justify-between gap-4 text-left md:hidden">
        {title}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </button>
    </>
  );
}

/** Detail that folds away under its title on phones. From md up it always shows. */
export function Fold({ title, as: Heading = "h3", className = "", defaultOpen = false, children }: { title: string; as?: "h3" | "h4"; className?: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <>
      <Heading className={className}>
        <FoldTitle title={title} open={open} onToggle={() => setOpen(!open)} controls={id} />
      </Heading>
      <div id={id} className={`fold ${open ? "open" : ""}`}>
        <div>{children}</div>
      </div>
    </>
  );
}
