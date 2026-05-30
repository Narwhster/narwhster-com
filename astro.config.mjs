// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

import icon from "astro-icon";

export default defineConfig({
  site: "https://narwhster.com",
  integrations: [mdx(), sitemap(), icon()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Geom",
      cssVariable: "--font-geom",
      fallbacks: ["sans-serif"],
    },
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
});
