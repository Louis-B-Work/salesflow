import type { ReactNode } from "react";
import { Disc } from "@/components/Wordmark";

/** Chat message. `short` is the wording phones show instead. */
export function Bubble({ from, short, children }: { from: "buyer" | "dealer"; short?: string; children: ReactNode }) {
  return (
    <p
      className={`w-fit max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[0.875rem] leading-snug ${
        from === "dealer" ? "ml-auto rounded-br-md bg-primary text-on-primary" : "rounded-bl-md bg-surface-2 text-ink"
      }`}
    >
      {short ? (
        <>
          <span className="md:hidden">{short}</span>
          <span className="max-md:hidden">{children}</span>
        </>
      ) : (
        children
      )}
    </p>
  );
}

/** Who sent the message above. */
export function SentNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center justify-end gap-1.5 text-[0.75rem] font-semibold text-muted">
      <Disc className="h-2.5 w-2.5" />
      {children}
    </p>
  );
}

export function Booking({ icon = "calendar", children }: { icon?: "calendar" | "tick"; children: ReactNode }) {
  return (
    <p className="flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-2 text-[0.8125rem] font-semibold text-on-accent">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d={icon === "tick" ? "m2 7.5 3.5 3.5L12 3.5" : "M3.5 2.5h7a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2M1.5 6h11M4.5 1v2.5M9.5 1v2.5"} />
      </svg>
      {children}
    </p>
  );
}

export function Avatar({ initials, solid = false, small = false }: { initials: string; solid?: boolean; small?: boolean }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold ${small ? "h-8 w-8 text-[0.6875rem]" : "h-9 w-9 text-[0.75rem]"} ${solid ? "bg-primary text-on-primary" : "bg-surface-2 text-ink"}`}>
      {initials}
    </span>
  );
}
