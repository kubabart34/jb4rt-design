import { jsx, jsxs } from "react/jsx-runtime";
import { cx } from "./cx.js";
function Tags({ groups, className, ...rest }) {
  return /* @__PURE__ */ jsx("dl", { className: cx("jb-tags", className), ...rest, children: groups.map(({ tone, label, values }) => /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("dt", { className: "jb-visually-hidden", children: label }),
    values.map((value) => /* @__PURE__ */ jsx("dd", { className: `jb-tag jb-tag--${tone}`, children: value }, value))
  ] }, tone + label)) });
}
export {
  Tags
};
