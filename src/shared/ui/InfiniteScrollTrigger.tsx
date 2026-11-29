"use client";

import { useIntersectionObserver } from "@/shared/hooks";
import type { InfiniteScrollTriggerProps } from "@/shared/types/ui";

/** 목록 끝에 두는 보이지 않는 감시 지점. 화면에 가까워지면 다음 묶음을 요청 */
export function InfiniteScrollTrigger({
  onLoadMore,
  hasMore,
  isLoading,
  rootMargin = "400px",
}: InfiniteScrollTriggerProps) {
  const ref = useIntersectionObserver<HTMLDivElement>({
    onIntersect: onLoadMore,
    enabled: hasMore && !isLoading,
    rootMargin,
  });

  if (!hasMore) return null;

  return (
    <div ref={ref} aria-hidden="true" data-testid="infinite-scroll-trigger" className="h-px" />
  );
}
