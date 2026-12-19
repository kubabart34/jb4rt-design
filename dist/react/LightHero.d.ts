import type { HTMLAttributes, ReactNode } from "react";
export type LightHeroProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
    /** Title element, e.g. <h1 className="jb-light-hero__title">. */
    title: ReactNode;
    /** Short text next to the title. */
    lead?: ReactNode;
    /** Extra class for the lead, e.g. for a reveal animation. */
    leadClassName?: string;
    pauseLabel?: string;
    playLabel?: string;
    /** Props for the content wrapper, e.g. data attributes for reveal animations. */
    contentProps?: HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | boolean>;
};
/** Full-screen hero with nothing but light, the title and a lead at the bottom. */
export declare function LightHero({ title, lead, leadClassName, pauseLabel, playLabel, contentProps, className, ...rest }: LightHeroProps): import("react").JSX.Element;
