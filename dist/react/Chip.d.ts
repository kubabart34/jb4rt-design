import { type ButtonHTMLAttributes, type HTMLAttributes } from "react";
export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    selected?: boolean;
    count?: number;
};
export declare const Chip: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    selected?: boolean;
    count?: number;
} & import("react").RefAttributes<HTMLButtonElement>>;
export type ChipGroupProps = HTMLAttributes<HTMLDivElement> & {
    label?: string;
};
export declare const ChipGroup: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & {
    label?: string;
} & import("react").RefAttributes<HTMLDivElement>>;
