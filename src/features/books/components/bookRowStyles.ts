/**
 * 접힌 도서 행의 배치. 실제 행과 스켈레톤이 같은 값을 써야 로딩 전후 화면이 움직이지 않으므로 한곳에서 관리
 * - md 미만: 표지 옆에 정보, 버튼은 아래 줄
 * - md 이상: 한 줄(시안의 960×100 행)
 */
export const BOOK_ROW = {
  container:
    "border-divider grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 border-b px-1 py-4 md:flex md:h-[100px] md:gap-0 md:py-0 md:pr-4 md:pl-4 lg:pl-12",
  info: "flex min-w-0 flex-col gap-1 md:ml-5 md:flex-1 md:flex-row md:items-center md:gap-0 lg:ml-12",
  actions: "col-span-2 flex gap-2 md:ml-6 md:shrink-0 lg:ml-14",
} as const;
