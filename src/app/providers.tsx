"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

import { useWishlistStore, WISHLIST_STORAGE_KEY } from "@/features/books";
import { SEARCH_HISTORY_STORAGE_KEY, useSearchHistoryStore } from "@/features/search";
import { usePersistedStores } from "@/shared/hooks";
import { createQueryClient } from "@/shared/lib/queryClient";
import type { PersistedStores, ProvidersProps } from "@/shared/types/ui";

const PERSISTED_STORES: PersistedStores = {
  [WISHLIST_STORAGE_KEY]: useWishlistStore,
  [SEARCH_HISTORY_STORAGE_KEY]: useSearchHistoryStore,
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(createQueryClient);
  usePersistedStores(PERSISTED_STORES);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
