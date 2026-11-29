import { http, HttpResponse } from "msw";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createKakaoResponse } from "@/test/fixtures/kakaoBooks";
import { server } from "@/test/mocks/server";

import { searchKakaoBooks } from "./kakaoBookClient";

const KAKAO_URL = "https://dapi.kakao.com/v3/search/book";

describe("searchKakaoBooks", () => {
  beforeEach(() => {
    vi.stubEnv("KAKAO_REST_API_KEY", "test-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("REST API 키를 헤더에 싣고 검색 조건을 쿼리로 보낸다", async () => {
    let received: Request | undefined;
    server.use(
      http.get(KAKAO_URL, ({ request }) => {
        received = request;
        return HttpResponse.json(createKakaoResponse(2));
      }),
    );

    await searchKakaoBooks({ query: "하루키", target: "person" }, 2);

    const url = new URL(received?.url ?? "");
    expect(received?.headers.get("Authorization")).toBe("KakaoAK test-key");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      query: "하루키",
      target: "person",
      page: "2",
      size: "10",
    });
  });

  it("전체 검색이면 target을 보내지 않는다", async () => {
    let received: Request | undefined;
    server.use(
      http.get(KAKAO_URL, ({ request }) => {
        received = request;
        return HttpResponse.json(createKakaoResponse(1));
      }),
    );

    await searchKakaoBooks({ query: "하루키" }, 1);

    expect(new URL(received?.url ?? "").searchParams.has("target")).toBe(false);
  });

  it("응답을 도서 목록·전체 건수·마지막 페이지 여부로 변환한다", async () => {
    server.use(http.get(KAKAO_URL, () => HttpResponse.json(createKakaoResponse(3))));

    const result = await searchKakaoBooks({ query: "하루키" }, 3);

    expect(result.books).toHaveLength(5);
    expect(result).toMatchObject({ totalCount: 25, page: 3, isEnd: true });
  });

  it("카카오가 is_end=false를 주더라도 page 상한 50에서는 마지막으로 본다", async () => {
    server.use(
      http.get(KAKAO_URL, () =>
        HttpResponse.json({
          ...createKakaoResponse(1),
          meta: { total_count: 9999, pageable_count: 1000, is_end: false },
        }),
      ),
    );

    const result = await searchKakaoBooks({ query: "a" }, 50);

    expect(result.isEnd).toBe(true);
  });

  it("환경 변수에 키가 없으면 호출하지 않고 500 오류를 던진다", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("KAKAO_REST_API_KEY", "");

    await expect(searchKakaoBooks({ query: "a" }, 1)).rejects.toMatchObject({ status: 500 });
  });

  it.each([
    [401, 500],
    [429, 429],
    [400, 400],
    [503, 502],
  ])("카카오 응답 %i는 %i 오류로 바꾼다", async (kakaoStatus, expected) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    server.use(
      http.get(KAKAO_URL, () =>
        HttpResponse.json({ errorType: "Error", message: "kakao error" }, { status: kakaoStatus }),
      ),
    );

    await expect(searchKakaoBooks({ query: "a" }, 1)).rejects.toMatchObject({ status: expected });
  });
});
