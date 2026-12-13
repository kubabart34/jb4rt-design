import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { read, root, ruleBody } from "./helpers";

const bundle = () => read("dist/jb4rt.css");

describe("dist/jb4rt.css", () => {
  it("declares Space Grotesk and Space Mono font faces", () => {
    expect(bundle()).toMatch(/@font-face\s*{[^}]*font-family:\s*"Space Grotesk"/);
    expect(bundle()).toMatch(/@font-face\s*{[^}]*font-family:\s*"Space Mono"/);
  });

  it("points every font url at a file shipped in fonts/", () => {
    const urls = [...bundle().matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url.startsWith("../fonts/"), url).toBe(true);
      expect(existsSync(resolve(root, "dist", url)), url).toBe(true);
    }
  });

  it("ships helper classes", () => {
    for (const cls of [".jb-truncate", ".jb-mono", ".jb-visually-hidden"]) expect(bundle()).toContain(cls);
  });

  it("sets body tracking from tokens", () => {
    expect(ruleBody(bundle(), "body")).toContain("letter-spacing: var(--jb-tracking-normal)");
  });

  it("disables motion when the user asks for reduced motion", () => {
    expect(bundle()).toContain("@media (prefers-reduced-motion: reduce)");
  });
});
