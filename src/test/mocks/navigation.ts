import { useSyncExternalStore } from "react";

/** next/navigation 대역. push한 URL을 기억해 useSearchParams 구독자에게 알림 */
const listeners = new Set<() => void>();
let currentUrl = new URL("http://localhost/");

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const mockRouter = {
  push: (href: string) => {
    currentUrl = new URL(href, currentUrl);
    notify();
  },
  replace: (href: string) => {
    currentUrl = new URL(href, currentUrl);
    notify();
  },
  back: () => {},
  prefetch: () => {},
};

export function setMockUrl(href: string) {
  currentUrl = new URL(href, "http://localhost/");
  notify();
}

export function getMockUrl() {
  return currentUrl;
}

export function useRouter() {
  return mockRouter;
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => currentUrl.pathname);
}

export function useSearchParams() {
  const search = useSyncExternalStore(subscribe, () => currentUrl.search);
  return new URLSearchParams(search);
}
