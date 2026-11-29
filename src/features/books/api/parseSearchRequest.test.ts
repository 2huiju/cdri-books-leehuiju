import { describe, expect, it } from "vitest";

import { ApiError } from "@/shared/lib/http";

import { parseSearchRequest } from "./parseSearchRequest";

const parse = (query: string) => parseSearchRequest(new URLSearchParams(query));

describe("parseSearchRequest", () => {
  it("검색어 앞뒤 공백을 지우고 page 기본값 1을 쓴다", () => {
    expect(parse("query=%20하루키%20")).toEqual({
      params: { query: "하루키", target: undefined },
      page: 1,
    });
  });

  it("상세 검색 조건과 페이지를 읽는다", () => {
    expect(parse("query=민음사&target=publisher&page=3")).toEqual({
      params: { query: "민음사", target: "publisher" },
      page: 3,
    });
  });

  it.each([
    ["검색어 없음", ""],
    ["공백뿐인 검색어", "query=%20%20"],
    ["지원하지 않는 target", "query=a&target=isbn"],
    ["0 이하 page", "query=a&page=0"],
    ["상한을 넘는 page", "query=a&page=51"],
    ["정수가 아닌 page", "query=a&page=1.5"],
  ])("%s이면 400 오류를 던진다", (_, query) => {
    expect(() => parse(query)).toThrowError(ApiError);
    expect(() => parse(query)).toThrowError(expect.objectContaining({ status: 400 }));
  });
});
