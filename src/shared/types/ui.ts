import type { ComponentProps, ReactNode, SVGProps } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "lg" | "md";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export interface ButtonProps
  extends Omit<ComponentProps<"button">, "className">, ButtonStyleOptions {}

export interface LinkButtonProps
  extends Omit<ComponentProps<"a">, "className">, ButtonStyleOptions {}

export interface IconButtonProps extends ComponentProps<"button"> {
  /** 아이콘만 있는 버튼이라 스크린 리더용 이름 필수 */
  "aria-label": string;
}

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  size?: number;
}

export interface EmptyStateProps {
  message: string;
  children?: ReactNode;
}

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
}

export interface SelectProps<Value extends string> {
  options: readonly SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  /** 스크린 리더용 이름 */
  label: string;
  className?: string;
}

export type PersistedStores = Record<
  string,
  { persist: { rehydrate: () => Promise<void> | void } }
>;

export interface SkeletonProps {
  className?: string;
}

export interface InfiniteScrollTriggerProps {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  /** 화면 하단에 닿기 전에 미리 불러올 거리 */
  rootMargin?: string;
}

export interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export interface ErrorBoundaryProps {
  error: unknown;
  retry: () => void;
}

export interface ProvidersProps {
  children: ReactNode;
}
