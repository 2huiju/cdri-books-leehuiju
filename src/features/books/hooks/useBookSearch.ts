import { useInfiniteQuery } from "@tanstack/react-query";

import { bookQueries } from "../api/bookQueries";
import type { BookSearchParams } from "../types/book";

/** 검색어가 비어 있으면 요청하지 않음 */
export function useBookSearch(params: BookSearchParams) {
  return useInfiniteQuery({
    ...bookQueries.search(params),
    enabled: params.query.length > 0,
  });
}
