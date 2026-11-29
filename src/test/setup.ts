import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { createElement, type ComponentProps } from "react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";

import { useWishlistStore } from "@/features/books";
import { useSearchHistoryStore } from "@/features/search";

import { MockIntersectionObserver, resetIntersectionObservers } from "./mocks/intersectionObserver";
import { setMockUrl } from "./mocks/navigation";
import { server } from "./mocks/server";

vi.mock("next/navigation", () => import("./mocks/navigation"));

vi.mock("next/image", () => ({
  default: ({ src, alt, width, height, className, onError }: ComponentProps<"img">) =>
    createElement("img", { src, alt, width, height, className, onError }),
}));

vi.mock("next/link", () => ({
  default: (props: ComponentProps<"a">) => createElement("a", props),
}));

vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetIntersectionObservers();
  // Route Handler 테스트는 node 환경이라 window가 없음
  if (typeof window !== "undefined") window.localStorage.clear();
  useWishlistStore.setState({ books: [], hasHydrated: false });
  useSearchHistoryStore.setState({ keywords: [] });
  setMockUrl("/");
});

afterAll(() => server.close());
