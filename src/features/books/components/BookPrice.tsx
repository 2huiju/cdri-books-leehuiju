import { cn } from "@/shared/lib/cn";

import type { BookPriceProps } from "../types/components";
import { formatPrice } from "../utils/price";

const LABEL = "text-small text-text-subtitle leading-[22px]";
const AMOUNT = "text-title3 text-text-primary";

/** 상세 영역의 가격 표. 할인가가 없으면 정가 한 줄만 노출 */
export function BookPrice({ book: { price, salePrice } }: BookPriceProps) {
  return (
    <dl className="grid grid-cols-[auto_auto] items-center justify-end gap-2 text-right">
      <dt className={LABEL}>원가</dt>
      <dd className={cn(AMOUNT, salePrice !== null && "font-[350] line-through")}>
        {formatPrice(price)}
      </dd>
      {salePrice !== null && (
        <>
          <dt className={LABEL}>할인가</dt>
          <dd className={AMOUNT}>{formatPrice(salePrice)}</dd>
        </>
      )}
    </dl>
  );
}
