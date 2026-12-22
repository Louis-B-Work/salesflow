"use client";

import { useEffect, useRef, useState } from "react";
import { DemoForm } from "@/components/DemoForm";
import { demo as c } from "@/content/site";

/**
 * The demo form as a card over the page. On phones every link to #demo opens it.
 * On larger screens those links scroll to the form in the page instead.
 */
export function DemoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const sent = useRef(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || !matchMedia("(width < 48rem)").matches) return;
      if (!(e.target as Element).closest?.('a[href="#demo"]')) return;
      e.preventDefault();
      e.stopPropagation(); // keeps smooth scrolling from following the link
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onClose = () => {
    // A sent form starts fresh next time. A half-filled one keeps its answers.
    if (sent.current) setRound((n) => n + 1);
    sent.current = false;
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      aria-labelledby="demo-dialog-title"
      data-lenis-prevent
      className="demo-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[28rem] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-surface text-ink"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="demo-dialog-title" className="pt-1.5 text-[1.75rem] font-semibold leading-tight tracking-[-0.035em]">
            {c.headline}
          </h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-2">
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <DemoForm key={round} id="demo-dialog" className="mt-5 gap-4" onSent={() => (sent.current = true)} />
      </div>
    </dialog>
  );
}
