import { describe, expect, it } from "vitest";

import { books } from "@/test/fixtures/books";

import { useWishlistStore, WISHLIST_STORAGE_KEY } from "./wishlistStore";

const [first, second] = books;

describe("wishlistStore", () => {
  it("찜하면 최근에 찜한 책이 앞에 온다", () => {
    useWishlistStore.getState().toggle(first);
    useWishlistStore.getState().toggle(second);

    expect(useWishlistStore.getState().books).toEqual([second, first]);
  });

  it("이미 찜한 책을 다시 누르면 목록에서 빠진다", () => {
    useWishlistStore.getState().toggle(first);
    useWishlistStore.getState().toggle(first);

    expect(useWishlistStore.getState().books).toEqual([]);
  });

  it("찜한 시점의 도서 정보를 localStorage에 남긴다", () => {
    useWishlistStore.getState().toggle(first);

    const stored = JSON.parse(window.localStorage.getItem(WISHLIST_STORAGE_KEY) ?? "{}");

    expect(stored.state.books).toEqual([first]);
  });

  it("저장된 목록을 복원하고 복원 완료를 알린다", async () => {
    window.localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify({ state: { books: [second] }, version: 1 }),
    );

    await useWishlistStore.persist.rehydrate();

    expect(useWishlistStore.getState().books).toEqual([second]);
    expect(useWishlistStore.getState().hasHydrated).toBe(true);
  });

  it.each([
    ["JSON이 깨진 값", "{not-json"],
    ["books가 배열이 아닌 값", JSON.stringify({ state: { books: null }, version: 1 })],
  ])("저장된 값이 %s이면 빈 목록으로 시작하고 복원 완료를 알린다", async (_, stored) => {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, stored);

    await useWishlistStore.persist.rehydrate();

    expect(useWishlistStore.getState().books).toEqual([]);
    expect(useWishlistStore.getState().hasHydrated).toBe(true);
  });
});
