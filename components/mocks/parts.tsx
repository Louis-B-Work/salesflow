import type { ReactNode } from "react";
import { Disc } from "@/components/Wordmark";

/** Chat message. `short` is the wording phones show instead. */
export function Bubble({ from, short, children }: { from: "buyer" | "agent"; short?: string; children: ReactNode }) {
  return (
    <p
      className={`w-fit max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[0.875rem] leading-snug ${
        from === "agent" ? "ml-auto rounded-br-md bg-primary text-on-primary" : "rounded-bl-md bg-surface-2 text-ink"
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

export function AgentNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center justify-end gap-1.5 text-[0.75rem] font-semibold text-muted">
      <Disc className="h-2.5 w-2.5" />
      {children}
    </p>
  );
}

export function Booking({ children }: { children: ReactNode }) {
  return (
    <p className="flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-2 text-[0.8125rem] font-semibold text-on-accent">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <rect x="1.5" y="2.5" width="11" height="10" rx="2" />
        <path d="M1.5 6h11M4.5 1v2.5M9.5 1v2.5" />
      </svg>
      {children}
    </p>
  );
}

export function Avatar({ initials, solid = false }: { initials: string; solid?: boolean }) {
  return (
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.75rem] font-bold ${solid ? "bg-primary text-on-primary" : "bg-surface-2 text-ink"}`}>
      {initials}
    </span>
  );
}

// Phones leave these out to keep the card short.
const wideOnly = ["Source", "Channels"];

export const recordRows = [
  ["Source", "Website form"],
  ["Stage", "Qualified"],
  ["Test drive", "Thu 10:30"],
  ["Part-exchange", "Guide value on record"],
  ["Channels", "Form, chat, SMS"],
];

export function RecordRows() {
  return (
    <dl className="divide-y divide-line text-[0.875rem]">
      {recordRows.map(([k, v]) => (
        <div key={k} className={`flex justify-between gap-4 py-2.5 ${wideOnly.includes(k) ? "max-md:hidden" : ""}`}>
          <dt className="text-muted">{k}</dt>
          <dd className="text-right font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
