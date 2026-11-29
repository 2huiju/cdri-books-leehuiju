import type { ResultCountProps } from "../types/components";

const formatter = new Intl.NumberFormat("ko-KR");

export function ResultCount({ label, count }: ResultCountProps) {
  return (
    <p className="flex gap-4 text-caption text-text-primary" aria-live="polite">
      <span>{label}</span>
      <span className="font-normal">
        총 <span className="text-primary">{formatter.format(count)}</span>건
      </span>
    </p>
  );
}
