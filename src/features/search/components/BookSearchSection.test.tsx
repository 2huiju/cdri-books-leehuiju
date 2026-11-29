import { act, screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";

import { WISHLIST_STORAGE_KEY } from "@/features/books";
import { createBookSearchPage, emptyBookSearchPage } from "@/test/fixtures/books";
import { intersect } from "@/test/mocks/intersectionObserver";
import { getMockUrl, setMockUrl } from "@/test/mocks/navigation";
import { BOOKS_API_URL, server } from "@/test/mocks/server";
import { renderWithProviders } from "@/test/render";

import { SEARCH_HISTORY_STORAGE_KEY, useSearchHistoryStore } from "../store/searchHistoryStore";
import { BookSearchSection } from "./BookSearchSection";

const getSearchInput = () => screen.getByRole("combobox", { name: "도서 검색어" });
const getRows = () => within(screen.getByRole("list")).getAllByRole("listitem");

async function searchFor(user: ReturnType<typeof renderWithProviders>["user"], keyword: string) {
  await user.clear(getSearchInput());
  await user.type(getSearchInput(), `${keyword}{Enter}`);
}

describe("도서 검색 초기 화면", () => {
  it("검색 전에는 결과 0건과 빈 상태 문구를 보여 준다", () => {
    renderWithProviders(<BookSearchSection />);

    expect(getSearchInput()).toHaveAttribute("placeholder", "검색어를 입력하세요");
    expect(screen.getByText("도서 검색 결과").parentElement).toHaveTextContent("총 0건");
    expect(screen.getByText("검색된 결과가 없습니다.")).toBeInTheDocument();
  });
});

describe("전체 검색", () => {
  it("Enter를 누르면 검색하고 첫 10건과 전체 건수를 보여 준다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "미움받을 용기");

    expect(await screen.findByRole("heading", { name: "미움받을 용기" })).toBeInTheDocument();
    expect(getRows()).toHaveLength(10);
    expect(screen.getByText("도서 검색 결과").parentElement).toHaveTextContent("총 25건");
    expect(getMockUrl().searchParams.get("query")).toBe("미움받을 용기");
    expect(getMockUrl().searchParams.has("target")).toBe(false);
  });

  it("공백만 입력하고 Enter를 누르면 검색하지 않는다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.type(getSearchInput(), "   {Enter}");

    expect(getMockUrl().search).toBe("");
    expect(useSearchHistoryStore.getState().keywords).toEqual([]);
  });

  it("결과가 없으면 빈 상태 문구를 보여 준다", async () => {
    server.use(http.get(BOOKS_API_URL, () => HttpResponse.json(emptyBookSearchPage)));
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "없는책");

    expect(await screen.findByText("검색된 결과가 없습니다.")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("요청이 실패하면 서버 메시지와 다시 시도 버튼을 보여 주고, 다시 시도하면 복구된다", async () => {
    server.use(
      http.get(
        BOOKS_API_URL,
        () =>
          HttpResponse.json(
            { message: "검색 요청이 많습니다. 잠시 후 다시 시도해 주세요." },
            { status: 429 },
          ),
        { once: true },
      ),
    );
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "하루키");
    expect(
      await screen.findByText("검색 요청이 많습니다. 잠시 후 다시 시도해 주세요."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "다시 시도" }));

    expect(await screen.findByRole("heading", { name: "미움받을 용기" })).toBeInTheDocument();
  });

  it("URL에 검색 조건이 있으면 그 조건으로 바로 조회하고 입력창을 채운다", async () => {
    setMockUrl("/?query=노르웨이의 숲");
    renderWithProviders(<BookSearchSection />);

    expect(getSearchInput()).toHaveValue("노르웨이의 숲");
    expect(await screen.findByRole("heading", { name: "노르웨이의 숲" })).toBeInTheDocument();
  });
});

