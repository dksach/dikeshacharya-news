import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://dikeshacharya.com.np",
  integrations: [sitemap()],
  output: "static"
});
