"use client";

import { useRef, useState } from "react";

import { Button } from "@/shared/ui";

import type { DetailSearchProps } from "../types/components";
import { DetailSearchPopover } from "./DetailSearchPopover";

export function DetailSearch({ current, onSearch }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    // 좁은 화면에서는 팝업이 검색 줄 전체 폭을 쓰도록 기준 요소를 바깥에 둠
    <div className="shrink-0 sm:relative">
      <Button
        ref={triggerRef}
        variant="outline"
        size="sm"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        // 열린 상태에서 누르면 바깥 클릭 처리로 닫히므로 다시 열리지 않게 함
        onPointerDown={(event) => isOpen && event.stopPropagation()}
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
