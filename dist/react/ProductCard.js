import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { cx } from "./cx.js";
function ProductCard({
  index,
  title,
  meta,
  href,
  image,
  linkAs: Link = "a",
  headingLevel = 3,
  className,
  ...rest
}) {
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ jsxs("article", { className: cx("jb-product-card", className), ...rest, children: [
    /* @__PURE__ */ jsxs("div", { className: "jb-product-card__media", children: [
      image ?? /* @__PURE__ */ jsx(ImageIcon, { "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { className: "jb-product-card__index jb-mono", children: String(index).padStart(3, "0") }),
      /* @__PURE__ */ jsx("span", { className: "jb-product-card__link", "aria-hidden": "true", children: /* @__PURE__ */ jsx(ArrowUpRight, {}) })
    ] }),
    meta.length > 0 && /* @__PURE__ */ jsx("p", { className: "jb-product-card__meta jb-mono jb-truncate", children: meta.join(" \xB7 ") }),
    /* @__PURE__ */ jsx(Heading, { className: "jb-product-card__title jb-truncate", children: /* @__PURE__ */ jsx(Link, { href, children: title }) })
  ] });
}
export {
  ProductCard
};
