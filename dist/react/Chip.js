import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "./cx.js";
const Chip = forwardRef(function Chip2({ selected = false, count, className, children, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ jsxs("button", { ref, type, "aria-pressed": selected, className: cx("jb-chip", className), ...rest, children: [
    /* @__PURE__ */ jsx("span", { className: "jb-truncate", children }),
    count !== void 0 && /* @__PURE__ */ jsx("span", { className: "jb-chip__count", children: count })
  ] });
});
const ChipGroup = forwardRef(function ChipGroup2({ label, className, ...rest }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, role: "group", "aria-label": label, className: cx("jb-chip-group", className), ...rest });
});
export {
  Chip,
  ChipGroup
};
