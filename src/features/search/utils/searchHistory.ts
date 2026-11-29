import { MAX_SEARCH_HISTORY } from "../constants/search";

/** 같은 검색어는 맨 앞으로 올리고, 상한을 넘으면 오래된 것부터 버림 */
export function addKeyword(keywords: string[], keyword: string): string[] {
  const trimmed = keyword.trim();
  if (!trimmed) return keywords;

  return [trimmed, ...keywords.filter((item) => item !== trimmed)].slice(0, MAX_SEARCH_HISTORY);
}

export function removeKeyword(keywords: string[], keyword: string): string[] {
  return keywords.filter((item) => item !== keyword);
}
