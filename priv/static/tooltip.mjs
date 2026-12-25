import {
  getPlacement,
  getPlacementSide,
  getPlacementStyles
} from "./chunks/chunk-V4CLCILR.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-G5VWPLJK.mjs";
import {
  isFocusRestoredByWindow,
  isFocusVisible,
  trackFocusVisible
} from "./chunks/chunk-KM66DJG6.mjs";
import {
  idMatches,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addDomEvent,
  canPushEvent,
  createAnatomy,
  createGuards,
  createMachine,
  createStore,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getDir,
  getDocument,
  getNumber,
  getOverflowAncestors,
  getPopupActivationDirection,
  getString,
  getWindow,
  isComposingEvent,
  isFunction,
  isLeftClick,
  partSelector,
  raf,
  resizeObserverBorderBox,
  waitForAnimationEnd
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.anatomy.mjs
var anatomy = createAnatomy("tooltip").parts("trigger", "arrow", "arrowTip", "positioner", "viewport", "content");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.dom.mjs
var getTriggerId = (scope, value) => {
  const customId = scope.ids?.trigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `${scope.id}:trigger:${value}` : `${scope.id}:trigger`;
};
var getContentId = (scope, value) => {
  const id = scope.ids?.content ?? `${scope.id}:content`;
  return value != null ? `${id}:${value}` : id;
};
var getContentEl = (scope, value) => {
  const selector = scope.selector(parts.content);
  if (value == null) return scope.query(selector);
  return scope.query(`${selector}[data-value="${value}"]`) ?? scope.query(`${selector}:not([data-value])`);
};
var getViewportEl = (scope) => scope.query(scope.selector(parts.viewport));
var getPopupEl = (scope, value) => getViewportEl(scope) ?? getContentEl(scope, value);
var getPositionerEl = (scope) => scope.query(scope.selector(parts.positioner));
var getArrowEl = (scope) => scope.query(scope.selector(parts.arrow));
var getTriggerEls = (scope) => scope.queryAll(scope.selector(parts.trigger));
var getTriggerEl = (scope, value) => {
  if (value == null) return getTriggerEls(scope)[0] ?? null;
  return scope.query(`${scope.selector(parts.trigger)}[data-value="${value}"]`);
};

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.store.mjs
var SKIP_DELAY_WINDOW = 400;
var store = createStore({
  id: null,
  prevId: null,
  instant: false,
  closedAt: 0
});
var isWarm = () => store.get("id") !== null || Date.now() - store.get("closedAt") < SKIP_DELAY_WINDOW;

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.style.mjs
function getViewportSizeStyle(size) {
  if (!size) return {};
  return {
    "--viewport-width": `${size.width}px`,
    "--viewport-height": `${size.height}px`,
    width: "var(--viewport-width)",
    height: "var(--viewport-height)"
  };
}
function getViewportStyle(side) {
  return {
    position: "absolute",
    width: "var(--viewport-width)",
    height: "var(--viewport-height)",
    top: side === "top" ? void 0 : "0px",
    bottom: side === "top" ? "0px" : void 0,
    left: side === "left" ? void 0 : "0px",
    right: side === "left" ? "0px" : void 0
  };
}

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.connect.mjs
function connect(service, normalize) {
  const { state, context, send, scope, prop, event: _event } = service;
  const id = prop("id");
  const open = state.matches("open", "closing");
  const triggerValue = context.get("triggerValue");
  const currentPlacement = context.get("currentPlacement");
  const currentPlacementSide = currentPlacement ? getPlacementSide(currentPlacement) : void 0;
  const activationDirection = context.get("activationDirection");
  const transitioning = context.get("transitioning");
  const viewportRendered = context.get("viewportRendered");
  const disabled = prop("disabled");
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getTriggerState(props = {}) {
    const { value } = props;
    const current = value == null ? false : triggerValue === value;
    return {
      value,
      current,
      open: value == null ? open : open && current
    };
  }
  const isCurrentTooltip = store.get("id") === id;
  const isPrevTooltip = store.get("prevId") === id;
  const instant = !!store.get("instant") && (open && isCurrentTooltip || isPrevTooltip);
  function getContentState(props = {}) {
    const { value } = props;
    return {
      open: value == null ? open : triggerValue === value,
      instant,
      placement: currentPlacement,
      side: currentPlacementSide,
      activationDirection
    };
  }
  function getViewportState() {
    return {
      open,
      instant,
      side: currentPlacementSide,
      activationDirection,
      transitioning
    };
  }
  const popupPointerProps = {
    onPointerEnter() {
      send({ type: "CONTENT_POINTER_MOVE" });
    },
    style: { pointerEvents: prop("interactive") ? "auto" : "none" }
  };
  return {
    open,
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    triggerValue,
    activationDirection,
    getContentValues() {
      const previousValue = context.get("previousTriggerValue");
      const values = [];
      if (previousValue != null && previousValue !== triggerValue) values.push(previousValue);
      if (triggerValue != null) values.push(triggerValue);
      return values;
    },
    setTriggerValue(value) {
      send({
        type: "TRIGGER_VALUE.SET",
        value: value ?? void 0
      });
    },
    reposition(options = {}) {
      send({
        type: "POSITIONING.SET",
        options
      });
    },
    getTriggerState,
    getTriggerProps(props = {}) {
      const { value } = props;
      const { current } = getTriggerState(props);
      const triggerId = getTriggerId(scope, value);
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        id: triggerId,
        "data-value": value,
        "data-current": dataAttr(current),
        dir: prop("dir"),
        "data-expanded": dataAttr(open),
        "data-state": open ? "open" : "closed",
        "aria-describedby": open ? getContentId(scope, viewportRendered ? value : null) : void 0,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (!prop("closeOnClick")) return;
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "CLOSE",
            src: "trigger-click",
            value,
            triggerId
          });
        },
        onFocus(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (!isFocusVisible() || isFocusRestoredByWindow()) return;
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "OPEN",
            src: "trigger-focus",
            value,
            triggerId
          });
        },
        onBlur(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (id !== store.get("id")) return;
          if (!((event.relatedTarget ?? scope.getDoc().activeElement)?.closest(`[${parts.trigger.attr}="${scope.id}"]`) != null)) send({
            type: "CLOSE",
            src: "trigger-blur",
            value,
            triggerId
          });
        },
        onPointerDown(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (!isLeftClick(event)) return;
          if (!prop("closeOnPointerDown")) return;
          send({
            type: "CLOSE",
            src: "trigger-click",
            value,
            triggerId
          });
        },
        onPointerMove(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (event.pointerType === "touch") return;
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "POINTER_MOVE",
            value,
            triggerId,
            src: "trigger-hover"
          });
        },
        onPointerOver(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          if (event.pointerType === "touch") return;
          send({
            type: "POINTER_MOVE",
            value,
            triggerId,
            src: "trigger-hover"
          });
        },
        onPointerLeave() {
          send({
            type: "POINTER_LEAVE",
            src: "trigger-hover"
          });
        },
        onPointerCancel() {
          send({
            type: "POINTER_LEAVE",
            src: "trigger-hover"
          });
        }
      });
    },
    getArrowProps() {
      return normalize.element({
        ...parts.arrow.attrs(scope.id),
        dir: prop("dir"),
        hidden: viewportRendered ? !open : void 0,
        "data-state": open ? "open" : "closed",
        style: popperStyles.arrow
      });
    },
    getArrowTipProps() {
      return normalize.element({
        ...parts.arrowTip.attrs(scope.id),
        dir: prop("dir"),
        style: popperStyles.arrowTip
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        "data-transitioning": dataAttr(transitioning),
        style: {
          ...popperStyles.floating,
          ...getViewportSizeStyle(viewportRendered ? context.get("viewportSize") : null)
        }
      });
    },
    getViewportState,
    getViewportProps() {
      const viewportState = getViewportState();
      return normalize.element({
        ...parts.viewport.attrs(scope.id),
        dir: prop("dir"),
        hidden: !viewportState.open,
        "data-state": viewportState.open ? "open" : "closed",
        "data-instant": dataAttr(viewportState.instant),
        "data-side": viewportState.side,
        "data-activation-direction": viewportState.activationDirection ?? void 0,
        "data-transitioning": dataAttr(viewportState.transitioning),
        onPointerEnter: popupPointerProps.onPointerEnter,
        style: {
          ...popupPointerProps.style,
          ...getViewportStyle(viewportState.side)
        }
      });
    },
    getContentState,
    getContentProps(props = {}) {
      const { value } = props;
      const contentState = getContentState(props);
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        hidden: !contentState.open,
        "data-value": value,
        "data-state": contentState.open ? "open" : "closed",
        "data-instant": dataAttr(contentState.instant),
        role: "tooltip",
        id: getContentId(scope, value),
        "aria-label": prop("aria-label"),
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-activation-direction": contentState.activationDirection ?? void 0,
        ...viewportRendered ? { style: popupPointerProps.style } : popupPointerProps
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+safe-area@2.0.0-next.4/node_modules/@zag-js/safe-area/dist/geometry.mjs
function isMeasuredRect(rect) {
  if (!rect) return false;
  for (let i = 0; i < 4; i++) if (!Number.isFinite(rect[i])) return false;
  return rect[2] > 0 && rect[3] > 0;
}
function getRectCorners(rect, padding = 0) {
  const minX = rect[0] - padding;
  const minY = rect[1] - padding;
  const maxX = rect[0] + rect[2] + padding;
  const maxY = rect[1] + rect[3] + padding;
  return [
    [minX, minY],
    [maxX, minY],
    [maxX, maxY],
    [minX, maxY]
  ];
}
function isPointInRect(rect, point, padding = 0) {
  return point[0] >= rect[0] - padding && point[0] <= rect[0] + rect[2] + padding && point[1] >= rect[1] - padding && point[1] <= rect[1] + rect[3] + padding;
}
function getConvexHull(points) {
  if (points.length < 3) return [];
  const sorted = points.slice().sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
  const lower = [];
  for (let i = 0; i < sorted.length; i++) {
    const point = sorted[i];
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) lower.pop();
    lower.push(point);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const point = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) upper.pop();
    upper.push(point);
  }
  lower.pop();
  upper.pop();
  const hull = lower.concat(upper);
  return hull.length < 3 ? [] : hull;
}
function cross(o, a, b) {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}
function isPointInPolygon(polygon, point) {
  if (polygon.length < 3) return false;
  const x = point[0];
  const y = point[1];
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function getSafeAreaPolygon(options) {
  const { exitPoint, contentRect, padding = 8 } = options;
  if (!isMeasuredRect(contentRect)) return [];
  return getConvexHull(getRectCorners([
    exitPoint[0],
    exitPoint[1],
    0,
    0
  ], padding).concat(getRectCorners(contentRect, padding)));
}

// ../node_modules/.pnpm/@zag-js+safe-area@2.0.0-next.4/node_modules/@zag-js/safe-area/dist/safe-area.mjs
function trackSafeArea(options) {
  const { getTriggerEl: getTriggerEl2, getContentEl: getContentEl2, padding = 8, travelTimeout, openedByPointer, isTargetInside, onEnter, onLeave, defer } = options;
  const cleanups = [];
  const setup = () => {
    const triggerEl = getTriggerEl2();
    if (!triggerEl) return;
    const win = getWindow(triggerEl);
    const doc = getDocument(triggerEl);
    const frame = AnimationFrame.create();
    let state = openedByPointer?.() ? "anchored" : "unengaged";
    let exitPoint = null;
    let travelTimer;
    let pendingPoint = null;
    let pendingTarget = null;
    const clearTravelTimer = () => {
      if (travelTimer == null) return;
      clearTimeout(travelTimer);
      travelTimer = void 0;
    };
    const transition = (next) => {
      if (next === state) return;
      const prev = state;
      state = next;
      if (next !== "traversing") clearTravelTimer();
      if (prev !== "departed" && next === "departed") onLeave?.();
      else if (prev === "departed") onEnter?.();
      if (next === "traversing" && travelTimeout != null && travelTimer == null) travelTimer = setTimeout(() => transition("departed"), travelTimeout);
    };
    const rectOf = (el) => {
      if (!el || !el.isConnected) return null;
      const { x, y, width, height } = el.getBoundingClientRect();
      const rect = [
        x,
        y,
        width,
        height
      ];
      return isMeasuredRect(rect) ? rect : null;
    };
    const resolve = (point, target) => {
      const triggerRect = rectOf(getTriggerEl2());
      const contentRect = rectOf(getContentEl2());
      if (!triggerRect || !contentRect) return "departed";
      if (isPointInRect(triggerRect, point, padding)) return "anchored";
      if (isPointInRect(contentRect, point, padding) || isTargetInside?.(target)) return "settled";
      if (!exitPoint) return "departed";
      const polygon = getSafeAreaPolygon({
        exitPoint,
        contentRect,
        padding
      });
      return isPointInPolygon(polygon, point) ? "traversing" : "departed";
    };
    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      pendingPoint = [event.clientX, event.clientY];
      pendingTarget = event.target;
      frame.request(() => {
        const point = pendingPoint;
        if (!point) return;
        const next = resolve(point, pendingTarget);
        const inside = next === "anchored" || next === "settled";
        if (inside) exitPoint = point;
        if (state === "unengaged" && !inside) return;
        transition(next);
      });
    };
    cleanups.push(addDomEvent(win, "pointermove", onPointerMove, { passive: true }), addDomEvent(doc.documentElement, "pointerleave", () => {
      if (state === "unengaged") return;
      transition("departed");
    }), frame.cleanup, clearTravelTimer);
  };
  cleanups.push(defer ? raf(setup) : (setup(), void 0));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

// ../node_modules/.pnpm/@zag-js+tooltip@2.0.0-next.4/node_modules/@zag-js/tooltip/dist/tooltip.machine.mjs
var { and, not } = createGuards();
var machine = createMachine({
  initialState: ({ prop }) => {
    return prop("open") || prop("defaultOpen") ? "open" : "closed";
  },
  props({ props }) {
    ensureProps(props, ["id"]);
    const closeOnClick = props.closeOnClick ?? true;
    const closeOnPointerDown = props.closeOnPointerDown ?? closeOnClick;
    return {
      openDelay: 400,
      closeDelay: 150,
      closeOnEscape: true,
      interactive: false,
      closeOnScroll: true,
      disabled: false,
      ...props,
      closeOnPointerDown,
      closeOnClick,
      positioning: {
        placement: "bottom",
        ...props.positioning
      }
    };
  },
  effects: ["trackFocusVisible", "trackStore"],
  exit: ["clearGlobalId", "endTriggerSwitch"],
  context: ({ bindable, prop, scope }) => ({
    currentPlacement: bindable(() => ({ defaultValue: void 0 })),
    hasPointerMoveOpened: bindable(() => ({ defaultValue: null })),
    isPointer: bindable(() => ({ defaultValue: false })),
    triggerValue: bindable(() => ({
      defaultValue: prop("defaultTriggerValue") ?? null,
      value: prop("triggerValue"),
      onChange(value) {
        const onTriggerValueChange = prop("onTriggerValueChange");
        if (!onTriggerValueChange) return;
        onTriggerValueChange({
          value,
          triggerElement: getTriggerEl(scope, value)
        });
      }
    })),
    activationDirection: bindable(() => ({ defaultValue: null })),
    previousTriggerValue: bindable(() => ({ defaultValue: null })),
    transitioning: bindable(() => ({ defaultValue: false })),
    viewportRendered: bindable(() => ({ defaultValue: false })),
    viewportSize: bindable(() => ({ defaultValue: null }))
  }),
  refs: () => ({
    cancelTriggerSwitch: null,
    awaitingViewportSize: false
  }),
  watch({ track, action, prop }) {
    track([() => prop("disabled")], () => {
      action(["closeIfDisabled"]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
    track([() => prop("triggerValue")], () => {
      action(["repositionImmediate"]);
    });
  },
  on: {
    "TRIGGER_VALUE.SET": { actions: ["setTriggerValue", "repositionImmediate"] },
    "TRIGGER_SWITCH.END": { actions: ["endTriggerSwitch"] }
  },
  states: {
    closed: {
      entry: [
        "clearGlobalId",
        "clearIsPointer",
        "endTriggerSwitch",
        "clearActivationDirection"
      ],
      on: {
        "CONTROLLED.OPEN": { target: "open" },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }, {
          target: "open",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }],
        POINTER_LEAVE: { actions: ["clearPointerMoveOpened"] },
        POINTER_MOVE: [{
          guard: and(not("isWarm"), not("hasPointerMoveOpened")),
          target: "opening",
          actions: ["setTriggerValue", "setPointerMoveOpened"]
        }, {
          guard: not("hasPointerMoveOpened"),
          target: "open",
          actions: [
            "setPointerMoveOpened",
            "setIsPointer",
            "invokeOnOpen",
            "setTriggerValue"
          ]
        }]
      }
    },
    opening: {
      effects: [
        "trackScroll",
        "trackPointerlockChange",
        "waitForOpenDelay"
      ],
      on: {
        OPEN_DELAY: [{
          guard: "isOpenControlled",
          actions: [
            "setPointerMoveOpened",
            "setIsPointer",
            "invokeOnOpen"
          ]
        }, {
          target: "open",
          actions: [
            "setPointerMoveOpened",
            "setIsPointer",
            "invokeOnOpen"
          ]
        }],
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": { target: "closed" },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }, {
          target: "open",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }],
        POINTER_LEAVE: [
          {
            guard: "isDisabled",
            actions: ["clearPointerMoveOpened"]
          },
          {
            guard: "isOpenControlled",
            actions: [
              "clearPointerMoveOpened",
              "invokeOnClose",
              "toggleVisibility"
            ]
          },
          {
            target: "closed",
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          }
        ],
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose", "toggleVisibility"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }]
      }
    },
    open: {
      effects: [
        "trackEscapeKey",
        "trackScroll",
        "trackPointerlockChange",
        "trackPositioning",
        "trackViewportSize",
        "trackSafeArea"
      ],
      entry: ["setGlobalId"],
      on: {
        "CONTROLLED.CLOSE": { target: "closed" },
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }],
        POINTER_LEAVE: [
          {
            guard: "isDisabled",
            actions: ["clearPointerMoveOpened"]
          },
          {
            guard: and(not("isInteractive"), "isVisible"),
            target: "closing",
            actions: ["clearPointerMoveOpened"]
          },
          {
            guard: and(not("isInteractive"), "isOpenControlled"),
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          },
          {
            guard: not("isInteractive"),
            target: "closed",
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          }
        ],
        "SAFE_AREA.EXIT": {
          target: "closing",
          actions: ["clearPointerMoveOpened"]
        },
        "POSITIONING.SET": { actions: ["reposition"] },
        "TRIGGER_VALUE.SET": {
          target: "closing",
          actions: [
            "setActivationDirection",
            "setPreviousTriggerValue",
            "setTriggerValue",
            "startTriggerSwitch",
            "immediateReopen"
          ]
        }
      }
    },
    closing: {
      effects: [
        "trackPositioning",
        "trackViewportSize",
        "waitForCloseDelay"
      ],
      on: {
        CLOSE_DELAY: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }],
        "CONTROLLED.CLOSE": { target: "closed" },
        "CONTROLLED.OPEN": { target: "open" },
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }],
        POINTER_MOVE: [
          {
            guard: and("isOpenControlled", "isNewTriggerValue"),
            actions: [
              "setPointerMoveOpened",
              "setIsPointer",
              "setActivationDirection",
              "setPreviousTriggerValue",
              "setTriggerValue",
              "startTriggerSwitch",
              "invokeOnOpen",
              "toggleVisibility"
            ]
          },
          {
            guard: "isOpenControlled",
            actions: [
              "setPointerMoveOpened",
              "setIsPointer",
              "setTriggerValue",
              "invokeOnOpen",
              "toggleVisibility"
            ]
          },
          {
            guard: "isNewTriggerValue",
            target: "open",
            actions: [
              "setPointerMoveOpened",
              "setIsPointer",
              "setActivationDirection",
              "setPreviousTriggerValue",
              "setTriggerValue",
              "startTriggerSwitch",
              "invokeOnOpen"
            ]
          },
          {
            target: "open",
            actions: [
              "setPointerMoveOpened",
              "setIsPointer",
              "setTriggerValue",
              "invokeOnOpen"
            ]
          }
        ],
        "TRIGGER_VALUE.SET": {
          target: "open",
          actions: [
            "setActivationDirection",
            "setPreviousTriggerValue",
            "setTriggerValue",
            "startTriggerSwitch",
            "repositionImmediate"
          ]
        },
        REOPEN: { target: "open" },
        CONTENT_POINTER_MOVE: {
          guard: "isInteractive",
          target: "open"
        },
        "POSITIONING.SET": { actions: ["reposition"] }
      }
    }
  },
  implementations: {
    guards: {
      isWarm: () => isWarm(),
      isVisible: ({ prop }) => prop("id") === store.get("id"),
      isInteractive: ({ prop }) => !!prop("interactive"),
      hasPointerMoveOpened: ({ context }) => !!context.get("hasPointerMoveOpened"),
      isOpenControlled: ({ prop }) => prop("open") !== void 0,
      isDisabled: ({ prop }) => !!prop("disabled"),
      isNewTriggerValue: ({ context, event }) => event.value != null && event.value !== context.get("triggerValue")
    },
    actions: {
      setGlobalId: ({ prop, event }) => {
        const prevId = store.get("id");
        const switching = prevId !== null && prevId !== prop("id");
        const isInstant = event.src === "trigger-focus" || switching || isWarm();
        store.update({
          id: prop("id"),
          prevId: switching ? prevId : null,
          instant: isInstant
        });
      },
      clearGlobalId: ({ prop }) => {
        if (prop("id") === store.get("id")) store.update({
          id: null,
          prevId: null,
          instant: false,
          closedAt: Date.now()
        });
      },
      invokeOnOpen: ({ prop, event }) => {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose: ({ prop, event }) => {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      closeIfDisabled: ({ prop, send }) => {
        if (!prop("disabled")) return;
        send({
          type: "CLOSE",
          src: "disabled"
        });
      },
      reposition: ({ context, event, prop, scope, refs }) => {
        if (event.type !== "POSITIONING.SET") return;
        if (refs.get("awaitingViewportSize")) return;
        const getPositionerEl$3 = () => getPositionerEl(scope);
        const getTriggerEl$3 = () => getTriggerEl(scope, context.get("triggerValue"));
        getPlacement(getTriggerEl$3, getPositionerEl$3, {
          getArrowElement: () => getArrowEl(scope),
          ...prop("positioning"),
          ...event.options,
          listeners: false,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      repositionImmediate: ({ context, event, prop, scope, refs }) => {
        if (refs.get("awaitingViewportSize")) return;
        const triggerValue = event.value ?? context.get("triggerValue");
        const getPositionerEl$1 = () => getPositionerEl(scope);
        const getTriggerEl$1 = () => getTriggerEl(scope, triggerValue);
        return getPlacement(getTriggerEl$1, getPositionerEl$1, {
          getArrowElement: () => getArrowEl(scope),
          ...prop("positioning"),
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      toggleVisibility: ({ prop, event, send }) => {
        queueMicrotask(() => {
          send({
            type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
            previousEvent: event
          });
        });
      },
      setPointerMoveOpened: ({ context, event }) => {
        const triggerId = event.triggerId ?? event.previousEvent?.triggerId;
        context.set("hasPointerMoveOpened", triggerId ?? null);
      },
      clearPointerMoveOpened: ({ context }) => {
        context.set("hasPointerMoveOpened", null);
      },
      setIsPointer: ({ context }) => {
        context.set("isPointer", true);
      },
      clearIsPointer: ({ context }) => {
        context.set("isPointer", false);
      },
      setTriggerValue: ({ context, event }) => {
        if (event.value === void 0) return;
        context.set("triggerValue", event.value);
      },
      setActivationDirection: ({ context, event, scope }) => {
        const fromEl = getTriggerEl(scope, context.get("triggerValue"));
        const toEl = getTriggerEl(scope, event.value);
        context.set("activationDirection", getPopupActivationDirection(fromEl, toEl));
      },
      clearActivationDirection: ({ context }) => {
        context.set("activationDirection", null);
      },
      setPreviousTriggerValue: ({ context }) => {
        context.set("previousTriggerValue", context.get("triggerValue"));
      },
      startTriggerSwitch: ({ context, refs, scope, send }) => {
        refs.get("cancelTriggerSwitch")?.();
        context.set("transitioning", true);
        const positionerEl = getPositionerEl(scope);
        if (!positionerEl) return;
        positionerEl.setAttribute("data-transitioning", "");
        refs.set("awaitingViewportSize", !!getViewportEl(scope));
        const cancel = waitForAnimationEnd(positionerEl, () => send({ type: "TRIGGER_SWITCH.END" }));
        refs.set("cancelTriggerSwitch", cancel);
      },
      endTriggerSwitch: ({ context, refs }) => {
        context.set("previousTriggerValue", null);
        refs.get("cancelTriggerSwitch")?.();
        refs.set("cancelTriggerSwitch", null);
        refs.set("awaitingViewportSize", false);
        context.set("transitioning", false);
      },
      immediateReopen: ({ send }) => {
        queueMicrotask(() => {
          send({ type: "REOPEN" });
        });
      }
    },
    effects: {
      trackFocusVisible: ({ scope }) => {
        return trackFocusVisible({ root: scope.getRootNode?.() });
      },
      trackSafeArea: ({ send, prop, scope, context }) => {
        if (!prop("interactive")) return;
        return trackSafeArea({
          getTriggerEl: () => getTriggerEl(scope, context.get("triggerValue")),
          getContentEl: () => getPopupEl(scope, context.get("triggerValue")),
          openedByPointer: () => context.get("isPointer"),
          defer: true,
          onLeave() {
            send({
              type: "SAFE_AREA.EXIT",
              src: "trigger-hover"
            });
          }
        });
      },
      trackPositioning: ({ context, prop, scope, refs }) => {
        if (!context.get("currentPlacement")) context.set("currentPlacement", prop("positioning").placement);
        const getPositionerEl$2 = () => getPositionerEl(scope);
        const getTriggerEl$2 = () => getTriggerEl(scope, context.get("triggerValue"));
        const positioning = prop("positioning");
        return getPlacement(getTriggerEl$2, getPositionerEl$2, {
          getArrowElement: () => getArrowEl(scope),
          ...positioning,
          updatePosition(data) {
            if (refs.get("awaitingViewportSize")) return;
            return positioning.updatePosition ? positioning.updatePosition(data) : data.updatePosition();
          },
          defer: true,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      trackViewportSize: (params) => {
        const { context, scope, watchEffect } = params;
        return watchEffect([() => context.get("triggerValue")], () => {
          const frame = AnimationFrame.create();
          const stopObserving = raf(() => {
            const contentEl = getContentEl(scope, context.get("triggerValue"));
            const viewportRendered = !!getViewportEl(scope);
            context.set("viewportRendered", viewportRendered);
            if (!viewportRendered || !contentEl) return;
            return resizeObserverBorderBox.observe(contentEl, (entry) => {
              const [{ inlineSize, blockSize }] = entry.borderBoxSize;
              frame.request(() => setViewportSize(params, {
                width: inlineSize,
                height: blockSize
              }));
            });
          });
          return () => {
            stopObserving();
            frame.cancel();
          };
        });
      },
      trackPointerlockChange: ({ send, scope }) => {
        const doc = scope.getDoc();
        const onChange = () => send({
          type: "CLOSE",
          src: "interact-outside"
        });
        return addDomEvent(doc, "pointerlockchange", onChange, false);
      },
      trackScroll: ({ send, prop, scope, context }) => {
        if (!prop("closeOnScroll")) return;
        const triggerValue = context.get("triggerValue");
        const triggerEl = getTriggerEl(scope, triggerValue);
        if (!triggerEl) return;
        const cleanups = getOverflowAncestors(triggerEl).map((overflowParent) => {
          const onScroll = () => {
            send({
              type: "CLOSE",
              src: "scroll"
            });
          };
          return addDomEvent(overflowParent, "scroll", onScroll, {
            passive: true,
            capture: true
          });
        });
        return () => {
          cleanups.forEach((fn) => fn?.());
        };
      },
      trackStore: ({ prop, send }) => {
        let cleanup;
        let cancelled = false;
        queueMicrotask(() => {
          if (cancelled) return;
          cleanup = store.subscribe(() => {
            const id = store.get("id");
            if (id !== null && id !== prop("id")) send({
              type: "CLOSE",
              src: "sibling-open"
            });
          });
        });
        return () => {
          cancelled = true;
          cleanup?.();
        };
      },
      trackEscapeKey: ({ send, prop, scope }) => {
        if (!prop("closeOnEscape")) return;
        const onKeyDown = (event) => {
          if (isComposingEvent(event)) return;
          if (event.key !== "Escape") return;
          event.stopPropagation();
          send({
            type: "CLOSE",
            src: "escape-key"
          });
        };
        return addDomEvent(scope.getDoc(), "keydown", onKeyDown, true);
      },
      waitForOpenDelay: ({ send, prop, event }) => {
        const id = setTimeout(() => {
          send({
            type: "OPEN_DELAY",
            previousEvent: event
          });
        }, prop("openDelay"));
        return () => clearTimeout(id);
      },
      waitForCloseDelay: ({ send, prop, event }) => {
        const id = setTimeout(() => {
          send({
            type: "CLOSE_DELAY",
            previousEvent: event
          });
        }, prop("closeDelay"));
        return () => clearTimeout(id);
      }
    }
  }
});
function setViewportSize(params, size) {
  const { context, scope, refs, send } = params;
  context.set("viewportSize", size);
  const positionerEl = getPositionerEl(scope);
  for (const [key, value] of Object.entries(getViewportSizeStyle(size))) positionerEl?.style.setProperty(key, value);
  if (!refs.get("awaitingViewportSize")) return;
  refs.set("awaitingViewportSize", false);
  send({ type: "POSITIONING.SET" });
}
function getOpenChangeReason(event) {
  return (event.previousEvent ?? event).src;
}

// components/tooltip.ts
var parts2 = anatomy.build();
var Tooltip = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  syncDom() {
    this.api = this.initApi();
    this.render();
  }
  render() {
    const rootEl = this.el;
    const triggerEls = rootEl.querySelectorAll(partSelector(parts2.trigger));
    triggerEls.forEach((triggerEl) => {
      const raw = triggerEl.dataset.value;
      const valueProps = raw != null && raw !== "" ? { value: raw } : {};
      const tabIndexOverride = triggerEl.getAttribute("tabindex");
      const triggerProps = this.api.getTriggerProps(valueProps);
      if (tabIndexOverride === "-1") {
        triggerProps.tabIndex = -1;
      }
      this.spreadProps(triggerEl, triggerProps);
    });
    const positionerEl = this.queryPart(parts2.positioner, { root: rootEl });
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());
    const contentEl = this.queryPart(parts2.content, { root: rootEl });
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());
    const arrowEl = this.queryPart(parts2.arrow, { root: rootEl });
    if (arrowEl) this.spreadProps(arrowEl, this.api.getArrowProps());
    const arrowTipEl = this.queryPart(parts2.arrowTip, { root: rootEl });
    if (arrowTipEl) this.spreadProps(arrowTipEl, this.api.getArrowTipProps());
  }
};

// hooks/tooltip.ts
function createTooltipCallbacks(el, pushEvent, liveSocket) {
  const onTriggerValueChange = (details) => {
    const eventName = getString(el, "onTriggerValueChange");
    if (eventName && canPushEvent(liveSocket)) {
      pushEvent(eventName, {
        id: el.id,
        value: details.value ?? ""
      });
    }
  };
  const onOpenChange = (details) => {
    const eventName = getString(el, "onOpenChange");
    if (eventName && canPushEvent(liveSocket)) {
      pushEvent(eventName, {
        id: el.id,
        open: details.open
      });
    }
    const eventNameClient = getString(el, "onOpenChangeClient");
    if (eventNameClient) {
      el.dispatchEvent(
        new CustomEvent(eventNameClient, {
          bubbles: true,
          detail: {
            id: el.id,
            open: details.open
          }
        })
      );
    }
  };
  return { onOpenChange, onTriggerValueChange };
}
function getCloseDelay(el) {
  const interactive = getBoolean(el, "interactive");
  const raw = getNumber(el, "closeDelay");
  if (interactive && (raw === void 0 || raw === 0)) return 400;
  return raw;
}
function tooltipProps(el, hook) {
  return {
    id: el.id,
    defaultOpen: getBoolean(el, "defaultOpen"),
    disabled: getBoolean(el, "disabled"),
    dir: getDir(el),
    openDelay: getNumber(el, "openDelay"),
    closeDelay: getCloseDelay(el),
    positioning: readPositioningOptions(el),
    closeOnEscape: getBoolean(el, "closeOnEscape"),
    closeOnClick: getBoolean(el, "closeOnClick"),
    closeOnPointerDown: getBoolean(el, "closeOnPointerDown"),
    closeOnScroll: getBoolean(el, "closeOnScroll"),
    interactive: getBoolean(el, "interactive"),
    ...createTooltipCallbacks(el, hook.pushEvent.bind(hook), hook.liveSocket)
  };
}
var TooltipHook = createZagLiveHook({
  key: "tooltip",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const tooltip = new Tooltip(el, tooltipProps(el, hook));
    dom.add("corex:tooltip:set-open", (event) => {
      tooltip.api.setOpen(event.detail.open);
    });
    server.add("tooltip_set_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      tooltip.api.setOpen(payload.open);
    });
    return tooltip;
  },
  update(hook, tooltip) {
    tooltip.updateProps(tooltipProps(hook.el, hook));
  }
});
export {
  TooltipHook as Tooltip,
  getCloseDelay
};
