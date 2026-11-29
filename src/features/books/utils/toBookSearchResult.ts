import { MAX_PAGE, MAX_RESULT_COUNT } from "../constants/search";
import type { BookSearchPage, BookSearchResult } from "../types/book";
import { dedupeBooks } from "./dedupeBooks";

/** 지금까지 받은 페이지들을 화면이 쓰는 한 덩어리로 합침 */
export function toBookSearchResult(pages: BookSearchPage[]): BookSearchResult {
  const totalCount = pages[0]?.totalCount ?? 0;
  const lastPage = pages.at(-1)?.page ?? 0;

  return {
    books: dedupeBooks(pages.flatMap((page) => page.books)),
    totalCount,
    isCapped: lastPage >= MAX_PAGE && totalCount > MAX_RESULT_COUNT,
  };
}
