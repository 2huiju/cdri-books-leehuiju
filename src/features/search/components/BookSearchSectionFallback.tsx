import { ResultCount } from "@/features/books";
import { SearchIcon, Skeleton } from "@/shared/ui";

import { SEARCH_TITLE_ID, SearchTitle } from "./SearchTitle";

/**
 * URL의 검색 조건을 읽기 전에 내보내는 정적 틀. 실제 화면과 같은 자리·크기라
 * 조건을 읽은 뒤 교체되어도 화면이 움직이지 않음
 */
export function BookSearchSectionFallback() {
  return (
    <section aria-labelledby={SEARCH_TITLE_ID}>
      <SearchTitle />
      <div className="mt-5 flex items-center gap-4" aria-hidden="true">
        <div className="relative h-[50px] min-w-0 flex-1 rounded-[25px] bg-light-gray sm:max-w-[480px]">
          <SearchIcon className="absolute top-2.5 left-2.5 text-text-primary" />
        </div>
        <Skeleton className="h-9 w-[72px] rounded-lg" />
      </div>
      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={null} />
      </div>
    </section>
  );
}
