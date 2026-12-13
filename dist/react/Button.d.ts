import type { LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
    size?: "md" | "sm";
    icon?: LucideIcon;
    /** Render the only child (e.g. next/link) with the button's classes, props, icon and ref instead of a <button>. */
    asChild?: boolean;
};
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
    size?: "md" | "sm";
    icon?: LucideIcon;
    /** Render the only child (e.g. next/link) with the button's classes, props, icon and ref instead of a <button>. */
    asChild?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
