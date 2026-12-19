import type { HTMLAttributes, ReactNode } from "react";
import { Beams } from "./Beams.js";
import { cx } from "./cx.js";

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
export function LightFooter({ question, word, href, external = false, wordHint, children, className, ...rest }: LightFooterProps) {
  return (
    <footer className={cx("jb-light-footer", className)} {...rest}>
      <Beams variant="footer" start={40} />
      <p className="jb-light-footer__question">{question}</p>
      <a className="jb-light-footer__word" data-glow href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {word}
        {wordHint && <span className="jb-visually-hidden">{"\u00a0"}({wordHint})</span>}
      </a>
      {children && <div className="jb-light-footer__end">{children}</div>}
    </footer>
  );
}
