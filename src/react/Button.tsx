import type { LucideIcon } from "lucide-react";
import { Children, cloneElement, forwardRef, isValidElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";
import { cx } from "./cx.js";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "sm";
  icon?: LucideIcon;
  /** Render the only child (e.g. next/link) with the button's classes, props, icon and ref instead of a <button>. */
  asChild?: boolean;
};

type ChildProps = { className?: string; children?: ReactNode; ref?: Ref<unknown> };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", icon: Icon, asChild = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = cx("jb-button", `jb-button--${variant}`, size === "sm" && "jb-button--sm", className);
  const icon = Icon && <Icon aria-hidden="true" />;

  if (asChild) {
    const child = Children.only(children);
    if (!isValidElement<ChildProps>(child)) throw new Error("Button asChild expects one element child");
    return cloneElement(child as ReactElement<ChildProps>, {
      ...(rest as object),
      ref,
      className: cx(classes, child.props.className),
      children: (
        <>
          {icon}
          {child.props.children}
        </>
      ),
    });
  }

  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {icon}
      {children}
    </button>
  );
});
