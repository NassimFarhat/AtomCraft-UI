import { describe, expect, it } from "vitest";
import { groupOptions } from "./types";

describe("groupOptions", () => {
  it("combines interleaved groups while preserving original indexes", () => {
    const groups = groupOptions([
      { value: "one", label: "One", group: "Navigation" },
      { value: "create", label: "Create", group: "Create" },
      { value: "two", label: "Two", group: "Navigation" },
    ]);

    expect(groups.map((group) => group.name)).toEqual(["Navigation", "Create"]);
    expect(groups[0]?.items.map(({ index }) => index)).toEqual([0, 2]);
    expect(groups[0]?.items.map(({ option }) => option.value)).toEqual(["one", "two"]);
  });
});
