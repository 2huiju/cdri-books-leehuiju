import { describe, expect, it } from "vitest";

import { kakaoDocuments } from "@/test/fixtures/kakaoBooks";

import { isOptimizableThumbnail } from "./thumbnail";

describe("isOptimizableThumbnail", () => {
  it("카카오 썸네일 주소는 최적화 대상이다", () => {
    expect(isOptimizableThumbnail(kakaoDocuments[0].thumbnail)).toBe(true);
  });

  it.each([
    ["다른 호스트", "https://t1.daumcdn.net/lbook/image/1467038"],
    ["http 주소", "http://search1.kakaocdn.net/thumb/R120x174.q85/?fname=a"],
    ["주소가 아닌 값", "not-a-url"],
  ])("%s는 최적화 없이 원본 그대로 쓴다", (_, src) => {
    expect(isOptimizableThumbnail(src)).toBe(false);
  });
});
