import type { LucideIcon } from "lucide-react";
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "./cx.js";

export type InputGroupProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: LucideIcon;
  /** Keyboard shortcut hint, e.g. "/". Display only; wiring the key is up to the page. */
  shortcut?: string;
  /** Inline action, e.g. <Button>Pobierz</Button>. */
  action?: ReactNode;
};

/** Field with an inline action. `className` styles the wrapper; other props go to the <input>. */
export const InputGroup = forwardRef<HTMLInputElement, InputGroupProps>(function InputGroup(
  { icon: Icon, shortcut, action, className, type = "text", ...rest },
  ref,
) {
  return (
    <div className={cx("jb-input-group", className)}>
      {Icon && (
        <span className="jb-input-group__icon">
          <Icon aria-hidden="true" />
        </span>
      )}
      <input ref={ref} type={type} className="jb-input-group__input" {...rest} />
      {shortcut && (
        <kbd className="jb-input-group__kbd" aria-hidden="true">
          {shortcut}
        </kbd>
      )}
      {action && <div className="jb-input-group__action">{action}</div>}
    </div>
  );
});
