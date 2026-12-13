// Renders preview/template.html into preview/index.html, inlining Lucide icons.
import { readFileSync, writeFileSync } from "node:fs";

const icon = (name) =>
  readFileSync(`node_modules/lucide-static/icons/${name}.svg`, "utf8")
    .replace(/<!--.*?-->\s*/s, "")
    .replace("<svg", '<svg aria-hidden="true"')
    .replace(/\s*\n\s*/g, " ")
    .trim();

const logo = `<svg aria-hidden="true" width="20" height="26" viewBox="0 0 20 26"><rect x="1" y="1" width="18" height="10" rx="2" transform="skewY(30) translate(0 -1)" fill="var(--jb-color-accent)"/><rect x="1" y="12" width="18" height="10" rx="2" transform="skewY(-30) translate(0 11)" fill="var(--jb-color-accent)"/></svg>`;

const card = (index, title, meta) => `<article class="jb-product-card">
        <div class="jb-product-card__media">${icon("image")}<span class="jb-product-card__index jb-mono">${String(index).padStart(3, "0")}</span><span class="jb-product-card__link" aria-hidden="true">${icon("arrow-up-right")}</span></div>
        <p class="jb-product-card__meta jb-mono jb-truncate">${meta}</p>
        <h4 class="jb-product-card__title jb-truncate"><a href="#">${title}</a></h4>
      </article>`;

const html = readFileSync("preview/template.html", "utf8")
  .replace(/\{\{icon:([a-z-]+)\}\}/g, (_, n) => icon(n))
  .replace("{{logo}}", logo)
  .replace(/\{\{card:(\d+)\|([^|]+)\|([^}]+)\}\}/g, (_, i, t, m) => card(Number(i), t, m));

writeFileSync("preview/index.html", `<!-- Generated from preview/template.html by scripts/build-preview.mjs. -->\n${html}`);
console.log("preview: ok");
