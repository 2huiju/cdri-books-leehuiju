import type { KakaoBookDocument, KakaoBookSearchResponse } from "@/features/books/types/kakao";

/**
 * 카카오 「책 검색」 문서의 응답 예시(미움받을 용기)를 첫 항목으로 두고,
 * 같은 필드 구성으로 화면 분기(할인 없음·표지 없음·공저·긴 제목)를 덮는 문서를 더한 묶음
 */
const DOCUMENT_SAMPLE: KakaoBookDocument = {
  authors: ["기시미 이치로", "고가 후미타케"],
  contents:
    "인간은 변할 수 있고, 누구나 행복해질 수 있다. 단 그러기 위해서는 ‘용기’가 필요하다고 말한 철학자가 있다. 바로 프로이트, 융과 함께 ‘심리학의 3대 거장’으로 일컬어지고 있는 알프레드 아들러다.",
  datetime: "2014-11-17T00:00:00.000+09:00",
  isbn: "8996991341 9788996991342",
  price: 14900,
  publisher: "인플루엔셜",
  sale_price: 13410,
  status: "정상판매",
  thumbnail:
    "https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1467038",
  title: "미움받을 용기",
  translators: ["전경아"],
  url: "https://search.daum.net/search?w=bookpage&bookId=1467038&q=%EB%AF%B8%EC%9B%80%EB%B0%9B%EC%9D%84+%EC%9A%A9%EA%B8%B0",
};

const VARIANTS: Partial<KakaoBookDocument>[] = [
  {},
  {
    title: "노르웨이의 숲",
    authors: ["무라카미 하루키"],
    publisher: "민음사",
    price: 16000,
    sale_price: 13500,
  },
  // 판매가가 없는 문서는 -1로 내려옴
  {
    title: "직업으로서의 소설가",
    authors: ["무라카미 하루키"],
    publisher: "현대문학",
    price: 14000,
    sale_price: -1,
  },
  {
    title: "1Q84 1",
    authors: ["무라카미 하루키"],
    publisher: "문학동네",
    price: 14800,
    sale_price: 13320,
  },
  {
    title: "일인칭 단수",
    authors: ["무라카미 하루키"],
    publisher: "문학동네",
    price: 14500,
    sale_price: 13050,
    thumbnail: "",
  },
  {
    title: "무라카미 T(양장본 HardCover) - 내가 사랑한 티셔츠와 그 티셔츠에 얽힌 아주 긴 이야기",
    authors: ["무라카미 하루키", "권남희"],
    publisher: "비채",
    price: 14800,
    sale_price: 14800,
  },
];

function createDocument(index: number): KakaoBookDocument {
  const variant = VARIANTS[index % VARIANTS.length];
  const serial = String(index).padStart(3, "0");

  return {
    ...DOCUMENT_SAMPLE,
    ...variant,
    title:
      index < VARIANTS.length
        ? (variant.title ?? DOCUMENT_SAMPLE.title)
        : `${variant.title ?? DOCUMENT_SAMPLE.title} ${index + 1}`,
    isbn: index === 0 ? DOCUMENT_SAMPLE.isbn : `8900000${serial} 9788900000${serial}`,
    url:
      index === 0
        ? DOCUMENT_SAMPLE.url
        : `https://search.daum.net/search?w=bookpage&bookId=${1467038 + index}`,
  };
}

export const KAKAO_TOTAL_COUNT = 25;

export const kakaoDocuments: KakaoBookDocument[] = Array.from(
  { length: KAKAO_TOTAL_COUNT },
  (_, index) => createDocument(index),
);

export function createKakaoResponse(page: number, size = 10): KakaoBookSearchResponse {
  const start = (page - 1) * size;
  const documents = kakaoDocuments.slice(start, start + size);

  return {
    meta: {
      total_count: KAKAO_TOTAL_COUNT,
      pageable_count: KAKAO_TOTAL_COUNT,
      is_end: start + size >= KAKAO_TOTAL_COUNT,
    },
    documents,
  };
}

export const emptyKakaoResponse: KakaoBookSearchResponse = {
  meta: { total_count: 0, pageable_count: 0, is_end: true },
  documents: [],
};
