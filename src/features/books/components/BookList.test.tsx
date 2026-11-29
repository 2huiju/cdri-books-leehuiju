import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { books } from "@/test/fixtures/books";

import type { BookCoverProps } from "../types/components";

/** 책 제목별 행 렌더 횟수. 행마다 표지를 한 번 그리므로 표지 대역에서 셈 */
const renderCounts = new Map<string, number>();

vi.mock("./BookCover", () => ({
  BookCover: ({ book, children }: BookCoverProps) => {
    renderCounts.set(book.title, (renderCounts.get(book.title) ?? 0) + 1);
    return <div>{children}</div>;
  },
}));

const firstPage = books.slice(0, 10);
const [first, second] = firstPage;

/** 테스트 설정이 먼저 불러 둔 모듈을 비우고, 표지 대역이 걸린 상태로 다시 불러옴 */
async function loadModules() {
  vi.resetModules();
  const [{ BookList }, { useWishlistStore }] = await Promise.all([
    import("./BookList"),
    import("../store/wishlistStore"),
  ]);

  return { BookList, useWishlistStore };
}

const countsOf = (targets: typeof books) => targets.map(({ title }) => renderCounts.get(title));

describe("BookList 렌더 범위", () => {
  let modules: Awaited<ReturnType<typeof loadModules>>;

  beforeEach(async () => {
    renderCounts.clear();
    modules = await loadModules();
  });

  it("찜을 토글해도 어떤 도서 행도 다시 그리지 않는다", async () => {
    const { BookList } = modules;
    const user = userEvent.setup();
    render(<BookList books={firstPage} />);

    await user.click(screen.getByRole("button", { name: `${first.title} 찜하기` }));

    expect(screen.getByRole("button", { name: `${first.title} 찜 해제` })).toBeInTheDocument();
    expect(countsOf(firstPage)).toEqual(firstPage.map(() => 1));
  });

  it("다음 페이지가 붙으면 새로 들어온 행만 그린다", () => {
    const { BookList } = modules;
    const nextPage = books.slice(10, 20);
    const { rerender } = render(<BookList books={firstPage} />);

    rerender(<BookList books={[...firstPage, ...nextPage]} />);

    expect(countsOf(firstPage)).toEqual(firstPage.map(() => 1));
    expect(countsOf(nextPage)).toEqual(nextPage.map(() => 1));
  });

  it("다른 책을 찜 목록에서 빼도 나머지 행은 다시 그리지 않는다", () => {
    const { BookList, useWishlistStore } = modules;
    useWishlistStore.setState({ books: [first, second] });
    render(<BookList books={firstPage} />);

    act(() => useWishlistStore.getState().toggle(second));

    expect(screen.getByRole("button", { name: `${second.title} 찜하기` })).toBeInTheDocument();
    expect(countsOf(firstPage)).toEqual(firstPage.map(() => 1));
  });
});
