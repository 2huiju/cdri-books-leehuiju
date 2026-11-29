import { expect, test } from "@playwright/test";

import { mockBookApi } from "./support/mockApi";

test.describe("내가 찜한 책", () => {
  test("찜한 책이 없으면 빈 상태를 보여 준다", async ({ page }) => {
    await page.goto("/wishlist");

    await expect(page.getByText("찜한 책이 없습니다.")).toBeVisible();
    await expect(page.getByText("총 0건")).toBeVisible();
  });

  test("찜한 책은 새로고침 뒤에도 남고, 해제하면 목록에서 빠진다", async ({ page }) => {
    await mockBookApi(page);
    await page.goto("/?query=하루키");

    await page.getByRole("button", { name: "미움받을 용기 찜하기" }).click();
    await page.getByRole("button", { name: "노르웨이의 숲 찜하기" }).click();

    await page.getByRole("link", { name: "내가 찜한 책" }).click();
    await expect(page).toHaveURL(/\/wishlist$/);

    const rows = page.getByRole("main").getByRole("listitem");
    await expect(rows).toHaveCount(2);
    await expect(page.getByText("총 2건")).toBeVisible();
    await expect(rows.first()).toContainText("노르웨이의 숲");

    await page.reload();
    await expect(rows).toHaveCount(2);

    await page.getByRole("button", { name: "노르웨이의 숲 찜 해제" }).click();
    await expect(rows).toHaveCount(1);
    await expect(page.getByText("총 1건")).toBeVisible();

    await page.getByRole("link", { name: "도서 검색" }).click();
    await expect(page.getByRole("button", { name: "미움받을 용기 찜 해제" })).toBeVisible();
  });
});
