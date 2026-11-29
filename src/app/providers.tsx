"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useEffect, useState } from "react";

import { useWishlistStore, WISHLIST_STORAGE_KEY } from "@/features/books";
import { SEARCH_HISTORY_STORAGE_KEY, useSearchHistoryStore } from "@/features/search";
import { createQueryClient } from "@/shared/lib/queryClient";
import type { ProvidersProps } from "@/shared/types/ui";

const PERSISTED_STORES = {
  [WISHLIST_STORAGE_KEY]: useWishlistStore,
  [SEARCH_HISTORY_STORAGE_KEY]: useSearchHistoryStore,
} as const;

/** localStorage에 저장한 찜 목록·검색 기록을 마운트 후 복원하고, 다른 탭의 변경도 반영 */
function usePersistedStores() {
  useEffect(() => {
    Object.values(PERSISTED_STORES).forEach((store) => void store.persist.rehydrate());

    const handleStorage = ({ key }: StorageEvent) => {
      if (key && key in PERSISTED_STORES) {
        void PERSISTED_STORES[key as keyof typeof PERSISTED_STORES].persist.rehydrate();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(createQueryClient);
  usePersistedStores();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
