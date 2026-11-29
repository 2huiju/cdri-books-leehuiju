import { fetchJson } from "@/shared/lib/http";

import { BOOKS_API_PATH } from "../constants/search";
import type { BookSearchPage, BookSearchParams } from "../types/book";

export function fetchBooks(
  { query, target }: BookSearchParams,
  page: number,
  signal?: AbortSignal,
): Promise<BookSearchPage> {
  const params = new URLSearchParams({ query, page: String(page) });
  if (target) params.set("target", target);

  return fetchJson<BookSearchPage>(`${BOOKS_API_PATH}?${params}`, { signal });
}
