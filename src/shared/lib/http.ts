import type { ApiErrorBody } from "@/shared/types/http";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }

  /** 다시 시도해도 결과가 같은 요청 오류 여부 */
  get isClientError() {
    return this.status >= 400 && this.status < 500 && this.status !== 429;
  }
}

const FALLBACK_MESSAGE = "요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.";

export async function fetchJson<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    throw new ApiError(response.status, body?.message ?? FALLBACK_MESSAGE);
  }

  return (await response.json()) as T;
}
