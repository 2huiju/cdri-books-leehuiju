import "server-only";

import { ApiError } from "@/shared/lib/http";

import { MAX_PAGE, PAGE_SIZE } from "../constants/search";
import type { BookSearchPage, BookSearchParams } from "../types/book";
import type { KakaoBookSearchResponse, KakaoErrorResponse } from "../types/kakao";
import { mapKakaoBook } from "../utils/mapKakaoBook";

const KAKAO_BOOK_SEARCH_URL = "https://dapi.kakao.com/v3/search/book";

function toApiError(status: number, body: KakaoErrorResponse | null): ApiError {
  if (status === 401 || status === 403) {
    return new ApiError(500, "카카오 REST API 키가 올바르지 않습니다. 환경 변수를 확인해 주세요.");
  }
  if (status === 429) {
    return new ApiError(429, "검색 요청이 많습니다. 잠시 후 다시 시도해 주세요.");
  }
  if (status === 400) {
    return new ApiError(400, body?.message ?? "검색 조건이 올바르지 않습니다.");
  }
  return new ApiError(502, "도서 검색 서버가 응답하지 않습니다. 잠시 후 다시 시도해 주세요.");
}

export async function searchKakaoBooks(
  { query, target }: BookSearchParams,
  page: number,
): Promise<BookSearchPage> {
  const apiKey = process.env.KAKAO_REST_API_KEY;
  if (!apiKey) {
    throw new ApiError(500, "KAKAO_REST_API_KEY 환경 변수가 설정되지 않았습니다.");
  }

  const params = new URLSearchParams({ query, page: String(page), size: String(PAGE_SIZE) });
  if (target) params.set("target", target);

  const response = await fetch(`${KAKAO_BOOK_SEARCH_URL}?${params}`, {
    headers: { Authorization: `KakaoAK ${apiKey}` },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as KakaoErrorResponse | null;
    throw toApiError(response.status, body);
  }

  const { meta, documents } = (await response.json()) as KakaoBookSearchResponse;

  return {
    books: documents.map(mapKakaoBook),
    totalCount: meta.total_count,
    page,
    isEnd: meta.is_end || page >= MAX_PAGE,
  };
}
