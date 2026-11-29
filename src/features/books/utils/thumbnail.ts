import { THUMBNAIL_HOST } from "../constants/image";

/** 카카오가 내려주는 기본 썸네일 크기(120×174) 구간 */
const DEFAULT_SIZE_SEGMENT = "/thumb/R120x174.q85/";
/** 펼친 행의 210px 표지를 2배 밀도까지 선명하게 그릴 폭 */
const LARGE_SIZE_SEGMENT = "/thumb/R420x0.q85/";

/** 허용 목록에 있는 호스트의 표지만 Next 이미지 최적화를 거치게 함 */
export function isOptimizableThumbnail(src: string): boolean {
  try {
    const { protocol, hostname } = new URL(src);
    return protocol === "https:" && hostname === THUMBNAIL_HOST;
  } catch {
    return false;
  }
}

/** 기본 썸네일 주소를 큰 표지용 주소로 변환. 형식이 다르면 원래 주소 그대로 반환 */
export function toLargeThumbnail(src: string): string {
  if (!isOptimizableThumbnail(src) || !src.includes(DEFAULT_SIZE_SEGMENT)) return src;
  return src.replace(DEFAULT_SIZE_SEGMENT, LARGE_SIZE_SEGMENT);
}
