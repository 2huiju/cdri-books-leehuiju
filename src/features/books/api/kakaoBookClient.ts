import "server-only";

import { ApiError } from "@/shared/lib/http";

import { MAX_PAGE, PAGE_SIZE } from "../constants/search";
import type { BookSearchPage, BookSearchParams } from "../types/book";
import type { KakaoBookSearchResponse, KakaoErrorResponse } from "../types/kakao";
import { mapKakaoBook } from "../utils/mapKakaoBook";

const KAKAO_BOOK_SEARCH_URL = "https://dapi.kakao.com/v3/search/book";

/** 서버 설정 문제는 원인을 서버 로그에만 남기고 사용자에게는 이 문구만 전달 */
const UNAVAILABLE_MESSAGE = "지금은 도서 검색을 사용할 수 없습니다.";

function toApiError(status: number, body: KakaoErrorResponse | null): ApiError {
  if (status === 401 || status === 403) {
    console.error("[kakao] REST API 키가 올바르지 않습니다. KAKAO_REST_API_KEY를 확인해 주세요.");
    return new ApiError(500, UNAVAILABLE_MESSAGE);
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
    console.error("[kakao] KAKAO_REST_API_KEY 환경 변수가 설정되지 않았습니다.");
    throw new ApiError(500, UNAVAILABLE_MESSAGE);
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
