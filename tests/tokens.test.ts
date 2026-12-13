import { describe, expect, it } from "vitest";
import { read, ruleBody, varValue } from "./helpers";

const css = () => read("dist/tokens.css");

describe("dist/tokens.css", () => {
  it("uses the blog accent #146EF5 in both themes", () => {
    expect(varValue(ruleBody(css(), ":root"), "jb-color-accent")).toBe("#146ef5");
    expect(varValue(ruleBody(css(), '[data-theme="light"]'), "jb-color-accent")).toBe("#146ef5");
  });

  it("defaults to the dark Toolbox background and has a light theme", () => {
    expect(varValue(ruleBody(css(), ":root"), "jb-color-bg")).toBe("#0f0f0f");
    expect(varValue(ruleBody(css(), '[data-theme="light"]'), "jb-color-bg")).toBe("#f2f2f2");
  });

  it("follows prefers-color-scheme when no theme attribute is set", () => {
    const media = ruleBody(css(), "@media (prefers-color-scheme: light)");
    expect(varValue(ruleBody(media, ":root:not([data-theme])"), "jb-color-bg")).toBe("#f2f2f2");
  });

  it("exposes radius, tracking and motion tokens from the spec", () => {
    const rootBody = ruleBody(css(), ":root");
    expect(varValue(rootBody, "jb-radius-lg")).toBe("16px");
    expect(varValue(rootBody, "jb-radius-pill")).toBe("999px");
    expect(varValue(rootBody, "jb-tracking-tight")).toBe("-0.03em");
    expect(varValue(rootBody, "jb-tracking-normal")).toBe("-0.01em");
    expect(varValue(rootBody, "jb-duration")).toBe("180ms");
  });

  it("uses the Figma field border #262626 (dark) for component borders", () => {
    expect(varValue(ruleBody(css(), ":root"), "jb-color-border")).toBe("#262626");
    expect(varValue(ruleBody(css(), '[data-theme="light"]'), "jb-color-border")).toBe("#e0e0e0");
  });

  it("has the 30px nav corner radius from Figma", () => {
    expect(varValue(ruleBody(css(), ":root"), "jb-radius-2xl")).toBe("30px");
  });
});
