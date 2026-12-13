import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "./cx.js";
const InputGroup = forwardRef(function InputGroup2({ icon: Icon, shortcut, action, className, type = "text", ...rest }, ref) {
  return /* @__PURE__ */ jsxs("div", { className: cx("jb-input-group", className), children: [
    Icon && /* @__PURE__ */ jsx("span", { className: "jb-input-group__icon", children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ jsx("input", { ref, type, className: "jb-input-group__input", ...rest }),
    shortcut && /* @__PURE__ */ jsx("kbd", { className: "jb-input-group__kbd", "aria-hidden": "true", children: shortcut }),
    action && /* @__PURE__ */ jsx("div", { className: "jb-input-group__action", children: action })
  ] });
});
export {
  InputGroup
};
