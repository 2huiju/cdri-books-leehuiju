import Link from "next/link";

import { ROUTES } from "@/shared/constants/routes";
import { PageContainer } from "@/shared/layout";
import { buttonStyles, EmptyState } from "@/shared/ui";

export default function NotFound() {
  return (
    <PageContainer>
      <EmptyState message="페이지를 찾을 수 없습니다." className="mt-16 sm:mt-[120px]">
        <Link href={ROUTES.search} className={buttonStyles({ variant: "secondary" })}>
          도서 검색으로 이동
        </Link>
      </EmptyState>
    </PageContainer>
  );
}
