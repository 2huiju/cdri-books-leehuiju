import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

import { createBookSearchPage } from "../fixtures/books";

export const BOOKS_API_URL = "*/api/books";

export const handlers = [
  http.get(BOOKS_API_URL, ({ request }) => {
    const page = Number(new URL(request.url).searchParams.get("page") ?? "1");
    return HttpResponse.json(createBookSearchPage(page));
  }),
];

export const server = setupServer(...handlers);
