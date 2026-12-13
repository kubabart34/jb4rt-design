import type { ElementType, HTMLAttributes, ReactNode } from "react";
export type ProductCardProps = HTMLAttributes<HTMLElement> & {
    index: number;
    title: string;
    meta: string[];
    href: string;
    /** Image element; a placeholder icon is shown when omitted. */
    image?: ReactNode;
    /** Component used for the link, e.g. next/link. Defaults to <a>. */
    linkAs?: ElementType;
    headingLevel?: 2 | 3 | 4;
};
/** Product card. The title link stretches over the whole card; the arrow is decorative. */
export declare function ProductCard({ index, title, meta, href, image, linkAs: Link, headingLevel, className, ...rest }: ProductCardProps): import("react").JSX.Element;
