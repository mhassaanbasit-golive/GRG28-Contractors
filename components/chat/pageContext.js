let patched = false;

export function ensurePageContextPatched() {
  if (typeof window === 'undefined' || patched) return;
  patched = true;
  try {
    const origPush = window.history.pushState;
    const origReplace = window.history.replaceState;
    window.history.pushState = function (...args) {
      return origPush.apply(this, args);
    };
    window.history.replaceState = function (...args) {
      return origReplace.apply(this, args);
    };
  } catch (e) {}
}

export function getPageContext() {
  if (typeof window === 'undefined') return { url: '/', title: '' };
  ensurePageContextPatched();
  return {
    url: window.location.pathname + window.location.search,
    title: document.title || '',
  };
}
