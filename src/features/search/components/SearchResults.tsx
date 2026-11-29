"use client";

import { BookList, BookListSkeleton, ResultCount, useBookSearch } from "@/features/books";
import { Button, EmptyState, InfiniteScrollTrigger } from "@/shared/ui";

import type { SearchResultsProps } from "../types/components";

const COUNT_LABEL = "도서 검색 결과";
const EMPTY_MESSAGE = "검색된 결과가 없습니다.";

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

  const hasQuery = params.query.length > 0;

  if (!hasQuery) {
    return (
      <>
        <ResultCount label={COUNT_LABEL} count={0} />
        <EmptyState message={EMPTY_MESSAGE} className="mt-16 sm:mt-[120px]" />
      </>
    );
  }

  if (isPending) {
    return (
      <div role="status" aria-label="도서 검색 중">
        <ResultCount label={COUNT_LABEL} count={0} />
        <div className="mt-9">
          <BookListSkeleton />
        </div>
      </div>
    );
  }

  if (isError && !data) {
    return (
      <>
        <ResultCount label={COUNT_LABEL} count={0} />
        <EmptyState message={error.message} className="mt-16 sm:mt-[120px]">
          <Button variant="secondary" onClick={() => refetch()}>
            다시 시도
          </Button>
        </EmptyState>
      </>
    );
  }

  const { books, totalCount } = data;

  if (books.length === 0) {
    return (
      <>
        <ResultCount label={COUNT_LABEL} count={0} />
        <EmptyState message={EMPTY_MESSAGE} className="mt-16 sm:mt-[120px]" />
      </>
    );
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
