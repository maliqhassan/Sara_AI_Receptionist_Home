import type { NextConfig } from "next";

// The site is exported as plain files (out/), so any static host can serve it - no Node server needed.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,            // /pricing -> pricing/index.html, which every static host understands
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