describe("무한 스크롤", () => {
  it("목록 끝에 닿으면 다음 10건을 이어 붙이고, 마지막 페이지에서 멈춘다", async () => {
    const requestedPages: string[] = [];
    server.use(
      http.get(BOOKS_API_URL, ({ request }) => {
        const page = new URL(request.url).searchParams.get("page") ?? "1";
        requestedPages.push(page);
        return HttpResponse.json(createBookSearchPage(Number(page)));
      }),
    );
    const { user } = renderWithProviders(<BookSearchSection />);
    await searchFor(user, "하루키");
    await screen.findByRole("heading", { name: "미움받을 용기" });

    act(() => intersect(screen.getByTestId("infinite-scroll-trigger")));
    await waitFor(() => expect(getRows()).toHaveLength(20));

    act(() => intersect(screen.getByTestId("infinite-scroll-trigger")));
    await waitFor(() => expect(getRows()).toHaveLength(25));

    expect(screen.queryByTestId("infinite-scroll-trigger")).not.toBeInTheDocument();
    expect(requestedPages).toEqual(["1", "2", "3"]);
  });

  it("페이지 경계에서 같은 책이 다시 내려와도 한 번만 그린다", async () => {
    server.use(
      http.get(BOOKS_API_URL, ({ request }) => {
        const page = Number(new URL(request.url).searchParams.get("page") ?? "1");
        const first = createBookSearchPage(1);
        return HttpResponse.json(
          page === 1
            ? first
            : {
                ...createBookSearchPage(2),
                books: [first.books[9], ...createBookSearchPage(2).books],
              },
        );
      }),
    );
    const { user } = renderWithProviders(<BookSearchSection />);
    await searchFor(user, "하루키");
    await screen.findByRole("heading", { name: "미움받을 용기" });

    act(() => intersect(screen.getByTestId("infinite-scroll-trigger")));

    await waitFor(() => expect(getRows()).toHaveLength(20));
  });
});

describe("조회 상한", () => {
  it("상한에 닿아 목록이 전체 건수보다 먼저 끝나면 이유를 안내한다", async () => {
    server.use(
      http.get(BOOKS_API_URL, () =>
        HttpResponse.json({
          ...createBookSearchPage(1),
          page: 50,
          isEnd: true,
          totalCount: 340797,
        }),
      ),
    );
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "a");

    expect(await screen.findByText(/최대 500건까지 볼 수 있습니다/)).toBeInTheDocument();
    expect(screen.getByText("도서 검색 결과").parentElement).toHaveTextContent("총 340,797건");
  });

  it("결과를 끝까지 다 본 경우에는 안내하지 않는다", async () => {
    server.use(http.get(BOOKS_API_URL, () => HttpResponse.json(createBookSearchPage(3))));
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "a");
    await screen.findByText("총", { exact: false });

    expect(screen.queryByText(/최대 500건까지/)).not.toBeInTheDocument();
  });
});

