import {
  createSharedMutationObserver,
  getDocument,
  getWindow,
  noop,
  raf
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/observe/intersection-observer.mjs
var observers = /* @__PURE__ */ new WeakMap();
var getKey = ({ rootMargin = "0px", threshold = 0 }) => `${rootMargin}|${Array.isArray(threshold) ? threshold.join(",") : threshold}`;
function createSharedIntersectionObserver(options = {}) {
  const key = getKey(options);
  return { observe(target, listener) {
    const win = getWindow(target);
    if (typeof win.IntersectionObserver !== "function") return noop;
    const root = options.root ?? getDocument(target);
    const byKey = observers.get(root) ?? /* @__PURE__ */ new Map();
    observers.set(root, byKey);
    let entry = byKey.get(key);
    if (!entry) {
      const listeners2 = /* @__PURE__ */ new Map();
      entry = {
        observer: new win.IntersectionObserver((records) => {
          for (const record of records) for (const fn of [...listeners2.get(record.target) ?? []]) fn(record);
        }, options),
        listeners: listeners2
      };
      byKey.set(key, entry);
    }
    const { observer, listeners } = entry;
    const targetListeners = listeners.get(target) ?? /* @__PURE__ */ new Set();
    listeners.set(target, targetListeners);
    if (targetListeners.size > 0) observer.unobserve(target);
    const callback = (record) => listener(record);
    targetListeners.add(callback);
    observer.observe(target);
    return () => {
      if (!targetListeners.delete(callback) || targetListeners.size > 0) return;
      listeners.delete(target);
      observer.unobserve(target);
      if (listeners.size > 0) return;
      observer.disconnect();
      byKey.delete(key);
      if (byKey.size === 0) observers.delete(root);
    };
  } };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/observe/rendered-parts.mjs
var childListObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
function trackRenderedParts(options) {
  const { getContainerEl, getRootNode, parts, onChange } = options;
  const keys = Object.keys(parts);
  let prev;
  const sync = () => {
    const next = {};
    for (const key of keys) next[key] = !!parts[key]();
    if (prev && keys.every((key) => prev[key] === next[key])) return;
    prev = next;
    onChange(next);
  };
  let stopObserving;
  const observeContainer = () => {
    const containerEl = getContainerEl();
    if (!containerEl) return false;
    stopObserving?.();
    sync();
    stopObserving = childListObserver.observe(containerEl, sync);
    return true;
  };
  const cancelFrame = raf(() => {
    if (observeContainer()) return;
    sync();
    const rootNode = getRootNode?.();
    if (rootNode) stopObserving = childListObserver.observe(rootNode, observeContainer);
  });
  return () => {
    cancelFrame();
    stopObserving?.();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/observe/resize-observer.mjs
function createSharedResizeObserver(options) {
  const listeners = /* @__PURE__ */ new WeakMap();
  let observer;
  const entries = /* @__PURE__ */ new WeakMap();
  const getObserver = (win) => {
    if (observer) return observer;
    observer = new win.ResizeObserver((observedEntries) => {
      for (const entry of observedEntries) {
        entries.set(entry.target, entry);
        const elementListeners = listeners.get(entry.target);
        if (elementListeners) for (const listener of elementListeners) listener(entry);
      }
    });
    return observer;
  };
  const observe = (element, listener) => {
    const win = getWindow(element);
    if (typeof win.ResizeObserver !== "function") return noop;
    let elementListeners = listeners.get(element) || /* @__PURE__ */ new Set();
    elementListeners.add(listener);
    listeners.set(element, elementListeners);
    getObserver(win).observe(element, options);
    return () => {
      const elementListeners2 = listeners.get(element);
      if (!elementListeners2) return;
      elementListeners2.delete(listener);
      if (elementListeners2.size === 0) {
        listeners.delete(element);
        getObserver(win).unobserve(element);
      }
    };
  };
  const unobserve = (element) => {
    listeners.delete(element);
    observer?.unobserve(element);
  };
  return {
    observe,
    unobserve
  };
}
var resizeObserverContentBox = /* @__PURE__ */ createSharedResizeObserver({ box: "content-box" });
var resizeObserverBorderBox = /* @__PURE__ */ createSharedResizeObserver({ box: "border-box" });

export {
  createSharedIntersectionObserver,
  trackRenderedParts,
  resizeObserverContentBox,
  resizeObserverBorderBox
};
