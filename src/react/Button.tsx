import type { LucideIcon } from "lucide-react";
import { Children, cloneElement, forwardRef, isValidElement, type ButtonHTMLAttributes, type ReactElement } from "react";
import { cx } from "./cx.js";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "sm";
  icon?: LucideIcon;
  /** Pass the button classes to the only child (e.g. next/link) instead of rendering a <button>. */
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", icon: Icon, asChild = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = cx("jb-button", `jb-button--${variant}`, size === "sm" && "jb-button--sm", className);

  if (asChild) {
    const child = Children.only(children);
    if (!isValidElement<{ className?: string }>(child)) throw new Error("Button asChild expects one element child");
    return cloneElement(child as ReactElement<{ className?: string }>, {
      className: cx(classes, child.props.className),
    });
  }

  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  );
});
