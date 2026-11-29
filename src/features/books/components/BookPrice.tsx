import type { BookPriceProps } from "../types/components";
import { formatPrice } from "../utils/price";

/** 상세 영역의 가격 표. 할인가가 없으면 정가 한 줄만 노출 */
export function BookPrice({ book }: BookPriceProps) {
  const hasDiscount = book.salePrice !== null;

  return (
    <dl className="grid grid-cols-[auto_auto] items-center justify-end gap-x-2 gap-y-2 text-right">
      <dt className="text-small leading-[22px] text-text-subtitle">원가</dt>
      <dd
        className={
          hasDiscount
            ? "text-title3 font-[350] text-text-primary line-through"
            : "text-title3 text-text-primary"
        }
      >
        {formatPrice(book.price)}
      </dd>
      {hasDiscount && (
        <>
          <dt className="text-small leading-[22px] text-text-subtitle">할인가</dt>
          <dd className="text-title3 text-text-primary">{formatPrice(book.salePrice ?? 0)}</dd>
        </>
      )}
    </dl>
  );
}
