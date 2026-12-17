// Copies the latin + latin-ext subsets (Polish characters) and OFL licenses into fonts/.
import { copyFileSync, mkdirSync } from "node:fs";

const files = [
  ["@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", "space-grotesk-latin-wght-normal.woff2"],
  ["@fontsource-variable/space-grotesk/files/space-grotesk-latin-ext-wght-normal.woff2", "space-grotesk-latin-ext-wght-normal.woff2"],
  ["@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", "inter-latin-wght-normal.woff2"],
  ["@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", "inter-latin-ext-wght-normal.woff2"],
  ["@fontsource/space-mono/files/space-mono-latin-400-normal.woff2", "space-mono-latin-400-normal.woff2"],
  ["@fontsource/space-mono/files/space-mono-latin-ext-400-normal.woff2", "space-mono-latin-ext-400-normal.woff2"],
  ["@fontsource-variable/space-grotesk/LICENSE", "LICENSE-space-grotesk.txt"],
  ["@fontsource-variable/inter/LICENSE", "LICENSE-inter.txt"],
  ["@fontsource/space-mono/LICENSE", "LICENSE-space-mono.txt"],
];

mkdirSync("fonts", { recursive: true });
for (const [from, to] of files) copyFileSync(`node_modules/${from}`, `fonts/${to}`);
console.log(`fonts: ${files.length} files`);
