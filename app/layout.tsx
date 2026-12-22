import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import { defaultMode, defaultTheme, themeScript } from "@/content/themes";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist", display: "swap" });

export const metadata: Metadata = {
  // No title or description yet, so shared links show no preview text. PageMotion
  // names the browser tab. Before launch, add both back from `meta` in content/site.ts.
  // Hidden from search engines while the brand is being explored. Remove before launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={urbanist.variable}
      data-theme={defaultTheme}
      data-mode={defaultMode}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
