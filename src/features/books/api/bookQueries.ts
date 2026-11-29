import { infiniteQueryOptions } from "@tanstack/react-query";

import type { BookSearchParams } from "../types/book";
import { toBookSearchResult } from "../utils/toBookSearchResult";
import { fetchBooks } from "./fetchBooks";

export const bookQueries = {
  all: () => ["books"] as const,
  search: ({ query, target }: BookSearchParams) =>
    infiniteQueryOptions({
      queryKey: [...bookQueries.all(), "search", { query, target: target ?? null }] as const,
      queryFn: ({ pageParam, signal }) => fetchBooks({ query, target }, pageParam, signal),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => (lastPage.isEnd ? undefined : lastPage.page + 1),
      select: (data) => toBookSearchResult(data.pages),
    }),
};
