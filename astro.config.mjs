// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

import netlify from "@astrojs/netlify";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://fanaticosdelamusica.netlify.app",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), icon(), sitemap()],

  output: "server",
  adapter: netlify(),
});
