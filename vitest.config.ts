import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      { test: { name: "build", include: ["tests/**/*.test.ts"], environment: "node" } },
      {
        esbuild: { jsx: "automatic" },
        test: {
          name: "react",
          include: ["src/react/**/*.test.tsx"],
          environment: "jsdom",
          setupFiles: ["src/react/__tests__/setup.ts"],
        },
      },
    ],
  },
});
