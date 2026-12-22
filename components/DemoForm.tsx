"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui";
import { Disc } from "@/components/Wordmark";
import { demo as c } from "@/content/site";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", missing: "Enter your name" },
  { name: "email", label: "Work email", type: "email", autoComplete: "email", missing: "Enter your work email" },
  { name: "dealership", label: "Dealership", type: "text", autoComplete: "organization", missing: "Enter your dealership's name" },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", missing: "" },
];

/** Demo request form with its checks and success message. `id` keeps field ids unique, as the page holds two. */
export function DemoForm({ id, className = "", onSent }: { id: string; className?: string; onSent?: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) done.current?.focus({ preventScroll: true });
  }, [sent]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const value = String(data.get(f.name) ?? "").trim();
      if (!value && f.missing) next[f.name] = f.missing;
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[f.name] = "Enter an email like name@dealership.co.uk";
    }
    setErrors(next);
    const first = fields.find((f) => next[f.name]);
    if (first) form.querySelector<HTMLInputElement>(`[name=${first.name}]`)?.focus();
    // Connect the real destination here (inbox, CRM or calendar).
    else {
      setSent(true);
      onSent?.();
    }
  };

  if (sent)
    return (
      <div ref={done} tabIndex={-1} role="status" className="flex min-h-[24rem] flex-col items-center justify-center text-center outline-none">
        <Disc className="disc-ball drop-in h-16 w-16" />
        <p className="mt-6 text-3xl font-semibold tracking-[-0.03em]">{c.success}</p>
        <p className="mt-2 max-w-[22rem] text-muted">{c.previewNote}</p>
      </div>
    );

  return (
    <form noValidate onSubmit={onSubmit} className={`grid content-start ${className}`}>
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={`${id}-${f.name}`} className="text-[0.9375rem] font-semibold">
            {f.label}
          </label>
          <input
            id={`${id}-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            aria-required={Boolean(f.missing)}
            aria-invalid={Boolean(errors[f.name])}
            aria-describedby={errors[f.name] ? `${id}-${f.name}-error` : undefined}
            className={`mt-1.5 h-12 w-full rounded-xl border bg-bg px-4 text-base text-ink ${errors[f.name] ? "border-danger" : "border-muted/60"}`}
          />
          {errors[f.name] && (
            <p id={`${id}-${f.name}-error`} className="mt-1.5 text-[0.875rem] font-semibold text-danger">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className={`${buttonClass()} mt-1 w-full`}>
        {c.submit}
      </button>
      <p className="text-center text-[0.875rem] text-muted">{c.privacy}</p>
    </form>
  );
}
