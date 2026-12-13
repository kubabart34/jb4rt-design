import type { LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes } from "react";
export type FabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: LucideIcon;
    label: string;
    /** Shown when greater than 0, and added to the accessible name. */
    badge?: number;
};
export declare const Fab: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: LucideIcon;
    label: string;
    /** Shown when greater than 0, and added to the accessible name. */
    badge?: number;
} & import("react").RefAttributes<HTMLButtonElement>>;
