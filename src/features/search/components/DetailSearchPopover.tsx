"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { useOutsideClick } from "@/shared/hooks";
import { Button, CloseIcon, IconButton, Select } from "@/shared/ui";

import { DEFAULT_SEARCH_TARGET, SEARCH_TARGET_OPTIONS } from "../constants/search";
import type { DetailSearchPopoverProps } from "../types/components";

export function DetailSearchPopover({ current, onSearch, onClose }: DetailSearchPopoverProps) {
  const [target, setTarget] = useState(current?.target ?? DEFAULT_SEARCH_TARGET);
  const [keyword, setKeyword] = useState(current?.keyword ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useOutsideClick<HTMLDivElement>(onClose);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = keyword.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    onSearch({ target, keyword: trimmed });
  };

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="상세 검색"
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="absolute inset-x-0 top-[calc(100%+15px)] z-30 animate-pop-in rounded-lg bg-white px-6 py-9 shadow-popover sm:inset-x-auto sm:left-1/2 sm:w-[360px] sm:-translate-x-1/2"
    >
      <IconButton
        aria-label="상세 검색 닫기"
        onClick={onClose}
        className="absolute top-2 right-2 size-5 text-icon hover:bg-light-gray hover:text-text-secondary"
      >
        <CloseIcon size={20} />
      </IconButton>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex gap-1">
          <Select
            label="검색 조건"
            options={SEARCH_TARGET_OPTIONS}
            value={target}
            onChange={(next) => {
              setTarget(next);
              inputRef.current?.focus();
            }}
            className="w-[100px] shrink-0"
          />
          <label className="min-w-0 flex-1">
            <span className="sr-only">상세 검색어</span>
            <input
              ref={inputRef}
              type="text"
              name="keyword"
              autoComplete="off"
              enterKeyHint="search"
              placeholder="검색어 입력"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="h-9 w-full border-b border-primary px-[9px] text-body2 text-text-primary outline-none placeholder:text-text-subtitle"
            />
          </label>
        </div>
        <Button type="submit" size="md" fullWidth>
          검색하기
        </Button>
      </form>
    </div>
  );
}
