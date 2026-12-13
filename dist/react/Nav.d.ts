import type { HTMLAttributes, ReactNode } from "react";
export type NavProps = HTMLAttributes<HTMLElement> & {
    brand: ReactNode;
    links?: ReactNode;
    actions?: ReactNode;
};
export declare function Nav({ brand, links, actions, className, ...rest }: NavProps): import("react").JSX.Element;
