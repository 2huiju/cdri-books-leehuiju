import { useEffect, useRef, type RefObject } from "react";

import type { UseIntersectionObserverOptions } from "@/shared/types/hooks";

/** 대상이 뷰포트(+rootMargin)에 들어오면 onIntersect 호출 */
export function useIntersectionObserver<T extends Element>({
  onIntersect,
  enabled = true,
  rootMargin = "0px",
}: UseIntersectionObserverOptions): RefObject<T | null> {
  const targetRef = useRef<T>(null);
  const handlerRef = useRef(onIntersect);

  useEffect(() => {
    handlerRef.current = onIntersect;
  });

  useEffect(() => {
    const target = targetRef.current;
    if (!enabled || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) handlerRef.current();
      },
      { rootMargin },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled, rootMargin]);

  return targetRef;
}
