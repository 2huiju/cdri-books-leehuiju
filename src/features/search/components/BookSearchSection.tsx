"use client";

import { DEFAULT_SEARCH_TARGET } from "../constants/search";
import { useBookSearchParams } from "../hooks/useBookSearchParams";
import { DetailSearch } from "./DetailSearch";
import { SearchBox } from "./SearchBox";
import { SearchResults } from "./SearchResults";

export function BookSearchSection() {
  const { params, search } = useBookSearchParams();
  const isDetailSearch = params.target !== undefined;

  return (
    <section aria-labelledby="book-search-title">
      <h2 id="book-search-title" className="text-title2 text-text-title">
        도서 검색
      </h2>

      {/* 전체 검색과 상세 검색은 동시에 걸리지 않음. 한쪽으로 검색하면 다른 쪽 입력은 비움 */}
      <div className="relative mt-5 flex items-center gap-4">
        <SearchBox
          keyword={isDetailSearch ? "" : params.query}
          onSearch={(keyword) => search({ query: keyword })}
        />
        <DetailSearch
          current={
            isDetailSearch
              ? { target: params.target ?? DEFAULT_SEARCH_TARGET, keyword: params.query }
              : undefined
          }
          onSearch={({ target, keyword }) => search({ query: keyword, target })}
        />
      </div>

      <div className="mt-6">
        <SearchResults params={params} />
      </div>
    </section>
  );
}
