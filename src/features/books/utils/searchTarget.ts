import { SEARCH_TARGETS } from "../constants/search";
import type { SearchTarget } from "../types/book";

export function isSearchTarget(value: string | null | undefined): value is SearchTarget {
  return SEARCH_TARGETS.includes(value as SearchTarget);
}
