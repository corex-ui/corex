import {
  suppressNextClick
} from "./chunk-OVJO4I7W.mjs";
import {
  Timeout,
  addDomEvent,
  addGlobalEvent,
  callAll,
  contains,
  getEventPoint,
  getEventTarget,
  getWindow,
  isActiveElement,
  noop
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/press/track-long-press.mjs
var LONG_PRESS_STYLE = {
  WebkitTouchCallout: "none",
  WebkitUserSelect: "none",
  userSelect: "none"
};
function trackLongPress(doc, options) {
  const { startPoint, pointerId, target, delay = 500, interval, tolerance = 10, onHold } = options;
  const win = getWindow(doc);
  const timer = Timeout.create();
  const state = {
    phase: "pressed",
    count: 0,
    held: false,
    stopped: false
  };
  const isOurs = (event) => pointerId == null || event.pointerId === pointerId;
  const repeats = interval != null;
  function send(input) {
    if (state.phase === "ended") return;
    switch (input.type) {
      case "TIMER":
        if (state.phase === "paused") return;
        state.phase = "held";
        return hold();
      case "MOVE": {
        if (state.phase !== "pressed") return;
        const { clientX, clientY } = input.event;
        if ((clientX - startPoint.x) ** 2 + (clientY - startPoint.y) ** 2 > tolerance ** 2) end(input.event, true);
        return;
      }
      case "LEAVE":
        if (repeats) {
          state.phase = "paused";
          timer.cancel();
        } else if (state.phase === "pressed") end(void 0, true);
        return;
      case "ENTER":
        if (state.phase !== "paused") return;
        state.phase = "pressed";
        hold();
        if (state.phase !== "ended") timer.start(delay, () => send({ type: "TIMER" }));
        return;
      case "RELEASE":
        return end(input.event, false);
      case "CANCEL":
        return end(input.event, true);
    }
  }
  function hold() {
    if (!state.held) suppressNextClick(doc, {
      untilRelease: true,
      pointerId
    });
    state.held = true;
    state.count += 1;
    if (onHold({ count: state.count }) === false) state.stopped = true;
    if (!repeats || state.stopped || state.phase !== "held") return;
    const wait = typeof interval === "function" ? interval(state.count) : interval;
    timer.start(wait, () => send({ type: "TIMER" }));
  }
  function end(event, cancelled) {
    stop();
    options.onEnd?.({
      held: state.held,
      cancelled,
      event
    });
  }
  function stop() {
    state.phase = "ended";
    timer.cancel();
    for (const cleanup of cleanups.splice(0)) cleanup();
  }
  const capturePhase = { capture: true };
  const cleanups = [
    addGlobalEvent(doc, "pointermove", (event) => {
      if (isOurs(event)) send({
        type: "MOVE",
        event
      });
    }, capturePhase),
    addGlobalEvent(doc, "pointerup", (event) => {
      if (isOurs(event)) send({
        type: "RELEASE",
        event
      });
    }, capturePhase),
    addGlobalEvent(doc, "pointercancel", (event) => {
      if (isOurs(event)) send({
        type: "CANCEL",
        event
      });
    }, capturePhase),
    addGlobalEvent(win, "blur", (event) => send({
      type: "CANCEL",
      event
    })),
    addGlobalEvent(doc, "scroll", (event) => {
      const node = event.target;
      if (!target || !node || node === doc || contains(node, target)) send({
        type: "CANCEL",
        event
      });
    }, capturePhase),
    addGlobalEvent(win, "contextmenu", (event) => event.preventDefault(), capturePhase)
  ];
  if (target) cleanups.push(addGlobalEvent(target, "pointerleave", () => send({ type: "LEAVE" })), addGlobalEvent(target, "pointerenter", () => send({ type: "ENTER" })));
  timer.start(delay, () => send({ type: "TIMER" }));
  return stop;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/press/track-press.mjs
function trackPress(options) {
  const { pointerNode, keyboardNode = pointerNode, onPress, onPressStart, onPressEnd, isValidKey = (e) => e.key === "Enter" } = options;
  if (!pointerNode) return noop;
  const win = getWindow(pointerNode);
  const state = {
    phase: "idle",
    pointerId: null
  };
  let removePointerListeners = noop;
  let removeKeyListeners = noop;
  const pointerDetails = (event) => ({
    pointerType: event.pointerType || "mouse",
    point: getEventPoint(event),
    event
  });
  const keyDetails = (event) => {
    const rect = (keyboardNode ?? pointerNode).getBoundingClientRect();
    return {
      pointerType: "keyboard",
      point: {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      },
      event
    };
  };
  function send(input) {
    switch (input.type) {
      case "POINTER_DOWN": {
        const { event } = input;
        if (state.phase === "key") return;
        if (state.phase === "pointer" && event.pointerId !== state.pointerId) return;
        removePointerListeners();
        state.phase = "pointer";
        state.pointerId = event.pointerId;
        removePointerListeners = addPointerListeners();
        if (isActiveElement(keyboardNode) && event.pointerType === "mouse") event.preventDefault();
        onPressStart?.(pointerDetails(event));
        return;
      }
      case "POINTER_UP": {
        if (state.phase !== "pointer") return;
        endPointerPress();
        const details = pointerDetails(input.event);
        onPressEnd?.(details);
        if (contains(pointerNode, getEventTarget(input.event))) onPress?.(details);
        return;
      }
      case "POINTER_CANCEL":
        if (state.phase !== "pointer") return;
        endPointerPress();
        onPressEnd?.(pointerDetails(input.event));
        return;
      case "FOCUS":
        removeKeyListeners();
        removeKeyListeners = addKeyListeners();
        return;
      case "BLUR":
        removeKeyListeners();
        removeKeyListeners = noop;
        if (state.phase !== "key") return;
        state.phase = "idle";
        onPressEnd?.(keyDetails(input.event));
        return;
      case "KEY_DOWN":
        if (state.phase !== "idle" || !isValidKey(input.event)) return;
        state.phase = "key";
        onPressStart?.(keyDetails(input.event));
        return;
      case "KEY_UP": {
        if (state.phase !== "key" || !isValidKey(input.event)) return;
        state.phase = "idle";
        const details = keyDetails(input.event);
        onPressEnd?.(details);
        onPress?.(details);
        return;
      }
    }
  }
  function endPointerPress() {
    state.phase = "idle";
    state.pointerId = null;
    removePointerListeners();
    removePointerListeners = noop;
  }
  const isOurs = (event) => event.pointerId === state.pointerId;
  function addPointerListeners() {
    return callAll(addGlobalEvent(win, "pointerup", (event) => {
      if (isOurs(event)) send({
        type: "POINTER_UP",
        event
      });
    }), addGlobalEvent(win, "pointercancel", (event) => {
      if (isOurs(event)) send({
        type: "POINTER_CANCEL",
        event
      });
    }));
  }
  function addKeyListeners() {
    return callAll(addDomEvent(keyboardNode, "keydown", (event) => send({
      type: "KEY_DOWN",
      event
    })), addDomEvent(keyboardNode, "keyup", (event) => send({
      type: "KEY_UP",
      event
    })), addDomEvent(keyboardNode, "blur", (event) => send({
      type: "BLUR",
      event
    })));
  }
  const removeStartListeners = callAll(addDomEvent(pointerNode, "pointerdown", (event) => send({
    type: "POINTER_DOWN",
    event
  })), addDomEvent(keyboardNode, "focus", () => send({ type: "FOCUS" })));
  if (isActiveElement(keyboardNode)) send({ type: "FOCUS" });
  return () => {
    removeStartListeners();
    removePointerListeners();
    removeKeyListeners();
    state.phase = "idle";
  };
}

export {
  LONG_PRESS_STYLE,
  trackLongPress,
  trackPress
};
