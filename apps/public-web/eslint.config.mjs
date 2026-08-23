import { globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import { baseConfig, prettierConfig } from "@repo/config/eslint";

export default [
  ...baseConfig,
  ...astro.configs["flat/recommended"],
  prettierConfig,
  globalIgnores(["dist/**", ".astro/**"]),
];
