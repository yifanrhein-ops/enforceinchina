import { defineConfig } from "astro/config";
import tailwindcss from '@tailwindcss/vite';
import sitemap from "@astrojs/sitemap";

const hiddenRoutePrefixes = [
  "/awwards-and-recognitions",
  "/careers",
  "/cases",
  "/free-consultation",
  "/newsletter",
  "/press-and-media",
  "/press-releases",
  "/system",
  "/testimonials",
];

// https://astro.build/config
export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://enforceinchina.com',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !hiddenRoutePrefixes.some(
          (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
        );
      },
    }),
  ]
});
