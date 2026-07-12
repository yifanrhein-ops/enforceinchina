import { defineConfig } from "astro/config";
import tailwindcss from '@tailwindcss/vite';
import sitemap from "@astrojs/sitemap";
import cloudflare from '@astrojs/cloudflare';
// https://astro.build/config
export default defineConfig({
  output: 'static',

  vite: {
    plugins: [tailwindcss()],
  },

  site: 'https://enforceinchina.com',
  integrations: [ sitemap()],
  adapter: cloudflare()
});