import type { ApiErrorBody } from "@/shared/types/http";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }

  /** 잠시 뒤 다시 보내면 성공할 수 있는 오류(호출 한도 초과, 상위 서버 장애) 여부 */
  get isRetryable() {
    return this.status === 429 || this.status >= 502;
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
