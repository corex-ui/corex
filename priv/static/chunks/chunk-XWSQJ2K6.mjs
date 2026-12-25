import {
  contains,
  globalStore,
  isIos,
  nextTick,
  raf
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/drag/text-selection.mjs
var shared = globalStore("text-selection@1", () => ({
  state: "default",
  userSelect: "",
  elementMap: /* @__PURE__ */ new WeakMap()
}));
function disableTextSelectionImpl(options = {}) {
  const { target, doc } = options;
  const docNode = doc ?? document;
  const rootEl = docNode.documentElement;
  if (isIos()) {
    if (shared.state === "default") {
      shared.userSelect = rootEl.style.webkitUserSelect;
      rootEl.style.webkitUserSelect = "none";
    }
    shared.state = "disabled";
  } else if (target) {
    shared.elementMap.set(target, target.style.userSelect);
    target.style.userSelect = "none";
  }
  return () => restoreTextSelection({
    target,
    doc: docNode
  });
}
function restoreTextSelection(options = {}) {
  const { target, doc } = options;
  const rootEl = (doc ?? document).documentElement;
  if (isIos()) {
    if (shared.state !== "disabled") return;
    shared.state = "restoring";
    setTimeout(() => {
      nextTick(() => {
        if (shared.state === "restoring") {
          if (rootEl.style.webkitUserSelect === "none") rootEl.style.webkitUserSelect = shared.userSelect || "";
          shared.userSelect = "";
          shared.state = "default";
        }
      });
    }, 300);
  } else if (target && shared.elementMap.has(target)) {
    const prevUserSelect = shared.elementMap.get(target);
    if (target.style.userSelect === "none") target.style.userSelect = prevUserSelect ?? "";
    if (target.getAttribute("style") === "") target.removeAttribute("style");
    shared.elementMap.delete(target);
  }
}
function disableTextSelection(options = {}) {
  const { defer, target, ...restOptions } = options;
  const func = defer ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const node = typeof target === "function" ? target() : target;
    cleanups.push(disableTextSelectionImpl({
      ...restOptions,
      target: node
    }));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}
function hasSelectionWithin(doc, el) {
  if (!el) return false;
  const selection = doc.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return false;
  try {
    const range = selection.getRangeAt(0);
    return contains(el, range.commonAncestorContainer) || contains(el, selection.anchorNode) || contains(el, selection.focusNode) || range.intersectsNode?.(el) === true;
  } catch {
    return false;
  }
}

export {
  restoreTextSelection,
  disableTextSelection,
  hasSelectionWithin
};
