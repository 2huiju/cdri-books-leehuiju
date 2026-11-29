import { formatNumber } from "@/shared/lib/format";

import type { Book } from "../types/book";

export function formatPrice(price: number): string {
  return `${formatNumber(price)}원`;
}

/** 목록에 노출하는 실구매가. 할인가가 있으면 할인가, 없으면 정가 */
export function getDisplayPrice(book: Pick<Book, "price" | "salePrice">): number {
  return book.salePrice ?? book.price;
}
