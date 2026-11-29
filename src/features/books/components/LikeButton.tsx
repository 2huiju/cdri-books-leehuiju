"use client";

import { cn } from "@/shared/lib/cn";
import { HeartFillIcon, HeartLineIcon, IconButton } from "@/shared/ui";

import { useIsWished, useToggleWish } from "../hooks/useWishlist";
import type { LikeButtonProps } from "../types/components";

export function LikeButton({ book, size = 16, className }: LikeButtonProps) {
  const isWished = useIsWished(book.id);
  const toggle = useToggleWish();
  const Icon = isWished ? HeartFillIcon : HeartLineIcon;

  return (
    <IconButton
      aria-label={isWished ? `${book.title} 찜 해제` : `${book.title} 찜하기`}
      aria-pressed={isWished}
      onClick={() => toggle(book)}
      className={cn(
        // 아이콘은 16px이지만 누르는 영역은 표지 안쪽으로 넓혀 손가락으로도 누르기 쉽게 함
        "transition-transform duration-150 before:absolute before:-inset-2 hover:scale-110 active:scale-95",
        className,
      )}
    >
      <Icon
        key={String(isWished)}
        size={size}
        className={cn(
          "drop-shadow-[0_0_1px_rgb(0_0_0/0.35)]",
          isWished ? "animate-heart-pop text-red" : "text-white",
        )}
      />
    </IconButton>
  );
}
