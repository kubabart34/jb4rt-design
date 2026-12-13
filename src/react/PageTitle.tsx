import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx.js";

export type PageTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
  /** Word or phrase inside a string `children` to color with the accent (first occurrence). */
  accent?: string;
  as?: "h1" | "h2";
  /** Larger size for hero titles. */
  display?: boolean;
};

export function PageTitle({ children, accent, as: Tag = "h1", display = false, className, ...rest }: PageTitleProps) {
  let content: ReactNode = children;
  if (accent && typeof children === "string") {
    const at = children.indexOf(accent);
    if (at !== -1) {
      content = (
        <>
          {children.slice(0, at)}
          <span className="jb-page-title__accent">{accent}</span>
          {children.slice(at + accent.length)}
        </>
      );
    }
  }
  return (
    <Tag className={cx("jb-page-title", display && "jb-page-title--display", className)} {...rest}>
      {content}
    </Tag>
  );
}
