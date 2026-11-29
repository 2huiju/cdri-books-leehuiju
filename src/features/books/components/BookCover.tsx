"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/shared/lib/cn";

import type { BookCoverProps } from "../types/components";
import { isOptimizableThumbnail, toLargeThumbnail } from "../utils/thumbnail";

const SIZE = {
  sm: { box: "h-[68px] w-12", width: 48, height: 68, sizes: "48px" },
  lg: { box: "h-[280px] w-[210px]", width: 210, height: 280, sizes: "210px" },
} as const;

export function BookCover({ book, size, eager = false, className, children }: BookCoverProps) {
  const { box, width, height, sizes } = SIZE[size];
  const [largeFailed, setLargeFailed] = useState(false);

  // 큰 표지 요청이 실패하면 목록에서 이미 받은 기본 썸네일로 대체
  const useLarge = size === "lg" && !largeFailed;
  const src = useLarge ? toLargeThumbnail(book.thumbnail) : book.thumbnail;

  return (
    <div className={cn("relative shrink-0 overflow-hidden bg-light-gray", box, className)}>
      {src ? (
        <Image
          src={src}
          alt={`${book.title} 표지`}
          width={width}
          height={height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          // 허용 목록 밖 호스트의 표지가 내려와도 화면이 깨지지 않도록 원본 주소로 표시
          unoptimized={!isOptimizableThumbnail(src)}
          onError={useLarge ? () => setLargeFailed(true) : undefined}
          className="size-full object-cover"
        />
      ) : (
        <span className="flex size-full items-center justify-center text-small text-text-subtitle">
          표지 없음
        </span>
      )}
      {children}
    </div>
  );
}
