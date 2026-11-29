import { describe, expect, it } from "vitest";

import { createBookSearchPage } from "@/test/fixtures/books";

import { MAX_PAGE, MAX_RESULT_COUNT } from "../constants/search";
import { toBookSearchResult } from "./toBookSearchResult";

describe("toBookSearchResult", () => {
  it("받은 페이지를 순서대로 이어 붙이고 첫 페이지의 전체 건수를 쓴다", () => {
    const result = toBookSearchResult([createBookSearchPage(1), createBookSearchPage(2)]);

    expect(result.books).toHaveLength(20);
    expect(result).toMatchObject({ totalCount: 25, isCapped: false });
  });

  it("아직 받은 페이지가 없으면 빈 결과다", () => {
    expect(toBookSearchResult([])).toEqual({ books: [], totalCount: 0, isCapped: false });
  });

  it("page 상한에 닿았는데 전체 건수가 더 많으면 상한에 걸린 상태로 본다", () => {
    const lastPage = {
      ...createBookSearchPage(1),
      page: MAX_PAGE,
      totalCount: MAX_RESULT_COUNT + 1,
    };

    expect(toBookSearchResult([lastPage]).isCapped).toBe(true);
  });

  it("page 상한에 닿았어도 전체 건수가 상한 이내면 정상 종료다", () => {
    const lastPage = { ...createBookSearchPage(1), page: MAX_PAGE, totalCount: MAX_RESULT_COUNT };

    expect(toBookSearchResult([lastPage]).isCapped).toBe(false);
  });
});
