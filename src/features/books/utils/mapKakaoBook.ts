import type { Book } from "../types/book";
import type { KakaoBookDocument } from "../types/kakao";

/** 판매가가 없거나(-1 등) 정가 이상이면 할인 없음으로 취급 */
function toSalePrice(price: number, salePrice: number): number | null {
  if (!Number.isFinite(salePrice) || salePrice <= 0) return null;
  if (price > 0 && salePrice >= price) return null;
  return salePrice;
}

export function mapKakaoBook(document: KakaoBookDocument): Book {
  const isbn = document.isbn.trim();

  return {
    id: isbn || document.url,
    title: document.title,
    authors: document.authors,
    publisher: document.publisher,
    contents: document.contents,
    thumbnail: document.thumbnail,
    price: document.price,
    salePrice: toSalePrice(document.price, document.sale_price),
    url: document.url,
  };
}
