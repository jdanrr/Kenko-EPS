import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    passWithNoTests: true,
    include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,jsx,tsx}"],
  },
});
