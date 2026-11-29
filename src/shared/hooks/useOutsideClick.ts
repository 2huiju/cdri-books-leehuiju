import { useEffect, useRef, type RefObject } from "react";

/** ref 바깥에서 포인터를 누르면 호출. enabled=false면 리스너 미등록 */
export function useOutsideClick<T extends HTMLElement>(
  onOutside: () => void,
  enabled = true,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const handlerRef = useRef(onOutside);

  useEffect(() => {
    handlerRef.current = onOutside;
  });

  useEffect(() => {
    if (!enabled) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handlerRef.current();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [enabled]);

  return ref;
}
