import type { LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";
export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: LucideIcon;
    /** Accessible name; required because the button has no visible text. */
    label: string;
    glass?: boolean;
};
export declare const IconButton: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: LucideIcon;
    /** Accessible name; required because the button has no visible text. */
    label: string;
    glass?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
