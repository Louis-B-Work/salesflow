"use client";

import { useSyncExternalStore } from "react";
import { defaultMode, defaultTheme, themes, type Mode, type ThemeId } from "@/content/themes";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
  return () => mo.disconnect();
}

/** Keeps the address in step with what is on screen, so it can be shared. */
function syncUrl() {
  const url = new URL(location.href);
  url.searchParams.set("theme", root().dataset.theme ?? defaultTheme);
  url.searchParams.set("mode", root().dataset.mode ?? defaultMode);
  history.replaceState(history.state, "", url);
}

function set(key: "theme" | "mode", value: string) {
  const apply = () => void (root().dataset[key] = value);
  // Crossfade the whole page where the browser supports it.
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => {
      apply();
      syncUrl();
    });
  } else {
    apply();
    syncUrl();
  }
  try {
    localStorage.setItem(`sf-${key}`, value);
  } catch {
    // Storage can be blocked. The look still changes for this visit.
  }
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, () => root().dataset.theme as ThemeId, () => defaultTheme);
  const mode = useSyncExternalStore(subscribe, () => root().dataset.mode as Mode, () => defaultMode);

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-1" role="group" aria-label="Site colours">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-label={t.label}
          title={t.label}
          aria-pressed={theme === t.id}
          onClick={() => set("theme", t.id)}
          className={`grid h-8 w-8 max-[23rem]:w-6 sm:h-10 sm:w-10 place-items-center rounded-full transition-colors duration-200 ${theme === t.id ? "bg-surface-2" : ""}`}
        >
          <span
            className={`h-[1.125rem] w-[1.125rem] sm:h-5 sm:w-5 rounded-full border border-muted/50 transition-transform duration-200 ${theme === t.id ? "scale-110" : ""}`}
            style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }}
          />
        </button>
      ))}
      <span className="mx-1 h-4 w-px bg-line" />
      <button
        type="button"
        aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={mode === "dark" ? "Light mode" : "Dark mode"}
        onClick={() => set("mode", mode === "dark" ? "light" : "dark")}
        className="grid h-8 w-8 max-[23rem]:w-6 sm:h-10 sm:w-10 place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
