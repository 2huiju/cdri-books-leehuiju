"use client";

import { useId, useState, type FocusEvent, type FormEvent, type KeyboardEvent } from "react";

import { useOutsideClick } from "@/shared/hooks";
import { SearchIcon } from "@/shared/ui";

import { useSearchHistoryStore } from "../store/searchHistoryStore";
import type { SearchBoxProps } from "../types/components";
import { getHistoryOptionId, SearchHistoryList } from "./SearchHistoryList";

const NO_ACTIVE = -1;

export function SearchBox({ keyword, syncKey, onSearch }: SearchBoxProps) {
  const listId = useId();
  const keywords = useSearchHistoryStore((state) => state.keywords);
  const addHistory = useSearchHistoryStore((state) => state.add);
  const removeHistory = useSearchHistoryStore((state) => state.remove);

  const [value, setValue] = useState(keyword);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(NO_ACTIVE);

  // 조회 조건이 바뀌면(뒤로 가기, 상세 검색 실행) 입력 중이던 글자를 버리고 그 조건에 맞춤
  const [syncedKey, setSyncedKey] = useState(syncKey);
  if (syncedKey !== syncKey) {
    setSyncedKey(syncKey);
    setValue(keyword);
  }

  const close = () => {
    setIsOpen(false);
    setActiveIndex(NO_ACTIVE);
  };

  const containerRef = useOutsideClick<HTMLDivElement>(close, isOpen);
  const isHistoryVisible = isOpen && keywords.length > 0;
  const activeKeyword = isHistoryVisible ? keywords[activeIndex] : undefined;

  const submit = (nextKeyword: string) => {
    const trimmed = nextKeyword.trim();
    if (!trimmed) return;

    setValue(trimmed);
    addHistory(trimmed);
    onSearch(trimmed);
    close();
  };

  const remove = (target: string) => {
    removeHistory(target);
    setActiveIndex(NO_ACTIVE);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit(activeKeyword ?? value);
  };

  // Tab으로 검색창을 벗어나면 목록을 닫음
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합 중의 방향키·Delete는 조합 확정용이라 무시
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown":
        if (keywords.length === 0) return;
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((index) => (index + 1) % keywords.length);
        break;
      case "ArrowUp":
        if (!isHistoryVisible) return;
        event.preventDefault();
        setActiveIndex((index) => (index <= 0 ? keywords.length - 1 : index - 1));
        break;
      case "Delete":
        // 삭제 버튼은 탭 순서에 없어, 방향키로 고른 기록은 이 키로 삭제
        if (activeKeyword === undefined) return;
        event.preventDefault();
        removeHistory(activeKeyword);
        setActiveIndex(Math.min(activeIndex, keywords.length - 2));
        break;
      case "Escape":
        if (isHistoryVisible) {
          event.preventDefault();
          close();
        }
        break;
    }
  };

  return (
    <div className="relative h-[50px] min-w-0 flex-1 sm:max-w-[480px]">
      <div
        ref={containerRef}
        onBlur={handleBlur}
        className="absolute inset-x-0 top-0 z-10 overflow-hidden rounded-[25px] bg-light-gray outline outline-1 outline-transparent transition-[outline-color] duration-150 focus-within:outline-primary"
      >
        <form role="search" onSubmit={handleSubmit} className="relative">
          <label htmlFor={`${listId}-input`} className="sr-only">
            도서 검색어
          </label>
          <SearchIcon className="pointer-events-none absolute top-2.5 left-2.5 text-text-primary" />
          <input
            id={`${listId}-input`}
            type="search"
            name="query"
            role="combobox"
            aria-expanded={isHistoryVisible}
            aria-controls={isHistoryVisible ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              activeKeyword === undefined ? undefined : getHistoryOptionId(listId, activeIndex)
            }
            autoComplete="off"
            enterKeyHint="search"
            placeholder="검색어를 입력하세요"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setActiveIndex(NO_ACTIVE);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onClick={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            className="h-[50px] w-full bg-transparent pr-5 pl-[51px] text-caption text-black outline-none placeholder:text-text-subtitle"
          />
        </form>

        {isHistoryVisible && (
          <SearchHistoryList
            id={listId}
            keywords={keywords}
            activeIndex={activeIndex}
            onSelect={submit}
            onRemove={remove}
          />
        )}
      </div>
    </div>
  );
}
