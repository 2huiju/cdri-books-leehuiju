/** 카카오 책 검색 target 중 상세 검색에서 쓰는 값 */
export const SEARCH_TARGETS = ["title", "person", "publisher"] as const;

export const PAGE_SIZE = 10;

/** 카카오 책 검색 문서가 명시한 page 상한. 이 페이지에 닿으면 결과가 더 있어도 조회를 끝냄 */
export const MAX_PAGE = 50;

/** 한 검색에서 볼 수 있는 최대 건수 */
export const MAX_RESULT_COUNT = MAX_PAGE * PAGE_SIZE;

export const BOOKS_API_PATH = "/api/books";
