export const ROUTES = {
  search: "/",
  wishlist: "/wishlist",
} as const;

export const NAV_ITEMS = [
  { href: ROUTES.search, label: "도서 검색" },
  { href: ROUTES.wishlist, label: "내가 찜한 책" },
] as const;
