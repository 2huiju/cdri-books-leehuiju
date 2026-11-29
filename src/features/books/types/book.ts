import type { SEARCH_TARGETS } from "../constants/search";

export interface Book {
  /** ISBN 기반 식별자. ISBN이 비어 있는 문서는 상세 URL로 대체 */
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  contents: string;
  thumbnail: string;
  /** 정가 */
  price: number;
  /** 판매가. 할인 정보가 없으면 null */
  salePrice: number | null;
  url: string;
}

export type SearchTarget = (typeof SEARCH_TARGETS)[number];

export interface BookSearchParams {
  query: string;
  /** 없으면 전체 검색 */
  target?: SearchTarget;
}

export interface ParsedSearchRequest {
  params: BookSearchParams;
  page: number;
}

export interface BookSearchPage {
  books: Book[];
  totalCount: number;
  page: number;
  isEnd: boolean;
}

export interface BookSearchResult {
  books: Book[];
  totalCount: number;
}
