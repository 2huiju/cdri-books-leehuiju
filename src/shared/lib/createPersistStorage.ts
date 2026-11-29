import { createJSONStorage, type StateStorage } from "zustand/middleware";

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

/** 저장소 접근이 막힌 환경(사파리 비공개 모드 등)에서도 앱이 죽지 않도록 감싼 localStorage */
function safeLocalStorage(): StateStorage {
  if (typeof window === "undefined") return noopStorage;

  return {
    getItem: (name) => {
      try {
        return window.localStorage.getItem(name);
      } catch {
        return null;
      }
    },
    setItem: (name, value) => {
      try {
        window.localStorage.setItem(name, value);
      } catch {
        // 용량 초과·접근 차단 시 메모리 상태만 유지
      }
    },
    removeItem: (name) => {
      try {
        window.localStorage.removeItem(name);
      } catch {
        // 삭제 실패는 다음 저장 때 덮어써지므로 무시
      }
    },
  };
}

export function createPersistStorage<T>() {
  return createJSONStorage<T>(safeLocalStorage);
}
