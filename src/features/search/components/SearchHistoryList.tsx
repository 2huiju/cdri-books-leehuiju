import { cn } from "@/shared/lib/cn";
import { CloseIcon, IconButton } from "@/shared/ui";

import type { SearchHistoryListProps } from "../types/components";

export function getHistoryOptionId(listId: string, index: number) {
  return `${listId}-option-${index}`;
}

export function SearchHistoryList({
  id,
  keywords,
  activeIndex,
  onSelect,
  onRemove,
  onActiveChange,
}: SearchHistoryListProps) {
  return (
    <ul id={id} role="listbox" aria-label="최근 검색어" className="animate-fade-in pt-[7px] pb-4">
      {keywords.map((keyword, index) => (
        <li
          key={keyword}
          id={getHistoryOptionId(id, index)}
          role="option"
          aria-selected={index === activeIndex}
          onPointerEnter={() => onActiveChange(index)}
          // 입력창 blur보다 먼저 선택이 처리되도록 pointerdown의 기본 동작(포커스 이동) 차단
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => onSelect(keyword)}
          className={cn(
            "flex h-10 items-center justify-between gap-3 pr-[25px] pl-[51px] text-caption text-text-subtitle transition-colors duration-100",
            index === activeIndex && "bg-light-gray-hover text-text-primary",
          )}
        >
          <span className="truncate">{keyword}</span>
          <IconButton
            aria-label={`검색 기록 ${keyword} 삭제`}
            tabIndex={-1}
            onClick={(event) => {
              event.stopPropagation();
              onRemove(keyword);
            }}
            className="size-6 text-black hover:bg-gray"
          >
            <CloseIcon size={27} className="shrink-0" />
          </IconButton>
        </li>
      ))}
    </ul>
  );
}
