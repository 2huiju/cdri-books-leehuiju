import { cn } from "@/shared/lib/cn";
import type { SkeletonProps } from "@/shared/types/ui";

export function Skeleton({ className }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("block animate-pulse rounded bg-light-gray", className)}
    />
  );
}
