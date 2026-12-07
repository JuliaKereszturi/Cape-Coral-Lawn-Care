// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://capecorallawncare.com",
  trailingSlash: "always",
  image: {
    // lets <Image /> optimize WordPress media (blog photos)
    domains: ["wp.capecorallawncare.com"],
  },
  integrations: [
    react(),
    sitemap({
      // conversion page stays out of the sitemap (it's also noindex)
      filter: (page) => !page.includes("/thankyou/"),
    }),
  ],
});
