import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "./cx.js";
const Fab = forwardRef(function Fab2({ icon: Icon, label, badge, className, type = "button", ...rest }, ref) {
  const showBadge = badge !== void 0 && badge > 0;
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      type,
      "aria-label": showBadge ? `${label} (${badge})` : label,
      className: cx("jb-fab", className),
      ...rest,
      children: [
        /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true" }),
        showBadge && /* @__PURE__ */ jsx("span", { className: "jb-fab__badge", "aria-hidden": "true", children: badge })
      ]
    }
  );
});
export {
  Fab
};
