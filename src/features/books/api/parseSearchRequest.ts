import { ApiError } from "@/shared/lib/http";

import { MAX_PAGE } from "../constants/search";
import type { BookSearchParams } from "../types/book";
import { isSearchTarget } from "../utils/searchTarget";

/** /api/books 쿼리스트링 검증. 통과하지 못하면 400 ApiError */
export function parseSearchRequest(searchParams: URLSearchParams): {
  params: BookSearchParams;
  page: number;
} {
  const query = searchParams.get("query")?.trim() ?? "";
  if (!query) throw new ApiError(400, "검색어를 입력해 주세요.");

  const rawTarget = searchParams.get("target");
  if (rawTarget !== null && !isSearchTarget(rawTarget)) {
    throw new ApiError(400, "지원하지 않는 검색 조건입니다.");
  }

  const page = Number(searchParams.get("page") ?? "1");
  if (!Number.isInteger(page) || page < 1 || page > MAX_PAGE) {
    throw new ApiError(400, `page는 1~${MAX_PAGE} 사이의 정수여야 합니다.`);
  }

  return { params: { query, target: rawTarget ?? undefined }, page };
}
