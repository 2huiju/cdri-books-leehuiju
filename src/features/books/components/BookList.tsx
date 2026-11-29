import { cn } from "@/shared/lib/cn";

import type { BookListProps } from "../types/components";
import { BookListItem } from "./BookListItem";

/** 첫 화면에 걸리는 행 수. 이 범위의 표지만 우선 로딩 */
const ABOVE_THE_FOLD_COUNT = 5;

export function BookList({ books, className }: BookListProps) {
  return (
    <ul className={cn("flex flex-col", className)}>
      {books.map((book, index) => (
        <BookListItem key={book.id} book={book} priority={index < ABOVE_THE_FOLD_COUNT} />
      ))}
    </ul>
  );
}
