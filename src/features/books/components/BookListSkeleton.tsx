import { Skeleton } from "@/shared/ui";

import { PAGE_SIZE } from "../constants/search";
import type { BookListSkeletonProps } from "../types/components";

/** 실제 행과 같은 높이·배치로 그려 로딩 전후 레이아웃 이동을 없앰 */
export function BookListSkeleton({ count = PAGE_SIZE }: BookListSkeletonProps) {
  return (
    <ul aria-hidden="true" className="flex flex-col">
      {Array.from({ length: count }, (_, index) => (
        <li
          key={index}
          className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 border-b border-divider px-1 py-4 md:flex md:h-[100px] md:gap-0 md:py-0 md:pr-4 md:pl-4 lg:pl-12"
        >
          <Skeleton className="h-[68px] w-12 rounded-none" />
          <div className="flex flex-col gap-2 md:ml-5 md:flex-1 md:flex-row md:items-center md:gap-4 lg:ml-12">
            <Skeleton className="h-[18px] w-40 max-w-full" />
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-[18px] w-20 md:ml-auto" />
          </div>
          <div className="col-span-2 flex gap-2 md:ml-6 lg:ml-14">
            <Skeleton className="h-12 flex-1 rounded-lg md:w-[115px] md:flex-none" />
            <Skeleton className="h-12 flex-1 rounded-lg md:w-[115px] md:flex-none" />
          </div>
        </li>
      ))}
    </ul>
  );
}