describe("검색 기록", () => {
  it("검색한 순서의 역순으로 쌓이고 localStorage에 저장된다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await searchFor(user, "노르웨이 숲");
    await searchFor(user, "무라카미 하루키");
    await user.clear(getSearchInput());

    const options = within(screen.getByRole("listbox", { name: "최근 검색어" })).getAllByRole(
      "option",
    );
    expect(options.map((option) => option.textContent)).toEqual(["무라카미 하루키", "노르웨이 숲"]);
    expect(window.localStorage.getItem(SEARCH_HISTORY_STORAGE_KEY)).toContain("무라카미 하루키");
  });

  it("기록을 누르면 그 검색어로 다시 검색한다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());
    await user.click(screen.getByRole("option", { name: /무라카미 하루키/ }));

    expect(getSearchInput()).toHaveValue("무라카미 하루키");
    expect(getMockUrl().searchParams.get("query")).toBe("무라카미 하루키");
    expect(useSearchHistoryStore.getState().keywords[0]).toBe("무라카미 하루키");
    expect(screen.queryByRole("listbox", { name: "최근 검색어" })).not.toBeInTheDocument();
  });

  it("X 버튼은 해당 기록만 지우고 검색하지 않는다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());
    await user.click(screen.getByRole("button", { name: "검색 기록 노르웨이 숲 삭제" }));

    expect(useSearchHistoryStore.getState().keywords).toEqual(["무라카미 하루키"]);
    expect(getMockUrl().search).toBe("");
  });

  it("방향키로 기록을 고르고 Enter로 검색한다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");

    expect(getMockUrl().searchParams.get("query")).toBe("무라카미 하루키");
  });

  it("방향키로 고른 기록을 Delete 키로 지운다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());
    await user.keyboard("{ArrowDown}{Delete}");

    expect(useSearchHistoryStore.getState().keywords).toEqual(["무라카미 하루키"]);
    expect(screen.getByRole("option", { name: /무라카미 하루키/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await user.keyboard("{Delete}");

    expect(useSearchHistoryStore.getState().keywords).toEqual([]);
    expect(screen.queryByRole("listbox", { name: "최근 검색어" })).not.toBeInTheDocument();
  });

  it("기록 위에 마우스를 올려 둔 채 Enter를 눌러도 입력한 검색어로 검색한다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.type(getSearchInput(), "하루키");
    await user.hover(screen.getByRole("option", { name: /노르웨이 숲/ }));
    await user.keyboard("{Enter}");

    expect(getMockUrl().searchParams.get("query")).toBe("하루키");
  });

  it("마지막 기록을 X로 지운 뒤 Enter를 눌러도 입력한 검색어로 검색한다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲", "무라카미 하루키"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.type(getSearchInput(), "하루키");
    await user.keyboard("{ArrowUp}");
    await user.click(screen.getByRole("button", { name: "검색 기록 무라카미 하루키 삭제" }));
    await user.keyboard("{Enter}");

    expect(getMockUrl().searchParams.get("query")).toBe("하루키");
    expect(getSearchInput()).not.toHaveAttribute("aria-activedescendant");
  });

  it("Tab으로 검색창을 벗어나면 목록이 닫힌다", async () => {
    useSearchHistoryStore.setState({ keywords: ["노르웨이 숲"] });
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());
    expect(screen.getByRole("listbox", { name: "최근 검색어" })).toBeInTheDocument();

    await user.tab();

    expect(screen.queryByRole("listbox", { name: "최근 검색어" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "상세검색" })).toHaveFocus();
  });

  it("기록이 없으면 목록을 띄우지 않는다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(getSearchInput());

    expect(screen.queryByRole("listbox", { name: "최근 검색어" })).not.toBeInTheDocument();
  });
});

