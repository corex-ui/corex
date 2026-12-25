import {
  globalStore
} from "./chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/live-region/live-region.mjs
var getId = (level) => `__live-region-${level}__`;
var DEBUG_ID = "__live-region-debug__";
var DEBUG_STYLES = "position:fixed;inset-inline:0;bottom:0;z-index:2147483647;padding:12px 16px;background:black;color:white;font-size:14px;line-height:20px;text-align:center;pointer-events:none;";
var CLEAR_DELAY = 7e3;
var MIN_DELAY = 100;
var INITIAL_DELAY = 200;
var HIDDEN_STYLES = {
  border: "0",
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: "0",
  position: "absolute",
  width: "1px",
  whiteSpace: "nowrap",
  wordWrap: "normal"
};
var { readyAt, users, writers } = globalStore("live-region@2", () => ({
  readyAt: /* @__PURE__ */ new WeakMap(),
  users: /* @__PURE__ */ new WeakMap(),
  writers: /* @__PURE__ */ new WeakMap()
}));
function getUsers(doc) {
  let map = users.get(doc);
  if (!map) users.set(doc, map = /* @__PURE__ */ new Map());
  return map;
}
function createLiveRegion(opts = {}) {
  const { level = "polite", document: doc = document, root, delay: _delay = 0, timeout = CLEAR_DELAY, debug = false } = opts;
  const win = doc.defaultView ?? window;
  const getParent = () => (typeof root === "function" ? root() : root) ?? doc.body;
  const ID = getId(level);
  let announceTimer;
  let clearTimer;
  let destroyed = false;
  const self = {};
  function getRegion() {
    const parent = getParent();
    let region = doc.getElementById(ID);
    if (!region) {
      region = doc.createElement("span");
      region.id = ID;
      region.dataset.liveAnnouncer = "true";
      region.setAttribute("aria-live", level);
      region.setAttribute("aria-atomic", "true");
      region.setAttribute("role", level === "assertive" ? "alert" : "status");
      Object.assign(region.style, HIDDEN_STYLES);
    }
    if (region.parentElement !== parent) {
      parent.appendChild(region);
      readyAt.set(region, Date.now() + INITIAL_DELAY);
    }
    return region;
  }
  function getDebugRegion() {
    if (!debug) return;
    let debugRegion = doc.getElementById(DEBUG_ID);
    if (debugRegion) return debugRegion;
    debugRegion = doc.createElement("div");
    debugRegion.id = DEBUG_ID;
    debugRegion.dataset.liveAnnouncerDebug = "true";
    debugRegion.setAttribute("aria-hidden", "true");
    debugRegion.style.cssText = DEBUG_STYLES;
    getParent().appendChild(debugRegion);
    return debugRegion;
  }
  function cancel() {
    win.clearTimeout(announceTimer);
    announceTimer = void 0;
  }
  function announce(message, delay = _delay) {
    const region = getRegion();
    cancel();
    win.clearTimeout(clearTimer);
    region.textContent = "";
    announceTimer = win.setTimeout(() => {
      announceTimer = void 0;
      if (!region.isConnected) return;
      region.textContent = message;
      writers.set(region, self);
      const debugRegion = getDebugRegion();
      if (debugRegion) {
        debugRegion.textContent = message;
        writers.set(debugRegion, self);
      }
      if (message) clearTimer = win.setTimeout(clear, timeout);
    }, Math.max(delay, MIN_DELAY, (readyAt.get(region) ?? 0) - Date.now()));
  }
  function clearOwn(el) {
    if (!el || writers.get(el) !== self) return;
    el.textContent = "";
    writers.delete(el);
  }
  function clear() {
    cancel();
    win.clearTimeout(clearTimer);
    clearOwn(doc.getElementById(ID));
    clearOwn(doc.getElementById(DEBUG_ID));
  }
  function destroy() {
    cancel();
    win.clearTimeout(clearTimer);
    if (destroyed) return;
    destroyed = true;
    const counts2 = getUsers(doc);
    const count = Math.max((counts2.get(ID) ?? 1) - 1, 0);
    if (count > 0) {
      counts2.set(ID, count);
      return;
    }
    counts2.delete(ID);
    doc.getElementById(ID)?.remove();
    if (debug) doc.getElementById(DEBUG_ID)?.remove();
  }
  getRegion();
  const counts = getUsers(doc);
  counts.set(ID, (counts.get(ID) ?? 0) + 1);
  return {
    announce,
    cancel,
    clear,
    destroy,
    toJSON() {
      return "live-region";
    }
  };
}

export {
  createLiveRegion
};
