import type { ButtonProps, LinkButtonProps } from "@/shared/types/ui";

import { buttonStyles } from "./buttonStyles";

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}

/** 버튼 모양의 링크. 새 탭 이동처럼 내비게이션이 본질인 동작에 사용 */
export function LinkButton({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={buttonStyles({ variant, size, fullWidth, className })} {...props}>
      {children}
    </a>
  );
}
