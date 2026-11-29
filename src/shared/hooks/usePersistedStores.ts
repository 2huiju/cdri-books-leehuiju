import { useEffect } from "react";

import type { PersistedStores } from "@/shared/types/ui";

/**
 * localStorage에 저장한 스토어를 마운트 후 복원하고, 다른 탭에서 바뀐 값도 반영
 * @param stores 저장소 키 → 스토어. 컴포넌트 밖에서 만든 고정 객체를 넘길 것
 */
export function usePersistedStores(stores: PersistedStores) {
  useEffect(() => {
    Object.values(stores).forEach((store) => void store.persist.rehydrate());

    const handleStorage = ({ key }: StorageEvent) => {
      if (key && key in stores) void stores[key].persist.rehydrate();
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [stores]);
}
