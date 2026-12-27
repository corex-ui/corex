import {
  getComputedStyle,
  getDocument,
  getParentNode,
  getWindow,
  isHTMLElement,
  isRootElement
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll/overflow.mjs
function getNearestOverflowAncestor(el) {
  const parentNode = getParentNode(el);
  if (isRootElement(parentNode)) return getDocument(parentNode).body;
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
  return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(el, list = []) {
  const scrollableAncestor = getNearestOverflowAncestor(el);
  const isBody = scrollableAncestor === el.ownerDocument.body;
  const win = getWindow(scrollableAncestor);
  if (isBody) return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : []);
  return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, []));
}
var OVERFLOW_RE = /auto|scroll|overlay|hidden|clip/;
var nonOverflowValues = /* @__PURE__ */ new Set(["inline", "contents"]);
function isOverflowElement(el) {
  const { overflow, overflowX, overflowY, display } = getComputedStyle(el);
  return OVERFLOW_RE.test(overflow + overflowY + overflowX) && !nonOverflowValues.has(display);
}
var SCROLL_RE = /auto|scroll|overlay|hidden/;
function isScrollable(el, options = {}) {
  const { axis } = options;
  const { overflowX, overflowY } = getComputedStyle(el);
  const x = axis !== "y" && SCROLL_RE.test(overflowX) && el.scrollWidth > el.clientWidth;
  const y = axis !== "x" && SCROLL_RE.test(overflowY) && el.scrollHeight > el.clientHeight;
  return x || y;
}
var USER_SCROLL_RE = /auto|scroll|overlay/;
function canScrollAxis(el, axis) {
  const style = getComputedStyle(el);
  return USER_SCROLL_RE.test(axis === "x" ? style.overflowX : style.overflowY);
}

export {
  getNearestOverflowAncestor,
  getOverflowAncestors,
  isOverflowElement,
  isScrollable,
  canScrollAxis
};
