import { cn } from "@/shared/lib/cn";
import type { ButtonSize, ButtonStyleOptions, ButtonVariant } from "@/shared/types/ui";

const BASE =
  "focus-ring inline-flex shrink-0 items-center justify-center rounded-lg whitespace-nowrap transition-colors duration-150 select-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:bg-primary-active disabled:hover:bg-primary",
  secondary:
    "bg-light-gray text-text-secondary hover:bg-light-gray-hover active:bg-gray disabled:hover:bg-light-gray",
  outline:
    "border border-text-subtitle bg-white text-text-subtitle hover:border-text-secondary hover:bg-light-gray hover:text-text-secondary active:bg-light-gray-hover",
};

const SIZE: Record<ButtonSize, string> = {
  lg: "h-12 gap-[5px] px-5 text-caption",
  md: "h-9 gap-1 px-2.5 text-body2",
  sm: "h-[35px] gap-1 px-[9px] text-body2",
};

export function buttonStyles({
  variant = "primary",
  size = "lg",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}) {
  return cn(BASE, VARIANT[variant], SIZE[size], fullWidth && "w-full", className);
}
