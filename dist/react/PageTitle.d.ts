import type { HTMLAttributes, ReactNode } from "react";
export type PageTitleProps = HTMLAttributes<HTMLHeadingElement> & {
    children: ReactNode;
    /** Word or phrase inside a string `children` to color with the accent (first occurrence). */
    accent?: string;
    as?: "h1" | "h2";
    /** Larger size for hero titles. */
    display?: boolean;
};
export declare function PageTitle({ children, accent, as: Tag, display, className, ...rest }: PageTitleProps): import("react").JSX.Element;
