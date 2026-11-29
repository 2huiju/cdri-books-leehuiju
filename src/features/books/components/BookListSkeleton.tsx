import { Skeleton } from "@/shared/ui";

import { PAGE_SIZE } from "../constants/search";
import type { BookListSkeletonProps } from "../types/components";
import { BOOK_ROW } from "./bookRowStyles";

/** 실제 행과 같은 배치(BOOK_ROW)로 그려 로딩 전후 레이아웃 이동을 없앰 */
export function BookListSkeleton({ count = PAGE_SIZE }: BookListSkeletonProps) {
  return (
    <ul aria-hidden="true" className="flex flex-col">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className={BOOK_ROW.container}>
          <Skeleton className="h-[68px] w-12 rounded-none" />
          <div className={BOOK_ROW.info}>
            <div className="flex flex-col gap-2 md:flex-1 lg:flex-row lg:items-center lg:gap-4">
              <Skeleton className="h-[18px] w-40 max-w-full" />
              <Skeleton className="h-3.5 w-24" />
            </div>
            <Skeleton className="h-[18px] w-20 md:ml-4 lg:ml-6" />
          </div>
          <div className={BOOK_ROW.actions}>
            <Skeleton className="h-12 flex-1 rounded-lg md:w-[115px] md:flex-none" />
            <Skeleton className="h-12 flex-1 rounded-lg md:w-[115px] md:flex-none" />
          </div>
        </li>
      ))}
    </ul>
  );
}
