import { describe, expect, it } from "vitest";

import { formatPrice, getDisplayPrice } from "./price";

describe("formatPrice", () => {
  it("세 자리마다 쉼표를 넣고 원을 붙인다", () => {
    expect(formatPrice(13300)).toBe("13,300원");
    expect(formatPrice(0)).toBe("0원");
  });
});

describe("getDisplayPrice", () => {
  it("할인가가 있으면 할인가를 쓴다", () => {
    expect(getDisplayPrice({ price: 16000, salePrice: 13500 })).toBe(13500);
  });

  it("할인가가 없으면 정가를 쓴다", () => {
    expect(getDisplayPrice({ price: 16000, salePrice: null })).toBe(16000);
  });
});
