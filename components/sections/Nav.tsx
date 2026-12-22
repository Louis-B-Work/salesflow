"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Wordmark";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { buttonClass } from "@/components/ui";
import { nav } from "@/content/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-[84rem] rounded-[1.75rem] border transition-colors duration-300 ${
          scrolled || open ? "border-line bg-surface text-ink" : "border-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 pl-5 pr-1.5">
          <a href="#main" aria-label="SalesFlow, back to top">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-[0.9375rem] font-semibold lg:flex">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className="py-2 underline-offset-[6px] hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <a href={nav.cta.href} className={`${buttonClass()} !h-11 !px-5 !text-[0.9375rem] max-sm:hidden`}>
              {nav.cta.label}
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M4 4l12 12M16 4 4 16" : "M3 7h14M3 13h14"} />
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Main" className="flex flex-col gap-1 px-5 pb-5 pt-2 lg:hidden">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line py-3 text-xl font-semibold">
                {l.label}
              </a>
            ))}
            <a href={nav.cta.href} onClick={() => setOpen(false)} className={`${buttonClass()} mt-4`}>
              {nav.cta.label}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
