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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`rounded-[2.25rem] border transition-colors duration-300 ${
          scrolled || open ? "border-line bg-surface text-ink" : "border-transparent"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-3 pl-5 pr-2 max-[24rem]:gap-1 max-[24rem]:pl-4 max-[24rem]:pr-1 lg:h-[4.5rem] lg:pl-7 lg:pr-3 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <a href="#main" aria-label="SalesFlow, back to top" className="justify-self-start py-2">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center whitespace-nowrap font-semibold lg:flex xl:gap-1 xl:text-[1.1875rem]">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className="rounded-full px-2.5 py-3 transition-colors duration-200 hover:bg-surface-2 xl:px-6">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 justify-self-end max-[24rem]:gap-0.5 xl:gap-3">
            <ThemeSwitcher />
            <a href={nav.cta.href} className={`${buttonClass()} max-sm:hidden xl:!px-8 xl:!text-[1.125rem]`}>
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
