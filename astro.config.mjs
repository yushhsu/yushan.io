// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.yushan.io",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
