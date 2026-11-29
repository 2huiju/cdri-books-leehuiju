import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { books } from "@/test/fixtures/books";

import { BookCover } from "./BookCover";

const [book] = books;
const withoutThumbnail = books.find(({ thumbnail }) => thumbnail === "") ?? book;

describe("BookCover", () => {
  it("목록에서는 카카오가 준 썸네일을 그대로 쓴다", () => {
    render(<BookCover book={book} size="sm" />);

    expect(screen.getByRole("img", { name: "미움받을 용기 표지" })).toHaveAttribute(
      "src",
      book.thumbnail,
    );
  });

  it("펼친 행에서는 큰 표지를 요청하고, 실패하면 기본 썸네일로 돌아간다", () => {
    render(<BookCover book={book} size="lg" />);
    const image = screen.getByRole("img", { name: "미움받을 용기 표지" });
    expect(image).toHaveAttribute("src", expect.stringContaining("/thumb/R420x0.q85/"));

    fireEvent.error(image);

    expect(screen.getByRole("img", { name: "미움받을 용기 표지" })).toHaveAttribute(
      "src",
      book.thumbnail,
    );
  });

  it("표지가 없는 책은 이미지 대신 안내 문구를 보여 준다", () => {
    render(<BookCover book={withoutThumbnail} size="sm" />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("표지 없음")).toBeInTheDocument();
  });
});
