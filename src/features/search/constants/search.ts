import type { SearchTarget } from "@/features/books";
import type { SelectOption } from "@/shared/types/ui";

export const MAX_SEARCH_HISTORY = 8;

export const SEARCH_PARAM = {
  query: "query",
  target: "target",
} as const;

export const SEARCH_TARGET_OPTIONS: readonly SelectOption<SearchTarget>[] = [
  { value: "title", label: "제목" },
  { value: "person", label: "저자명" },
  { value: "publisher", label: "출판사" },
];

export const DEFAULT_SEARCH_TARGET: SearchTarget = "title";
