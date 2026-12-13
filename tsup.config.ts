import { defineConfig } from "tsup";

// Unbundled so each file keeps its own module and ThemeToggle keeps its "use client"
// directive; stateless components stay usable as React Server Components.
export default defineConfig({
  entry: ["src/react/*.ts", "src/react/*.tsx"],
  outDir: "dist/react",
  format: ["esm"],
  bundle: false,
  dts: false, // declarations come from tsc (tsconfig.build.json): tsup's dts needs the TS 5 JS API
  clean: false,
  target: "es2022",
  external: ["react", "react-dom", "lucide-react"],
});
