type Callback = IntersectionObserverCallback;

const observers = new Map<Element, { callback: Callback; observer: IntersectionObserver }>();

/** jsdom에 없는 IntersectionObserver 대역. 교차 시점은 테스트가 직접 지정 */
export class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly scrollMargin = "";
  readonly thresholds = [];

  constructor(private readonly callback: Callback) {}

  observe(target: Element) {
    observers.set(target, { callback: this.callback, observer: this });
  }

  unobserve(target: Element) {
    observers.delete(target);
  }

  disconnect() {
    observers.forEach((value, target) => {
      if (value.observer === this) observers.delete(target);
    });
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

/** 대상 요소가 화면에 들어온 상황을 재현 */
export function intersect(target: Element) {
  const entry = observers.get(target);
  if (!entry) throw new Error("관찰 중인 요소가 아닙니다.");

  entry.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], entry.observer);
}

export function resetIntersectionObservers() {
  observers.clear();
}
