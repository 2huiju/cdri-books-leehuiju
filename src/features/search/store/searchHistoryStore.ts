import { create } from "zustand";
import { persist } from "zustand/middleware";

import { createPersistStorage } from "@/shared/lib/createPersistStorage";

import type { SearchHistoryState, SearchHistoryStore } from "../types/searchHistory";
import { addKeyword, removeKeyword } from "../utils/searchHistory";

export const SEARCH_HISTORY_STORAGE_KEY = "certicos-books:search-history";

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  persist(
    (set) => ({
      keywords: [],
      add: (keyword) => set(({ keywords }) => ({ keywords: addKeyword(keywords, keyword) })),
      remove: (keyword) => set(({ keywords }) => ({ keywords: removeKeyword(keywords, keyword) })),
    }),
    {
      name: SEARCH_HISTORY_STORAGE_KEY,
      version: 1,
      storage: createPersistStorage<SearchHistoryState>(),
      partialize: ({ keywords }) => ({ keywords }),
      merge: (persisted, current) => {
        const keywords = (persisted as Partial<SearchHistoryState> | undefined)?.keywords;
        return { ...current, keywords: Array.isArray(keywords) ? keywords : [] };
      },
      skipHydration: true,
    },
  ),
);
