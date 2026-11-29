import { describe, expect, it } from "vitest";

import { MAX_SEARCH_HISTORY } from "../constants/search";
import { SEARCH_HISTORY_STORAGE_KEY, useSearchHistoryStore } from "./searchHistoryStore";

describe("searchHistoryStore", () => {
  it("검색어를 9개 넣으면 가장 먼저 넣은 것이 빠지고 8개만 남는다", () => {
    for (let index = 1; index <= MAX_SEARCH_HISTORY + 1; index += 1) {
      useSearchHistoryStore.getState().add(`검색어${index}`);
    }

    const { keywords } = useSearchHistoryStore.getState();

    expect(keywords).toHaveLength(MAX_SEARCH_HISTORY);
    expect(keywords[0]).toBe("검색어9");
    expect(keywords).not.toContain("검색어1");
  });

  it("검색 기록을 localStorage에 남기고 다시 불러온다", async () => {
    useSearchHistoryStore.getState().add("노르웨이 숲");
    useSearchHistoryStore.getState().add("무라카미 하루키");
    expect(window.localStorage.getItem(SEARCH_HISTORY_STORAGE_KEY)).toContain("노르웨이 숲");

    useSearchHistoryStore.setState({ keywords: [] });
    window.localStorage.setItem(
      SEARCH_HISTORY_STORAGE_KEY,
      JSON.stringify({ state: { keywords: ["무라카미 하루키", "노르웨이 숲"] }, version: 1 }),
    );
    await useSearchHistoryStore.persist.rehydrate();

    expect(useSearchHistoryStore.getState().keywords).toEqual(["무라카미 하루키", "노르웨이 숲"]);
  });

  it("개별 검색어를 지운다", () => {
    useSearchHistoryStore.getState().add("a");
    useSearchHistoryStore.getState().add("b");

    useSearchHistoryStore.getState().remove("a");

    expect(useSearchHistoryStore.getState().keywords).toEqual(["b"]);
  });
});
