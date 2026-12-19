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

  it("ships Inter as the secondary font without changing the body font", () => {
    expect(bundle()).toMatch(/@font-face\s*{[^}]*font-family:\s*Inter/);
    expect(bundle()).toMatch(/--jb-font-secondary: Inter/);
    expect(ruleBody(bundle(), ".jb-secondary")).toContain("font-family: var(--jb-font-secondary)");
    expect(ruleBody(bundle(), "body")).toContain("font-family: var(--jb-font-sans)");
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

describe("main site look", () => {
  it("keeps the always-dark night colours outside the light theme overrides", () => {
    const light = ruleBody(read("dist/tokens.css"), '[data-theme="light"]');
    expect(light).not.toContain("--jb-night-bg");
    expect(read("dist/tokens.css")).toContain("--jb-night-bg: #05070d");
  });

  it("does not let the beams keep playing for people who prefer less motion", () => {
    expect(read("dist/react/Beams.js")).toContain("prefers-reduced-motion");
  });
});

describe("CSS components", () => {
  const classes = [
    ".jb-nav", ".jb-nav__brand", ".jb-nav__links", ".jb-nav__actions",
    ".jb-button", ".jb-button--primary", ".jb-button--secondary", ".jb-button--ghost", ".jb-button--sm",
    ".jb-icon-button", ".jb-icon-button--glass",
    ".jb-input-group", ".jb-input-group__icon", ".jb-input-group__input", ".jb-input-group__action", ".jb-input-group__kbd",
    ".jb-chip", ".jb-chip__count", ".jb-chip-group",
    ".jb-product-card", ".jb-product-card__media", ".jb-product-card__index", ".jb-product-card__link",
    ".jb-product-card__meta", ".jb-product-card__title",
    ".jb-fab", ".jb-fab__badge",
    ".jb-page-title", ".jb-page-title__accent",
    ".jb-topbar", ".jb-topbar__brand", ".jb-topbar__links", ".jb-topbar__actions", ".jb-square", ".jb-square--text",
    ".jb-tags", ".jb-tag", ".jb-tag--status", ".jb-tag--type", ".jb-tag--tech", ".jb-tag--where",
    ".jb-beams", ".jb-beams__pause", ".jb-light-hero", ".jb-light-hero__content", ".jb-light-hero__title", ".jb-light-hero__lead",
    ".jb-light-footer", ".jb-light-footer__question", ".jb-light-footer__word", ".jb-light-footer__end",
  ];

  it.each(classes)("ships %s", (cls) => {
    expect(bundle()).toMatch(new RegExp(`\\${cls}[\\s,:{.\\[]`));
  });

  it("styles the selected chip through aria-pressed", () => {
    expect(bundle()).toContain('.jb-chip[aria-pressed="true"]');
  });

  it("has an opaque fallback where backdrop-filter is unsupported", () => {
    expect(bundle()).toContain("@supports not (backdrop-filter");
  });
});

describe("review fixes", () => {
  it("puts the card index on a surface pill so it stays readable over photos", () => {
    const body = ruleBody(bundle(), ".jb-product-card__index");
    expect(body).toContain("background: var(--jb-color-surface)");
  });

  it("clamps product titles to two lines instead of a single-line ellipsis", () => {
    const body = ruleBody(bundle(), ".jb-product-card__title");
    expect(body).toContain("-webkit-line-clamp: 2");
  });

  it("removes the card link outline only where :has() can draw the card focus ring", () => {
    expect(bundle()).toMatch(/@supports selector\(:has\(\*\)\)\s*{[^@]*\.jb-product-card__title a:focus-visible/);
  });
});

describe("nav attached to the top edge (Figma)", () => {
  it("has square top corners and rounded bottom corners", () => {
    const body = ruleBody(bundle(), ".jb-nav");
    expect(body).toContain("border-radius: 0 0 var(--jb-radius-2xl) var(--jb-radius-2xl)");
    expect(body).toContain("border-top: 0");
  });

  it("uses the Figma border colour on fields, chips, buttons and the fab", () => {
    for (const sel of [".jb-nav", ".jb-input-group", ".jb-chip", ".jb-button", ".jb-fab"]) {
      expect(ruleBody(bundle(), sel), sel).toMatch(/border(-bottom|-inline|-left|-right)?(-color)?: [^;]*var\(--jb-color-border\)/);
    }
  });
});
