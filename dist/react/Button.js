import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Children, cloneElement, forwardRef, isValidElement } from "react";
import { cx } from "./cx.js";
const Button = forwardRef(function Button2({ variant = "secondary", size = "md", icon: Icon, asChild = false, className, children, type = "button", ...rest }, ref) {
  const classes = cx("jb-button", `jb-button--${variant}`, size === "sm" && "jb-button--sm", className);
  const icon = Icon && /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true" });
  if (asChild) {
    const child = Children.only(children);
    if (!isValidElement(child)) throw new Error("Button asChild expects one element child");
    return cloneElement(child, {
      ...rest,
      ref,
      className: cx(classes, child.props.className),
      children: /* @__PURE__ */ jsxs(Fragment, { children: [
        icon,
        child.props.children
      ] })
    });
  }
  return /* @__PURE__ */ jsxs("button", { ref, type, className: classes, ...rest, children: [
    icon,
    children
  ] });
});
export {
  Button
};
