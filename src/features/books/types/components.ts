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
  /** 첫 화면에 보이는 표지는 지연 로딩 없이 바로 받음 */
  eager?: boolean;
  className?: string;
  children?: ReactNode;
}

export interface BookListItemProps {
  book: Book;
  eager?: boolean;
}

export interface BookRowProps {
  book: Book;
  /** 상세보기 토글 버튼. 접힌 행과 펼친 행이 같은 버튼을 서로 다른 자리에 배치 */
  toggle: ReactNode;
  eager?: boolean;
  id?: string;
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
  /** null이면 아직 건수를 모르는 상태 */
  count: number | null;
}

export interface BookPriceProps {
  book: Pick<Book, "price" | "salePrice">;
}

export interface BookPartProps {
  book: Book;
  className?: string;
}
