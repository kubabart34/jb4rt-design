import type { HTMLAttributes } from "react";
import { cx } from "./cx.js";

export type TagTone = "status" | "type" | "tech" | "where";
export type TagGroup = { tone: TagTone; label: string; values: readonly string[] };

export type TagsProps = HTMLAttributes<HTMLDListElement> & { groups: TagGroup[] };

/** Facts as tags, one tone per group. A description list: each group's label is read out but not shown. */
export function Tags({ groups, className, ...rest }: TagsProps) {
  return (
    <dl className={cx("jb-tags", className)} {...rest}>
      {groups.map(({ tone, label, values }) => (
        <div key={tone + label}>
          <dt className="jb-visually-hidden">{label}</dt>
          {values.map((value) => <dd key={value} className={`jb-tag jb-tag--${tone}`}>{value}</dd>)}
        </div>
      ))}
    </dl>
  );
}
