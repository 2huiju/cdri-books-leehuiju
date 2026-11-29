// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createKakaoResponse } from "@/test/fixtures/kakaoBooks";
import { server } from "@/test/mocks/server";

import { GET } from "./route";

const KAKAO_URL = "https://dapi.kakao.com/v3/search/book";
const request = (query: string) => new NextRequest(`http://localhost/api/books?${query}`);

describe("GET /api/books", () => {
  beforeEach(() => {
    vi.stubEnv("KAKAO_REST_API_KEY", "test-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("검색 결과 한 페이지를 내려준다", async () => {
    server.use(http.get(KAKAO_URL, () => HttpResponse.json(createKakaoResponse(1))));

    const response = await GET(request("query=하루키&page=1"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.books).toHaveLength(10);
    expect(body).toMatchObject({ totalCount: 25, page: 1, isEnd: false });
  });

  it("카카오 원본 필드 대신 화면용 필드만 내려준다", async () => {
    server.use(http.get(KAKAO_URL, () => HttpResponse.json(createKakaoResponse(1))));

    const { books } = await (await GET(request("query=하루키"))).json();

    expect(Object.keys(books[0]).sort()).toEqual(
      [
        "authors",
        "contents",
        "id",
        "price",
        "publisher",
        "salePrice",
        "thumbnail",
        "title",
        "url",
      ].sort(),
    );
  });

  it("서버 설정 문제는 원인을 감추고 일반 문구로 응답한다", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    server.use(http.get(KAKAO_URL, () => HttpResponse.json({}, { status: 401 })));

    const response = await GET(request("query=a"));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ message: "지금은 도서 검색을 사용할 수 없습니다." });
  });

  it("검색어가 없으면 카카오를 호출하지 않고 400을 준다", async () => {
    const response = await GET(request("query="));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ message: "검색어를 입력해 주세요." });
  });

  it("카카오 호출 한도 초과는 429로 전달한다", async () => {
    server.use(http.get(KAKAO_URL, () => HttpResponse.json({}, { status: 429 })));

    const response = await GET(request("query=a"));

    expect(response.status).toBe(429);
  });
});
