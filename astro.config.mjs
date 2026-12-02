// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL: the website's address once it has one, e.g. https://www.yourdomain.co.uk
// (used for the sitemap and for links shared on social media).
export default defineConfig({
  site: process.env.SITE_URL || "https://example.com",
  integrations: [sitemap()],
  build: { inlineStylesheets: "auto" },
});
