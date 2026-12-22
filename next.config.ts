import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to /out that any host can serve.
const nextConfig: NextConfig = {
  output: "export",
  // Set when the site is served from a subfolder, such as /salesflow on GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
