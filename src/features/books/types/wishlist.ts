import type { Book } from "./book";

export interface WishlistState {
  /** 찜한 시점의 도서 정보. 최근에 찜한 책이 앞 */
  books: Book[];
  hasHydrated: boolean;
}

export interface WishlistActions {
  toggle: (book: Book) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export type WishlistStore = WishlistState & WishlistActions;
