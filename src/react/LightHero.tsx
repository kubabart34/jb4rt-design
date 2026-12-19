import type { HTMLAttributes, ReactNode } from "react";
import { Beams } from "./Beams.js";
import { cx } from "./cx.js";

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
export function LightHero({ title, lead, leadClassName, pauseLabel, playLabel, contentProps, className, ...rest }: LightHeroProps) {
  return (
    <section className={cx("jb-light-hero", className)} {...rest}>
      <Beams variant="hero" pauseLabel={pauseLabel} playLabel={playLabel} />
      <div {...contentProps} className={cx("jb-light-hero__content", contentProps?.className)}>
        {title}
        {lead && <p className={cx("jb-light-hero__lead", leadClassName)}>{lead}</p>}
      </div>
    </section>
  );
}
