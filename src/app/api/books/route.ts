import { type NextRequest } from "next/server";

import { parseSearchRequest, searchKakaoBooks } from "@/features/books/server";
import { ApiError } from "@/shared/lib/http";
import type { ApiErrorBody } from "@/shared/types/http";

/** 같은 조건 재요청은 브라우저 HTTP 캐시에서 1분간 응답 */
const CACHE_CONTROL = "private, max-age=60";

/**
 * 카카오 책 검색 프록시. REST API 키를 서버에만 두기 위해 브라우저는 이 경로만 호출
 */
export async function GET(request: NextRequest) {
  // 요청 값 접근은 try 밖에서. 빌드 시 사전 렌더 중단 신호를 catch가 삼키지 않게 함
  const { searchParams } = request.nextUrl;

  try {
    const { params, page } = parseSearchRequest(searchParams);
    const result = await searchKakaoBooks(params, page);

    return Response.json(result, { headers: { "Cache-Control": CACHE_CONTROL } });
  } catch (error) {
    if (error instanceof ApiError) {
      return Response.json({ message: error.message } satisfies ApiErrorBody, {
        status: error.status,
      });
    }

    console.error("[api/books]", error);
    return Response.json({ message: "도서 검색 중 문제가 발생했습니다." } satisfies ApiErrorBody, {
      status: 500,
    });
  }
}
