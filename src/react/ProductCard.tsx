import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx.js";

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
export function ProductCard({
  index,
  title,
  meta,
  href,
  image,
  linkAs: Link = "a",
  headingLevel = 3,
  className,
  ...rest
}: ProductCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className={cx("jb-product-card", className)} {...rest}>
      <div className="jb-product-card__media">
        {image ?? <ImageIcon aria-hidden="true" />}
        <span className="jb-product-card__index jb-mono">{String(index).padStart(3, "0")}</span>
        <span className="jb-product-card__link" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
      {meta.length > 0 && <p className="jb-product-card__meta jb-mono jb-truncate">{meta.join(" · ")}</p>}
      <Heading className="jb-product-card__title jb-truncate">
        <Link href={href}>{title}</Link>
      </Heading>
    </article>
  );
}
