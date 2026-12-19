import type { HTMLAttributes, ReactNode } from "react";
export type LightFooterProps = HTMLAttributes<HTMLElement> & {
    question: ReactNode;
    /** The big word, e.g. "Napisz." */
    word: string;
    href: string;
    /** Opens in a new tab; give `wordHint` so screen readers hear it. */
    external?: boolean;
    /** Read after the word, e.g. "LinkedIn, nowa karta". */
    wordHint?: string;
    /** Bottom row; the last item is pushed to the right. */
    children?: ReactNode;
};
/** Footer with the hero light mirrored and one huge contact word. The light stops by itself after a few seconds. */
export declare function LightFooter({ question, word, href, external, wordHint, children, className, ...rest }: LightFooterProps): import("react").JSX.Element;
