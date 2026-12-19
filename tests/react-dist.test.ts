import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { read, root } from "./helpers";

const files = () => readdirSync(`${root}/dist/react`).filter((f) => f.endsWith(".js"));
const isClient = (f: string) => /^\s*["']use client["']/.test(read(`dist/react/${f}`));

describe("dist/react server/client boundary", () => {
  it("marks only Beams and ThemeToggle as client modules", () => {
    expect(files().filter(isClient)).toEqual(["Beams.js", "ThemeToggle.js"]);
  });

  it("exports themeInitScript from a server-safe module", () => {
    const index = read("dist/react/index.js");
    const from = index.match(/themeInitScript[^;]*from\s+"\.\/([^"]+)"/)?.[1];
    expect(from).toBeDefined();
    expect(isClient(from!)).toBe(false);
  });
});
