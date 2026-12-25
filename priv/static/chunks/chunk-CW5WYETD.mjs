import {
  isScrollable
} from "./chunk-NB5GAKZS.mjs";
import {
  Timeout,
  addGlobalEvent,
  contains,
  getComputedStyle,
  getDocument,
  getWindow,
  isNode,
  prefersReducedMotion
} from "./chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll/scroll.mjs
function scrollIntoView(el, options) {
  const { rootEl, block = "start", behavior } = options || {};
  if (!el || !rootEl || !contains(rootEl, el)) return;
  if (!isScrollable(rootEl)) return;
  if (block === "nearest") {
    scrollToNearest(el, {
      rootEl,
      behavior
    });
    return;
  }
  rootEl.scrollTo({
    top: getScrollTopToElement(el, rootEl, block),
    ...behavior && { behavior: getBehavior(rootEl, behavior) }
  });
}
function getScrollTopToElement(el, rootEl, block = "start") {
  const elRect = el.getBoundingClientRect();
  let distance = elRect.top;
  let scale = 1;
  if (rootEl !== rootEl.ownerDocument.scrollingElement) {
    const rootRect = rootEl.getBoundingClientRect();
    scale = rootEl.offsetHeight ? rootRect.height / rootEl.offsetHeight : 1;
    distance = (elRect.top - rootRect.top) / scale - rootEl.clientTop;
  }
  const padding = getLength(getComputedStyle(rootEl).scrollPaddingTop, rootEl.clientHeight);
  const margin = getNumericStyle(getComputedStyle(el).scrollMarginTop);
  const space = rootEl.clientHeight - elRect.height / scale;
  const offset = block === "center" ? space / 2 : block === "end" ? space : padding + margin;
  const maxScroll = rootEl.scrollHeight - rootEl.clientHeight;
  return Math.min(Math.max(rootEl.scrollTop + distance - offset, 0), maxScroll);
}
function getNearestScrollOffset(el, rootEl) {
  if (!el || !rootEl || !contains(rootEl, el)) return null;
  const win = getWindow(rootEl);
  const rootRect = rootEl.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  const rootStyle = win.getComputedStyle(rootEl);
  const elStyle = win.getComputedStyle(el);
  const scaleX = rootEl.offsetWidth ? rootRect.width / rootEl.offsetWidth : 1;
  const scaleY = rootEl.offsetHeight ? rootRect.height / rootEl.offsetHeight : 1;
  const { clientTop, clientLeft, clientWidth, clientHeight } = rootEl;
  const deltaY = alignNearest(clientTop + getLength(rootStyle.scrollPaddingTop, clientHeight), clientTop + clientHeight - getLength(rootStyle.scrollPaddingBottom, clientHeight), (elRect.top - rootRect.top) / scaleY - getNumericStyle(elStyle.scrollMarginTop), (elRect.bottom - rootRect.top) / scaleY + getNumericStyle(elStyle.scrollMarginBottom));
  const deltaX = alignNearest(clientLeft + getLength(rootStyle.scrollPaddingLeft, clientWidth), clientLeft + clientWidth - getLength(rootStyle.scrollPaddingRight, clientWidth), (elRect.left - rootRect.left) / scaleX - getNumericStyle(elStyle.scrollMarginLeft), (elRect.right - rootRect.left) / scaleX + getNumericStyle(elStyle.scrollMarginRight));
  if (deltaX === 0 && deltaY === 0) return null;
  return {
    top: rootEl.scrollTop + deltaY,
    left: rootEl.scrollLeft + deltaX
  };
}
function scrollToNearest(el, options) {
  const { rootEl } = options || {};
  const offset = getNearestScrollOffset(el, rootEl);
  if (!rootEl || !offset) return false;
  const behavior = options?.behavior;
  rootEl.scrollTo({
    ...offset,
    ...behavior && { behavior: getBehavior(rootEl, behavior) }
  });
  return true;
}
function alignNearest(viewStart, viewEnd, start, end) {
  if (start < viewStart && end > viewEnd) return 0;
  const isLarger = end - start > viewEnd - viewStart;
  if (start < viewStart) return isLarger ? end - viewEnd : start - viewStart;
  if (end > viewEnd) return isLarger ? start - viewStart : end - viewEnd;
  return 0;
}
var getBehavior = (el, behavior) => behavior === "smooth" && prefersReducedMotion(getWindow(el)) ? "instant" : behavior;
var getNumericStyle = (value) => {
  const numericValue = Number.parseFloat(value);
  return Number.isNaN(numericValue) ? 0 : numericValue;
};
var getLength = (value, basis) => {
  const numericValue = getNumericStyle(value);
  return value.trim().endsWith("%") ? numericValue * basis / 100 : numericValue;
};

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll/scroll-end.mjs
function trackScrollEnd(target, fn, options = {}) {
  const { delay = 150, immediate = false, capture = false, timeout = Timeout.create() } = options;
  const native = "onscrollend" in getWindow(target);
  const state = {
    touching: false,
    deferred: false,
    scrolling: /* @__PURE__ */ new Set(),
    wheeling: false,
    held: false
  };
  const wheelTimeout = Timeout.create();
  function send(input) {
    switch (input.type) {
      case "SCROLL":
        if (!native || state.held) {
          wait();
          break;
        }
        timeout.cancel();
        if (input.scroller) state.scrolling.add(input.scroller);
        break;
      case "NATIVE_END":
        if (input.scroller) state.scrolling.delete(input.scroller);
        if (isStillScrolling()) break;
        if (state.touching) state.deferred = true;
        else if (state.wheeling) hold();
        else report();
        break;
      case "TIMER_END":
        if (state.touching) state.deferred = true;
        else if (state.wheeling) wait();
        else end();
        break;
      case "WHEEL":
        state.wheeling = true;
        wheelTimeout.start(delay, () => {
          state.wheeling = false;
        });
        break;
      case "TOUCH":
        state.touching = input.down;
        if (input.down || !state.deferred) break;
        state.deferred = false;
        if (native) report();
        else wait();
    }
  }
  function isStillScrolling() {
    for (const scroller of state.scrolling) if (isNode(scroller) && !scroller.isConnected) state.scrolling.delete(scroller);
    return state.scrolling.size > 0;
  }
  function wait() {
    timeout.start(delay, () => send({ type: "TIMER_END" }));
  }
  function hold() {
    state.held = true;
    wait();
  }
  function end() {
    state.held = false;
    fn();
  }
  function report() {
    timeout.start(0, end);
  }
  const doc = getDocument(target);
  const touchEnd = (event) => {
    if (event.touches.length === 0) send({
      type: "TOUCH",
      down: false
    });
  };
  const cleanups = [
    addGlobalEvent(target, "scroll", (event) => send({
      type: "SCROLL",
      scroller: event.target
    }), {
      capture,
      passive: true
    }),
    addGlobalEvent(target, "touchstart", () => send({
      type: "TOUCH",
      down: true
    }), {
      capture,
      passive: true
    }),
    addGlobalEvent(target, "wheel", () => send({ type: "WHEEL" }), {
      capture,
      passive: true
    }),
    addGlobalEvent(doc, "touchend", touchEnd, { passive: true }),
    addGlobalEvent(doc, "touchcancel", touchEnd, { passive: true })
  ];
  if (native) {
    const onEnd = (event) => send({
      type: "NATIVE_END",
      scroller: event.target
    });
    cleanups.push(addGlobalEvent(target, "scrollend", onEnd, { capture }));
  }
  if (immediate) wait();
  return () => {
    for (const cleanup of cleanups) cleanup();
    timeout.cancel();
    wheelTimeout.cancel();
  };
}

export {
  scrollIntoView,
  scrollToNearest,
  trackScrollEnd
};
