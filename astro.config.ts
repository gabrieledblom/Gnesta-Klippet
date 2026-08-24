// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import { siteConfig } from "./src/config/site.config";

/**
 * Byggkonfiguration.
 *
 * Allt som rör salongen ligger i src/config/site.config.ts. Den här filen
 * behöver du normalt aldrig röra.
 *
 * Sajten byggs som statiska sidor. Enda undantaget är API-rutten som
 * skickar SMS-bekräftelsen – den stänger av förhandsgenereringen själv
 * med `export const prerender = false`.
 */
export default defineConfig({
  site: siteConfig.url,
  output: "static",
  adapter: vercel({ maxDuration: 15 }),

  integrations: [sitemap()],

  image: {
    responsiveStyles: true,
    layout: "constrained",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
