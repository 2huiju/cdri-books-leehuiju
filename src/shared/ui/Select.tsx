"use client";

import { useId, useState, type KeyboardEvent } from "react";

import { useOutsideClick } from "@/shared/hooks";
import { cn } from "@/shared/lib/cn";
import type { SelectProps } from "@/shared/types/ui";

import { ChevronDownIcon } from "./icons";

/**
 * 밑줄형 셀렉트. 시안대로 선택된 값은 트리거에만 두고 목록에는 나머지 옵션만 노출
 */
export function Select<Value extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: SelectProps<Value>) {
  const listboxId = useId();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useOutsideClick<HTMLDivElement>(() => setOpen(false), open);

  const selected = options.find((option) => option.value === value);
  const candidates = options.filter((option) => option.value !== value);
  // 고를 수 있는 다른 옵션이 없으면 목록을 열지 않음
  const isOpen = open && candidates.length > 0;

  const openList = () => {
    setActiveIndex(0);
    setOpen(true);
  };

  const select = (next: Value) => {
    onChange(next);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openList();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % candidates.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + candidates.length) % candidates.length);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        select(candidates[activeIndex].value);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={isOpen ? `${listboxId}-${candidates[activeIndex].value}` : undefined}
        onClick={() => (isOpen ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-[5px] pl-2 text-body2 font-bold text-text-primary transition-colors duration-150 outline-none hover:border-text-subtitle focus-visible:border-primary"
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDownIcon
          size={11}
          className={cn(
            "shrink-0 text-icon transition-transform duration-150",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute top-[calc(100%+6px)] left-0 z-20 w-full animate-pop-in bg-white shadow-dropdown"
        >
          {candidates.map((option, index) => (
            <li
              key={option.value}
              id={`${listboxId}-${option.value}`}
              role="option"
              aria-selected={false}
              onPointerEnter={() => setActiveIndex(index)}
              onClick={() => select(option.value)}
              className={cn(
                "flex h-[30px] items-center px-2 text-body2 text-text-subtitle transition-colors duration-100",
                index === activeIndex && "bg-light-gray text-text-primary",
              )}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
