import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { cx } from "./cx.js";
function PageTitle({ children, accent, as: Tag = "h1", display = false, className, ...rest }) {
  let content = children;
  if (accent && typeof children === "string") {
    const at = children.indexOf(accent);
    if (at !== -1) {
      content = /* @__PURE__ */ jsxs(Fragment, { children: [
        children.slice(0, at),
        /* @__PURE__ */ jsx("span", { className: "jb-page-title__accent", children: accent }),
        children.slice(at + accent.length)
      ] });
    }
  }
  return /* @__PURE__ */ jsx(Tag, { className: cx("jb-page-title", display && "jb-page-title--display", className), ...rest, children: content });
}
export {
  PageTitle
};
