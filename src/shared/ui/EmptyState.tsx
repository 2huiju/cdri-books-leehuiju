import Image from "next/image";

import type { EmptyStateProps } from "@/shared/types/ui";

/** 건수 표시 아래에 놓이는 빈 상태. 위 간격은 시안의 초기 화면 기준 */
export function EmptyState({ message, children }: EmptyStateProps) {
  return (
    <div className="mt-16 flex flex-col items-center gap-6 text-center sm:mt-[120px]">
      <Image src="/images/iconBook.png" alt="" width={80} height={80} loading="eager" />
      <p className="text-caption font-normal text-text-secondary">{message}</p>
      {children}
    </div>
  );
}
