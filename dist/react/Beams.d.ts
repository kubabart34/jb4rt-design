type Props = {
    /**
     * "hero": home page, large beams that follow the pointer, with a pause button.
     * "page": subpage header, with a pause button.
     * "card": moves only while the surrounding link is hovered or focused.
     * "footer": like "hero" but mirrored; plays for five seconds, then only while the pointer moves, so it needs no pause button.
     */
    variant?: "hero" | "page" | "card" | "footer";
    /** Point in time to start from, so neighbouring cards differ. */
    start?: number;
    pauseLabel?: string;
    playLabel?: string;
    /** Extra class for the canvas. */
    className?: string;
};
/**
 * Slow blue light beams in WebGL, the signature of jb4rt. Renders only while visible, respects
 * prefers-reduced-motion, and leaves the parent's background showing when WebGL is missing.
 * The canvas fills the nearest positioned parent; a [data-glow] element inside that parent brightens the light.
 */
export declare function Beams({ variant, start, pauseLabel, playLabel, className }: Props): import("react").JSX.Element;
export {};
