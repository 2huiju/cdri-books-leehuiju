import type { ReactNode } from "react";

import type { Book } from "./book";

export interface LikeButtonProps {
  book: Book;
  size?: number;
  className?: string;
}

export interface BookCoverProps {
  book: Pick<Book, "title" | "thumbnail">;
  size: "sm" | "lg";
  /** 첫 화면에 보이는 표지는 지연 로딩 제외 */
  priority?: boolean;
  className?: string;
  children?: ReactNode;
}

export interface BookListItemProps {
  book: Book;
  priority?: boolean;
}

export interface BookListProps {
  books: Book[];
  className?: string;
}

export interface BookListSkeletonProps {
  count?: number;
}

export interface ResultCountProps {
  label: string;
  count: number;
}

export interface BookPriceProps {
  book: Pick<Book, "price" | "salePrice">;
}

export interface BookPartProps {
  book: Book;
  className?: string;
}
