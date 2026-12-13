import type { LucideIcon } from "lucide-react";
import { type InputHTMLAttributes, type ReactNode } from "react";
/** Fields in the design have no visible label, so an accessible name is required. */
type AccessibleName = {
    "aria-label": string;
    "aria-labelledby"?: string;
} | {
    "aria-labelledby": string;
    "aria-label"?: string;
};
export type InputGroupProps = Omit<InputHTMLAttributes<HTMLInputElement>, "aria-label" | "aria-labelledby"> & AccessibleName & {
    icon?: LucideIcon;
    /** Keyboard shortcut hint, e.g. "/". Display only; wiring the key is up to the page. */
    shortcut?: string;
    /** Inline action, e.g. <Button>Pobierz</Button>. */
    action?: ReactNode;
};
/** Field with an inline action. `className` styles the wrapper; other props go to the <input>. */
export declare const InputGroup: import("react").ForwardRefExoticComponent<InputGroupProps & import("react").RefAttributes<HTMLInputElement>>;
export {};
