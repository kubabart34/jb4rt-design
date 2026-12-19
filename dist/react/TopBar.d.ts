import { type HTMLAttributes, type ReactNode } from "react";
export type TopBarProps = HTMLAttributes<HTMLElement> & {
    /** Usually a home link with the logo; wrap the name in .jb-topbar__brand-name to hide it on narrow screens. */
    brand: ReactNode;
    /** Links, shown in the middle; mark the current one with aria-current. */
    links?: ReactNode;
    /** Accessible name of the links' navigation landmark. */
    linksLabel?: string;
    /** Buttons on the right, e.g. a contact link and the language switch (class jb-square). */
    actions?: ReactNode;
};
/** Full-width fixed top bar. Toggle jb-topbar--dark, --over and --scrolled through the ref as the page scrolls. */
export declare const TopBar: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLElement> & {
    /** Usually a home link with the logo; wrap the name in .jb-topbar__brand-name to hide it on narrow screens. */
    brand: ReactNode;
    /** Links, shown in the middle; mark the current one with aria-current. */
    links?: ReactNode;
    /** Accessible name of the links' navigation landmark. */
    linksLabel?: string;
    /** Buttons on the right, e.g. a contact link and the language switch (class jb-square). */
    actions?: ReactNode;
} & import("react").RefAttributes<HTMLElement>>;
