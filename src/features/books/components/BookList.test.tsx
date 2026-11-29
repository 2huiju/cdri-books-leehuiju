import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { books } from "@/test/fixtures/books";

import type * as PriceModule from "../utils/price";

// 접힌 행은 그릴 때마다 가격을 한 번 포맷하므로, 호출 횟수가 곧 행 렌더 횟수
vi.mock("../utils/price", async (importOriginal) => {
  const original = await importOriginal<typeof PriceModule>();
  return { ...original, formatPrice: vi.fn(original.formatPrice) };
});

const firstPage = books.slice(0, 10);

/** 테스트 설정이 먼저 불러 둔 모듈을 비우고, 가격 유틸 대역이 걸린 상태로 다시 불러옴 */
async function loadModules() {
  vi.resetModules();
  const [{ BookList }, { formatPrice }, { useWishlistStore }] = await Promise.all([
    import("./BookList"),
    import("../utils/price"),
    import("../store/wishlistStore"),
  ]);

  return { BookList, formatPrice: vi.mocked(formatPrice), useWishlistStore };
}

describe("BookList 렌더 범위", () => {
  let modules: Awaited<ReturnType<typeof loadModules>>;

  beforeEach(async () => {
    modules = await loadModules();
  });

  it("찜을 토글해도 도서 행은 다시 그리지 않는다", async () => {
    const { BookList, formatPrice } = modules;
    const user = userEvent.setup();
    render(<BookList books={firstPage} />);
    expect(formatPrice).toHaveBeenCalledTimes(10);

    await user.click(screen.getByRole("button", { name: "미움받을 용기 찜하기" }));

    expect(screen.getByRole("button", { name: "미움받을 용기 찜 해제" })).toBeInTheDocument();
    expect(formatPrice).toHaveBeenCalledTimes(10);
  });

  it("다음 페이지가 붙으면 새로 들어온 행만 그린다", () => {
    const { BookList, formatPrice } = modules;
    const { rerender } = render(<BookList books={firstPage} />);

    rerender(<BookList books={books.slice(0, 20)} />);

    expect(formatPrice).toHaveBeenCalledTimes(20);
  });

  it("다른 책을 찜 목록에서 빼도 나머지 행은 다시 그리지 않는다", () => {
    const { BookList, formatPrice, useWishlistStore } = modules;
    useWishlistStore.setState({ books: [firstPage[0], firstPage[1]] });
    render(<BookList books={firstPage} />);

    act(() => useWishlistStore.getState().toggle(firstPage[1]));

    expect(
      screen.getByRole("button", { name: `${firstPage[1].title} 찜하기` }),
    ).toBeInTheDocument();
    expect(formatPrice).toHaveBeenCalledTimes(10);
  });
});
