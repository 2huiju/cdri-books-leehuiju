import Image from "next/image";

import { cn } from "@/shared/lib/cn";
import type { EmptyStateProps } from "@/shared/types/ui";

export function EmptyState({ message, className, children }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-6 text-center", className)}>
      <Image src="/images/iconBook.png" alt="" width={80} height={80} priority />
      <p className="text-caption font-normal text-text-secondary">{message}</p>
      {children}
    </div>
  );
}
