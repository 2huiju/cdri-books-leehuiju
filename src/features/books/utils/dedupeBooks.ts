import type { Book } from "../types/book";

/** 카카오 검색은 페이지 경계에서 같은 문서를 다시 내려줄 때가 있어 id 기준 첫 항목만 유지 */
export function dedupeBooks(books: Book[]): Book[] {
  const seen = new Set<string>();

  return books.filter((book) => {
    if (seen.has(book.id)) return false;
    seen.add(book.id);
    return true;
  });
}
