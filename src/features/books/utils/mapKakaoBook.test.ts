import { describe, expect, it } from "vitest";

import { kakaoDocuments } from "@/test/fixtures/kakaoBooks";

import { mapKakaoBook } from "./mapKakaoBook";

const [sample] = kakaoDocuments;

describe("mapKakaoBook", () => {
  it("카카오 문서를 화면 도메인 타입으로 옮긴다", () => {
    expect(mapKakaoBook(sample)).toEqual({
      id: "8996991341 9788996991342",
      title: "미움받을 용기",
      authors: ["기시미 이치로", "고가 후미타케"],
      publisher: "인플루엔셜",
      contents: sample.contents,
      thumbnail: sample.thumbnail,
      price: 14900,
      salePrice: 13410,
      url: sample.url,
    });
  });

  it.each([
    ["판매가가 -1", -1],
    ["판매가가 0", 0],
    ["판매가가 정가와 같음", 14900],
    ["판매가가 정가보다 큼", 15000],
  ])("%s이면 할인 없음으로 본다", (_, salePrice) => {
    expect(mapKakaoBook({ ...sample, sale_price: salePrice }).salePrice).toBeNull();
  });

  it("ISBN이 비어 있으면 상세 URL을 식별자로 쓴다", () => {
    expect(mapKakaoBook({ ...sample, isbn: " " }).id).toBe(sample.url);
  });
});
