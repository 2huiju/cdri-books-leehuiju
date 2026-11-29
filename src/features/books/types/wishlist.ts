import type { Book } from "./book";

export interface WishlistState {
  /** 찜한 시점의 도서 정보. 최근에 찜한 책이 앞 */
  books: Book[];
  /** localStorage 복원 절차가 끝났는지 여부 */
  hasHydrated: boolean;
}

export interface WishlistActions {
  toggle: (book: Book) => void;
}

export type WishlistStore = WishlistState & WishlistActions;
