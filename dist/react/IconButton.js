import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "./cx.js";
const IconButton = forwardRef(function IconButton2({ icon: Icon, label, glass = false, className, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref,
      type,
      "aria-label": label,
      title: label,
      className: cx("jb-icon-button", glass && "jb-icon-button--glass", className),
      ...rest,
      children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true" })
    }
  );
});
export {
  IconButton
};
