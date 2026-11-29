import { expect, test } from "@playwright/test";

import { mockBookApi, search } from "./support/mockApi";

test.describe("도서 검색", () => {
  test("검색 전에는 빈 상태, Enter로 검색하면 10건씩 무한 스크롤로 끝까지 불러온다", async ({
    page,
  }) => {
    const calls = await mockBookApi(page);
    await page.goto("/");

    await expect(page.getByText("검색된 결과가 없습니다.")).toBeVisible();
    await expect(page.getByText("총 0건")).toBeVisible();

    await search(page, "미움받을 용기");

    const rows = page.getByRole("main").getByRole("listitem");
    await expect(rows).toHaveCount(10);
    await expect(page.getByText("총 25건")).toBeVisible();

    await rows.last().scrollIntoViewIfNeeded();
    await expect(rows).toHaveCount(20);
    await rows.last().scrollIntoViewIfNeeded();
    await expect(rows).toHaveCount(25);

    expect(calls.map((call) => call.page)).toEqual(["1", "2", "3"]);
  });

  test("상세보기는 아코디언으로 펼쳐지고 구매하기는 새 탭을 연다", async ({ page, context }) => {
    await context.route("https://search.daum.net/**", (route) =>
      route.fulfill({ body: "<title>다음 책</title>", contentType: "text/html" }),
    );
    await mockBookApi(page);
    await page.goto("/?query=하루키");

    const firstRow = page.getByRole("main").getByRole("listitem").first();
    await firstRow.getByRole("button", { name: "상세보기" }).click();

    await expect(firstRow.getByText("책 소개")).toBeVisible();
    await expect(firstRow.getByText("할인가")).toBeVisible();
    await expect(firstRow.getByRole("button", { name: "상세보기" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const [popup] = await Promise.all([
      context.waitForEvent("page"),
      firstRow.getByRole("link", { name: /구매하기/ }).click(),
    ]);
    expect(popup.url()).toContain("search.daum.net");

    await firstRow.getByRole("button", { name: "상세보기" }).click();
    await expect(firstRow.getByText("책 소개")).toBeHidden();
  });

  test("할인가가 없는 책은 상세에서 원가만 보여 준다", async ({ page }) => {
    await mockBookApi(page);
    await page.goto("/?query=하루키");

    const row = page
      .getByRole("main")
      .getByRole("listitem")
      .filter({ has: page.getByRole("heading", { name: "직업으로서의 소설가", exact: true }) });
    await row.getByRole("button", { name: "상세보기" }).click();

    await expect(row.getByText("원가")).toBeVisible();
    await expect(row.getByText("할인가")).toHaveCount(0);
  });

  test("검색 기록은 새로고침 뒤에도 남고, 눌러서 재검색하거나 지울 수 있다", async ({ page }) => {
    await mockBookApi(page);
    await page.goto("/");
    await search(page, "노르웨이 숲");
    await search(page, "무라카미 하루키");

    await page.reload();
    const input = page.getByRole("combobox", { name: "도서 검색어" });
    await input.fill("");
    await input.click();

    const history = page.getByRole("listbox", { name: "최근 검색어" });
    await expect(history.getByRole("option")).toHaveText(["무라카미 하루키", "노르웨이 숲"]);

    await history.getByRole("button", { name: "검색 기록 무라카미 하루키 삭제" }).click();
    await expect(history.getByRole("option")).toHaveText(["노르웨이 숲"]);

    await history.getByRole("option", { name: /노르웨이 숲/ }).click();
    await expect(page).toHaveURL(/query=%EB%85%B8%EB%A5%B4%EC%9B%A8%EC%9D%B4\+%EC%88%B2/);
    await expect(input).toHaveValue("노르웨이 숲");
  });

  test("상세 검색과 전체 검색은 서로를 초기화하고, 뒤로 가기는 이전 조건을 복원한다", async ({
    page,
  }) => {
    const calls = await mockBookApi(page);
    await page.goto("/");
    await search(page, "노르웨이 숲");
    await expect(page.getByText("총 25건")).toBeVisible();

    await page.getByRole("button", { name: "상세검색" }).click();
    const dialog = page.getByRole("dialog", { name: "상세 검색" });
    await dialog.getByRole("combobox", { name: "검색 조건" }).click();
    await dialog.getByRole("option", { name: "출판사" }).click();
    await dialog.getByPlaceholder("검색어 입력").fill("민음사");
    await dialog.getByRole("button", { name: "검색하기" }).click();

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/target=publisher/);
    await expect(page.getByRole("combobox", { name: "도서 검색어" })).toHaveValue("");
    await expect.poll(() => calls.at(-1)).toMatchObject({ query: "민음사", target: "publisher" });

    await search(page, "하루키");
    await expect(page).not.toHaveURL(/target=/);

    await page.goBack();
    await expect(page).toHaveURL(/target=publisher/);
    await expect(page.getByRole("combobox", { name: "도서 검색어" })).toHaveValue("");
  });
});
