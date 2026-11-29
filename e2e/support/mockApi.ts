import type { Page } from "@playwright/test";

import { createBookSearchPage } from "@/test/fixtures/books";

/** 투명 1×1 PNG. 표지 이미지 요청이 외부로 나가지 않게 대신 응답 */
const PIXEL = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);

export interface BookApiCall {
  query: string | null;
  target: string | null;
  page: string | null;
}

/** /api/books를 고정 데이터(25건, 3페이지)로 응답하고 받은 요청을 기록 */
export async function mockBookApi(page: Page): Promise<BookApiCall[]> {
  const calls: BookApiCall[] = [];

  await page.route("**/api/books?*", async (route) => {
    const { searchParams } = new URL(route.request().url());
    calls.push({
      query: searchParams.get("query"),
      target: searchParams.get("target"),
      page: searchParams.get("page"),
    });

    await route.fulfill({ json: createBookSearchPage(Number(searchParams.get("page") ?? "1")) });
  });

  await page.route("**/_next/image?*", (route) =>
    route.fulfill({ body: PIXEL, contentType: "image/png" }),
  );

  return calls;
}

export async function search(page: Page, keyword: string) {
  const input = page.getByRole("combobox", { name: "도서 검색어" });
  await input.fill(keyword);
  await input.press("Enter");
}
