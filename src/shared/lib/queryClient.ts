import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "./http";

const MAX_RETRY = 2;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // 검색 결과는 짧은 시간 안에 바뀌지 않아 같은 조건 재진입은 캐시로 즉시 응답
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (error instanceof ApiError && error.isClientError) return false;
          return failureCount < MAX_RETRY;
        },
      },
    },
  });
}
