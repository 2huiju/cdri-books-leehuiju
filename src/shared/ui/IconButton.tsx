import { cn } from "@/shared/lib/cn";
import type { IconButtonProps } from "@/shared/types/ui";

export function IconButton({ className, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full focus-ring transition-colors duration-150",
        className,
      )}
      {...props}
    />
  );
}
