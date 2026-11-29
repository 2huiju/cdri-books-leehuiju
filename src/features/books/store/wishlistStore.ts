import { create } from "zustand";
import { persist } from "zustand/middleware";

import { createPersistStorage } from "@/shared/lib/createPersistStorage";

import type { WishlistState, WishlistStore } from "../types/wishlist";

export const WISHLIST_STORAGE_KEY = "certicos-books:wishlist";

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
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: createPersistStorage<Pick<WishlistState, "books">>(),
      partialize: ({ books }) => ({ books }),
      // 서버 렌더 결과와 첫 클라이언트 렌더를 맞추기 위해 마운트 후 수동 복원
      skipHydration: true,
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
