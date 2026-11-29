import { describe, expect, it } from "vitest";

import { books } from "@/test/fixtures/books";

import { dedupeBooks } from "./dedupeBooks";

describe("dedupeBooks", () => {
  it("같은 id는 먼저 나온 항목만 남기고 순서를 유지한다", () => {
    const [first, second, third] = books;

    expect(dedupeBooks([first, second, first, third, second])).toEqual([first, second, third]);
  });
});
