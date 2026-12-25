import {
  getNearestOverflowAncestor
} from "./chunk-IAMLXHUD.mjs";
import {
  isFocusable
} from "./chunk-WRY7JOVA.mjs";
import {
  AnimationFrame,
  Timeout,
  addDomEvent,
  contains,
  containsPoint,
  escapeSelectorValue,
  getDocument,
  getEventTarget,
  getWindow,
  isContextMenuEvent,
  isDocument,
  isHTMLElement,
  isShadowRoot,
  isTouchDevice,
  raf
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/controller.mjs
var INTERACTIVE_CONTAINER_ROLE = /* @__PURE__ */ new Set([
  "menu",
  "listbox",
  "dialog",
  "grid",
  "tree",
  "region",
  "application"
]);
var isInteractiveContainerRole = (role) => INTERACTIVE_CONTAINER_ROLE.has(role);
var getAriaControls = (element) => element.getAttribute("aria-controls")?.split(" ") || [];
function getElementById(node, id) {
  const root = node.getRootNode();
  return (isDocument(root) || isShadowRoot(root) ? root.getElementById(id) : null) ?? node.ownerDocument?.getElementById(id) ?? null;
}
function isControlledElement(container, element) {
  const visitedIds = /* @__PURE__ */ new Set();
  const checkElement = (searchRoot) => {
    const controllingElements = searchRoot.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id of controlledIds) {
        if (!id || visitedIds.has(id)) continue;
        visitedIds.add(id);
        const controlledElement = getElementById(controller, id);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && isInteractiveContainerRole(role) && !modal) {
            if (controlledElement === element || controlledElement.contains(element)) return true;
            if (checkElement(controlledElement)) return true;
          }
        }
      }
    }
    return false;
  };
  return checkElement(container);
}
function findControlledElements(searchRoot, callback) {
  const visitedIds = /* @__PURE__ */ new Set();
  const findRecursive = (root) => {
    const controllingElements = root.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id of controlledIds) {
        if (!id || visitedIds.has(id)) continue;
        visitedIds.add(id);
        const controlledElement = getElementById(controller, id);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && INTERACTIVE_CONTAINER_ROLE.has(role) && !modal) {
            callback(controlledElement);
            findRecursive(controlledElement);
          }
        }
      }
    }
  };
  findRecursive(searchRoot);
}
function getControlledElements(container) {
  const controlledElements = /* @__PURE__ */ new Set();
  findControlledElements(container, (controlledElement) => {
    if (!container.contains(controlledElement)) controlledElements.add(controlledElement);
  });
  return Array.from(controlledElements);
}
function isInteractiveContainerElement(element) {
  const role = element.getAttribute("role");
  return Boolean(role && INTERACTIVE_CONTAINER_ROLE.has(role));
}
function isControllerElement(element) {
  return element.hasAttribute("aria-controls") && element.getAttribute("aria-expanded") === "true";
}
function hasControllerElements(element) {
  if (isControllerElement(element)) return true;
  return Boolean(element.querySelector?.('[aria-controls][aria-expanded="true"]'));
}
function isControlledByExpandedController(element) {
  if (!element.id) return false;
  const escapedId = escapeSelectorValue(element.id);
  const selector = `[aria-controls~="${escapedId}"][aria-expanded="true"], [aria-controls="${escapedId}"][aria-expanded="true"]`;
  const root = element.getRootNode();
  const controller = (isDocument(root) || isShadowRoot(root) ? root : null)?.querySelector(selector) ?? element.ownerDocument.querySelector(selector);
  return Boolean(controller && isInteractiveContainerElement(element));
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/interact-outside/frame-utils.mjs
function getWindowFrames(win) {
  const frames = {
    each(cb) {
      for (let i = 0; i < win.frames?.length; i += 1) {
        const frame = win.frames[i];
        if (frame) cb(frame);
      }
    },
    addEventListener(event, listener, options) {
      frames.each((frame) => {
        try {
          frame.document.addEventListener(event, listener, options);
        } catch {
        }
      });
      return () => {
        try {
          frames.removeEventListener(event, listener, options);
        } catch {
        }
      };
    },
    removeEventListener(event, listener, options) {
      frames.each((frame) => {
        try {
          frame.document.removeEventListener(event, listener, options);
        } catch {
        }
      });
    }
  };
  return frames;
}
function getParentWindow(win) {
  const parent = win.frameElement != null ? win.parent.document : null;
  return {
    addEventListener: (event, listener, options) => {
      try {
        parent?.addEventListener(event, listener, options);
      } catch {
      }
      return () => {
        try {
          parent?.removeEventListener(event, listener, options);
        } catch {
        }
      };
    },
    removeEventListener: (event, listener, options) => {
      try {
        parent?.removeEventListener(event, listener, options);
      } catch {
      }
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/interact-outside/index.mjs
function isComposedPathFocusable(composedPath) {
  for (const node of composedPath) if (isHTMLElement(node) && isFocusable(node)) return true;
  return false;
}
var isPointerEvent = (event) => "clientY" in event;
function isEventPointWithin(node, event) {
  if (!isPointerEvent(event) || !node) return false;
  const rect = node.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  return rect.top <= event.clientY && event.clientY <= rect.top + rect.height && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
}
function isEventWithinScrollbar(event, ancestor) {
  if (!ancestor || !isPointerEvent(event)) return false;
  const isScrollableY = ancestor.scrollHeight > ancestor.clientHeight;
  const onScrollbarY = isScrollableY && event.clientX > ancestor.offsetLeft + ancestor.clientWidth;
  const isScrollableX = ancestor.scrollWidth > ancestor.clientWidth;
  const onScrollbarX = isScrollableX && event.clientY > ancestor.offsetTop + ancestor.clientHeight;
  const rect = {
    x: ancestor.offsetLeft,
    y: ancestor.offsetTop,
    width: ancestor.clientWidth + (isScrollableY ? 16 : 0),
    height: ancestor.clientHeight + (isScrollableX ? 16 : 0)
  };
  const point = {
    x: event.clientX,
    y: event.clientY
  };
  if (!containsPoint(rect, point)) return false;
  return onScrollbarY || onScrollbarX;
}
function trackInteractOutsideImpl(node, options) {
  const { exclude, onInteractOutside, defer, followControlledElements = true } = options;
  if (!node) return;
  const doc = getDocument(node);
  const win = getWindow(node);
  const frames = getWindowFrames(win);
  const parentWin = getParentWindow(win);
  function isEventOutside(event, target) {
    if (!isHTMLElement(target)) return false;
    if (!target.isConnected) return false;
    if (contains(node, target)) return false;
    if (isEventPointWithin(node, event)) return false;
    if (followControlledElements && isControlledElement(node, target)) return false;
    const triggerEl = doc.querySelector(`[aria-controls~="${escapeSelectorValue(node.id)}"]`);
    if (triggerEl) {
      if (isEventWithinScrollbar(event, getNearestOverflowAncestor(triggerEl))) return false;
    }
    if (isEventWithinScrollbar(event, getNearestOverflowAncestor(node))) return false;
    return !exclude?.(target);
  }
  function isExcluded(target) {
    return isHTMLElement(target) && !!exclude?.(target);
  }
  const isInShadowRoot = isShadowRoot(node.getRootNode());
  const pointerFrame = AnimationFrame.create();
  const focusFrame = AnimationFrame.create();
  const timer = Timeout.create();
  const state = {
    phase: "idle",
    clickCleanups: [],
    pressExcluded: false
  };
  function send(input) {
    switch (input.type) {
      case "POINTER_DOWN":
        state.phase = "pressed";
        state.pressExcluded = isExcluded(getEventTarget(input.event));
        if (input.event.pointerType === "touch") return armClick(input.event);
        return reportPointer(input.event, getEventTarget(input.event));
      case "POINTER_UP":
        state.phase = "idle";
        return;
      case "POINTER_CANCEL":
        state.phase = "idle";
        clearClick();
        return;
      case "CLICK":
        return reportPointer(input.pressEvent, input.pressTarget, input.event);
      case "FOCUS_IN":
        if (state.phase === "pressed") return;
        return reportFocus(input.event);
    }
  }
  function armClick(pressEvent) {
    clearClick();
    const pressTarget = getEventTarget(pressEvent);
    const onClick = (event) => send({
      type: "CLICK",
      pressEvent,
      pressTarget,
      event
    });
    state.clickCleanups = [
      addDomEvent(doc, "click", onClick, { once: true }),
      parentWin.addEventListener("click", onClick, { once: true }),
      frames.addEventListener("click", onClick, { once: true })
    ];
  }
  function clearClick() {
    state.clickCleanups.forEach((fn) => fn());
    state.clickCleanups = [];
  }
  function reportPointer(pressEvent, pressTarget, clickEvent) {
    const evt = clickEvent ?? pressEvent;
    const composedPath = evt?.composedPath?.() ?? [evt?.target];
    const target = isInShadowRoot ? composedPath[0] : pressTarget;
    const schedule = defer && !isTouchDevice() ? (fn) => pointerFrame.request(fn) : run;
    const pressExcluded = state.pressExcluded;
    schedule(() => {
      if (pressExcluded || !isEventOutside(pressEvent, target)) return;
      const details = createDetails("pointer", evt, target);
      details.contextmenu = isContextMenuEvent(evt);
      details.focusable = isComposedPathFocusable(composedPath);
      onInteractOutside?.(details);
    });
  }
  function reportFocus(event) {
    const composedPath = event?.composedPath?.() ?? [event?.target];
    const target = isInShadowRoot ? composedPath[0] : getEventTarget(event);
    (defer ? (fn) => focusFrame.request(fn) : run)(() => {
      if (!isEventOutside(event, target)) return;
      const details = createDetails("focus", event, target);
      details.focusable = isFocusable(target);
      onInteractOutside?.(details);
    });
  }
  const onPointerDown = (event) => send({
    type: "POINTER_DOWN",
    event
  });
  const onPointerUp = () => send({ type: "POINTER_UP" });
  const onPointerCancel = () => send({ type: "POINTER_CANCEL" });
  const onFocusIn = (event) => send({
    type: "FOCUS_IN",
    event
  });
  const cleanups = [];
  timer.start(0, () => {
    cleanups.push(addDomEvent(doc, "pointerdown", onPointerDown, true), parentWin.addEventListener("pointerdown", onPointerDown, true), frames.addEventListener("pointerdown", onPointerDown, true), addDomEvent(doc, "pointerup", onPointerUp), addDomEvent(win, "pointerup", onPointerUp), addDomEvent(doc, "pointercancel", onPointerCancel), addDomEvent(win, "pointercancel", onPointerCancel));
  });
  if (!isTouchDevice()) cleanups.push(addDomEvent(doc, "focusin", onFocusIn, true), parentWin.addEventListener("focusin", onFocusIn, true), frames.addEventListener("focusin", onFocusIn, true));
  return () => {
    timer.cancel();
    pointerFrame.cancel();
    focusFrame.cancel();
    clearClick();
    cleanups.forEach((fn) => fn());
  };
}
function run(fn) {
  fn();
}
function createDetails(type, event, target) {
  let prevented = false;
  return {
    type,
    event,
    target,
    focusable: false,
    contextmenu: false,
    preventDefault() {
      prevented = true;
    },
    get defaultPrevented() {
      return prevented;
    }
  };
}
function trackInteractOutside(nodeOrFn, options) {
  const { defer } = options;
  const func = defer ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const node = typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
    cleanups.push(trackInteractOutsideImpl(node, options));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

export {
  isControlledElement,
  findControlledElements,
  getControlledElements,
  hasControllerElements,
  isControlledByExpandedController,
  trackInteractOutside
};
