import { jsx, jsxs } from "react/jsx-runtime";
import { cx } from "./cx.js";
function Nav({ brand, links, actions, className, ...rest }) {
  return /* @__PURE__ */ jsxs("nav", { className: cx("jb-nav", className), ...rest, children: [
    /* @__PURE__ */ jsx("div", { className: "jb-nav__brand", children: brand }),
    /* @__PURE__ */ jsx("div", { className: "jb-nav__links", children: links }),
    /* @__PURE__ */ jsx("div", { className: "jb-nav__actions", children: actions })
  ] });
}
export {
  Nav
};
