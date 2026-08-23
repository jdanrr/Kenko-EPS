// Tailwind v4 is a Vite plugin; no legacy tailwind.config file is needed.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
