// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// Served by GitHub Pages from the "portfolio" repo, so every URL lives under /portfolio.
export default defineConfig({
  site: "https://bonnieferdinand.github.io",
  base: "/portfolio",
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
