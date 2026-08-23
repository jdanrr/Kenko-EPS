import eslint from "@eslint/js";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export const baseConfig = [eslint.configs.recommended, ...tseslint.configs.recommended];

export const prettierConfig = prettier;
