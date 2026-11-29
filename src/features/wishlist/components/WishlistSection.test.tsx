import { act, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useWishlistStore } from "@/features/books";
import { books } from "@/test/fixtures/books";
import { intersect } from "@/test/mocks/intersectionObserver";
import { renderWithProviders } from "@/test/render";

import { WishlistSection } from "./WishlistSection";

const getRows = () => within(screen.getByRole("list")).getAllByRole("listitem");

function seed(count: number) {
  useWishlistStore.setState({ books: books.slice(0, count), hasHydrated: true });
}

describe("내가 찜한 책", () => {
  it("저장소 복원 전에는 빈 상태 문구 대신 로딩 상태를 보여 준다", () => {
    renderWithProviders(<WishlistSection />);

    expect(screen.getByRole("status", { name: "찜한 책 불러오는 중" })).toBeInTheDocument();
    expect(screen.queryByText("찜한 책이 없습니다.")).not.toBeInTheDocument();
  });

  it("찜한 책이 없으면 0건과 빈 상태 문구를 보여 준다", () => {
    seed(0);
    renderWithProviders(<WishlistSection />);

    expect(screen.getByText("찜한 책").parentElement).toHaveTextContent("총 0건");
    expect(screen.getByText("찜한 책이 없습니다.")).toBeInTheDocument();
  });

  it("찜한 책과 건수를 보여 준다", () => {
    seed(3);
    renderWithProviders(<WishlistSection />);

    expect(screen.getByText("찜한 책").parentElement).toHaveTextContent("총 3건");
    expect(getRows()).toHaveLength(3);
  });

  it("찜을 해제하면 목록과 건수에서 바로 빠진다", async () => {
    seed(3);
    const { user } = renderWithProviders(<WishlistSection />);

    await user.click(screen.getByRole("button", { name: "미움받을 용기 찜 해제" }));

    expect(getRows()).toHaveLength(2);
    expect(screen.getByText("찜한 책").parentElement).toHaveTextContent("총 2건");
    expect(screen.queryByRole("heading", { name: "미움받을 용기" })).not.toBeInTheDocument();
  });

  it("10권씩 보여 주고 목록 끝에 닿으면 다음 10권을 더 보여 준다", () => {
    seed(25);
    renderWithProviders(<WishlistSection />);
    expect(getRows()).toHaveLength(10);

    act(() => intersect(screen.getByTestId("infinite-scroll-trigger")));
    expect(getRows()).toHaveLength(20);

    act(() => intersect(screen.getByTestId("infinite-scroll-trigger")));
    expect(getRows()).toHaveLength(25);
    expect(screen.queryByTestId("infinite-scroll-trigger")).not.toBeInTheDocument();
  });
});
