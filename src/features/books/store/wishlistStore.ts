import { create } from "zustand";
import { persist } from "zustand/middleware";

import { createPersistStorage } from "@/shared/lib/createPersistStorage";

import type { Book } from "../types/book";
import type { WishlistState, WishlistStore } from "../types/wishlist";

export const WISHLIST_STORAGE_KEY = "certicos-books:wishlist";

function readPersistedBooks(persisted: unknown): Book[] {
  const books = (persisted as Partial<WishlistState> | undefined)?.books;
  return Array.isArray(books) ? books : [];
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      books: [],
      hasHydrated: false,
      toggle: (book) =>
        set(({ books }) => ({
          books: books.some(({ id }) => id === book.id)
            ? books.filter(({ id }) => id !== book.id)
            : [book, ...books],
        })),
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: createPersistStorage<Pick<WishlistState, "books">>(),
      partialize: ({ books }) => ({ books }),
      // 저장된 값의 모양이 깨져 있으면 빈 목록으로 시작
      merge: (persisted, current) => ({ ...current, books: readPersistedBooks(persisted) }),
      // 서버 렌더 결과와 첫 클라이언트 렌더를 맞추기 위해 마운트 후 수동 복원
      skipHydration: true,
      // 저장된 값을 읽지 못해도 복원 절차는 끝난 것이라 화면이 로딩에 머물지 않게 함
      onRehydrateStorage: () => () => useWishlistStore.setState({ hasHydrated: true }),
    },
  ),
);
