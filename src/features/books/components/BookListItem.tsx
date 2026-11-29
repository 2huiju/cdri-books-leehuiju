"use client";

import { memo, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/shared/lib/cn";
import { Button, ChevronDownIcon, LinkButton } from "@/shared/ui";

import type { BookListItemProps, BookPartProps, BookRowProps } from "../types/components";
import { formatPrice, getDisplayPrice } from "../utils/price";
import { BookCover } from "./BookCover";
import { BookPrice } from "./BookPrice";
import { BOOK_ROW } from "./bookRowStyles";
import { LikeButton } from "./LikeButton";

function BuyLink({ book, className }: BookPartProps) {
  return (
    <LinkButton
      href={book.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${book.title} 구매하기 (새 탭)`}
      className={className}
    >
      구매하기
    </LinkButton>
  );
}

function BookHeading({ book, className }: BookPartProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-0.5 lg:flex-row lg:items-center lg:gap-4",
        className,
      )}
    >
      <h3 className="truncate text-title3 text-text-primary">{book.title}</h3>
      {book.authors.length > 0 && (
        <p className="shrink-0 truncate text-body2 text-text-subtitle lg:max-w-[40%]">
          {book.authors.join(", ")}
        </p>
      )}
    </div>
  );
}

/** 접힌 행. 시안의 BookListItem(960×100) */
function BookSummaryRow({ book, eager, toggle }: BookRowProps) {
  return (
    <li
      // 화면 밖 행은 렌더링을 건너뛰어 무한 스크롤로 행이 늘어도 스크롤 비용을 일정하게 유지
      className={cn(
        BOOK_ROW.container,
        "transition-colors duration-150 [contain-intrinsic-size:auto_152px] [content-visibility:auto] hover:bg-light-gray/40 md:[contain-intrinsic-size:auto_100px]",
      )}
    >
      <BookCover book={book} size="sm" eager={eager}>
        <LikeButton book={book} size={16} className="absolute top-0 right-0" />
      </BookCover>

      <div className={BOOK_ROW.info}>
        <BookHeading book={book} className="md:flex-1" />
        <p className="text-title3 text-text-primary md:ml-4 md:shrink-0 md:text-right lg:ml-6">
          {formatPrice(getDisplayPrice(book))}
        </p>
      </div>

      <div className={cn(BOOK_ROW.actions, "[&>*]:max-md:flex-1")}>
        <BuyLink book={book} className="w-[115px] px-0" />
        {toggle}
      </div>
    </li>
  );
}

/** 펼친 행. 시안의 BookListItemDetail(960×344). lg 미만에서는 세로로 쌓음 */
function BookDetailRow({ book, toggle, id }: BookRowProps) {
  return (
    <li
      id={id}
      className="relative flex animate-fade-in flex-col gap-4 border-b border-divider px-1 pt-4 pb-8 lg:flex-row lg:gap-0 lg:pt-6 lg:pr-4 lg:pb-[39px] lg:pl-[54px]"
    >
      {/* 좁은 화면에서는 표지 위 한 줄, 넓은 화면에서는 시안대로 우측 상단 */}
      <div className="order-first self-end lg:absolute lg:top-[26px] lg:right-4">{toggle}</div>

      <BookCover book={book} size="lg" className="mx-auto lg:mx-0">
        <LikeButton book={book} size={24} className="absolute top-2 right-2" />
      </BookCover>

      <div className="min-w-0 lg:mt-5 lg:ml-8 lg:w-[360px] lg:shrink-0">
        <BookHeading book={book} />
        {book.contents && (
          <>
            <h4 className="mt-4 text-body2 leading-[26px] font-bold text-text-primary">책 소개</h4>
            <p className="mt-3 text-small break-words whitespace-pre-line text-text-primary">
              {book.contents}
            </p>
          </>
        )}
      </div>

      <div className="flex flex-col lg:ml-auto lg:items-end lg:justify-end">
        <div className="lg:mr-1">
          <BookPrice book={book} />
        </div>
        <BuyLink book={book} className="mt-7 w-full lg:w-60" />
      </div>
    </li>
  );
}

function BookListItemComponent({ book, eager = false }: BookListItemProps) {
  const detailId = useId();
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  // 접힌 행과 펼친 행은 배치가 달라 토글 버튼이 새로 마운트되므로, 누른 뒤의 키보드 포커스를 이어 줌
  useEffect(() => {
    if (!restoreFocusRef.current) return;
    restoreFocusRef.current = false;
    toggleRef.current?.focus({ preventScroll: true });
  }, [expanded]);

  const toggle = (
    <Button
      ref={toggleRef}
      variant="secondary"
      aria-expanded={expanded}
      aria-controls={expanded ? detailId : undefined}
      onClick={() => {
        restoreFocusRef.current = true;
        setExpanded((prev) => !prev);
      }}
      className="w-[115px] px-0"
    >
      상세보기
      <ChevronDownIcon
        className={cn("text-icon transition-transform duration-200", expanded && "rotate-180")}
      />
    </Button>
  );

  return expanded ? (
    <BookDetailRow book={book} toggle={toggle} id={detailId} />
  ) : (
    <BookSummaryRow book={book} toggle={toggle} eager={eager} />
  );
}

export const BookListItem = memo(BookListItemComponent);
