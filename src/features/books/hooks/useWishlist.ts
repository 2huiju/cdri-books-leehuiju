import { useWishlistStore } from "../store/wishlistStore";

/** 한 권의 찜 여부만 구독해 다른 책의 토글이 이 행을 다시 그리지 않게 함 */
export function useIsWished(bookId: string): boolean {
  return useWishlistStore((state) => state.books.some(({ id }) => id === bookId));
}

export function useToggleWish() {
  return useWishlistStore((state) => state.toggle);
}
