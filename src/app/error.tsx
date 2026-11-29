"use client";

import { PageContainer } from "@/shared/layout";
import type { ErrorBoundaryProps } from "@/shared/types/ui";
import { Button, EmptyState } from "@/shared/ui";

export default function RouteError({ retry }: ErrorBoundaryProps) {
  return (
    <PageContainer>
      <EmptyState message="화면을 표시하는 중 문제가 발생했습니다." className="mt-16 sm:mt-[120px]">
        <Button variant="secondary" onClick={() => retry()}>
          다시 시도
        </Button>
      </EmptyState>
    </PageContainer>
  );
}
