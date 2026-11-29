export interface SearchHistoryState {
  /** 최근 검색어가 앞 */
  keywords: string[];
}

export interface SearchHistoryActions {
  add: (keyword: string) => void;
  remove: (keyword: string) => void;
}

export type SearchHistoryStore = SearchHistoryState & SearchHistoryActions;
