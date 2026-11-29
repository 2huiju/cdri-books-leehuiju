import { describe, expect, it } from "vitest";

import { kakaoDocuments } from "@/test/fixtures/kakaoBooks";

import { isOptimizableThumbnail, toLargeThumbnail } from "./thumbnail";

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

describe("toLargeThumbnail", () => {
  it("기본 썸네일 주소의 크기 구간만 큰 표지용으로 바꾼다", () => {
    expect(toLargeThumbnail(kakaoDocuments[0].thumbnail)).toBe(
      "https://search1.kakaocdn.net/thumb/R420x0.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1467038",
    );
  });

  it.each([
    ["다른 호스트", "https://t1.daumcdn.net/thumb/R120x174.q85/?fname=a"],
    ["크기 구간이 다른 주소", "https://search1.kakaocdn.net/thumb/C200x300/?fname=a"],
    ["빈 값", ""],
  ])("%s는 그대로 둔다", (_, src) => {
    expect(toLargeThumbnail(src)).toBe(src);
  });
});
