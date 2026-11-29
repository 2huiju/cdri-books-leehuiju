import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import { isSearchTarget, type BookSearchParams } from "@/features/books";

import { SEARCH_PARAM } from "../constants/search";

/**
 * 검색 조건의 단일 출처를 URL로 둠. 새로고침·뒤로 가기·링크 공유에서 같은 결과를 복원
 */
export function useBookSearchParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get(SEARCH_PARAM.query)?.trim() ?? "";
  const rawTarget = searchParams.get(SEARCH_PARAM.target);
  const target = isSearchTarget(rawTarget) ? rawTarget : undefined;

  const params = useMemo<BookSearchParams>(() => ({ query, target }), [query, target]);

  const search = useCallback(
    (next: BookSearchParams) => {
      const nextParams = new URLSearchParams({ [SEARCH_PARAM.query]: next.query });
      if (next.target) nextParams.set(SEARCH_PARAM.target, next.target);

      router.push(`${pathname}?${nextParams}`, { scroll: false });
    },
    [pathname, router],
  );

  return { params, search };
}
