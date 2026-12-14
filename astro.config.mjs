import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const show = process.env.PUBLIC_SHOW_HIDDEN_PAGES === "true"; // keep in step with src/config.ts
const hidden = /\/(about|achievements|cv|projects)\/?$/;

export default defineConfig({
  site: "https://www.gauravgiri.com.np", // matches public/CNAME
  integrations: [react(), mdx(), sitemap({ filter: (u) => show || !hidden.test(u) })],
  vite: { plugins: [tailwindcss()] },
});
