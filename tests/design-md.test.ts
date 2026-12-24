import { describe, expect, it } from "vitest";
import { read, ruleBody, varValue } from "./helpers";

const [, front, body] = read("DESIGN.md").replaceAll("\r\n", "\n").split(/^---$/m);
const tokens = ruleBody(read("dist/tokens.css"), ":root");
/** Value of `key` inside a two-space indented block of the front matter, e.g. "colors.night" + "glow". */
function value(path: string, key: string): string | undefined {
  let lines = front.split("\n"), indent = "";
  for (const part of path.split(".")) {
    const from = lines.indexOf(`${indent}${part}:`);
    if (from === -1) throw new Error(`No block ${path}`);
    indent += "  ";
    const end = lines.findIndex((line, i) => i > from && !line.startsWith(indent));
    lines = lines.slice(from + 1, end === -1 ? undefined : end);
  }
  const line = lines.find((l) => l.startsWith(`${indent}${key}: `));
  return line?.slice(line.indexOf(":") + 1).trim().replaceAll('"', "").toLowerCase();
}

// DESIGN.md is read by people and AI tools, so a stale value there spreads to every new project.
describe("DESIGN.md", () => {
  it.each([
    ["colors", "primary", "jb-color-accent"], ["colors", "primary-hover", "jb-color-accent-hover"],
    ["colors", "primary-text", "jb-color-accent-text"], ["colors", "on-primary", "jb-color-on-accent"],
    ["colors", "background", "jb-color-bg"], ["colors", "surface", "jb-color-surface"],
    ["colors", "surface-raised", "jb-color-surface-2"], ["colors", "border", "jb-color-border"],
    ["colors", "border-strong", "jb-color-border-strong"], ["colors", "text", "jb-color-text"],
    ["colors", "text-muted", "jb-color-text-muted"], ["colors", "text-subtle", "jb-color-text-subtle"],
    ["colors.night", "background", "jb-night-bg"], ["colors.night", "glow", "jb-night-glow"],
    ["colors.night", "text", "jb-night-text"], ["colors.night", "text-soft", "jb-night-text-soft"],
    ["colors.night", "text-muted", "jb-night-text-muted"], ["colors.night", "bright", "jb-night-bright"],
    ...["status", "type", "tech", "where"].flatMap((tone) => [
      ["colors.night", `tag-${tone}`, `jb-night-tag-${tone}-bg`], ["colors.night", `on-tag-${tone}`, `jb-night-tag-${tone}-text`],
    ]),
    ["rounded", "square", "jb-radius-square"],
    ["spacing", "xs", "jb-space-1"], ["spacing", "sm", "jb-space-2"], ["spacing", "md", "jb-space-4"],
    ["spacing", "lg", "jb-space-6"], ["spacing", "xl", "jb-space-12"],
    ["motion.title-reveal", "timingFunction", "jb-ease-out"],
  ])("%s.%s matches --%s", (path, key, name) => {
    expect(varValue(tokens, name)).toBeDefined();
    expect(value(path, key)).toBe(varValue(tokens, name));
  });

  it("has the sections of the DESIGN.md format in order", () => {
    expect([...body.matchAll(/^## (.+)$/gm)].map((m) => m[1])).toEqual([
      "Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion",
      "Voice & Content Strategy", "Components", "Do's and Don'ts",
    ]);
  });
});
