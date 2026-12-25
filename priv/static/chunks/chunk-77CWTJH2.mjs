// ../node_modules/.pnpm/@zag-js+live-region@2.0.0-next.4/node_modules/@zag-js/live-region/dist/index.mjs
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
var readyAt = /* @__PURE__ */ new WeakMap();
function createLiveRegion(opts = {}) {
  const { level = "polite", document: doc = document, root, delay: _delay = 0, timeout = CLEAR_DELAY, debug = false } = opts;
  const win = doc.defaultView ?? window;
  const getParent = () => (typeof root === "function" ? root() : root) ?? doc.body;
  const ID = getId(level);
  let announceTimer;
  let clearTimer;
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
      const debugRegion = getDebugRegion();
      if (debugRegion) debugRegion.textContent = message;
      if (message) clearTimer = win.setTimeout(clear, timeout);
    }, Math.max(delay, MIN_DELAY, (readyAt.get(region) ?? 0) - Date.now()));
  }
  function clear() {
    cancel();
    win.clearTimeout(clearTimer);
    const region = doc.getElementById(ID);
    if (region) region.textContent = "";
    const debugRegion = doc.getElementById(DEBUG_ID);
    if (debugRegion) debugRegion.textContent = "";
  }
  function destroy() {
    cancel();
    win.clearTimeout(clearTimer);
    doc.getElementById(ID)?.remove();
    if (debug) doc.getElementById(DEBUG_ID)?.remove();
  }
  getRegion();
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
