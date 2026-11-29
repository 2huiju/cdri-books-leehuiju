import { cn } from "@/shared/lib/cn";
import type { PageContainerProps } from "@/shared/types/ui";

/** 시안의 960px 본문 폭. 좁은 화면에서는 좌우 여백만 남기고 꽉 채움 */
export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <main
      className={cn(
        "mx-auto w-full max-w-content px-4 pt-8 pb-24 sm:px-6 sm:pt-20 lg:px-0",
        className,
      )}
    >
      {children}
    </main>
  );
}
