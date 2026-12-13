import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const root = resolve(import.meta.dirname, "..");
export const read = (path: string) => readFileSync(resolve(root, path), "utf8");

/** Returns the body of the first rule whose selector text equals `selector` exactly. */
export function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`No rule for ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}" && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error(`Unclosed rule for ${selector}`);
}

export function varValue(body: string, name: string): string | undefined {
  const m = body.match(new RegExp(`--${name}:\\s*([^;]+);`));
  return m?.[1].trim().toLowerCase();
}
