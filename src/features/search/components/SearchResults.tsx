"use client";

import { BookList, BookListSkeleton, ResultCount, useBookSearch } from "@/features/books";
import { Button, EmptyState, InfiniteScrollTrigger } from "@/shared/ui";

import type { SearchResultsEmptyProps, SearchResultsProps } from "../types/components";

const COUNT_LABEL = "도서 검색 결과";
const EMPTY_MESSAGE = "검색된 결과가 없습니다.";

function SearchResultsEmpty({ message, children }: SearchResultsEmptyProps) {
  return (
    <>
      <ResultCount label={COUNT_LABEL} count={0} />
      <EmptyState message={message}>{children}</EmptyState>
    </>
  );
}

export function SearchResults({ params }: SearchResultsProps) {
  const {
    data,
    error,
    isPending,
    isError,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearch(params);

  if (params.query.length === 0) {
    return <SearchResultsEmpty message={EMPTY_MESSAGE} />;
  }

  if (isPending) {
    return (
      <div role="status" aria-label="도서 검색 중">
        <ResultCount label={COUNT_LABEL} count={null} />
        <div className="mt-9">
          <BookListSkeleton />
        </div>
      </div>
    );
  }

  if (isError && !data) {
    return (
      <SearchResultsEmpty message={error.message}>
        <Button variant="secondary" onClick={() => refetch()}>
          다시 시도
        </Button>
      </SearchResultsEmpty>
    );
  }

  const { books, totalCount } = data;

  if (books.length === 0) {
    return <SearchResultsEmpty message={EMPTY_MESSAGE} />;
  }

  return (
    <>
      <ResultCount label={COUNT_LABEL} count={totalCount} />
      <BookList books={books} className="mt-9" />

      {isFetchingNextPage && <BookListSkeleton count={3} />}

      {isFetchNextPageError ? (
        <div className="mt-8 flex flex-col items-center gap-3" role="alert">
          <p className="text-body2 text-text-secondary">다음 결과를 불러오지 못했습니다.</p>
          <Button variant="secondary" size="md" onClick={() => fetchNextPage()}>
            다시 시도
          </Button>
        </div>
      ) : (
        <InfiniteScrollTrigger
          hasMore={hasNextPage}
          isLoading={isFetchingNextPage}
          onLoadMore={fetchNextPage}
        />
      )}
    </>
  );
}
