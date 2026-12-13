import type { LucideIcon } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cx } from "./cx.js";

export type FabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon;
  label: string;
  /** Shown when greater than 0, and added to the accessible name. */
  badge?: number;
};

export const Fab = forwardRef<HTMLButtonElement, FabProps>(function Fab(
  { icon: Icon, label, badge, className, type = "button", ...rest },
  ref,
) {
  const showBadge = badge !== undefined && badge > 0;
  return (
    <button
      ref={ref}
      type={type}
      aria-label={showBadge ? `${label} (${badge})` : label}
      className={cx("jb-fab", className)}
      {...rest}
    >
      <Icon aria-hidden="true" />
      {showBadge && (
        <span className="jb-fab__badge" aria-hidden="true">
          {badge}
        </span>
      )}
    </button>
  );
});
