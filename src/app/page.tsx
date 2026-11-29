import { Suspense } from "react";

import { BookSearchSection } from "@/features/search";
import { PageContainer } from "@/shared/layout";

export default function SearchPage() {
  return (
    <PageContainer>
      {/* 검색 조건을 URL에서 읽는 영역만 요청 시점에 그리고 나머지는 정적 셸로 제공 */}
      <Suspense fallback={null}>
        <BookSearchSection />
      </Suspense>
    </PageContainer>
  );
}
