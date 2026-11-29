import { THUMBNAIL_HOST } from "../constants/image";

/** 허용 목록에 있는 호스트의 표지만 Next 이미지 최적화를 거치게 함 */
export function isOptimizableThumbnail(src: string): boolean {
  try {
    const { protocol, hostname } = new URL(src);
    return protocol === "https:" && hostname === THUMBNAIL_HOST;
  } catch {
    return false;
  }
}
