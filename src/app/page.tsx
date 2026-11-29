import { Suspense } from "react";

import { BookSearchSection, BookSearchSectionFallback } from "@/features/search";
import { PageContainer } from "@/shared/layout";

export default function SearchPage() {
  return (
    <PageContainer>
      {/* URL의 검색 조건은 요청 시점에만 알 수 있어, 그 전까지는 같은 모양의 정적 틀을 먼저 내보냄 */}
      <Suspense fallback={<BookSearchSectionFallback />}>
        <BookSearchSection />
      </Suspense>
    </PageContainer>
  );
}
