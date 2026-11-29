import type { Book, BookSearchPage } from "@/features/books";
import { mapKakaoBook } from "@/features/books/utils/mapKakaoBook";

import { createKakaoResponse, kakaoDocuments } from "./kakaoBooks";

export const books: Book[] = kakaoDocuments.map(mapKakaoBook);

/** /api/books가 내려주는 형태의 한 페이지 */
export function createBookSearchPage(page: number): BookSearchPage {
  const { meta, documents } = createKakaoResponse(page);

  return {
    books: documents.map(mapKakaoBook),
    totalCount: meta.total_count,
    page,
    isEnd: meta.is_end,
  };
}

export const emptyBookSearchPage: BookSearchPage = {
  books: [],
  totalCount: 0,
  page: 1,
  isEnd: true,
};
