import {
  Timeout,
  addGlobalEvent
} from "./chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/drag/press.mjs
var CLICK_AFTER_RELEASE = 100;
function suppressNextClick(doc, options = {}) {
  const { untilRelease, pointerId } = options;
  const timeout = Timeout.create();
  const isOurs = (event) => pointerId == null || !("pointerId" in event) || event.pointerId === pointerId;
  const cleanups = [addGlobalEvent(doc, "click", (event) => {
    if (!isOurs(event)) return;
    event.preventDefault();
    event.stopPropagation();
    cleanup();
  }, { capture: true }), addGlobalEvent(doc, "pointerdown", (event) => isOurs(event) && cleanup(), { capture: true })];
  const afterRelease = () => timeout.start(CLICK_AFTER_RELEASE, cleanup);
  if (untilRelease) {
    const onRelease = (event) => isOurs(event) && afterRelease();
    cleanups.push(addGlobalEvent(doc, "pointerup", onRelease, { capture: true }), addGlobalEvent(doc, "pointercancel", onRelease, { capture: true }));
  } else afterRelease();
  function cleanup() {
    timeout.cancel();
    for (const fn of cleanups.splice(0)) fn();
  }
  return cleanup;
}

export {
  suppressNextClick
};
