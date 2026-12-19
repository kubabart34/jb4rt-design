import type { HTMLAttributes } from "react";
export type TagTone = "status" | "type" | "tech" | "where";
export type TagGroup = {
    tone: TagTone;
    label: string;
    values: readonly string[];
};
export type TagsProps = HTMLAttributes<HTMLDListElement> & {
    groups: TagGroup[];
};
/** Facts as tags, one tone per group. A description list: each group's label is read out but not shown. */
export declare function Tags({ groups, className, ...rest }: TagsProps): import("react").JSX.Element;
