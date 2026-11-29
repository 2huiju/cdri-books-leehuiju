import { infiniteQueryOptions } from "@tanstack/react-query";

import type { BookSearchParams, BookSearchResult } from "../types/book";
import { dedupeBooks } from "../utils/dedupeBooks";
import { fetchBooks } from "./fetchBooks";

export const bookQueries = {
  all: () => ["books"] as const,
  search: ({ query, target }: BookSearchParams) =>
    infiniteQueryOptions({
      queryKey: [...bookQueries.all(), "search", { query, target: target ?? null }] as const,
      queryFn: ({ pageParam, signal }) => fetchBooks({ query, target }, pageParam, signal),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => (lastPage.isEnd ? undefined : lastPage.page + 1),
      select: (data): BookSearchResult => ({
        books: dedupeBooks(data.pages.flatMap((page) => page.books)),
        totalCount: data.pages[0]?.totalCount ?? 0,
      }),
    }),
};