describe("상세 검색", () => {
  it("상세검색 버튼을 누르면 팝업이 뜨고, 조건을 누르면 나머지 옵션이 보인다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    const dialog = screen.getByRole("dialog", { name: "상세 검색" });
    await user.click(within(dialog).getByRole("combobox", { name: "검색 조건" }));

    expect(within(dialog).getByPlaceholderText("검색어 입력")).toBeInTheDocument();
    expect(
      within(dialog)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["저자명", "출판사"]);
  });

  it("검색하기를 누르면 팝업이 닫히고 고른 조건으로 조회하며 전체 검색어는 비운다", async () => {
    const requests: URLSearchParams[] = [];
    server.use(
      http.get(BOOKS_API_URL, ({ request }) => {
        requests.push(new URL(request.url).searchParams);
        return HttpResponse.json(createBookSearchPage(1));
      }),
    );
    const { user } = renderWithProviders(<BookSearchSection />);
    await searchFor(user, "노르웨이 숲");
    await screen.findByRole("heading", { name: "미움받을 용기" });

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    await user.click(screen.getByRole("combobox", { name: "검색 조건" }));
    await user.click(screen.getByRole("option", { name: "저자명" }));
    await user.type(screen.getByPlaceholderText("검색어 입력"), "무라카미 하루키");
    await user.click(screen.getByRole("button", { name: "검색하기" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(getSearchInput()).toHaveValue("");
    await waitFor(() =>
      expect(Object.fromEntries(requests.at(-1) ?? [])).toMatchObject({
        query: "무라카미 하루키",
        target: "person",
      }),
    );
    expect(useSearchHistoryStore.getState().keywords).toEqual(["노르웨이 숲"]);
  });

  it("상세 검색 중에 전체 검색을 하면 상세 조건이 초기화된다", async () => {
    setMockUrl("/?query=민음사&target=publisher");
    const { user } = renderWithProviders(<BookSearchSection />);
    expect(getSearchInput()).toHaveValue("");

    await searchFor(user, "하루키");

    expect(getMockUrl().searchParams.get("query")).toBe("하루키");
    expect(getMockUrl().searchParams.has("target")).toBe(false);

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    expect(screen.getByRole("combobox", { name: "검색 조건" })).toHaveTextContent("제목");
    expect(screen.getByPlaceholderText("검색어 입력")).toHaveValue("");
  });

  it("전체 검색창에 입력만 해 둔 글자도 상세 검색을 하면 비운다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);
    await user.type(getSearchInput(), "입력만 한 글자");

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    await user.type(screen.getByPlaceholderText("검색어 입력"), "민음사");
    await user.click(screen.getByRole("button", { name: "검색하기" }));

    expect(getMockUrl().searchParams.get("target")).toBe("title");
    expect(getSearchInput()).toHaveValue("");
  });

  it("상세검색 버튼을 다시 누르면 팝업이 닫힌다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);
    const trigger = screen.getByRole("button", { name: "상세검색" });

    await user.click(trigger);
    await user.click(trigger);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("검색어 없이 검색하기를 누르면 조회하지 않고 팝업을 유지한다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    await user.click(screen.getByRole("button", { name: "검색하기" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(getMockUrl().search).toBe("");
  });

  it("닫기 버튼과 Escape로 닫힌다", async () => {
    const { user } = renderWithProviders(<BookSearchSection />);

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    await user.click(screen.getByRole("button", { name: "상세 검색 닫기" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "상세검색" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("결과 리스트", () => {
  async function renderResults() {
    const view = renderWithProviders(<BookSearchSection />);
    await searchFor(view.user, "하루키");
    await screen.findByRole("heading", { name: "미움받을 용기" });
    return view;
  }

  it("구매하기는 도서 상세 페이지를 새 탭으로 연다", async () => {
    await renderResults();

    const link = screen.getByRole("link", { name: "미움받을 용기 구매하기 (새 탭)" });

    expect(link).toHaveAttribute("href", expect.stringContaining("bookId=1467038"));
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("상세보기를 누르면 책 소개와 원가·할인가가 펼쳐지고, 다시 누르면 접힌다", async () => {
    const { user } = await renderResults();
    const row = getRows()[0];

    await user.click(within(row).getByRole("button", { name: "상세보기" }));

    const expanded = getRows()[0];
    expect(within(expanded).getByRole("button", { name: "상세보기" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(within(expanded).getByText("책 소개")).toBeInTheDocument();
    expect(within(expanded).getByText("원가").nextElementSibling).toHaveTextContent("14,900원");
    expect(within(expanded).getByText("할인가").nextElementSibling).toHaveTextContent("13,410원");

    await user.click(within(expanded).getByRole("button", { name: "상세보기" }));

    expect(within(getRows()[0]).queryByText("책 소개")).not.toBeInTheDocument();
  });

  it("할인가가 없는 책은 상세에서 할인가를 노출하지 않는다", async () => {
    const { user } = await renderResults();
    const row = getRows()[2];
    expect(within(row).getByRole("heading")).toHaveTextContent("직업으로서의 소설가");
    expect(row).toHaveTextContent("14,000원");

    await user.click(within(row).getByRole("button", { name: "상세보기" }));

    const expanded = getRows()[2];
    expect(within(expanded).getByText("원가").nextElementSibling).toHaveTextContent("14,000원");
    expect(within(expanded).queryByText("할인가")).not.toBeInTheDocument();
  });

  it("하트를 누르면 찜 상태가 바뀌고 localStorage에 저장된다", async () => {
    const { user } = await renderResults();

    await user.click(screen.getByRole("button", { name: "미움받을 용기 찜하기" }));

    expect(screen.getByRole("button", { name: "미움받을 용기 찜 해제" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(window.localStorage.getItem(WISHLIST_STORAGE_KEY)).toContain("미움받을 용기");

    await user.click(screen.getByRole("button", { name: "미움받을 용기 찜 해제" }));

    expect(screen.getByRole("button", { name: "미움받을 용기 찜하기" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});
