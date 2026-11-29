"use client";

import { useState } from "react";

import {
  BookList,
  BookListSkeleton,
  PAGE_SIZE,
  ResultCount,
  useWishlistStore,
} from "@/features/books";
import { EmptyState, InfiniteScrollTrigger } from "@/shared/ui";

export function WishlistSection() {
  const books = useWishlistStore((state) => state.books);
  const hasHydrated = useWishlistStore((state) => state.hasHydrated);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <section aria-labelledby="wishlist-title">
      <h2 id="wishlist-title" className="text-title2 text-text-title">
        내가 찜한 책
      </h2>

      <div className="mt-3">
        <ResultCount label="찜한 책" count={books.length} />
      </div>

      {!hasHydrated ? (
        <div className="mt-9" role="status" aria-label="찜한 책 불러오는 중">
          <BookListSkeleton count={3} />
        </div>
      ) : books.length === 0 ? (
        <EmptyState message="찜한 책이 없습니다." className="mt-16 sm:mt-[120px]" />
      ) : (
        <>
          <BookList books={books.slice(0, visibleCount)} className="mt-9" />
          <InfiniteScrollTrigger
            hasMore={visibleCount < books.length}
            isLoading={false}
            onLoadMore={() => setVisibleCount((count) => count + PAGE_SIZE)}
          />
        </>
      )}
    </section>
  );
}
