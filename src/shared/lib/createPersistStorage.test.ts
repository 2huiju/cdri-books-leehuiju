import { afterEach, describe, expect, it, vi } from "vitest";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { createPersistStorage } from "./createPersistStorage";

interface CounterState {
  count: number;
  increase: () => void;
}

function createCounterStore() {
  return create<CounterState>()(
    persist((set) => ({ count: 0, increase: () => set(({ count }) => ({ count: count + 1 })) }), {
      name: "test:counter",
      storage: createPersistStorage<CounterState>(),
    }),
  );
}

describe("createPersistStorage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("값을 localStorage에 JSON으로 저장한다", () => {
    const useStore = createCounterStore();

    useStore.getState().increase();

    expect(JSON.parse(window.localStorage.getItem("test:counter") ?? "{}").state.count).toBe(1);
  });

  it("저장소 접근이 막혀 예외가 나도 상태 변경은 계속 동작한다", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    const useStore = createCounterStore();

    expect(() => useStore.getState().increase()).not.toThrow();
    expect(useStore.getState().count).toBe(1);
  });
});
