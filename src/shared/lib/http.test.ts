import { describe, expect, it } from "vitest";

import { ApiError } from "./http";

describe("ApiError.isRetryable", () => {
  it.each([429, 502, 503, 504])("%i는 잠시 뒤 다시 시도할 만한 오류다", (status) => {
    expect(new ApiError(status, "").isRetryable).toBe(true);
  });

  it.each([400, 401, 404, 500])("%i는 다시 보내도 결과가 같아 재시도하지 않는다", (status) => {
    expect(new ApiError(status, "").isRetryable).toBe(false);
  });
});
