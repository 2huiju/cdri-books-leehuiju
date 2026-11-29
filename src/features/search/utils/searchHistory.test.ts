import { describe, expect, it } from "vitest";

import { MAX_SEARCH_HISTORY } from "../constants/search";
import { addKeyword, removeKeyword } from "./searchHistory";

describe("addKeyword", () => {
  it("새 검색어를 맨 앞에 넣는다", () => {
    expect(addKeyword(["노르웨이 숲"], "무라카미 하루키")).toEqual([
      "무라카미 하루키",
      "노르웨이 숲",
    ]);
  });

  it("이미 있는 검색어는 중복 없이 맨 앞으로 올린다", () => {
    expect(addKeyword(["a", "b", "c"], "c")).toEqual(["c", "a", "b"]);
  });

  it("8개를 넘으면 가장 오래된 검색어부터 버린다", () => {
    const full = Array.from({ length: MAX_SEARCH_HISTORY }, (_, index) => `검색어${index}`);

    const next = addKeyword(full, "새 검색어");

    expect(next).toHaveLength(MAX_SEARCH_HISTORY);
    expect(next[0]).toBe("새 검색어");
    expect(next).not.toContain(full.at(-1));
  });

  it("공백뿐인 검색어는 저장하지 않는다", () => {
    expect(addKeyword(["a"], "   ")).toEqual(["a"]);
  });
});

describe("removeKeyword", () => {
  it("지정한 검색어만 지운다", () => {
    expect(removeKeyword(["a", "b", "c"], "b")).toEqual(["a", "c"]);
  });
});
