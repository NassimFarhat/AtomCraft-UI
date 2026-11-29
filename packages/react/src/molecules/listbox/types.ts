import type { ReactNode } from "react";

export type ListOption = {
  /** Submitted and compared value. Unique within the list. */
  value: string;
  /** Visible text. Also what typing filters and matches on. */
  label: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
  /** Heading this option is listed under. */
  group?: string;
};

export type OptionGroup = {
  name: string | undefined;
  /** Options with the index they have in the flat list, which ARIA and the keyboard use. */
  items: { option: ListOption; index: number }[];
};

/** Groups options by first-seen group while preserving flat-list indexes. */
export function groupOptions(options: readonly ListOption[]): OptionGroup[] {
  const groups: OptionGroup[] = [];
  const groupsByName = new Map<string | undefined, OptionGroup>();
  options.forEach((option, index) => {
    const name = option.group;
    let group = groupsByName.get(name);
    if (!group) {
      group = { name, items: [] };
      groupsByName.set(name, group);
      groups.push(group);
    }
    group.items.push({ option, index });
  });
  return groups;
}

export const isSelectable = (option: ListOption | undefined): boolean =>
  option !== undefined && option.disabled !== true;

/** First selectable index at or after `from`, searching in `step` direction. */
export function findSelectable(options: readonly ListOption[], from: number, step: 1 | -1): number {
  for (let index = from; index >= 0 && index < options.length; index += step) {
    if (isSelectable(options[index])) return index;
  }
  return -1;
}
