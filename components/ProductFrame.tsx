import type { ReactNode } from "react";
import type { Screen } from "@/content/site";

// Plain images do not get the subfolder added for them.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Window frame for product visuals. Shows the coded mock passed as children
 * until the screen has a `src`, then shows the screenshot instead. CRM screens
 * (`app`) draw their own top bar, so the frame leaves its title bar off.
 */
export function ProductFrame({ screen, children, className = "", aside }: { screen: Screen; children: ReactNode; className?: string; aside?: ReactNode }) {
  const img = "h-full w-full object-cover object-left-top";
  return (
    <div
      role="img"
      aria-label={screen.alt}
      className={`@container flex flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left text-ink shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] ${className}`}
    >
      {!screen.app && (
        <div className="flex h-11 shrink-0 items-center justify-between gap-4 border-b border-line px-4 text-[0.8125rem]">
          <span className="font-semibold">{screen.title}</span>
          <span className="text-muted">{aside}</span>
        </div>
      )}
      <div className="min-h-0 flex-1">
        {screen.src ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={base + screen.src} alt="" className={`shot-light ${img}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={base + (screen.darkSrc ?? screen.src)} alt="" className={`shot-dark ${img}`} />
          </>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
