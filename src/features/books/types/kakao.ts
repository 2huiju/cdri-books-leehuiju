/** 카카오 「다음 검색 - 책」 응답 원형. 서버 경계 밖으로 내보내지 않음 */
export interface KakaoBookDocument {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  sale_price: number;
  thumbnail: string;
  status: string;
}

export interface KakaoBookSearchMeta {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
}

export interface KakaoBookSearchResponse {
  meta: KakaoBookSearchMeta;
  documents: KakaoBookDocument[];
}

export interface KakaoErrorResponse {
  errorType?: string;
  message?: string;
}
