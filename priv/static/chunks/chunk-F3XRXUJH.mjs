// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/clamp.mjs
var clamp = (value, min2, max2) => Math.min(Math.max(value, min2), max2);
var clampPoint = (position, size, boundaryRect) => {
  return {
    x: clamp(position.x, boundaryRect.x, boundaryRect.x + boundaryRect.width - size.width),
    y: clamp(position.y, boundaryRect.y, boundaryRect.y + boundaryRect.height - size.height)
  };
};
var defaultMinSize = {
  width: 0,
  height: 0
};
var defaultMaxSize = {
  width: Infinity,
  height: Infinity
};
var clampSize = (size, minSize = defaultMinSize, maxSize = defaultMaxSize) => {
  return {
    width: Math.min(Math.max(size.width, minSize.width), maxSize.width),
    height: Math.min(Math.max(size.height, minSize.height), maxSize.height)
  };
};

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/rect.mjs
var ZERO_POINT = Object.freeze({
  x: 0,
  y: 0
});
var createPoint = (x, y) => ({
  x,
  y
});
var subtractPoints = (a, b) => {
  if (!b) return a;
  return createPoint(a.x - b.x, a.y - b.y);
};
function createRect(r) {
  const { x, y, width, height } = r;
  const midX = x + width / 2;
  const midY = y + height / 2;
  return {
    x,
    y,
    width,
    height,
    minX: x,
    minY: y,
    maxX: x + width,
    maxY: y + height,
    midX,
    midY,
    center: createPoint(midX, midY)
  };
}
function getRectCorners(v) {
  return {
    top: createPoint(v.minX, v.minY),
    right: createPoint(v.maxX, v.minY),
    bottom: createPoint(v.maxX, v.maxY),
    left: createPoint(v.minX, v.maxY)
  };
}

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/constrain.mjs
var constrainRect = (rect, boundary) => {
  return {
    x: Math.max(boundary.x, Math.min(rect.x, boundary.x + boundary.width - rect.width)),
    y: Math.max(boundary.y, Math.min(rect.y, boundary.y + boundary.height - rect.height)),
    width: Math.min(rect.width, boundary.width),
    height: Math.min(rect.height, boundary.height)
  };
};

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/equality.mjs
var isSizeEqual = (a, b) => {
  return a.width === b?.width && a.height === b?.height;
};
var isPointEqual = (a, b) => {
  return a.x === b?.x && a.y === b?.y;
};

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/from-element.mjs
var styleCache = /* @__PURE__ */ new WeakMap();
function getCacheComputedStyle(el) {
  if (!styleCache.has(el)) {
    const win = el.ownerDocument.defaultView || window;
    styleCache.set(el, win.getComputedStyle(el));
  }
  return styleCache.get(el);
}
function getElementRect(el, opts = {}) {
  return createRect(getClientRect(el, opts));
}
function getClientRect(el, opts = {}) {
  const { excludeScrollbar = false, excludeBorders = false } = opts;
  const { x, y, width, height } = el.getBoundingClientRect();
  const r = {
    x,
    y,
    width,
    height
  };
  const { borderLeftWidth, borderTopWidth, borderRightWidth, borderBottomWidth } = getCacheComputedStyle(el);
  const borderXWidth = sum(borderLeftWidth, borderRightWidth);
  const borderYWidth = sum(borderTopWidth, borderBottomWidth);
  if (excludeBorders) {
    r.width -= borderXWidth;
    r.height -= borderYWidth;
    r.x += px(borderLeftWidth);
    r.y += px(borderTopWidth);
  }
  if (excludeScrollbar) {
    const scrollbarWidth = el.offsetWidth - el.clientWidth - borderXWidth;
    const scrollbarHeight = el.offsetHeight - el.clientHeight - borderYWidth;
    r.width -= scrollbarWidth;
    r.height -= scrollbarHeight;
  }
  return r;
}
var px = (v) => parseFloat(v.replace("px", ""));
var sum = (...vals) => vals.reduce((sum2, v) => sum2 + (v ? px(v) : 0), 0);

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/polygon.mjs
function getElementPolygon(rectValue, placement) {
  const rect = createRect(rectValue);
  const { top, right, left, bottom } = getRectCorners(rect);
  const [base] = placement.split("-");
  return {
    top: [
      left,
      top,
      right,
      bottom
    ],
    right: [
      top,
      right,
      bottom,
      left
    ],
    bottom: [
      top,
      left,
      bottom,
      right
    ],
    left: [
      right,
      top,
      left,
      bottom
    ]
  }[base];
}
function isPointInPolygon(polygon, point) {
  const { x, y } = point;
  let c = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/interact.mjs
var isLeftHandle = (h) => h === "w" || h === "nw" || h === "sw";
var isRightHandle = (h) => h === "e" || h === "ne" || h === "se";
var isTopHandle = (h) => h === "n" || h === "nw" || h === "ne";
var isBottomHandle = (h) => h === "s" || h === "sw" || h === "se";
var isCornerHandle = (h) => (isLeftHandle(h) || isRightHandle(h)) && (isTopHandle(h) || isBottomHandle(h));
var isHorizontalHandle = (h) => (isLeftHandle(h) || isRightHandle(h)) && !isTopHandle(h) && !isBottomHandle(h);
var isVerticalHandle = (h) => (isTopHandle(h) || isBottomHandle(h)) && !isLeftHandle(h) && !isRightHandle(h);
var { min, max, abs, round } = Math;
var clamp2 = (v, lo, hi) => min(max(v, lo), hi);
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
  if (isLeftHandle(handle)) {
    const lo = boundary ? max(boundary.x, right - maxW) : right - maxW;
    const hi = right - minW;
    left = clamp2(left + delta.x, lo, hi);
  }
  if (isRightHandle(handle)) {
    const lo = left + minW;
    const hi = boundary ? min(boundary.x + boundary.width, left + maxW) : left + maxW;
    right = clamp2(right + delta.x, lo, hi);
  }
  if (isTopHandle(handle)) {
    const lo = boundary ? max(boundary.y, bottom - maxH) : bottom - maxH;
    const hi = bottom - minH;
    top = clamp2(top + delta.y, lo, hi);
  }
  if (isBottomHandle(handle)) {
    const lo = top + minH;
    const hi = boundary ? min(boundary.y + boundary.height, top + maxH) : top + maxH;
    bottom = clamp2(bottom + delta.y, lo, hi);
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
    const w = clamp2(h * ar, lim.minW, min(lim.maxW, bw));
    return {
      width: w,
      height: w / ar
    };
  };
  const tryWidth = (value) => {
    let w = clamp2(value, lim.minW, min(lim.maxW, bw));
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
    let h = clamp2(value, lim.minH, min(lim.maxH, bh));
    let w = clamp2(h * ar, lim.minW, min(lim.maxW, bw));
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
  if (isCornerHandle(handle)) {
    let w = right - left;
    let h = w / ar;
    if (h > bottom - top || boundary && (top + h > by + bh || left + w > bx + bw)) {
      h = bottom - top;
      w = h * ar;
    }
    const s = clampAspectSize(w, h, ar, lim, bw, bh);
    w = s.width;
    h = s.height;
    if (isRightHandle(handle) && isBottomHandle(handle)) return {
      left,
      top,
      right: left + w,
      bottom: top + h
    };
    if (isRightHandle(handle) && isTopHandle(handle)) return {
      left,
      top: bottom - h,
      right: left + w,
      bottom
    };
    if (isLeftHandle(handle) && isBottomHandle(handle)) return {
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
  if (isHorizontalHandle(handle)) {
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
      left: isRightHandle(handle) ? left : right - w,
      top: newTop,
      right: isRightHandle(handle) ? left + w : right,
      bottom: newBottom
    };
  }
  if (isVerticalHandle(handle)) {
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
      top: isBottomHandle(handle) ? top : bottom - h,
      right: newRight,
      bottom: isBottomHandle(handle) ? top + h : bottom
    };
  }
  return edges;
}
function centerInRect(size, boundary) {
  return {
    x: boundary.x + max(0, (boundary.width - size.width) / 2),
    y: boundary.y + max(0, (boundary.height - size.height) / 2)
  };
}
function applyMove(rect, delta, options = {}) {
  const { boundary, gridSize = 1 } = options;
  const dx = round(delta.x / gridSize) * gridSize;
  const dy = round(delta.y / gridSize) * gridSize;
  let x = rect.x + dx;
  let y = rect.y + dy;
  if (boundary) {
    x = clamp2(x, boundary.x, boundary.x + boundary.width - rect.width);
    y = clamp2(y, boundary.y, boundary.y + boundary.height - rect.height);
  }
  return {
    x,
    y,
    width: rect.width,
    height: rect.height
  };
}
function applyResize(rect, delta, handle, options = {}) {
  const { boundary, aspectRatio, origin = "extent" } = options;
  const baseLimits = resolveLimits(options);
  const effectiveDelta = origin === "center" ? {
    x: delta.x * 2,
    y: delta.y * 2
  } : delta;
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
    left = clamp2(left, boundary.x, maxLeft);
    top = clamp2(top, boundary.y, maxTop);
    right = clamp2(right, left + baseLimits.minW, min(boundary.x + boundary.width, left + baseLimits.maxW));
    bottom = clamp2(bottom, top + baseLimits.minH, min(boundary.y + boundary.height, top + baseLimits.maxH));
  }
  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top
  };
}
function getDirectionDelta(direction, step) {
  switch (direction) {
    case "left":
      return {
        x: -step,
        y: 0
      };
    case "right":
      return {
        x: step,
        y: 0
      };
    case "up":
      return {
        x: 0,
        y: -step
      };
    case "down":
      return {
        x: 0,
        y: step
      };
  }
}

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/angle.mjs
function getPointAngle(rect, point, reference = rect.center) {
  const x = point.x - reference.x;
  const y = point.y - reference.y;
  return 360 - (Math.atan2(x, y) * (180 / Math.PI) + 180);
}

// ../node_modules/.pnpm/@zag-js+rect-utils@2.0.0-next.4/node_modules/@zag-js/rect-utils/dist/from-window.mjs
function getWindowRect(win, opts = {}) {
  return createRect(getViewportRect(win, opts));
}
function getViewportRect(win, opts) {
  const { excludeScrollbar = false } = opts;
  const { innerWidth, innerHeight, document: doc, visualViewport } = win;
  const rect = {
    x: 0,
    y: 0,
    width: visualViewport?.width || innerWidth,
    height: visualViewport?.height || innerHeight
  };
  if (excludeScrollbar) {
    const scrollbarWidth = innerWidth - doc.documentElement.clientWidth;
    const scrollbarHeight = innerHeight - doc.documentElement.clientHeight;
    rect.width -= scrollbarWidth;
    rect.height -= scrollbarHeight;
  }
  return rect;
}

export {
  getPointAngle,
  clampPoint,
  clampSize,
  subtractPoints,
  createRect,
  constrainRect,
  isSizeEqual,
  isPointEqual,
  getElementRect,
  getWindowRect,
  getElementPolygon,
  isPointInPolygon,
  centerInRect,
  applyMove,
  applyResize,
  getDirectionDelta
};
