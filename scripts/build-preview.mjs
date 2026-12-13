// Renders preview/template.html into preview/index.html, inlining Lucide icons.
import { readFileSync, writeFileSync } from "node:fs";

const icon = (name) =>
  readFileSync(`node_modules/lucide-static/icons/${name}.svg`, "utf8")
    .replace(/<!--.*?-->\s*/s, "")
    .replace("<svg", '<svg aria-hidden="true"')
    .replace(/\s*\n\s*/g, " ")
    .trim();

// Toolbox mark from Figma: two parallel bars (17.755 × 5.098) rotated 33.1465°, 10.03 apart.
const mark = (width, cls = "") => `<svg class="${cls}" aria-hidden="true" width="${width}" viewBox="-2.8 0 17.7 24.1" fill="var(--jb-color-accent)"><rect width="17.755" height="5.098" transform="rotate(33.1465)"/><rect x="0.292" y="10.028" width="17.755" height="5.098" transform="rotate(33.1465 0.292 10.028)"/></svg>`;

const card = (index, title, meta) => `<article class="jb-product-card">
        <div class="jb-product-card__media">${icon("image")}<span class="jb-product-card__index jb-mono">${String(index).padStart(3, "0")}</span><span class="jb-product-card__link" aria-hidden="true">${icon("arrow-up-right")}</span></div>
        <p class="jb-product-card__meta jb-mono">${meta}</p>
        <h4 class="jb-product-card__title"><a href="#">${title}</a></h4>
      </article>`;

const html = readFileSync("preview/template.html", "utf8")
  .replace(/\{\{icon:([a-z-]+)\}\}/g, (_, n) => icon(n))
  .replace("{{logo}}", mark(18, "pv-logo"))
  .replace("{{mark}}", mark(126, "pv-mark"))
  .replace(/\{\{card:(\d+)\|([^|]+)\|([^}]+)\}\}/g, (_, i, t, m) => card(Number(i), t, m));

writeFileSync("preview/index.html", `<!-- Generated from preview/template.html by scripts/build-preview.mjs. -->\n${html}`);
console.log("preview: ok");
