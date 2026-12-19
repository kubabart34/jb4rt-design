import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "./cx.js";

export type TopBarProps = HTMLAttributes<HTMLElement> & {
  /** Usually a home link with the logo; wrap the name in .jb-topbar__brand-name to hide it on narrow screens. */
  brand: ReactNode;
  /** Links, shown in the middle; mark the current one with aria-current. */
  links?: ReactNode;
  /** Accessible name of the links' navigation landmark. */
  linksLabel?: string;
  /** Buttons on the right, e.g. a contact link and the language switch (class jb-square). */
  actions?: ReactNode;
};

/** Full-width fixed top bar. Toggle jb-topbar--dark, --over and --scrolled through the ref as the page scrolls. */
export const TopBar = forwardRef<HTMLElement, TopBarProps>(function TopBar(
  { brand, links, linksLabel, actions, className, ...rest },
  ref,
) {
  return (
    <header ref={ref} className={cx("jb-topbar", className)} {...rest}>
      {brand}
      <nav className="jb-topbar__links" aria-label={linksLabel}>{links}</nav>
      <div className="jb-topbar__actions">{actions}</div>
    </header>
  );
});
