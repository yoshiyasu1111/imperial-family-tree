import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: 'https://yoshiyasu1111.github.io',
  base: '/imperial-family-tree',
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
