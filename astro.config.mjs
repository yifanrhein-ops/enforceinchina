import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const hiddenRoutePrefixes = [
  "/awwards-and-recognitions",
  "/careers",
  "/enforcement/case-notes",
  "/faq",
  "/free-consultation",
  "/insights/tags",
  "/newsletter",
  "/press-and-media",
  "/press-releases",
  "/system",
  "/testimonials",
];

const buildLastMod = "2026-11-29T00:00:00.000Z";

// https://astro.build/config
export default defineConfig({
  output: "static",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
  site: "https://enforceinchina.com",
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !hiddenRoutePrefixes.some(
          (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
        );
      },
      serialize: (item) => ({
        ...item,
        lastmod: buildLastMod,
      }),
    }),
  ],
});
