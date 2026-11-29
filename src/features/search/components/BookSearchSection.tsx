"use client";

import { useBookSearchParams } from "../hooks/useBookSearchParams";
import { DetailSearch } from "./DetailSearch";
import { SearchBox } from "./SearchBox";
import { SearchResults } from "./SearchResults";
import { SEARCH_TITLE_ID, SearchTitle } from "./SearchTitle";

export function BookSearchSection() {
  const { params, search } = useBookSearchParams();
  const { query, target } = params;

  return (
    <section aria-labelledby={SEARCH_TITLE_ID}>
      <SearchTitle />

      {/* 전체 검색과 상세 검색은 동시에 걸리지 않음. 한쪽으로 검색하면 다른 쪽 입력은 비움 */}
      <div className="relative mt-5 flex items-center gap-4">
        <SearchBox
          keyword={target ? "" : query}
          syncKey={`${target ?? ""}|${query}`}
          onSearch={(keyword) => search({ query: keyword })}
        />
        <DetailSearch
          current={target ? { target, keyword: query } : undefined}
          onSearch={(detail) => search({ query: detail.keyword, target: detail.target })}
        />
      </div>

      <div className="mt-6">
        <SearchResults params={params} />
      </div>
    </section>
  );
}
