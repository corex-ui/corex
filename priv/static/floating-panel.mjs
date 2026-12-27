import {
  createStore
} from "./chunks/chunk-BFSVUAUG.mjs";
import "./chunks/chunk-AWAO67BS.mjs";
import {
  DRAG_DISTANCE,
  trackDrag
} from "./chunks/chunk-OQYR57F5.mjs";
import "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-6XBXV72O.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-N7RO4C6C.mjs";
import "./chunks/chunk-YDKKHXY5.mjs";
import "./chunks/chunk-PQ7TNQFE.mjs";
import {
  getOverflowAncestors
} from "./chunks/chunk-CP6JUCUQ.mjs";
import {
  resizeObserverBorderBox
} from "./chunks/chunk-WHJHXKLB.mjs";
import {
  AnimationFrame,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  addDomEvent,
  addGlobalEvent,
  canPushEvent,
  clampValue,
  createAnatomy,
  createGuards,
  createMachine,
  createRect,
  dataAttr,
  ensureProps,
  getBoolean,
  getDir,
  getElementRect,
  getEventKey,
  getEventStep,
  getEventTarget,
  getString,
  getWindowRect,
  idMatches,
  isHTMLElement,
  isLeftClick,
  isPointEqual,
  isSizeEqual,
  match,
  mergeWithDefault,
  notifyChange,
  pick,
  raf,
  readPayloadId,
  specBind,
  subtractPoints,
  toPx,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.anatomy.mjs
var anatomy = createAnatomy("floating-panel").parts("trigger", "positioner", "content", "header", "body", "title", "resizeTrigger", "dragTrigger", "stageTrigger", "closeTrigger", "control");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getTitleId = (ctx) => ctx.ids?.title ?? `${ctx.id}:title`;
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getHeaderEl = (ctx) => ctx.query(ctx.selector(parts.header));
var getDragTriggerEl = (ctx) => ctx.query(ctx.selector(parts.dragTrigger));
var NO_OFFSET = {
  x: 0,
  y: 0
};
var getOffsetOrigin = (ctx, strategy) => {
  if (strategy !== "absolute") return NO_OFFSET;
  const offsetParent = getPositionerEl(ctx)?.offsetParent;
  if (!isHTMLElement(offsetParent)) return NO_OFFSET;
  return pick(getElementRect(offsetParent, { excludeBorders: true }), ["x", "y"]);
};
var getBoundaryRect = (ctx, boundaryEl, allowOverflow) => {
  let boundaryRect;
  if (isHTMLElement(boundaryEl)) boundaryRect = getElementRect(boundaryEl);
  else boundaryRect = getWindowRect(ctx.getWin());
  if (allowOverflow) boundaryRect = createRect({
    x: -boundaryRect.width,
    y: boundaryRect.minY,
    width: boundaryRect.width * 3,
    height: boundaryRect.height * 2
  });
  return pick(boundaryRect, [
    "x",
    "y",
    "width",
    "height"
  ]);
};

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/interaction/handle.mjs
var hasEdge = (handle, edge) => handle.includes(edge);
var isCorner = (handle) => handle.length === 2;
var CURSORS = {
  n: "ns-resize",
  s: "ns-resize",
  e: "ew-resize",
  w: "ew-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
  nw: "nwse-resize",
  se: "nwse-resize"
};
var handleCursor = (handle) => CURSORS[handle];
function handleStyle(handle, options = {}) {
  const { align = "inside", edgeLength = "100%" } = options;
  const start = align === "center" ? "-50%" : "0";
  const end = align === "center" ? "50%" : "0";
  const style = {
    position: "absolute",
    cursor: handleCursor(handle)
  };
  let x = "-50%";
  if (hasEdge(handle, "w")) {
    style.left = 0;
    x = start;
  } else if (hasEdge(handle, "e")) {
    style.right = 0;
    x = end;
  } else {
    style.left = "50%";
    style.width = edgeLength;
  }
  let y = "-50%";
  if (hasEdge(handle, "n")) {
    style.top = 0;
    y = start;
  } else if (hasEdge(handle, "s")) {
    style.bottom = 0;
    y = end;
  } else {
    style.top = "50%";
    style.height = edgeLength;
  }
  if (x !== "0" || y !== "0") style.translate = `${x} ${y}`;
  return style;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/interaction/keyboard.mjs
var ARROW_DIRECTIONS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1]
};
function arrowDelta(key, step) {
  const [x, y] = ARROW_DIRECTIONS[key] ?? [0, 0];
  return {
    x: x * step,
    y: y * step
  };
}
function resizeKeyDelta(key, handle, step) {
  const { x, y } = arrowDelta(key, step);
  const horizontal = hasEdge(handle, "w") || hasEdge(handle, "e");
  const vertical = hasEdge(handle, "n") || hasEdge(handle, "s");
  return {
    x: horizontal ? x : 0,
    y: vertical ? y : 0
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/interaction/resize.mjs
var isSideX = (h) => h === "e" || h === "w";
var isSideY = (h) => h === "n" || h === "s";
var { min, max, abs, round } = Math;
var clamp = (v, lo, hi) => min(max(v, lo), hi);
var snapToGrid = (value, grid) => grid > 1 ? round(value / grid) * grid : value;
function resolveLimits(opts) {
  const minW = opts.minSize?.width ?? 0;
  const minH = opts.minSize?.height ?? 0;
  let maxW = opts.maxSize?.width ?? Infinity;
  let maxH = opts.maxSize?.height ?? Infinity;
  if (opts.boundary) {
    if (Number.isFinite(maxW)) maxW = min(maxW, opts.boundary.width);
    else maxW = opts.boundary.width;
    if (Number.isFinite(maxH)) maxH = min(maxH, opts.boundary.height);
    else maxH = opts.boundary.height;
  }
  return {
    minW: max(0, minW),
    minH: max(0, minH),
    maxW: max(minW, maxW),
    maxH: max(minH, maxH)
  };
}
function resolveLimitsWithAspect(limits, boundary, ar) {
  let { minW, minH, maxW, maxH } = limits;
  const bw = boundary?.width ?? Infinity;
  const bh = boundary?.height ?? Infinity;
  const minWa = max(minW, minH * ar);
  const minHa = minWa / ar;
  minW = min(minWa, bw);
  minH = min(minHa, bh);
  let cmw = min(maxW, maxH * ar, bw);
  let cmh = cmw / ar;
  if (cmh > maxH || cmh > bh) {
    cmh = min(maxH, bh);
    cmw = cmh * ar;
  }
  maxW = max(minW, min(cmw, bw));
  maxH = max(minH, min(cmh, bh));
  return {
    minW,
    minH,
    maxW,
    maxH
  };
}
function applyDelta(edges, delta, handle, limits, boundary) {
  let { left, top, right, bottom } = edges;
  const { minW, minH, maxW, maxH } = limits;
  if (hasEdge(handle, "w")) {
    const lo = boundary ? max(boundary.x, right - maxW) : right - maxW;
    const hi = right - minW;
    left = clamp(left + delta.x, lo, hi);
  }
  if (hasEdge(handle, "e")) {
    const lo = left + minW;
    const hi = boundary ? min(boundary.x + boundary.width, left + maxW) : left + maxW;
    right = clamp(right + delta.x, lo, hi);
  }
  if (hasEdge(handle, "n")) {
    const lo = boundary ? max(boundary.y, bottom - maxH) : bottom - maxH;
    const hi = bottom - minH;
    top = clamp(top + delta.y, lo, hi);
  }
  if (hasEdge(handle, "s")) {
    const lo = top + minH;
    const hi = boundary ? min(boundary.y + boundary.height, top + maxH) : top + maxH;
    bottom = clamp(bottom + delta.y, lo, hi);
  }
  return {
    left,
    top,
    right,
    bottom
  };
}
function clampAspectSize(wHint, hHint, ar, lim, bw, bh) {
  const fromHeight = (h) => {
    const w = clamp(h * ar, lim.minW, min(lim.maxW, bw));
    return {
      width: w,
      height: w / ar
    };
  };
  const tryWidth = (value) => {
    let w = clamp(value, lim.minW, min(lim.maxW, bw));
    let h = w / ar;
    if (h < lim.minH) ({ width: w, height: h } = fromHeight(lim.minH));
    if (h > min(lim.maxH, bh)) ({ width: w, height: h } = fromHeight(min(lim.maxH, bh)));
    if (h > bh) {
      ({ width: w, height: h } = fromHeight(bh));
      if (h < lim.minH) ({ width: w, height: h } = fromHeight(lim.minH));
    }
    return {
      width: w,
      height: h
    };
  };
  const tryHeight = (value) => {
    let h = clamp(value, lim.minH, min(lim.maxH, bh));
    let w = clamp(h * ar, lim.minW, min(lim.maxW, bw));
    let ah = w / ar;
    if (ah < lim.minH) ({ width: w, height: ah } = fromHeight(lim.minH));
    if (ah > min(lim.maxH, bh)) ({ width: w, height: ah } = fromHeight(min(lim.maxH, bh)));
    if (w > bw) {
      w = bw;
      ah = w / ar;
      if (ah > min(lim.maxH, bh)) ({ width: w, height: ah } = fromHeight(min(lim.maxH, bh)));
      if (ah < lim.minH) ({ width: w, height: ah } = fromHeight(lim.minH));
    }
    return {
      width: w,
      height: ah
    };
  };
  const byW = tryWidth(wHint);
  const byH = tryHeight(hHint);
  const dw = abs(byW.width - wHint) + abs(byW.height - hHint);
  return abs(byH.width - wHint) + abs(byH.height - hHint) < dw ? byH : byW;
}
function enforceAspect(edges, handle, ar, lim, boundary) {
  const { left, top, right, bottom } = edges;
  const bw = boundary?.width ?? Infinity;
  const bh = boundary?.height ?? Infinity;
  const bx = boundary?.x ?? 0;
  const by = boundary?.y ?? 0;
  if (isCorner(handle)) {
    let w = right - left;
    let h = w / ar;
    if (h > bottom - top || boundary && (top + h > by + bh || left + w > bx + bw)) {
      h = bottom - top;
      w = h * ar;
    }
    const s = clampAspectSize(w, h, ar, lim, bw, bh);
    w = s.width;
    h = s.height;
    if (hasEdge(handle, "e") && hasEdge(handle, "s")) return {
      left,
      top,
      right: left + w,
      bottom: top + h
    };
    if (hasEdge(handle, "e") && hasEdge(handle, "n")) return {
      left,
      top: bottom - h,
      right: left + w,
      bottom
    };
    if (hasEdge(handle, "w") && hasEdge(handle, "s")) return {
      left: right - w,
      top,
      right,
      bottom: top + h
    };
    return {
      left: right - w,
      top: bottom - h,
      right,
      bottom
    };
  }
  if (isSideX(handle)) {
    const centerY = (top + bottom) / 2;
    let w = right - left;
    let h = w / ar;
    const s = clampAspectSize(w, h, ar, lim, bw, bh);
    w = s.width;
    h = s.height;
    const halfH = h / 2;
    let newTop = centerY - halfH;
    let newBottom = centerY + halfH;
    if (boundary) {
      if (newTop < by) {
        newTop = by;
        newBottom = newTop + h;
      }
      if (newBottom > by + bh) {
        newBottom = by + bh;
        newTop = newBottom - h;
      }
    }
    return {
      left: hasEdge(handle, "e") ? left : right - w,
      top: newTop,
      right: hasEdge(handle, "e") ? left + w : right,
      bottom: newBottom
    };
  }
  if (isSideY(handle)) {
    const centerX = (left + right) / 2;
    let h = bottom - top;
    let w = h * ar;
    const s = clampAspectSize(w, h, ar, lim, bw, bh);
    w = s.width;
    h = s.height;
    const halfW = w / 2;
    let newLeft = centerX - halfW;
    let newRight = centerX + halfW;
    if (boundary) {
      if (newLeft < bx) {
        newLeft = bx;
        newRight = newLeft + w;
      }
      if (newRight > bx + bw) {
        newRight = bx + bw;
        newLeft = newRight - w;
      }
    }
    return {
      left: newLeft,
      top: hasEdge(handle, "s") ? top : bottom - h,
      right: newRight,
      bottom: hasEdge(handle, "s") ? top + h : bottom
    };
  }
  return edges;
}
function centerIn(size, boundary) {
  return {
    x: boundary.x + max(0, (boundary.width - size.width) / 2),
    y: boundary.y + max(0, (boundary.height - size.height) / 2)
  };
}
function moveBox(rect, delta, options = {}) {
  const { boundary, gridSize = 1 } = options;
  let x = snapToGrid(rect.x + delta.x, gridSize);
  let y = snapToGrid(rect.y + delta.y, gridSize);
  if (boundary) {
    x = clamp(x, boundary.x, boundary.x + boundary.width - rect.width);
    y = clamp(y, boundary.y, boundary.y + boundary.height - rect.height);
  }
  return {
    x,
    y,
    width: rect.width,
    height: rect.height
  };
}
function fitBox(box, options = {}) {
  const { boundary, aspectRatio } = options;
  const limits = resolveLimits(options);
  let size;
  if (aspectRatio != null && aspectRatio > 0) {
    const arLimits = resolveLimitsWithAspect(limits, boundary, aspectRatio);
    const bw = boundary?.width ?? Infinity;
    const bh = boundary?.height ?? Infinity;
    const width = min(box.width, box.height * aspectRatio);
    size = clampAspectSize(width, width / aspectRatio, aspectRatio, arLimits, bw, bh);
  } else size = {
    width: clamp(box.width, limits.minW, limits.maxW),
    height: clamp(box.height, limits.minH, limits.maxH)
  };
  if (!boundary) return {
    x: box.x,
    y: box.y,
    ...size
  };
  return {
    x: clamp(box.x, boundary.x, max(boundary.x, boundary.x + boundary.width - size.width)),
    y: clamp(box.y, boundary.y, max(boundary.y, boundary.y + boundary.height - size.height)),
    ...size
  };
}
function resizeBox(rect, delta, handle, options = {}) {
  const { boundary, aspectRatio, origin = "extent", gridSize = 1 } = options;
  const baseLimits = resolveLimits(options);
  const rectRight = rect.x + rect.width;
  const rectBottom = rect.y + rect.height;
  const snapped = {
    x: hasEdge(handle, "w") ? snapToGrid(rect.x + delta.x, gridSize) - rect.x : hasEdge(handle, "e") ? snapToGrid(rectRight + delta.x, gridSize) - rectRight : delta.x,
    y: hasEdge(handle, "n") ? snapToGrid(rect.y + delta.y, gridSize) - rect.y : hasEdge(handle, "s") ? snapToGrid(rectBottom + delta.y, gridSize) - rectBottom : delta.y
  };
  const effectiveDelta = origin === "center" ? {
    x: snapped.x * 2,
    y: snapped.y * 2
  } : snapped;
  let edges = applyDelta({
    left: rect.x,
    top: rect.y,
    right: rect.x + rect.width,
    bottom: rect.y + rect.height
  }, effectiveDelta, handle, baseLimits, boundary);
  if (aspectRatio != null && aspectRatio > 0) {
    const arLimits = resolveLimitsWithAspect(baseLimits, boundary, aspectRatio);
    edges = enforceAspect(edges, handle, aspectRatio, arLimits, boundary);
  }
  let { left, top, right, bottom } = edges;
  if (origin === "center") {
    const cx = rect.x + rect.width / 2;
    const cy = rect.y + rect.height / 2;
    const w = right - left;
    const h = bottom - top;
    left = cx - w / 2;
    top = cy - h / 2;
    right = cx + w / 2;
    bottom = cy + h / 2;
    if (boundary) {
      if (left < boundary.x) {
        right += boundary.x - left;
        left = boundary.x;
      }
      if (right > boundary.x + boundary.width) {
        left -= right - (boundary.x + boundary.width);
        right = boundary.x + boundary.width;
      }
      if (top < boundary.y) {
        bottom += boundary.y - top;
        top = boundary.y;
      }
      if (bottom > boundary.y + boundary.height) {
        top -= bottom - (boundary.y + boundary.height);
        bottom = boundary.y + boundary.height;
      }
    }
  }
  if (boundary) {
    const maxLeft = max(boundary.x, boundary.x + boundary.width - baseLimits.minW);
    const maxTop = max(boundary.y, boundary.y + boundary.height - baseLimits.minH);
    left = clamp(left, boundary.x, maxLeft);
    top = clamp(top, boundary.y, maxTop);
    right = clamp(right, left + baseLimits.minW, min(boundary.x + boundary.width, left + baseLimits.maxW));
    bottom = clamp(bottom, top + baseLimits.minH, min(boundary.y + boundary.height, top + baseLimits.maxH));
  }
  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/interaction/edit.mjs
function createBoxEdit(options) {
  const { box, point: start } = options;
  const travel = (point) => ({
    x: point.x - start.x,
    y: point.y - start.y
  });
  if (options.type === "move") return {
    type: "move",
    box,
    update: (point, rules) => moveBox(box, travel(point), rules)
  };
  const { handle } = options;
  return {
    type: "resize",
    box,
    update: (point, rules) => resizeBox(box, travel(point), handle, rules)
  };
}
function stepBox(box, options, rules = {}) {
  const { type, key, step, handle = "se" } = options;
  if (type === "move") return moveBox(box, arrowDelta(key, step), rules);
  if (key === "Home" || key === "End") {
    const next = resizeBox(box, extremeDelta(handle, key === "End"), handle, rules);
    return isFiniteBox(next) ? next : box;
  }
  return resizeBox(box, resizeKeyDelta(key, handle, step), handle, rules);
}
function extremeDelta(handle, grow) {
  const sign = grow ? 1 : -1;
  const x = hasEdge(handle, "e") ? sign : hasEdge(handle, "w") ? -sign : 0;
  const y = hasEdge(handle, "s") ? sign : hasEdge(handle, "n") ? -sign : 0;
  return {
    x: x ? x * Infinity : 0,
    y: y ? y * Infinity : 0
  };
}
var isFiniteBox = (box) => Number.isFinite(box.x) && Number.isFinite(box.y) && Number.isFinite(box.width) && Number.isFinite(box.height);

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.translations.mjs
var defaultTranslations = {
  minimize: "Minimize window",
  maximize: "Maximize window",
  restore: "Restore window",
  resizeTrigger: "Resize window",
  moved: ({ position }) => `Window moved to ${Math.round(position.x)}, ${Math.round(position.y)}`,
  resized: ({ size }) => `Window resized to ${Math.round(size.width)} by ${Math.round(size.height)}`
};

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.connect.mjs
var isArrowKey = (key) => key.startsWith("Arrow");
var validStages = /* @__PURE__ */ new Set([
  "minimized",
  "maximized",
  "default"
]);
function connect(service, normalize) {
  const { state, send, scope, prop, computed, context } = service;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const open = state.hasTag("open");
  const dragging = state.matches("open.dragging");
  const resizing = state.matches("open.resizing");
  const isTopmost = context.get("isTopmost");
  const stackIndex = context.get("stackIndex");
  const size = context.get("size");
  const position = context.get("position");
  const offsetOrigin = context.get("offsetOrigin");
  const renderX = position.x - offsetOrigin.x;
  const renderY = position.y - offsetOrigin.y;
  const isMaximized = computed("isMaximized");
  const isMinimized = computed("isMinimized");
  const isStaged = computed("isStaged");
  const canResize = computed("canResize");
  const canDrag = computed("canDrag");
  function getTriggerState() {
    return {
      open,
      dragging,
      disabled: !!prop("disabled")
    };
  }
  function getContentState() {
    return {
      open,
      dragging,
      topmost: !!isTopmost,
      minimized: isMinimized,
      maximized: isMaximized,
      staged: isStaged
    };
  }
  function getControlState() {
    return {
      disabled: !!prop("disabled"),
      stage: context.get("stage"),
      minimized: isMinimized,
      maximized: isMaximized,
      staged: isStaged
    };
  }
  function getResizeTriggerState(props) {
    return {
      placement: props.placement,
      disabled: !canResize
    };
  }
  function getStageTriggerState(props) {
    if (!validStages.has(props.stage)) throw new Error(`[zag-js] Invalid stage: ${props.stage}. Must be one of: ${Array.from(validStages).join(", ")}`);
    const hidden = props.stage === "default" ? !isStaged : isStaged;
    return {
      stage: props.stage,
      hidden
    };
  }
  return {
    open,
    resizable: prop("resizable"),
    draggable: prop("draggable"),
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    dragging,
    resizing,
    position,
    size,
    setPosition(position2) {
      send({
        type: "SET_POSITION",
        position: position2,
        src: "script"
      });
    },
    setSize(size2) {
      send({
        type: "SET_SIZE",
        size: size2,
        src: "script"
      });
    },
    minimize() {
      send({
        type: "MINIMIZE",
        src: "stage"
      });
    },
    maximize() {
      send({
        type: "MAXIMIZE",
        src: "stage"
      });
    },
    restore() {
      send({
        type: "RESTORE",
        src: "stage"
      });
    },
    getTriggerState,
    getTriggerProps() {
      const triggerState = getTriggerState();
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        disabled: triggerState.disabled,
        "data-state": triggerState.open ? "open" : "closed",
        "data-dragging": dataAttr(triggerState.dragging),
        "aria-controls": getContentId(scope),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (prop("disabled")) return;
          const open2 = state.hasTag("open");
          send({
            type: open2 ? "CLOSE" : "OPEN",
            src: "trigger-click"
          });
        }
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        style: {
          "--width": toPx(size?.width),
          "--height": toPx(size?.height),
          "--x": toPx(renderX),
          "--y": toPx(renderY),
          "--layer-index": stackIndex > -1 ? stackIndex : void 0,
          position: prop("strategy"),
          isolation: "isolate",
          top: "var(--y)",
          left: "var(--x)"
        }
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        role: "dialog",
        tabIndex: 0,
        hidden: !contentState.open,
        id: getContentId(scope),
        "aria-labelledby": getTitleId(scope),
        "data-state": contentState.open ? "open" : "closed",
        "data-dragging": dataAttr(contentState.dragging),
        "data-topmost": dataAttr(contentState.topmost),
        "data-behind": dataAttr(!contentState.topmost),
        "data-minimized": dataAttr(contentState.minimized),
        "data-maximized": dataAttr(contentState.maximized),
        "data-staged": dataAttr(contentState.staged),
        style: {
          width: "var(--width)",
          height: "var(--height)",
          overflow: contentState.minimized ? "hidden" : void 0
        },
        onFocus() {
          send({ type: "CONTENT_FOCUS" });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (event.key === "Escape" && isTopmost) {
            send({
              type: "ESCAPE",
              src: "escape-key"
            });
            return;
          }
          if (event.currentTarget !== getEventTarget(event)) return;
          const key = getEventKey(event);
          if (!isArrowKey(key)) return;
          event.preventDefault();
          send({
            type: "MOVE",
            key,
            step: getEventStep(event) * prop("gridSize"),
            src: "keyboard"
          });
        }
      });
    },
    getCloseTriggerProps() {
      return normalize.button({
        ...parts.closeTrigger.attrs(scope.id),
        dir: prop("dir"),
        disabled: prop("disabled"),
        "aria-label": "Close Window",
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "CLOSE",
            src: "close-trigger"
          });
        }
      });
    },
    getStageTriggerState,
    getStageTriggerProps(props) {
      const stageTriggerState = getStageTriggerState(props);
      const ariaLabel = match(props.stage, {
        minimized: () => translations.minimize,
        maximized: () => translations.maximize,
        default: () => translations.restore
      });
      return normalize.button({
        ...parts.stageTrigger.attrs(scope.id),
        dir: prop("dir"),
        disabled: prop("disabled"),
        "data-stage": stageTriggerState.stage,
        "aria-label": ariaLabel,
        hidden: stageTriggerState.hidden,
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!prop("resizable")) return;
          const type = match(props.stage, {
            minimized: () => "MINIMIZE",
            maximized: () => "MAXIMIZE",
            default: () => "RESTORE"
          });
          send({
            type: type.toUpperCase(),
            src: "stage"
          });
        }
      });
    },
    getResizeTriggerState,
    getResizeTriggerProps(props) {
      const resizeTriggerState = getResizeTriggerState(props);
      const isGrip = props.placement === "se" && canResize;
      return normalize.element({
        ...parts.resizeTrigger.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(resizeTriggerState.disabled),
        "data-placement": resizeTriggerState.placement,
        role: isGrip ? "button" : void 0,
        tabIndex: isGrip ? 0 : void 0,
        "aria-label": isGrip ? translations.resizeTrigger : void 0,
        "aria-hidden": isGrip ? void 0 : true,
        onKeyDown(event) {
          if (!isGrip || event.defaultPrevented) return;
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (!isArrowKey(event.key) && event.key !== "Home" && event.key !== "End") return;
          event.preventDefault();
          send({
            type: "RESIZE",
            placement: props.placement,
            key: event.key,
            step: getEventStep(event) * prop("gridSize"),
            src: "keyboard"
          });
        },
        onPointerDown(event) {
          if (!canResize) return;
          if (!isLeftClick(event)) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.stopPropagation();
          send({
            type: "RESIZE_START",
            placement: props.placement,
            position: {
              x: event.clientX,
              y: event.clientY
            },
            pointerId: event.pointerId
          });
        },
        onPointerUp(event) {
          if (!canResize) return;
          const node = event.currentTarget;
          if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
        },
        style: {
          touchAction: "none",
          ...handleStyle(props.placement)
        }
      });
    },
    getDragTriggerProps() {
      return normalize.element({
        ...parts.dragTrigger.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(!canDrag),
        onPointerDown(event) {
          if (!canDrag) return;
          if (!isLeftClick(event)) return;
          const target = getEventTarget(event);
          if (target?.closest("button") || target?.closest("[data-no-drag]")) return;
          event.stopPropagation();
          send({
            type: "DRAG_START",
            pointerId: event.pointerId,
            position: {
              x: event.clientX,
              y: event.clientY
            }
          });
        },
        onDoubleClick(event) {
          if (event.defaultPrevented) return;
          if (!prop("resizable")) return;
          send({
            type: isStaged ? "RESTORE" : "MAXIMIZE",
            src: "stage"
          });
        },
        style: {
          WebkitUserSelect: "none",
          userSelect: "none",
          touchAction: "none",
          cursor: "move"
        }
      });
    },
    getControlState,
    getControlProps() {
      const controlState = getControlState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(controlState.disabled),
        "data-stage": controlState.stage,
        "data-minimized": dataAttr(controlState.minimized),
        "data-maximized": dataAttr(controlState.maximized),
        "data-staged": dataAttr(controlState.staged)
      });
    },
    getTitleProps() {
      return normalize.element({
        ...parts.title.attrs(scope.id),
        dir: prop("dir"),
        id: getTitleId(scope)
      });
    },
    getHeaderProps() {
      return normalize.element({
        ...parts.header.attrs(scope.id),
        dir: prop("dir"),
        "data-dragging": dataAttr(dragging),
        "data-topmost": dataAttr(isTopmost),
        "data-behind": dataAttr(!isTopmost),
        "data-minimized": dataAttr(isMinimized),
        "data-maximized": dataAttr(isMaximized),
        "data-staged": dataAttr(isStaged)
      });
    },
    getBodyProps() {
      return normalize.element({
        ...parts.body.attrs(scope.id),
        dir: prop("dir"),
        "data-dragging": dataAttr(dragging),
        "data-minimized": dataAttr(isMinimized),
        "data-maximized": dataAttr(isMaximized),
        "data-staged": dataAttr(isStaged),
        hidden: isMinimized
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.store.mjs
var store = createStore({ stack: [] });
var panelStack = {
  subscribe: store.subscribe,
  count() {
    return store.get("stack").length;
  },
  add(panelId) {
    const stack = store.get("stack");
    if (stack.includes(panelId)) return;
    store.set("stack", [...stack, panelId]);
  },
  remove(panelId) {
    const stack = store.get("stack");
    if (!stack.includes(panelId)) return;
    store.set("stack", stack.filter((id) => id !== panelId));
  },
  bringToFront(panelId) {
    const stack = store.get("stack");
    if (stack[stack.length - 1] === panelId) return;
    store.set("stack", [...stack.filter((id) => id !== panelId), panelId]);
  },
  isTopmost(panelId) {
    const stack = store.get("stack");
    return stack[stack.length - 1] === panelId;
  },
  indexOf(panelId) {
    return store.get("stack").indexOf(panelId);
  }
};

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/floating-panel/dist/floating-panel.machine.mjs
var { not, and } = createGuards();
var FALLBACK_SIZE = Object.freeze({
  width: 320,
  height: 240
});
var FALLBACK_POSITION = Object.freeze({
  x: 300,
  y: 100
});
var machine = createMachine({
  props({ props }) {
    ensureProps(props, ["id"], "floating-panel");
    return {
      strategy: "fixed",
      gridSize: 1,
      allowOverflow: true,
      resizable: true,
      draggable: true,
      ...props
    };
  },
  initialState({ prop }) {
    return prop("open") ?? prop("defaultOpen") ? "open" : "closed";
  },
  context({ prop, bindable, getRefs }) {
    return {
      size: bindable(() => ({
        defaultValue: prop("defaultSize") ?? FALLBACK_SIZE,
        value: prop("size"),
        isEqual: isSizeEqual,
        hash(v) {
          return `W:${v.width} H:${v.height}`;
        },
        onChange(value) {
          prop("onSizeChange")?.({
            size: value,
            reason: getRefs().get("rectReason")
          });
        }
      })),
      position: bindable(() => ({
        defaultValue: getStaticPosition(prop("defaultPosition")) ?? FALLBACK_POSITION,
        value: prop("position"),
        isEqual: isPointEqual,
        hash(v) {
          return `X:${v.x} Y:${v.y}`;
        },
        onChange(value) {
          prop("onPositionChange")?.({
            position: value,
            reason: getRefs().get("rectReason")
          });
        }
      })),
      stage: bindable(() => ({
        defaultValue: "default",
        onChange(value) {
          prop("onStageChange")?.({ stage: value });
        }
      })),
      offsetOrigin: bindable(() => ({
        defaultValue: {
          x: 0,
          y: 0
        },
        isEqual: isPointEqual
      })),
      prevPosition: bindable(() => ({ defaultValue: null })),
      prevSize: bindable(() => ({ defaultValue: null })),
      isTopmost: bindable(() => ({ defaultValue: void 0 })),
      stackIndex: bindable(() => ({ defaultValue: -1 }))
    };
  },
  refs() {
    return {
      offsetOriginFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create(),
      liveRegion: null,
      edit: null,
      rectReason: void 0
    };
  },
  computed: {
    isMaximized: ({ context }) => context.get("stage") === "maximized",
    isMinimized: ({ context }) => context.get("stage") === "minimized",
    isStaged: ({ context }) => context.get("stage") !== "default",
    hasSpecifiedPosition: ({ prop }) => getStaticPosition(prop("defaultPosition")) != null || prop("position") != null,
    canResize: ({ context, prop }) => prop("resizable") && !prop("disabled") && context.get("stage") === "default",
    canDrag: ({ prop, computed }) => prop("draggable") && !prop("disabled") && !computed("isMaximized")
  },
  watch({ track, context, action, prop }) {
    track([() => context.hash("position"), () => context.hash("offsetOrigin")], () => {
      action(["setPositionStyle"]);
    });
    track([() => context.hash("size")], () => {
      action(["setSizeStyle"]);
    });
    track([() => prop("strategy")], () => {
      action(["setOffsetOrigin"]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  effects: ["trackPanelStack"],
  exit: ["cancelFrames"],
  on: {
    CONTENT_FOCUS: { actions: ["bringToFrontOfPanelStack"] },
    SET_POSITION: { actions: ["setPosition"] },
    SET_SIZE: { actions: ["setSize"] }
  },
  states: {
    closed: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: [
            "setOffsetOrigin",
            "setOpenPosition",
            "setPositionStyle",
            "setSizeStyle",
            "setInitialFocus"
          ]
        },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "invokeOnOpen",
            "setOffsetOrigin",
            "setOpenPosition",
            "setPositionStyle",
            "setSizeStyle",
            "setInitialFocus"
          ]
        }]
      }
    },
    open: {
      tags: ["open"],
      entry: ["bringToFrontOfPanelStack"],
      exit: ["removeFromPanelStack"],
      effects: ["trackLiveRegion"],
      initial: "idle",
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["resetRect", "setFinalFocus"]
        },
        CLOSE: [{
          guard: "isOpenControlled",
          target: "closed",
          actions: ["invokeOnClose", "setFinalFocus"]
        }, {
          target: "closed",
          actions: [
            "invokeOnClose",
            "resetRect",
            "setFinalFocus"
          ]
        }]
      },
      states: {
        idle: {
          effects: ["trackBoundaryRect"],
          on: {
            DRAG_START: {
              guard: not("isMaximized"),
              target: "dragging",
              actions: ["startMove"]
            },
            RESIZE_START: {
              guard: not("isMinimized"),
              target: "resizing",
              actions: ["startResize"]
            },
            ESCAPE: [{
              guard: and("isOpenControlled", "closeOnEsc"),
              actions: ["invokeOnClose"]
            }, {
              guard: "closeOnEsc",
              target: "closed",
              actions: [
                "invokeOnClose",
                "resetRect",
                "setFinalFocus"
              ]
            }],
            MINIMIZE: { actions: ["setMinimized"] },
            MAXIMIZE: { actions: ["setMaximized"] },
            RESTORE: { actions: ["setRestored"] },
            MOVE: { actions: ["moveFromKeyboard"] },
            RESIZE: { actions: ["resizeFromKeyboard"] }
          }
        },
        dragging: {
          effects: ["trackDrag"],
          on: {
            DRAG: { actions: ["setPositionFromDrag"] },
            DRAG_END: {
              target: "idle",
              actions: [
                "invokeOnDragEnd",
                "announcePosition",
                "clearEdit"
              ]
            },
            ESCAPE: {
              target: "idle",
              actions: ["restoreEditBox", "clearEdit"]
            }
          }
        },
        resizing: {
          effects: ["trackDrag"],
          on: {
            DRAG: { actions: ["setSizeFromDrag"] },
            DRAG_END: {
              target: "idle",
              actions: [
                "invokeOnResizeEnd",
                "announceSize",
                "clearEdit"
              ]
            },
            ESCAPE: {
              target: "idle",
              actions: ["restoreEditBox", "clearEdit"]
            }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      closeOnEsc: ({ prop }) => !!prop("closeOnEscape"),
      isMaximized: ({ context }) => context.get("stage") === "maximized",
      isMinimized: ({ context }) => context.get("stage") === "minimized",
      isOpenControlled: ({ prop }) => prop("open") != void 0
    },
    effects: {
      trackLiveRegion({ refs, scope }) {
        const liveRegion = createLiveRegion({
          level: "polite",
          document: scope.getDoc(),
          root: () => getContentEl(scope)
        });
        refs.set("liveRegion", liveRegion);
        return () => {
          liveRegion.destroy();
          refs.set("liveRegion", null);
        };
      },
      trackDrag({ scope, send, event: evt, prop, state }) {
        const doc = scope.getDoc();
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        return trackDrag(doc, {
          startPoint: evt.position,
          pointerId: evt.pointerId,
          threshold: state.matches("open.dragging") ? DRAG_DISTANCE : 0,
          capture: state.matches("open.dragging") ? getDragTriggerEl(scope) : null,
          onMove({ point, event }) {
            const { altKey, shiftKey } = event;
            send({
              type: "DRAG",
              position: {
                x: clampValue(point.x, boundaryRect.x, boundaryRect.x + boundaryRect.width),
                y: clampValue(point.y, boundaryRect.y, boundaryRect.y + boundaryRect.height)
              },
              placement: evt.placement,
              altKey,
              shiftKey,
              src: "drag"
            });
          },
          onEnd({ cancelled }) {
            send(cancelled ? {
              type: "ESCAPE",
              src: "escape-key"
            } : { type: "DRAG_END" });
          }
        });
      },
      trackBoundaryRect({ context, refs, scope, prop, computed }) {
        const win = scope.getWin();
        const readRect = () => getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        let prevRect = readRect();
        const syncPosition = (rect) => {
          const dx = rect.x - prevRect.x;
          const dy = rect.y - prevRect.y;
          if (dx === 0 && dy === 0) return;
          const position = context.get("position");
          setRect({
            context,
            refs
          }, { position: {
            x: position.x + dx,
            y: position.y + dy
          } }, "boundary");
        };
        const syncSize = (rect) => {
          if (rect.width === prevRect.width && rect.height === prevRect.height) return;
          const panelRect = {
            ...context.get("position"),
            ...context.get("size")
          };
          const nextRect = computed("isMaximized") ? rect : fitBox(panelRect, getFitRules(prop, panelRect, rect));
          const size = pick(nextRect, ["width", "height"]);
          setRect({
            context,
            refs
          }, {
            size,
            position: pick(nextRect, ["x", "y"])
          }, "boundary");
        };
        const syncOffsetOrigin = () => {
          context.set("offsetOrigin", getOffsetOrigin(scope, prop("strategy")));
        };
        const sync = () => {
          const rect = readRect();
          syncOffsetOrigin();
          syncPosition(rect);
          syncSize(rect);
          prevRect = rect;
        };
        const boundaryEl = prop("getBoundaryEl")?.();
        const cleanups = [raf(syncOffsetOrigin)];
        if (isHTMLElement(boundaryEl)) {
          cleanups.push(resizeObserverBorderBox.observe(boundaryEl, sync));
          for (const ancestor of getOverflowAncestors(boundaryEl)) cleanups.push(addDomEvent(ancestor, "scroll", sync));
        } else cleanups.push(addGlobalEvent(win, "resize", sync));
        return () => cleanups.forEach((fn) => fn?.());
      },
      trackPanelStack({ context, scope }) {
        const unsub = panelStack.subscribe(() => {
          context.set("isTopmost", panelStack.isTopmost(scope.id));
          context.set("stackIndex", panelStack.indexOf(scope.id));
        });
        return () => {
          panelStack.remove(scope.id);
          unsub();
        };
      }
    },
    actions: {
      setPosition(params) {
        const { context, event, prop, scope } = params;
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, prop("allowOverflow"));
        const box = {
          ...context.get("position"),
          ...context.get("size")
        };
        const moved = moveBox(box, subtractPoints(event.position, box), { boundary: boundaryRect });
        setRect(params, { position: pick(moved, ["x", "y"]) }, event.src);
      },
      setSize(params) {
        const { context, event, scope, prop } = params;
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        const box = {
          ...context.get("position"),
          ...event.size
        };
        const next = fitBox(box, {
          boundary: boundaryRect,
          minSize: prop("minSize"),
          maxSize: prop("maxSize")
        });
        setRect(params, {
          size: pick(next, ["width", "height"]),
          position: pick(next, ["x", "y"])
        }, event.src);
      },
      setOpenPosition({ context, computed, prop, scope }) {
        if (computed("hasSpecifiedPosition")) return;
        if (prop("persistRect") && !isPointEqual(context.get("position"), context.initial("position"))) return;
        const triggerRect = getTriggerEl(scope);
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        const size = context.get("size");
        const defaultPosition = prop("defaultPosition");
        const openPosition = typeof defaultPosition === "function" ? defaultPosition({
          triggerRect: triggerRect ? DOMRect.fromRect(getElementRect(triggerRect)) : null,
          boundaryRect: DOMRect.fromRect(boundaryRect),
          size
        }) : void 0;
        context.set("position", openPosition ?? centerIn(size, boundaryRect));
      },
      startMove({ context, event, refs }) {
        const box = {
          ...context.get("position"),
          ...context.get("size")
        };
        refs.set("edit", createBoxEdit({
          type: "move",
          box,
          point: event.position
        }));
      },
      startResize({ context, event, refs }) {
        const box = {
          ...context.get("position"),
          ...context.get("size")
        };
        refs.set("edit", createBoxEdit({
          type: "resize",
          box,
          handle: event.placement,
          point: event.position
        }));
      },
      restoreEditBox(params) {
        const edit = params.refs.get("edit");
        if (!edit) return;
        setRect(params, {
          size: pick(edit.box, ["width", "height"]),
          position: pick(edit.box, ["x", "y"])
        }, params.event.src);
      },
      clearEdit({ refs }) {
        refs.set("edit", null);
      },
      setPositionFromDrag(params) {
        const { event, prop, scope, refs } = params;
        const edit = refs.get("edit");
        if (!edit) return;
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), prop("allowOverflow"));
        const result = edit.update(event.position, {
          boundary: boundaryRect,
          gridSize: prop("gridSize")
        });
        setRect(params, { position: pick(result, ["x", "y"]) }, event.src);
      },
      setOffsetOrigin({ scope, context, prop, refs }) {
        const apply = () => context.set("offsetOrigin", getOffsetOrigin(scope, prop("strategy")));
        const unresolved = prop("strategy") === "absolute" && !getPositionerEl(scope)?.offsetParent;
        const frame = refs.get("offsetOriginFrame");
        if (unresolved) frame.request(apply);
        else {
          frame.cancel();
          apply();
        }
      },
      setPositionStyle({ scope, context }) {
        const el = getPositionerEl(scope);
        const position = context.get("position");
        const origin = context.get("offsetOrigin");
        el?.style.setProperty("--x", `${position.x - origin.x}px`);
        el?.style.setProperty("--y", `${position.y - origin.y}px`);
      },
      resetRect({ context, prop }) {
        context.set("stage", "default");
        if (!prop("persistRect")) {
          context.set("position", context.initial("position"));
          context.set("size", context.initial("size"));
        }
      },
      setSizeFromDrag(params) {
        const { event, scope, prop, refs } = params;
        const edit = refs.get("edit");
        if (!edit) return;
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        const aspectRatio = !!prop("lockAspectRatio") || event.shiftKey ? edit.box.width / edit.box.height : void 0;
        const result = edit.update(event.position, {
          boundary: boundaryRect,
          minSize: prop("minSize"),
          maxSize: prop("maxSize"),
          aspectRatio,
          origin: event.altKey ? "center" : "extent",
          gridSize: prop("gridSize")
        });
        setRect(params, {
          size: pick(result, ["width", "height"]),
          position: pick(result, ["x", "y"])
        }, event.src);
      },
      setSizeStyle({ scope, context }) {
        queueMicrotask(() => {
          const el = getPositionerEl(scope);
          const size = context.get("size");
          el?.style.setProperty("--width", `${size.width}px`);
          el?.style.setProperty("--height", `${size.height}px`);
        });
      },
      setMaximized(params) {
        const { context, event, prop, scope } = params;
        if (context.get("stage") === "maximized") return;
        const wasDefault = context.get("stage") === "default";
        const currentSize = context.get("size");
        const currentPosition = context.get("position");
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        const nextPosition = pick(boundaryRect, ["x", "y"]);
        const nextSize = pick(boundaryRect, ["height", "width"]);
        context.set("stage", "maximized");
        if (wasDefault) {
          context.set("prevSize", currentSize);
          context.set("prevPosition", currentPosition);
        }
        setRect(params, {
          size: nextSize,
          position: nextPosition
        }, event.src);
      },
      setMinimized(params) {
        const { context, event, scope } = params;
        if (context.get("stage") === "minimized") return;
        const wasDefault = context.get("stage") === "default";
        const currentSize = context.get("size");
        const currentPosition = context.get("position");
        context.set("stage", "minimized");
        if (wasDefault) {
          context.set("prevSize", currentSize);
          context.set("prevPosition", currentPosition);
        }
        const headerEl = getHeaderEl(scope);
        if (!headerEl) return;
        setRect(params, { size: {
          ...currentSize,
          height: headerEl.offsetHeight
        } }, event.src);
      },
      setRestored(params) {
        const { context, event, prop, scope } = params;
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        context.set("stage", "default");
        const prevRect = {
          ...context.get("prevPosition") ?? context.get("position"),
          ...context.get("prevSize") ?? context.get("size")
        };
        const restored = fitBox(prevRect, getFitRules(prop, prevRect, boundaryRect));
        setRect(params, {
          size: pick(restored, ["width", "height"]),
          position: pick(restored, ["x", "y"])
        }, event.src);
        context.set("prevSize", null);
        context.set("prevPosition", null);
      },
      moveFromKeyboard(params) {
        const { context, event, prop, scope } = params;
        const position = context.get("position");
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        const box = {
          ...position,
          ...context.get("size")
        };
        const result = stepBox(box, {
          type: "move",
          key: event.key,
          step: event.step
        }, { boundary: boundaryRect });
        const next = pick(result, ["x", "y"]);
        if (isPointEqual(position, next)) return;
        setRect(params, { position: next }, event.src);
        prop("onPositionChangeEnd")?.({
          position: next,
          reason: "keyboard"
        });
        announce(params, (t) => t.moved({ position: next }));
      },
      resizeFromKeyboard(params) {
        const { context, event, prop, scope } = params;
        const size = context.get("size");
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        const box = {
          ...context.get("position"),
          ...size
        };
        const step = {
          type: "resize",
          key: event.key,
          step: event.step,
          handle: event.placement
        };
        const result = stepBox(box, step, {
          boundary: boundaryRect,
          minSize: prop("minSize"),
          maxSize: prop("maxSize"),
          aspectRatio: prop("lockAspectRatio") ? size.width / size.height : void 0
        });
        const next = pick(result, ["width", "height"]);
        if (isSizeEqual(size, next)) return;
        setRect(params, {
          size: next,
          position: pick(result, ["x", "y"])
        }, event.src);
        prop("onSizeChangeEnd")?.({
          size: next,
          reason: "keyboard"
        });
        announce(params, (t) => t.resized({ size: next }));
      },
      announcePosition(params) {
        const { context, refs } = params;
        const position = context.get("position");
        const start = refs.get("edit")?.box;
        if (start && isPointEqual(start, position)) return;
        announce(params, (t) => t.moved({ position }));
      },
      announceSize(params) {
        const { context, refs } = params;
        const size = context.get("size");
        const start = refs.get("edit")?.box;
        if (start && isSizeEqual(start, size)) return;
        announce(params, (t) => t.resized({ size }));
      },
      bringToFrontOfPanelStack({ prop }) {
        panelStack.bringToFront(prop("id"));
      },
      removeFromPanelStack({ prop }) {
        panelStack.remove(prop("id"));
      },
      invokeOnOpen({ prop, event }) {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose({ prop, event }) {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnDragEnd({ context, prop }) {
        prop("onPositionChangeEnd")?.({
          position: context.get("position"),
          reason: "drag"
        });
      },
      invokeOnResizeEnd({ context, prop }) {
        prop("onSizeChangeEnd")?.({
          size: context.get("size"),
          reason: "drag"
        });
      },
      setFinalFocus({ scope, prop, refs }) {
        const finalFocusEl = prop("finalFocusEl");
        if (finalFocusEl === false) return;
        refs.get("focusFrame").request(() => {
          (finalFocusEl?.() ?? getTriggerEl(scope))?.focus({ preventScroll: true });
        });
      },
      setInitialFocus({ scope, prop, refs }) {
        refs.get("focusFrame").request(() => {
          const initialFocusEl = prop("initialFocusEl");
          const initialEl = typeof initialFocusEl === "function" ? initialFocusEl() : initialFocusEl;
          if (initialEl === false) return;
          (initialEl ?? getContentEl(scope))?.focus({ preventScroll: true });
        });
      },
      cancelFrames({ refs }) {
        refs.get("offsetOriginFrame").cancel();
        refs.get("focusFrame").cancel();
      },
      toggleVisibility({ send, prop, event }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
function getOpenChangeReason(event) {
  return event.src;
}
function getFitRules(prop, rect, boundary) {
  return {
    boundary,
    minSize: prop("minSize"),
    maxSize: prop("maxSize"),
    aspectRatio: prop("lockAspectRatio") ? rect.width / rect.height : void 0
  };
}
function getStaticPosition(defaultPosition) {
  return typeof defaultPosition === "function" ? void 0 : defaultPosition;
}
function setRect({ context, refs }, rect, reason) {
  refs.set("rectReason", reason);
  if (rect.size) context.set("size", rect.size);
  if (rect.position) context.set("position", rect.position);
  refs.set("rectReason", void 0);
}
function announce(params, getMessage) {
  const message = getMessage(mergeWithDefault(defaultTranslations, params.prop("translations")));
  if (message) params.refs.get("liveRegion")?.announce(message);
}

// components/floating-panel.ts
var parts2 = anatomy.build();
var FloatingPanel = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("floating-panel", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const triggerEl = this.queryPart(parts2.trigger);
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());
    const positionerEl = this.queryPart(parts2.positioner);
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());
    const contentEl = this.queryPart(parts2.content);
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());
    const titleEl = this.queryPart(parts2.title);
    if (titleEl) this.spreadProps(titleEl, this.api.getTitleProps());
    const headerEl = this.queryPart(parts2.header);
    if (headerEl) this.spreadProps(headerEl, this.api.getHeaderProps());
    const bodyEl = this.queryPart(parts2.body);
    if (bodyEl) this.spreadProps(bodyEl, this.api.getBodyProps());
    const dragTriggerEl = this.queryPart(parts2.dragTrigger);
    if (dragTriggerEl) this.spreadProps(dragTriggerEl, this.api.getDragTriggerProps());
    const resizeAxes = ["s", "w", "e", "n", "sw", "nw", "se", "ne"];
    resizeAxes.forEach((axis) => {
      const resizeEl = this.el.querySelector(
        `[${parts2.resizeTrigger.attr}][data-placement="${axis}"]`
      );
      if (resizeEl) this.spreadProps(resizeEl, this.api.getResizeTriggerProps({ placement: axis }));
    });
    const closeTriggerEl = this.queryPart(parts2.closeTrigger);
    if (closeTriggerEl) this.spreadProps(closeTriggerEl, this.api.getCloseTriggerProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const stages = ["minimized", "maximized", "default"];
    stages.forEach((stage) => {
      const stageTriggerEl = this.el.querySelector(
        `[data-floating-panel-stage-trigger][data-stage="${stage}"]`
      );
      if (stageTriggerEl)
        this.spreadProps(
          stageTriggerEl,
          this.api.getStageTriggerProps({ stage })
        );
    });
  }
};

// hooks/floating-panel.ts
function anchorPointFromPositioning(positioning, details, panelSize, dir) {
  const boundaryRect = details.boundaryRect;
  if (!boundaryRect) return void 0;
  const gutter = positioning.gutter ?? 8;
  const shift = positioning.shift ?? 0;
  const mainAxis = positioning.offset?.mainAxis ?? 0;
  const crossAxis = positioning.offset?.crossAxis ?? 0;
  const placement = positioning.placement ?? "bottom";
  const { width: pw, height: ph } = panelSize;
  const b = boundaryRect;
  const isRtl = dir === "rtl";
  const xInnerLeft = b.x + gutter;
  const xInnerRight = b.x + b.width - pw - gutter;
  const xCenter = b.x + (b.width - pw) / 2;
  const yInnerTop = b.y + gutter;
  const yInnerBottom = b.y + b.height - ph - gutter;
  const yCenter = b.y + (b.height - ph) / 2;
  const parts3 = placement.split("-");
  const side = parts3[0];
  const align = parts3[1];
  const xForBottomTop = () => {
    if (align === "start") return isRtl ? xInnerRight : xInnerLeft;
    if (align === "end") return isRtl ? xInnerLeft : xInnerRight;
    return xCenter;
  };
  if (side === "bottom") {
    return {
      x: xForBottomTop() + shift + crossAxis,
      y: yInnerBottom - mainAxis
    };
  }
  if (side === "top") {
    return {
      x: xForBottomTop() + shift + crossAxis,
      y: yInnerTop + mainAxis
    };
  }
  if (side === "left") {
    const y = align === "start" ? yInnerTop : align === "end" ? yInnerBottom : yCenter;
    return {
      x: b.x + gutter + mainAxis,
      y: y + shift + crossAxis
    };
  }
  if (side === "right") {
    const y = align === "start" ? yInnerTop : align === "end" ? yInnerBottom : yCenter;
    return {
      x: b.x + b.width - pw - gutter - mainAxis,
      y: y + shift + crossAxis
    };
  }
  return {
    x: xCenter + crossAxis,
    y: yCenter + mainAxis
  };
}
function parseSize(val) {
  if (!val) return void 0;
  try {
    const parsed = JSON.parse(val);
    if (typeof parsed.width === "number" && typeof parsed.height === "number") {
      return { width: parsed.width, height: parsed.height };
    }
  } catch {
  }
  return void 0;
}
function parsePoint(val) {
  if (!val) return void 0;
  try {
    const parsed = JSON.parse(val);
    if (typeof parsed.x === "number" && typeof parsed.y === "number") {
      return { x: parsed.x, y: parsed.y };
    }
  } catch {
  }
  return void 0;
}
var FALLBACK_DEFAULT_SIZE = { width: 320, height: 240 };
function buildAnchorProps(el) {
  const defaultSize = parseSize(el.dataset.defaultSize) ?? FALLBACK_DEFAULT_SIZE;
  const defaultPosition = parsePoint(el.dataset.defaultPosition);
  const positioning = readPositioningOptions(el);
  const getAnchorPosition = defaultPosition == null && positioning ? (details) => anchorPointFromPositioning(positioning, details, defaultSize, getDir(el)) : void 0;
  return { defaultPosition, getAnchorPosition };
}
var FloatingPanelHook = zagHook({
  key: "floatingPanel",
  scope: "floating-panel",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const size = parseSize(el.dataset.size);
    const defaultSize = parseSize(el.dataset.defaultSize);
    const anchorProps = buildAnchorProps(el);
    const zag = new FloatingPanel(el, {
      id: el.id,
      ...specBind("floating-panel", el, SPEC_BINDINGS["floating-panel"]),
      defaultOpen: false,
      draggable: getBoolean(el, "draggable") !== false,
      resizable: getBoolean(el, "resizable") !== false,
      allowOverflow: getBoolean(el, "allowOverflow") !== false,
      closeOnEscape: getBoolean(el, "closeOnEscape") !== false,
      disabled: getBoolean(el, "disabled"),
      dir: getDir(el),
      size,
      defaultSize,
      defaultPosition: anchorProps.defaultPosition,
      getAnchorPosition: anchorProps.getAnchorPosition,
      minSize: parseSize(el.dataset.minSize),
      maxSize: parseSize(el.dataset.maxSize),
      persistRect: getBoolean(el, "persistRect"),
      gridSize: Number(el.dataset.gridSize) || 1,
      onOpenChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            open: details.open
          },
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
      },
      onPositionChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, position: details.position },
          serverEventName: getString(el, "onPositionChange"),
          clientEventName: getString(el, "onPositionChangeClient")
        });
      },
      onSizeChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, size: details.size },
          serverEventName: getString(el, "onSizeChange"),
          clientEventName: getString(el, "onSizeChangeClient")
        });
      },
      onStageChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, stage: details.stage },
          serverEventName: getString(el, "onStageChange"),
          clientEventName: getString(el, "onStageChangeClient")
        });
      }
    });
    dom.add("corex:floating-panel:set-open", (event) => {
      const { open } = event.detail;
      zag.api.setOpen(open);
    });
    server.add("corex:floating-panel:set-open", (payload) => {
      if (!payload || typeof payload !== "object") return;
      const o = payload;
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof o.open === "boolean") zag.api.setOpen(o.open);
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const anchorProps = buildAnchorProps(el);
    zag.updateProps({
      id: el.id,
      ...specBind("floating-panel", el, SPEC_BINDINGS["floating-panel"]),
      disabled: getBoolean(el, "disabled"),
      dir: getDir(el),
      getAnchorPosition: anchorProps.getAnchorPosition
    });
  }
});
export {
  FloatingPanelHook as FloatingPanel,
  buildAnchorProps,
  parsePoint,
  parseSize
};
