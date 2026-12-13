import { describe, expect, it } from "vitest";
import { read } from "./helpers";

type Theme = Record<string, string>;
const tokens = (): { dark: Theme; light: Theme } => JSON.parse(read("dist/tokens.json"));

function luminance(hex: string): number {
  const n = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const surfaces = ["color-bg", "color-surface", "color-surface-2"];
const texts = ["color-text", "color-text-muted", "color-text-subtle", "color-accent-text"];

describe.each(["dark", "light"] as const)("WCAG 2.2 AA contrast, %s theme", (name) => {
  it.each(texts.flatMap((t) => surfaces.map((s) => [t, s])))("%s on %s ≥ 4.5", (fg, bg) => {
    const t = tokens()[name];
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["color-accent", "color-accent-hover"])("on-accent on %s ≥ 4.5", (bg) => {
    const t = tokens()[name];
    expect(contrast(t["color-on-accent"], t[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(
    ["color-border-strong", "color-focus"].flatMap((f) => ["color-bg", "color-surface"].map((s) => [f, s])),
  )("%s on %s ≥ 3 (non-text contrast)", (fg, bg) => {
    const t = tokens()[name];
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(3);
  });
});

/** Composites an rgba() glass fill over an opaque backdrop and returns hex. */
function over(rgba: string, backdrop: string): string {
  const m = rgba.match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
  if (!m) throw new Error(`not rgba: ${rgba}`);
  const a = Number(m[4]);
  const b = backdrop.replace("#", "");
  return "#" + [1, 2, 3].map((i, k) => {
    const v = Math.round(Number(m[i]) * a + parseInt(b.slice(k * 2, k * 2 + 2), 16) * (1 - a));
    return v.toString(16).padStart(2, "0");
  }).join("");
}

// The nav sits at the top of the page and is not sticky, so only the page
// background and the accent logo mark are ever behind the glass.
describe.each(["dark", "light"] as const)("glass keeps text readable over its designed backdrop, %s theme", (name) => {
  it.each(["color-bg", "color-accent"])("text on glass over %s ≥ 4.5", (backdrop) => {
    const t = tokens()[name];
    expect(contrast(t["color-text"], over(t["color-glass-fill"], t[backdrop]))).toBeGreaterThanOrEqual(4.5);
  });
});
