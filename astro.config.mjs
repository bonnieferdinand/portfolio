// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// Served by GitHub Pages on the custom domain bonnieferdinand.com, at the root.
export default defineConfig({
  site: "https://bonnieferdinand.com",
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
