import type { LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
    size?: "md" | "sm";
    icon?: LucideIcon;
    /** Pass the button classes to the only child (e.g. next/link) instead of rendering a <button>. */
    asChild?: boolean;
};
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
    size?: "md" | "sm";
    icon?: LucideIcon;
    /** Pass the button classes to the only child (e.g. next/link) instead of rendering a <button>. */
    asChild?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
