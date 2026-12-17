const memoryFallback = new Map();

function probeLocalStorage() {
  if (typeof window === 'undefined') return false;
  try {
    const k = '__grg_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
}

const hasLocal = probeLocalStorage();

export const safeStorage = {
  get(key) {
    if (hasLocal) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {}
    }
    return memoryFallback.has(key) ? memoryFallback.get(key) : null;
  },
  set(key, value) {
    const str = String(value);
    if (hasLocal) {
      try {
        window.localStorage.setItem(key, str);
      } catch (e) {}
    }
    memoryFallback.set(key, str);
  },
  remove(key) {
    if (hasLocal) {
      try {
        window.localStorage.removeItem(key);
      } catch (e) {}
    }
    memoryFallback.delete(key);
  },
};
