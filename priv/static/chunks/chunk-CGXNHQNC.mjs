import {
  getTabbableEdges,
  getTabbables
} from "./chunk-WRY7JOVA.mjs";
import {
  isActiveElement
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/tabbable/initial-focus.mjs
function getInitialFocus(options) {
  const { root, getInitialEl, filter, enabled = true } = options;
  if (!enabled) return false;
  let node = typeof getInitialEl === "function" ? getInitialEl() : getInitialEl;
  if (node === false) return false;
  node || (node = root?.matches("[data-autofocus],[autofocus]") ? root : root?.querySelector("[data-autofocus],[autofocus]"));
  if (!node) node = getTabbables(root).filter((el) => filter ? filter(el) : true).find((el) => !el.hasAttribute("data-no-autofocus"));
  return node || root || void 0;
}
function isValidTabEvent(event) {
  const container = event.currentTarget;
  if (!container) return false;
  const [firstTabbable, lastTabbable] = getTabbableEdges(container);
  if (isActiveElement(firstTabbable) && event.shiftKey) return false;
  if (isActiveElement(lastTabbable) && !event.shiftKey) return false;
  if (!firstTabbable && !lastTabbable) return false;
  return true;
}

export {
  getInitialFocus,
  isValidTabEvent
};
