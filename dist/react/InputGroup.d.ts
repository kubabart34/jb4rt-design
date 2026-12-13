import type { LucideIcon } from "lucide-react";
import { type InputHTMLAttributes, type ReactNode } from "react";
export type InputGroupProps = InputHTMLAttributes<HTMLInputElement> & {
    icon?: LucideIcon;
    /** Keyboard shortcut hint, e.g. "/". Display only; wiring the key is up to the page. */
    shortcut?: string;
    /** Inline action, e.g. <Button>Pobierz</Button>. */
    action?: ReactNode;
};
/** Field with an inline action. `className` styles the wrapper; other props go to the <input>. */
export declare const InputGroup: import("react").ForwardRefExoticComponent<InputHTMLAttributes<HTMLInputElement> & {
    icon?: LucideIcon;
    /** Keyboard shortcut hint, e.g. "/". Display only; wiring the key is up to the page. */
    shortcut?: string;
    /** Inline action, e.g. <Button>Pobierz</Button>. */
    action?: ReactNode;
} & import("react").RefAttributes<HTMLInputElement>>;
