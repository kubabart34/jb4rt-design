import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx.js";

export type NavProps = HTMLAttributes<HTMLElement> & {
  brand: ReactNode;
  links?: ReactNode;
  actions?: ReactNode;
};

export function Nav({ brand, links, actions, className, ...rest }: NavProps) {
  return (
    <nav className={cx("jb-nav", className)} {...rest}>
      <div className="jb-nav__brand">{brand}</div>
      <div className="jb-nav__links">{links}</div>
      <div className="jb-nav__actions">{actions}</div>
    </nav>
  );
}
