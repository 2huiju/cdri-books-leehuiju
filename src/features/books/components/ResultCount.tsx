import { formatNumber } from "@/shared/lib/format";
import { Skeleton } from "@/shared/ui";

import type { ResultCountProps } from "../types/components";

/** count가 null이면 아직 건수를 모르는 상태라 숫자 자리를 비워 둠 */
export function ResultCount({ label, count }: ResultCountProps) {
  return (
    <p className="flex gap-4 text-caption text-text-primary" aria-live="polite">
      <span>{label}</span>
      {count === null ? (
        <Skeleton className="my-1 h-4 w-12" />
      ) : (
        <span className="font-normal">
          총 <span className="text-primary">{formatNumber(count)}</span>건
        </span>
      )}
    </p>
  );
}
