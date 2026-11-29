import type { ReactNode } from "react";

import type { BookSearchParams, SearchTarget } from "@/features/books";

export interface SearchBoxProps {
  /** 전체 검색으로 조회 중인 검색어. 상세 검색 중이면 빈 문자열 */
  keyword: string;
  /** 조회 조건이 바뀌었는지 판별하는 값. 바뀌면 입력값을 keyword로 되돌림 */
  syncKey: string;
  onSearch: (keyword: string) => void;
}

export interface SearchHistoryListProps {
  id: string;
  keywords: string[];
  activeIndex: number;
  onSelect: (keyword: string) => void;
  onRemove: (keyword: string) => void;
}

export interface DetailSearchProps {
  /** 상세 검색으로 조회 중인 조건. 전체 검색 중이면 undefined */
  current?: DetailSearchValue;
  onSearch: (value: DetailSearchValue) => void;
}

export interface DetailSearchValue {
  target: SearchTarget;
  keyword: string;
}

export interface DetailSearchPopoverProps extends DetailSearchProps {
  onClose: () => void;
}

export interface SearchResultsEmptyProps {
  message: string;
  children?: ReactNode;
}

export interface SearchResultsProps {
  params: BookSearchParams;
}
