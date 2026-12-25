import {
  canScrollAxis
} from "./chunk-IAMLXHUD.mjs";
import {
  isHTMLElement
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll/nested-scroll.mjs
var SCROLL_SLACK = 0.5;
function canScrollOn(el, vertical) {
  if (!canScrollAxis(el, vertical ? "y" : "x")) return false;
  return vertical ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth + 1;
}
function canScrollWithFinger(target, container, direction) {
  if (!isHTMLElement(target)) return false;
  const vertical = direction === "up" || direction === "down";
  let room = 0;
  for (let el = target; el; el = el.parentElement) {
    if (canScrollOn(el, vertical)) {
      const position = vertical ? el.scrollTop : el.scrollLeft;
      const end = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
      room += direction === "down" || direction === "right" ? position : end - position;
    }
    if (el === container || el === el.ownerDocument.documentElement) break;
  }
  return room > SCROLL_SLACK;
}

export {
  canScrollWithFinger
};
