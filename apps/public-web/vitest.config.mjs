import { defineConfig, mergeConfig } from "vitest/config";
import sharedConfig from "@repo/config/vitest";

export default mergeConfig(
  sharedConfig,
  defineConfig({
    test: {
      name: "public-web",
    },
  }),
);
