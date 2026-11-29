"use client";

import { useRef, useState } from "react";

import { useOutsideClick } from "@/shared/hooks";
import { Button } from "@/shared/ui";

import type { DetailSearchProps } from "../types/components";
import { DetailSearchPopover } from "./DetailSearchPopover";

export function DetailSearch({ current, onSearch }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // 버튼과 팝업을 한 영역으로 묶어, 버튼을 다시 누르는 동작이 바깥 클릭으로 처리되지 않게 함
  const containerRef = useOutsideClick<HTMLDivElement>(() => setIsOpen(false), isOpen);

  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    // 좁은 화면에서는 팝업이 검색 줄 전체 폭을 쓰도록 위치 기준을 바깥 요소에 둠
    <div ref={containerRef} className="shrink-0 sm:relative">
      <Button
        ref={triggerRef}
        variant="outline"
        size="md"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        상세검색
      </Button>

      {isOpen && (
        <DetailSearchPopover
          current={current}
          onClose={close}
          onSearch={(value) => {
            onSearch(value);
            close();
          }}
        />
      )}
    </div>
  );
}
