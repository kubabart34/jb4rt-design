import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes } from "react";
import { cx } from "./cx.js";

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  count?: number;
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, count, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} aria-pressed={selected} className={cx("jb-chip", className)} {...rest}>
      <span className="jb-truncate">{children}</span>
      {count !== undefined && <span className="jb-chip__count">{count}</span>}
    </button>
  );
});

export type ChipGroupProps = HTMLAttributes<HTMLDivElement> & { label?: string };

export const ChipGroup = forwardRef<HTMLDivElement, ChipGroupProps>(function ChipGroup(
  { label, className, ...rest },
  ref,
) {
  return <div ref={ref} role="group" aria-label={label} className={cx("jb-chip-group", className)} {...rest} />;
});
