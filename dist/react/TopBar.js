import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "./cx.js";
const TopBar = forwardRef(function TopBar2({ brand, links, linksLabel, actions, className, ...rest }, ref) {
  return /* @__PURE__ */ jsxs("header", { ref, className: cx("jb-topbar", className), ...rest, children: [
    brand,
    /* @__PURE__ */ jsx("nav", { className: "jb-topbar__links", "aria-label": linksLabel, children: links }),
    /* @__PURE__ */ jsx("div", { className: "jb-topbar__actions", children: actions })
  ] });
});
export {
  TopBar
};
