import {
  disableTextSelection
} from "./chunk-5NMYTOUX.mjs";
import {
  suppressNextClick
} from "./chunk-3VWX5LGG.mjs";
import {
  AnimationFrame,
  addGlobalEvent,
  getWindow
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/drag/velocity.mjs
var WINDOW = 100;
var STALE = 50;
function createVelocity() {
  let samples = [];
  return {
    add(point, time) {
      samples.push({
        x: point.x,
        y: point.y,
        time
      });
      while (samples.length > 2 && time - samples[0].time > WINDOW) samples.shift();
    },
    /**
    * Units per millisecond between the newest sample and the oldest one within the window, or zero once the
    * pointer has held still
    */
    get(now) {
      const last = samples[samples.length - 1];
      if (!last || now - last.time > STALE) return {
        x: 0,
        y: 0
      };
      const first = samples.find((sample) => last.time - sample.time <= WINDOW) ?? last;
      const time = last.time - first.time;
      if (time <= 0) return {
        x: 0,
        y: 0
      };
      return {
        x: (last.x - first.x) / time,
        y: (last.y - first.y) / time
      };
    },
    reset() {
      samples = [];
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/drag/track-drag.mjs
var DRAG_DISTANCE = 3;
var identity = (point) => point;
function trackDrag(doc, options) {
  const { startPoint, pointerId, threshold = 0, canStart, cancelOnEscape, capture, lock, input = "pointer" } = options;
  const transform = options.transformPoint ?? identity;
  const win = getWindow(doc);
  const frame = AnimationFrame.create();
  const velocity = createVelocity();
  const start = transform(startPoint);
  const state = {
    phase: threshold || canStart ? "pressed" : "dragging",
    client: startPoint,
    point: start,
    reported: start,
    events: [],
    latest: null,
    started: false,
    dragged: false
  };
  let capturedId;
  let restoreSelection;
  const isOurs = (event) => pointerId == null || event.pointerId === pointerId;
  const isLocked = () => !!lock && doc.pointerLockElement === lock;
  const offsetOf = ({ x, y }) => ({
    x: x - start.x,
    y: y - start.y
  });
  const isFar = (a, b, distance) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 >= distance ** 2;
  function send(input2) {
    if (state.phase === "ended") return;
    switch (input2.type) {
      case "MOVE": {
        const { event } = input2;
        if (state.phase === "pressed") {
          const client = {
            x: event.clientX,
            y: event.clientY
          };
          if (!isFar(client, startPoint, threshold)) return;
          const decision = canStart ? canStart(offsetOf(transform(client)), event) : true;
          if (decision === void 0) return;
          if (decision === false) return end(void 0, true);
          begin(event);
        }
        record(event);
        if (!frame.isActive()) frame.request(report);
        return;
      }
      case "RELEASE": {
        const { event } = input2;
        report();
        if (state.phase === "dragging" && !isLocked()) {
          state.client = {
            x: event.clientX,
            y: event.clientY
          };
          state.point = transform(state.client);
        }
        if (state.dragged) suppressNextClick(doc);
        return end(event, false);
      }
      case "CANCEL":
        report();
        return end(input2.event, true);
      case "ESCAPE":
        if (state.phase !== "dragging") return;
        input2.event.preventDefault();
        input2.event.stopPropagation();
        if (state.dragged) suppressNextClick(doc, {
          untilRelease: true,
          pointerId
        });
        report();
        return end(input2.event, true);
    }
  }
  function begin(event) {
    state.phase = "dragging";
    state.started = true;
    restoreSelection = disableTextSelection({ doc });
    const id = event?.pointerId ?? pointerId;
    if (capture && id != null) try {
      capture.setPointerCapture(id);
      capturedId = id;
    } catch {
    }
    if (event) velocity.add(start, event.timeStamp);
    options.onStart?.({
      point: state.point,
      event
    });
  }
  function record(event) {
    state.client = isLocked() ? {
      x: state.client.x + event.movementX,
      y: state.client.y + event.movementY
    } : {
      x: event.clientX,
      y: event.clientY
    };
    state.point = transform(state.client);
    state.latest = event;
    const coalesced = event.getCoalescedEvents?.();
    if (coalesced?.length) state.events.push(...coalesced);
    else state.events.push(event);
    velocity.add(state.point, event.timeStamp);
    if (!state.dragged && isFar(state.client, startPoint, 3)) {
      state.dragged = true;
      if (lock && event.pointerType === "mouse") requestLock(lock);
    }
  }
  function report() {
    frame.cancel();
    const { events, latest, point, reported } = state;
    if (!latest) return;
    state.reported = point;
    state.events = [];
    state.latest = null;
    options.onMove({
      point,
      offset: offsetOf(point),
      delta: {
        x: point.x - reported.x,
        y: point.y - reported.y
      },
      velocity: velocity.get(latest.timeStamp),
      events,
      locked: isLocked(),
      event: latest
    });
  }
  function end(event, cancelled) {
    stop();
    options.onEnd({
      point: state.point,
      offset: offsetOf(state.point),
      velocity: cancelled || !event ? {
        x: 0,
        y: 0
      } : velocity.get(event.timeStamp),
      started: state.started,
      moved: state.dragged,
      cancelled,
      event
    });
  }
  function stop() {
    state.phase = "ended";
    frame.cancel();
    for (const cleanup of cleanups.splice(0)) cleanup();
    restoreSelection?.();
    restoreSelection = void 0;
    if (capturedId != null && capture?.hasPointerCapture?.(capturedId)) capture.releasePointerCapture(capturedId);
    if (isLocked()) doc.exitPointerLock();
  }
  const cancel = (event) => send({
    type: "CANCEL",
    event
  });
  const capturePhase = { capture: true };
  const pointerListeners = () => [
    addGlobalEvent(doc, "pointermove", (event) => {
      if (!isOurs(event)) return;
      if (event.pointerType === "mouse" && event.buttons === 0) send({
        type: "RELEASE",
        event
      });
      else send({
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
      if (isOurs(event)) cancel(event);
    }, capturePhase)
  ];
  const touchListeners = () => [
    addGlobalEvent(doc, "touchmove", (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      send({
        type: "MOVE",
        event: fromTouch(event, touch, pointerId)
      });
      if (state.phase === "dragging" && event.cancelable) event.preventDefault();
    }, {
      capture: true,
      passive: false
    }),
    addGlobalEvent(doc, "touchend", (event) => {
      const touch = event.changedTouches[0];
      if (!touch || event.touches.length > 0) return;
      send({
        type: "RELEASE",
        event: fromTouch(event, touch, pointerId)
      });
    }, capturePhase),
    addGlobalEvent(doc, "touchcancel", cancel, capturePhase)
  ];
  const cleanups = [
    ...input === "touch" ? touchListeners() : pointerListeners(),
    addGlobalEvent(win, "blur", cancel),
    addGlobalEvent(doc, "contextmenu", cancel, capturePhase)
  ];
  if (cancelOnEscape) {
    const onKeyDown = (event) => {
      if (event.key === "Escape") send({
        type: "ESCAPE",
        event
      });
    };
    cleanups.push(addGlobalEvent(doc, "keydown", onKeyDown, capturePhase));
  }
  if (state.phase === "dragging") begin(void 0);
  return stop;
}
function fromTouch(event, touch, pointerId) {
  return {
    type: event.type,
    target: event.target,
    timeStamp: event.timeStamp,
    clientX: touch.clientX,
    clientY: touch.clientY,
    movementX: 0,
    movementY: 0,
    pointerId: pointerId ?? touch.identifier,
    pointerType: "touch",
    isPrimary: true,
    buttons: event.type === "touchend" ? 0 : 1,
    altKey: event.altKey,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    shiftKey: event.shiftKey,
    preventDefault: () => event.preventDefault(),
    stopPropagation: () => event.stopPropagation()
  };
}
function requestLock(el) {
  if (typeof el.requestPointerLock !== "function") return;
  try {
    const result = el.requestPointerLock();
    if (result instanceof Promise) result.catch(() => {
    });
  } catch {
  }
}

export {
  DRAG_DISTANCE,
  trackDrag
};
