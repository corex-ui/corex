import "./chunks/chunk-RNN5POQZ.mjs";
import {
  trackDrag
} from "./chunks/chunk-IIFX4CRV.mjs";
import "./chunks/chunk-XWSQJ2K6.mjs";
import "./chunks/chunk-OVJO4I7W.mjs";
import "./chunks/chunk-EC2CDZ7M.mjs";
import "./chunks/chunk-CGXNHQNC.mjs";
import {
  trackScrollEnd
} from "./chunks/chunk-HPKGPDNM.mjs";
import "./chunks/chunk-LGQNYI4H.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import {
  getTabbables,
  isFocusable
} from "./chunks/chunk-WRY7JOVA.mjs";
import {
  createSharedIntersectionObserver,
  resizeObserverBorderBox
} from "./chunks/chunk-PQOQYG4U.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  Microtask,
  Timeout,
  VanillaMachine,
  addDomEvent,
  addGlobalEvent,
  ariaAttr,
  callAll,
  canPushEvent,
  clampValue,
  contains,
  createAnatomy,
  createMachine,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getComputedStyle,
  getDir,
  getEventKey,
  getEventPoint,
  getEventTarget,
  getNumber,
  getScale,
  getString,
  isLeftClick,
  isObject,
  mergeWithDefault,
  nextIndex,
  prefersReducedMotion,
  prevIndex,
  queryAll,
  raf
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/carousel.anatomy.mjs
var anatomy = createAnatomy("carousel").parts("root", "viewport", "item", "control", "nextTrigger", "previousTrigger", "indicatorGroup", "indicator", "autoplayTrigger", "progressText");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/carousel.dom.mjs
var getItemId = (ctx, index) => ctx.ids?.item?.(index) ?? `${ctx.id}:item:${index}`;
var getViewportId = (ctx) => ctx.ids?.viewport ?? `${ctx.id}:viewport`;
var getNextTriggerId = (ctx) => ctx.ids?.nextTrigger ?? `${ctx.id}:next-trigger`;
var getPreviousTriggerId = (ctx) => ctx.ids?.previousTrigger ?? `${ctx.id}:previous-trigger`;
var getViewportEl = (ctx) => ctx.query(ctx.selector(parts.viewport));
var getItemEl = (ctx, index) => ctx.query(`${ctx.selector(parts.item)}[data-index="${index}"]:not([data-clone])`);
var getItemEls = (ctx) => queryAll(getViewportEl(ctx), `[${parts.item.attr}]:not([data-clone])`);
var isCloneEl = (el) => el.hasAttribute("data-clone");
var isSlideEl = (el, index) => el.dataset.index === String(index) && !isCloneEl(el);
var isFirstSlideEl = (el) => isSlideEl(el, 0);
var getIndicatorEl = (ctx, page) => ctx.query(`${ctx.selector(parts.indicator)}[data-index="${page}"]`);
var syncCloneTabIndex = (ctx) => {
  const clones = queryAll(getViewportEl(ctx), `[${parts.item.attr}][data-clone]`);
  for (const clone of clones) for (const el of getTabbables(clone)) el.tabIndex = -1;
};
var syncTabIndex = (ctx) => {
  const el = getViewportEl(ctx);
  if (!el) return;
  const tabbables = getTabbables(el);
  el.setAttribute("tabindex", tabbables.length > 0 ? "-1" : "0");
};
var getLoopLength = (ctx, horizontal) => {
  const first = getItemEl(ctx, 0);
  const copy = queryAll(getViewportEl(ctx), `[${parts.item.attr}][data-index="0"][data-clone]`).find((el) => first && first.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
  if (!first || !copy) return 0;
  return horizontal ? copy.offsetLeft - first.offsetLeft : copy.offsetTop - first.offsetTop;
};

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/carousel.utils.mjs
var getSlidesPerMove = (slidesPerMove, slidesPerPage) => slidesPerMove === "auto" ? Math.floor(slidesPerPage) : slidesPerMove;
var getCloneCount = (count, slidesPerPage, perMove) => count <= slidesPerPage ? 0 : Math.min(count, Math.ceil(slidesPerPage) + perMove);
var isSnapTarget = (index, perMove) => (index + perMove) % perMove === 0;
var getPageForIndex = (index, perMove, pageCount) => {
  if (perMove <= 0 || pageCount <= 0) return;
  return clampValue(Math.floor(index / perMove), 0, pageCount - 1);
};
var FLICK_VELOCITY = 0.3;
var FLICK_DISTANCE = 10;
var getFlickVelocity = (velocity, distance) => Math.abs(distance) < FLICK_DISTANCE || Math.abs(velocity) < FLICK_VELOCITY ? 0 : velocity;
function getPageSnapPoints(totalSlides, slidesPerMove, slidesPerPage) {
  if (totalSlides == null || slidesPerPage <= 0) return [];
  const snapPoints = [];
  const perMove = getSlidesPerMove(slidesPerMove, slidesPerPage);
  if (perMove <= 0) return [];
  for (let i = 0; i < totalSlides; i += perMove) {
    if (i + slidesPerPage > totalSlides) break;
    snapPoints.push(i);
  }
  return snapPoints;
}
function getPlayingChangeReason(event) {
  switch (event.type) {
    case "AUTOPLAY.START":
    case "AUTOPLAY.PAUSE":
      return event.src ?? "script";
    case "VIEWPORT.FOCUS":
      return "focus";
    case "PAGE.NEXT":
    case "PAGE.PREV":
    case "PAGE.SET":
    case "INDEX.SET":
    case "DRAGGING.START":
      return "interaction";
  }
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/carousel.connect.mjs
var defaultTranslations = {
  nextTrigger: "Next slide",
  previousTrigger: "Previous slide",
  indicator: (index) => `Go to slide ${index + 1}`,
  item: (index, count) => `${index + 1} of ${count}`,
  autoplayStart: "Start slide rotation",
  autoplayStop: "Stop slide rotation",
  progressText: ({ page, totalPages }) => `${page} / ${totalPages}`
};
function connect(service, normalize) {
  const { state, context, computed, send, scope, prop } = service;
  const isPlaying = state.matches("autoplay");
  const isDragging = state.matches("dragging");
  const isSettling = state.matches("settling");
  const canScrollNext = computed("canScrollNext");
  const canScrollPrevious = computed("canScrollPrevious");
  const horizontal = computed("isHorizontal");
  const autoSize = prop("autoSize");
  const pageSnapPoints = Array.from(context.get("pageSnapPoints"));
  const page = context.get("page");
  const activePage = pageSnapPoints.length ? clampValue(page, 0, pageSnapPoints.length - 1) : 0;
  const slidesPerPage = prop("slidesPerPage");
  const perMove = getSlidesPerMove(prop("slidesPerMove"), slidesPerPage);
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getItemState(props) {
    return {
      index: props.index,
      inView: context.get("slidesInView").includes(props.index)
    };
  }
  function getItemStyle(props) {
    return {
      flex: "0 0 auto",
      [horizontal ? "maxWidth" : "maxHeight"]: "100%",
      scrollSnapAlign: isSnapTarget(props.index, perMove) ? props.snapAlign ?? "start" : void 0
    };
  }
  function getIndicatorState(props) {
    return {
      index: props.index,
      current: props.index === activePage,
      readOnly: !!props.readOnly
    };
  }
  return {
    isPlaying,
    isDragging,
    page: activePage,
    pageSnapPoints,
    canScrollNext,
    canScrollPrevious,
    getProgress() {
      return activePage / pageSnapPoints.length;
    },
    getProgressText() {
      const details = {
        page: activePage + 1,
        totalPages: pageSnapPoints.length
      };
      return translations.progressText?.(details) ?? "";
    },
    scrollToIndex(index, instant) {
      send({
        type: "INDEX.SET",
        index,
        instant,
        src: "script"
      });
    },
    scrollTo(index, instant) {
      send({
        type: "PAGE.SET",
        index,
        instant,
        src: "script"
      });
    },
    scrollNext(instant) {
      send({
        type: "PAGE.NEXT",
        instant,
        src: "script"
      });
    },
    scrollPrevious(instant) {
      send({
        type: "PAGE.PREV",
        instant,
        src: "script"
      });
    },
    play() {
      send({
        type: "AUTOPLAY.START",
        src: "script"
      });
    },
    pause() {
      send({
        type: "AUTOPLAY.PAUSE",
        src: "script"
      });
    },
    isInView(index) {
      return context.get("slidesInView").includes(index);
    },
    refresh() {
      send({ type: "SNAP.REFRESH" });
    },
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        role: "region",
        "aria-roledescription": "carousel",
        "data-orientation": prop("orientation"),
        dir: prop("dir"),
        onPointerEnter(event) {
          if (event.pointerType === "touch") return;
          send({ type: "POINTER.ENTER" });
        },
        onPointerLeave(event) {
          if (event.pointerType === "touch") return;
          send({ type: "POINTER.LEAVE" });
        },
        style: {
          "--slides-per-page": slidesPerPage,
          "--slide-spacing": prop("spacing"),
          "--slide-item-size": autoSize ? "auto" : "calc(100% / var(--slides-per-page) - var(--slide-spacing) * (var(--slides-per-page) - 1) / var(--slides-per-page))"
        }
      });
    },
    getViewportProps() {
      return normalize.element({
        ...parts.viewport.attrs(scope.id),
        id: getViewportId(scope),
        "data-orientation": prop("orientation"),
        "data-dragging": dataAttr(isDragging),
        dir: prop("dir"),
        "aria-live": isPlaying ? "off" : "polite",
        onFocus(event) {
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          send({ type: "VIEWPORT.FOCUS" });
        },
        onBlur(event) {
          if (contains(event.currentTarget, event.relatedTarget)) return;
          send({ type: "VIEWPORT.BLUR" });
        },
        onMouseDown(event) {
          if (event.defaultPrevented) return;
          if (!prop("allowMouseDrag")) return;
          if (!isLeftClick(event)) return;
          const target = getEventTarget(event);
          if (isFocusable(target) && target !== event.currentTarget) return;
          event.preventDefault();
          send({
            type: "DRAGGING.START",
            point: getEventPoint(event)
          });
        },
        onWheel(event) {
          const delta = horizontal ? event.deltaX : event.deltaY;
          if (delta < 0 && !canScrollPrevious) return;
          if (delta > 0 && !canScrollNext) return;
          send({ type: "USER.SCROLL" });
        },
        onTouchStart() {
          send({ type: "USER.SCROLL" });
        },
        style: {
          display: autoSize ? "flex" : "grid",
          gap: "var(--slide-spacing)",
          scrollSnapType: isDragging || isSettling ? "none" : [horizontal ? "x" : "y", prop("snapType")].join(" "),
          gridAutoFlow: horizontal ? "column" : "row",
          scrollbarWidth: "none",
          overscrollBehaviorX: "contain",
          [horizontal ? "gridAutoColumns" : "gridAutoRows"]: autoSize ? void 0 : "var(--slide-item-size)",
          [horizontal ? "overflowX" : "overflowY"]: "auto"
        }
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.item.attrs(scope.id),
        id: getItemId(scope, props.index),
        dir: prop("dir"),
        role: "group",
        "data-index": props.index,
        "data-inview": dataAttr(itemState.inView),
        "aria-roledescription": "slide",
        "data-orientation": prop("orientation"),
        "aria-label": translations.item(props.index, prop("count")),
        "aria-hidden": ariaAttr(!itemState.inView),
        style: getItemStyle(props)
      });
    },
    getItemCloneProps(props) {
      return normalize.element({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        "data-index": props.index,
        "data-clone": "",
        "data-orientation": prop("orientation"),
        "aria-hidden": true,
        style: getItemStyle(props)
      });
    },
    getClones(props) {
      if (!prop("loop") || !context.get("mounted")) return [];
      const count = prop("count");
      const size = getCloneCount(count, slidesPerPage, perMove);
      const indexes = Array.from({ length: size }, (_, i) => i);
      return props.type === "before" ? indexes.map((i) => count - size + i) : indexes;
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        "data-orientation": prop("orientation")
      });
    },
    getPreviousTriggerProps() {
      return normalize.button({
        ...parts.previousTrigger.attrs(scope.id),
        id: getPreviousTriggerId(scope),
        type: "button",
        disabled: !canScrollPrevious,
        dir: prop("dir"),
        "aria-label": translations.previousTrigger,
        "data-orientation": prop("orientation"),
        "aria-controls": getViewportId(scope),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "PAGE.PREV",
            src: "trigger-click"
          });
        }
      });
    },
    getNextTriggerProps() {
      return normalize.button({
        ...parts.nextTrigger.attrs(scope.id),
        dir: prop("dir"),
        id: getNextTriggerId(scope),
        type: "button",
        "aria-label": translations.nextTrigger,
        "data-orientation": prop("orientation"),
        "aria-controls": getViewportId(scope),
        disabled: !canScrollNext,
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "PAGE.NEXT",
            src: "trigger-click"
          });
        }
      });
    },
    getIndicatorGroupProps() {
      return normalize.element({
        ...parts.indicatorGroup.attrs(scope.id),
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          const src = "keyboard";
          (0, {
            ArrowDown(event2) {
              if (horizontal) return;
              send({
                type: "PAGE.NEXT",
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            },
            ArrowUp(event2) {
              if (horizontal) return;
              send({
                type: "PAGE.PREV",
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            },
            ArrowRight(event2) {
              if (!horizontal) return;
              send({
                type: "PAGE.NEXT",
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            },
            ArrowLeft(event2) {
              if (!horizontal) return;
              send({
                type: "PAGE.PREV",
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            },
            Home(event2) {
              send({
                type: "PAGE.SET",
                index: 0,
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            },
            End(event2) {
              send({
                type: "PAGE.SET",
                index: pageSnapPoints.length - 1,
                src,
                focusIndicator: true
              });
              event2.preventDefault();
            }
          }[getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          })])?.(event);
        }
      });
    },
    getIndicatorState,
    getIndicatorProps(props) {
      const indicatorState = getIndicatorState(props);
      return normalize.button({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        "data-orientation": prop("orientation"),
        "data-index": props.index,
        "data-readonly": dataAttr(indicatorState.readOnly),
        "data-current": dataAttr(indicatorState.current),
        "aria-label": translations.indicator(props.index),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (indicatorState.readOnly) return;
          send({
            type: "PAGE.SET",
            index: props.index,
            src: "indicator-click",
            focusIndicator: true
          });
        }
      });
    },
    getAutoplayTriggerProps() {
      return normalize.button({
        ...parts.autoplayTrigger.attrs(scope.id),
        type: "button",
        "data-orientation": prop("orientation"),
        "data-pressed": dataAttr(isPlaying),
        "aria-label": isPlaying ? translations.autoplayStop : translations.autoplayStart,
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: isPlaying ? "AUTOPLAY.PAUSE" : "AUTOPLAY.START",
            src: "toggle"
          });
        }
      });
    },
    getProgressTextProps() {
      return normalize.element({ ...parts.progressText.attrs(scope.id) });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll-snap/utils.mjs
var getDirection = (element) => getComputedStyle(element).direction;
var toPx = (raw, size) => (parseFloat(raw) || 0) * (raw.includes("%") ? size / 100 : 1);
function getScrollPadding(element) {
  const style = getComputedStyle(element);
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  const pad = (side, size) => toPx(style.getPropertyValue(`scroll-padding-${side}`), size);
  return {
    x: {
      before: pad("left", width),
      after: pad("right", width)
    },
    y: {
      before: pad("top", height),
      after: pad("bottom", height)
    }
  };
}
var clamp = (value, max) => Math.max(0, Math.min(max, value));

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll-snap/snap-positions.mjs
var AXES = ["x", "y"];
var ALIGNS = [
  "start",
  "center",
  "end"
];
var ALIGN_FACTOR = {
  start: 0,
  center: 0.5,
  end: 1
};
function getSnapPositions(parent, subtree = false) {
  const parentRect = parent.getBoundingClientRect();
  const isRtl = getDirection(parent) === "rtl";
  const scale = getScale(parent);
  const positions = {
    x: {
      start: [],
      center: [],
      end: []
    },
    y: {
      start: [],
      center: [],
      end: []
    }
  };
  for (const child of subtree ? parent.querySelectorAll("*") : parent.children) {
    const rect = child.getBoundingClientRect();
    const [alignY, alignX = alignY] = getComputedStyle(child).getPropertyValue("scroll-snap-align").split(" ");
    for (const axis of AXES) {
      const x = axis === "x";
      const align = x ? alignX : alignY;
      const factor = ALIGN_FACTOR[align];
      if (factor === void 0) continue;
      if (x ? rect.bottom < parentRect.top || rect.top > parentRect.bottom : rect.right < parentRect.left || rect.left > parentRect.right) continue;
      const s = x ? scale.x : scale.y;
      const size = (x ? rect.width : rect.height) / s;
      const start = x && isRtl ? (parentRect.right - rect.right) / s + Math.abs(parent.scrollLeft) : (x ? rect.left - parentRect.left : rect.top - parentRect.top) / s + (x ? parent.scrollLeft : parent.scrollTop);
      positions[axis][align].push({
        node: child,
        position: start + size * factor
      });
    }
  }
  return positions;
}
function resolveScrollSnapPositions(element) {
  const isRtl = getDirection(element) === "rtl";
  const padding = getScrollPadding(element);
  const snapPositions = getSnapPositions(element);
  const negate = isRtl && element.scrollLeft <= 0;
  const resolve = (axis) => {
    const x = axis === "x";
    const size = x ? element.offsetWidth : element.offsetHeight;
    const max = (x ? element.scrollWidth : element.scrollHeight) - size;
    const before = x ? padding.x[isRtl ? "after" : "before"] : padding.y.before;
    const after = x ? padding.x[isRtl ? "before" : "after"] : padding.y.after;
    return ALIGNS.flatMap((align) => snapPositions[axis][align].map((v) => {
      const offset = align === "start" ? before : align === "center" ? size / 2 : size - after;
      const position = clamp(v.position - offset, max);
      return {
        ...v,
        position: x && negate ? -position : position
      };
    }));
  };
  return {
    x: resolve("x"),
    y: resolve("y")
  };
}
function getScrollSnapPositions(element) {
  const { x, y } = resolveScrollSnapPositions(element);
  return {
    x: dedupePositions(x),
    y: dedupePositions(y)
  };
}
function dedupePositions(list) {
  const positions = [];
  for (const { position } of list) {
    if (positions.some((p) => Math.abs(p - position) < 1)) continue;
    positions.push(position === 0 ? 0 : position);
  }
  return positions;
}
function findSnapPoint(parent, axis, predicate) {
  return resolveScrollSnapPositions(parent)[axis].find((v) => predicate(v.node))?.position;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll-snap/snap-selection.mjs
function getClosestSnapIndex(snapPoints, position) {
  return snapPoints.reduce((closest, point, index) => Math.abs(point - position) < Math.abs(snapPoints[closest] - position) ? index : closest, 0);
}
function getReleaseSnapIndex(snapPoints, position, velocity = 0) {
  if (!velocity) return getClosestSnapIndex(snapPoints, position);
  const sign = Math.sign(velocity);
  let target = -1;
  snapPoints.forEach((point, index) => {
    if ((point - position) * sign <= 0) return;
    if (target === -1 || Math.abs(point - position) < Math.abs(snapPoints[target] - position)) target = index;
  });
  return target === -1 ? getClosestSnapIndex(snapPoints, position) : target;
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPrimitive.mjs
function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/utils/countdown.mjs
var Countdown = class Countdown2 {
  constructor() {
    _defineProperty(this, "timeout", Timeout.create());
    _defineProperty(this, "startedAt", 0);
    _defineProperty(this, "elapsed", 0);
  }
  static create() {
    return new Countdown2();
  }
  /** Runs `fn` once `delay` is used up, counting the time spent before the last pause */
  resume(delay, fn) {
    this.startedAt = Date.now();
    this.timeout.start(Math.max(0, delay - this.elapsed), fn);
  }
  pause() {
    if (!this.timeout.isActive()) return;
    this.timeout.cancel();
    this.elapsed += Date.now() - this.startedAt;
  }
  /** Forgets the time spent, so the next `resume` waits the full delay */
  reset() {
    this.elapsed = 0;
  }
  clear() {
    this.timeout.cancel();
    this.elapsed = 0;
  }
};

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/utils/loop.mjs
var EPSILON = 1e-3;
var getLapOffset = (position, start, length) => Math.floor((position - start) / length + EPSILON);
var getCopies = (target, length, snapPoints) => [
  target - length,
  target,
  target + length
].filter((copy) => snapPoints.some((point) => Math.abs(point - copy) < 1));
var getNearest = (list, position) => list.reduce((a, b) => Math.abs(b - position) < Math.abs(a - position) ? b : a);
function getLoopTarget(target, position, length, snapPoints, dir) {
  const copies = getCopies(target, length, snapPoints);
  if (!copies.length) return {
    target,
    jump: 0
  };
  if (!dir) return {
    target: getNearest(copies, position),
    jump: 0
  };
  const forward = Math.sign(length) * dir;
  const ahead = (from) => copies.filter((copy) => (copy - from) * forward > 1);
  let jump = 0;
  let list = ahead(position);
  if (!list.length) {
    jump = -dir * length;
    list = ahead(position + jump);
  }
  if (!list.length) return {
    target: getNearest(copies, position),
    jump: 0
  };
  return {
    target: getNearest(list, position + jump),
    jump
  };
}
function getClosestLoopPage(pageSnapPoints, position, length) {
  const start = pageSnapPoints[0];
  const real = position - getLapOffset(position, start, length) * length;
  const index = getClosestSnapIndex([...pageSnapPoints, start + length], real);
  return index === pageSnapPoints.length ? 0 : index;
}

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/carousel/dist/carousel.machine.mjs
var slideListObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
var DRIFT_THRESHOLD = 1;
var machine = createMachine({
  props({ props }) {
    ensureProps(props, ["count"], "carousel");
    return {
      dir: "ltr",
      defaultPage: 0,
      orientation: "horizontal",
      snapType: "mandatory",
      loop: !!(props.autoPlay || props.playing || props.defaultPlaying),
      defaultPlaying: !!props.autoPlay,
      slidesPerPage: 1,
      slidesPerMove: "auto",
      spacing: "0px",
      autoPlay: false,
      allowMouseDrag: false,
      inViewThreshold: 0.6,
      autoSize: false,
      ...props
    };
  },
  refs() {
    return {
      scrollEndTimeout: Timeout.create(),
      autoplayCountdown: Countdown.create(),
      scrollFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create(),
      loop: {
        length: 0,
        snapPoints: []
      },
      pageDirection: 0
    };
  },
  initialState({ prop }) {
    return prop("playing") ?? prop("defaultPlaying") ? "autoplay" : "idle";
  },
  context({ prop, bindable, getContext, getEvent }) {
    return {
      page: bindable(() => ({
        defaultValue: prop("defaultPage"),
        value: prop("page"),
        onChange(page) {
          const pageSnapPoints = getContext().get("pageSnapPoints");
          const reason = getEvent().src;
          prop("onPageChange")?.({
            page,
            pageSnapPoint: pageSnapPoints[page],
            reason
          });
        }
      })),
      pageSnapPoints: bindable(() => ({ defaultValue: prop("autoSize") ? Array.from({ length: prop("count") }, (_, i) => i) : getPageSnapPoints(prop("count"), prop("slidesPerMove"), prop("slidesPerPage")) })),
      slidesInView: bindable(() => ({ defaultValue: [] })),
      mounted: bindable(() => ({ defaultValue: false }))
    };
  },
  computed: {
    isRtl: ({ prop }) => prop("dir") === "rtl",
    isHorizontal: ({ prop }) => prop("orientation") === "horizontal",
    canScrollNext: ({ prop, context }) => prop("loop") || context.get("page") < context.get("pageSnapPoints").length - 1,
    canScrollPrevious: ({ prop, context }) => prop("loop") || context.get("page") > 0,
    autoplayInterval: ({ prop }) => {
      const autoPlay = prop("autoPlay");
      return (isObject(autoPlay) ? autoPlay.delay : void 0) ?? 4e3;
    },
    pauseOnHover: ({ prop }) => {
      const autoPlay = prop("autoPlay");
      return !isObject(autoPlay) || autoPlay.pauseOnHover !== false;
    }
  },
  watch({ track, action, context, prop, send, flush }) {
    track([() => prop("slidesPerPage"), () => prop("slidesPerMove")], () => {
      action(["measureSnapPoints"]);
    });
    track([() => context.get("page")], () => {
      action([
        "scrollToPage",
        "focusIndicator",
        "resetAutoplayCountdown"
      ]);
    });
    track([
      () => prop("orientation"),
      () => prop("autoSize"),
      () => prop("dir")
    ], () => {
      flush(() => action(["measureSnapPoints", "scrollToPage"]));
    });
    track([() => context.get("pageSnapPoints").join(",")], () => {
      send({ type: "SNAP.CHANGE" });
    });
    track([() => prop("count")], () => {
      send({ type: "SNAP.REFRESH" });
    });
    track([() => prop("playing")], () => {
      if (prop("playing") === void 0) return;
      send({ type: prop("playing") ? "CONTROLLED.PLAY" : "CONTROLLED.STOP" });
    });
  },
  on: {
    "PAGE.NEXT": {
      target: "idle",
      actions: ["clearScrollEndTimeout", "setNextPage"]
    },
    "PAGE.PREV": {
      target: "idle",
      actions: ["clearScrollEndTimeout", "setPrevPage"]
    },
    "PAGE.SET": {
      target: "idle",
      actions: ["clearScrollEndTimeout", "setPage"]
    },
    "INDEX.SET": {
      target: "idle",
      actions: ["clearScrollEndTimeout", "setPageForIndex"]
    },
    "SNAP.REFRESH": { actions: ["measureSnapPoints"] },
    "PAGE.SCROLL": { actions: ["scrollToPage"] }
  },
  effects: [
    "trackSlideMutation",
    "trackSlideIntersections",
    "trackSlideResize",
    "trackLoopJump"
  ],
  entry: [
    "measureSnapPoints",
    "setPage",
    "scrollToPageIfDrifted",
    "setMounted",
    "skipAutoplayForReducedMotion"
  ],
  exit: [
    "clearScrollEndTimeout",
    "cancelFrames",
    "clearAutoplayCountdown"
  ],
  states: {
    idle: { on: {
      "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
      "DRAGGING.START": {
        target: "dragging",
        actions: ["invokeOnDragStart"]
      },
      "AUTOPLAY.START": [{
        guard: "isPlayingControlled",
        actions: ["invokeOnPlay"]
      }, {
        target: "autoplay",
        actions: ["invokeOnPlay"]
      }],
      "CONTROLLED.PLAY": { target: "autoplay" },
      "USER.SCROLL": { target: "userScroll" },
      "VIEWPORT.FOCUS": { target: "focus" }
    } },
    focus: {
      effects: ["trackKeyboardPaging"],
      on: {
        "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
        "VIEWPORT.BLUR": { target: "idle" },
        "CONTROLLED.PLAY": { target: "autoplay" },
        "PAGE.NEXT": { actions: ["clearScrollEndTimeout", "setNextPage"] },
        "PAGE.PREV": { actions: ["clearScrollEndTimeout", "setPrevPage"] },
        "PAGE.SET": { actions: ["clearScrollEndTimeout", "setPage"] },
        "INDEX.SET": { actions: ["clearScrollEndTimeout", "setPageForIndex"] },
        "USER.SCROLL": { target: "userScroll" }
      }
    },
    dragging: {
      effects: ["trackDrag"],
      on: {
        "DRAGGING.MOVE": { actions: ["scrollByDrag", "invokeOnDragMove"] },
        "DRAGGING.END": {
          target: "settling",
          actions: ["scrollToReleaseSnap"]
        }
      }
    },
    settling: {
      effects: ["trackSettleEnd"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["clearScrollEndTimeout", "invokeOnDragStart"]
        },
        "SCROLL.END": [
          {
            guard: "isPlayingOn",
            target: "autoplay",
            actions: [
              "clearScrollEndTimeout",
              "setClosestPage",
              "invokeOnDragEnd"
            ]
          },
          {
            guard: "isFocused",
            target: "focus",
            actions: [
              "clearScrollEndTimeout",
              "setClosestPage",
              "invokeOnDragEnd"
            ]
          },
          {
            target: "idle",
            actions: [
              "clearScrollEndTimeout",
              "setClosestPage",
              "invokeOnDragEnd"
            ]
          }
        ]
      }
    },
    userScroll: {
      effects: ["trackScrollEnd"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeOnDragStart"]
        },
        "SCROLL.END": [{
          guard: "isFocused",
          target: "focus",
          actions: ["setClosestPage"]
        }, {
          target: "idle",
          actions: ["setClosestPage"]
        }]
      }
    },
    autoplay: {
      initial: "running",
      effects: ["trackDocumentVisibility", "trackScrollEnd"],
      on: {
        "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeOnDragStart", "invokeOnStop"]
        },
        "AUTOPLAY.PAUSE": [{
          guard: "isPlayingControlled",
          actions: ["invokeOnStop"]
        }, {
          target: "idle",
          actions: ["invokeOnStop"]
        }],
        "CONTROLLED.STOP": { target: "idle" },
        "VIEWPORT.FOCUS": [{
          guard: "isPlayingControlled",
          actions: ["invokeOnStop"]
        }, {
          target: "focus",
          actions: ["invokeOnStop"]
        }],
        "PAGE.NEXT": [{
          guard: "isPlayingControlled",
          actions: [
            "clearScrollEndTimeout",
            "setNextPage",
            "invokeOnStop",
            "restartAutoplayCountdown"
          ]
        }, {
          target: "idle",
          actions: [
            "clearScrollEndTimeout",
            "setNextPage",
            "invokeOnStop"
          ]
        }],
        "PAGE.PREV": [{
          guard: "isPlayingControlled",
          actions: [
            "clearScrollEndTimeout",
            "setPrevPage",
            "invokeOnStop",
            "restartAutoplayCountdown"
          ]
        }, {
          target: "idle",
          actions: [
            "clearScrollEndTimeout",
            "setPrevPage",
            "invokeOnStop"
          ]
        }],
        "PAGE.SET": [{
          guard: "isPlayingControlled",
          actions: [
            "clearScrollEndTimeout",
            "setPage",
            "invokeOnStop",
            "restartAutoplayCountdown"
          ]
        }, {
          target: "idle",
          actions: [
            "clearScrollEndTimeout",
            "setPage",
            "invokeOnStop"
          ]
        }],
        "INDEX.SET": [{
          guard: "isPlayingControlled",
          actions: [
            "clearScrollEndTimeout",
            "setPageForIndex",
            "invokeOnStop",
            "restartAutoplayCountdown"
          ]
        }, {
          target: "idle",
          actions: [
            "clearScrollEndTimeout",
            "setPageForIndex",
            "invokeOnStop"
          ]
        }]
      },
      states: {
        running: {
          entry: ["resumeAutoplayCountdown"],
          exit: ["pauseAutoplayCountdown"],
          on: {
            "AUTOPLAY.TICK": { actions: [
              "setNextPage",
              "resetAutoplayCountdown",
              "resumeAutoplayCountdown"
            ] },
            "POINTER.ENTER": {
              guard: "pauseOnHover",
              target: "hovered"
            },
            "DOC.HIDDEN": { target: "hidden" }
          }
        },
        hovered: { on: {
          "POINTER.LEAVE": { target: "running" },
          "DOC.HIDDEN": { target: "hidden" }
        } },
        hidden: { on: { "DOC.VISIBLE": { target: "running" } } }
      }
    }
  },
  implementations: {
    guards: {
      isFocused: ({ scope }) => scope.isActiveElement(getViewportEl(scope)),
      pauseOnHover: ({ computed }) => computed("pauseOnHover"),
      isPlayingControlled: ({ prop }) => prop("playing") !== void 0,
      isPlayingOn: ({ prop }) => prop("playing") === true
    },
    effects: {
      trackSlideMutation({ scope, send }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const sync = () => {
          syncCloneTabIndex(scope);
          syncTabIndex(scope);
        };
        const microtask = Microtask.create();
        const refresh = () => {
          microtask.request(() => {
            send({ type: "SNAP.REFRESH" });
            sync();
          });
        };
        sync();
        return callAll(slideListObserver.observe(el, refresh), microtask.cancel);
      },
      trackSlideResize({ scope, send }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const microtask = Microtask.create();
        const refresh = () => microtask.request(() => send({ type: "SNAP.REFRESH" }));
        const cancelInitialSync = raf(() => {
          send({ type: "SNAP.REFRESH" });
          return raf(() => send({
            type: "PAGE.SCROLL",
            instant: true
          }));
        });
        return callAll(resizeObserverBorderBox.observe(el, refresh), ...getItemEls(scope).map((itemEl) => resizeObserverBorderBox.observe(itemEl, refresh)), cancelInitialSync, microtask.cancel);
      },
      trackSlideIntersections({ scope, prop, context }) {
        const el = getViewportEl(scope);
        const slideObserver = createSharedIntersectionObserver({
          root: el,
          threshold: prop("inViewThreshold")
        });
        const onChange = (entry) => {
          const index = Number(entry.target.dataset.index ?? "-1");
          if (Number.isNaN(index) || index === -1) return;
          const slidesInView = context.get("slidesInView");
          const next = entry.isIntersecting ? Array.from(/* @__PURE__ */ new Set([...slidesInView, index])) : slidesInView.filter((i) => i !== index);
          context.set("slidesInView", next);
        };
        return callAll(...getItemEls(scope).map((slide) => slideObserver.observe(slide, onChange)));
      },
      trackScrollEnd({ send, refs, scope }) {
        const el = getViewportEl(scope);
        if (!el) return;
        return trackScrollEnd(el, () => send({
          type: "SCROLL.END",
          src: "scroll"
        }), { timeout: refs.get("scrollEndTimeout") });
      },
      trackSettleEnd({ send, refs, scope }) {
        const el = getViewportEl(scope);
        if (!el) return;
        return trackScrollEnd(el, () => send({
          type: "SCROLL.END",
          src: "drag"
        }), {
          delay: 200,
          immediate: true,
          timeout: refs.get("scrollEndTimeout")
        });
      },
      trackLoopJump({ scope, refs, context, computed, prop, watchEffect }) {
        return watchEffect([() => prop("loop")], () => {
          const el = getViewportEl(scope);
          if (!el || !prop("loop")) return;
          return trackScrollEnd(el, () => {
            const { length } = refs.get("loop");
            const start = context.get("pageSnapPoints")[0];
            if (!length || start == null) return;
            const horizontal = computed("isHorizontal");
            const position = horizontal ? el.scrollLeft : el.scrollTop;
            const laps = getLapOffset(position, start, length);
            if (!laps) return;
            el.scrollTo({
              [horizontal ? "left" : "top"]: position - laps * length,
              behavior: "instant"
            });
          });
        });
      },
      trackDrag({ scope, send, computed, event: press }) {
        const axis = () => computed("isHorizontal") ? "x" : "y";
        return trackDrag(scope.getDoc(), {
          startPoint: press.point,
          onMove({ delta }) {
            send({
              type: "DRAGGING.MOVE",
              left: -delta.x,
              top: -delta.y
            });
          },
          onEnd({ offset, velocity, cancelled }) {
            send({
              type: "DRAGGING.END",
              velocity: cancelled ? 0 : getFlickVelocity(-velocity[axis()], -offset[axis()])
            });
          }
        });
      },
      trackKeyboardPaging({ scope, send, context }) {
        const onKeyDown = (event) => {
          switch (event.key) {
            case "ArrowRight":
              event.preventDefault();
              send({
                type: "PAGE.NEXT",
                src: "keyboard"
              });
              break;
            case "ArrowLeft":
              event.preventDefault();
              send({
                type: "PAGE.PREV",
                src: "keyboard"
              });
              break;
            case "Home":
              event.preventDefault();
              send({
                type: "PAGE.SET",
                index: 0,
                src: "keyboard"
              });
              break;
            case "End":
              event.preventDefault();
              send({
                type: "PAGE.SET",
                index: context.get("pageSnapPoints").length - 1,
                src: "keyboard"
              });
          }
        };
        return addDomEvent(scope.getWin(), "keydown", onKeyDown, { capture: true });
      },
      trackDocumentVisibility({ scope, send }) {
        const doc = scope.getDoc();
        const onVisibilityChange = () => {
          send({ type: doc.visibilityState === "visible" ? "DOC.VISIBLE" : "DOC.HIDDEN" });
        };
        return addGlobalEvent(doc, "visibilitychange", onVisibilityChange);
      }
    },
    actions: {
      measureSnapPoints({ context, computed, scope, refs }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const horizontal = computed("isHorizontal");
        const axis = horizontal ? "x" : "y";
        const snapPoints = getScrollSnapPositions(el)[axis];
        const length = getLoopLength(scope, horizontal);
        const start = length ? findSnapPoint(el, axis, (node) => isFirstSlideEl(node)) : void 0;
        const looping = length !== 0 && start != null;
        const copiesAdded = looping && !refs.get("loop").length;
        refs.set("loop", looping ? {
          length,
          snapPoints
        } : {
          length: 0,
          snapPoints: []
        });
        const pageSnapPoints = looping ? snapPoints.filter((point) => getLapOffset(point, start, length) === 0) : snapPoints;
        context.set("pageSnapPoints", pageSnapPoints);
        if (!pageSnapPoints.length) return;
        const page = context.get("page");
        const index = clampValue(page, 0, pageSnapPoints.length - 1);
        if (index !== page) context.set("page", index);
        if (copiesAdded) el.scrollTo({
          [horizontal ? "left" : "top"]: pageSnapPoints[index],
          behavior: "instant"
        });
      },
      setMounted({ context }) {
        context.set("mounted", true);
      },
      setNextPage({ context, prop, state, refs }) {
        const loop = state.matches("autoplay") || prop("loop");
        refs.set("pageDirection", 1);
        context.set("page", nextIndex(context.get("pageSnapPoints"), context.get("page"), { loop }));
      },
      setPrevPage({ context, prop, state, refs }) {
        const loop = state.matches("autoplay") || prop("loop");
        refs.set("pageDirection", -1);
        context.set("page", prevIndex(context.get("pageSnapPoints"), context.get("page"), { loop }));
      },
      setPage({ context, event, refs }) {
        const page = event.index ?? context.get("page");
        refs.set("pageDirection", Math.sign(page - context.get("page")));
        context.set("page", page);
      },
      setPageForIndex({ context, event, computed, scope, prop, refs }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const pageSnapPoints = context.get("pageSnapPoints");
        const axis = computed("isHorizontal") ? "x" : "y";
        const snapPoint = findSnapPoint(el, axis, (node) => isSlideEl(node, event.index));
        let page = snapPoint == null ? -1 : pageSnapPoints.findIndex((point) => Math.abs(point - snapPoint) < 1);
        if (page === -1) {
          const perMove = getSlidesPerMove(prop("slidesPerMove"), prop("slidesPerPage"));
          page = getPageForIndex(event.index, perMove, pageSnapPoints.length) ?? -1;
        }
        if (page === -1) return;
        refs.set("pageDirection", Math.sign(page - context.get("page")));
        context.set("page", page);
      },
      setClosestPage({ context, scope, computed, refs }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const snapPoints = context.get("pageSnapPoints");
        if (!snapPoints.length) return;
        const position = computed("isHorizontal") ? el.scrollLeft : el.scrollTop;
        const { length } = refs.get("loop");
        const page = length ? getClosestLoopPage(snapPoints, position, length) : getClosestSnapIndex(snapPoints, position);
        refs.set("pageDirection", 0);
        context.set("page", page);
      },
      scrollToPage({ context, event, scope, computed, flush, refs }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const index = clampValue(context.get("page"), 0, context.get("pageSnapPoints").length - 1);
        const behavior = event.instant ? "instant" : "smooth";
        const horizontal = computed("isHorizontal");
        const axis = horizontal ? "left" : "top";
        const direction = refs.get("pageDirection");
        refs.set("pageDirection", 0);
        flush(() => {
          const target = context.get("pageSnapPoints")[index];
          const { length, snapPoints } = refs.get("loop");
          if (!length || event.instant) {
            el.scrollTo({
              [axis]: target,
              behavior
            });
            return;
          }
          const position = horizontal ? el.scrollLeft : el.scrollTop;
          const loopTarget = getLoopTarget(target, position, length, snapPoints, direction);
          if (loopTarget.jump) el.scrollTo({
            [axis]: position + loopTarget.jump,
            behavior: "instant"
          });
          el.scrollTo({
            [axis]: loopTarget.target,
            behavior
          });
        });
      },
      scrollToPageIfDrifted({ context, scope, computed }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const snapPoint = context.get("pageSnapPoints")[context.get("page")];
        if (snapPoint == null) return;
        const horizontal = computed("isHorizontal");
        const position = horizontal ? el.scrollLeft : el.scrollTop;
        if (Math.abs(position - snapPoint) <= DRIFT_THRESHOLD) return;
        el.scrollTo({
          [horizontal ? "left" : "top"]: snapPoint,
          behavior: "instant"
        });
      },
      scrollByDrag({ scope, event }) {
        getViewportEl(scope)?.scrollBy({
          left: event.left,
          top: event.top,
          behavior: "instant"
        });
      },
      scrollToReleaseSnap({ scope, context, computed, event, refs }) {
        const el = getViewportEl(scope);
        if (!el) return;
        const { length, snapPoints: loopSnapPoints } = refs.get("loop");
        const snapPoints = length ? loopSnapPoints : context.get("pageSnapPoints");
        if (!snapPoints.length) return;
        const horizontal = computed("isHorizontal");
        const position = horizontal ? el.scrollLeft : el.scrollTop;
        const target = snapPoints[getReleaseSnapIndex(snapPoints, position, event.velocity)];
        refs.get("scrollFrame").request(() => {
          el.scrollTo({
            left: horizontal ? target : el.scrollLeft,
            top: horizontal ? el.scrollTop : target,
            behavior: "smooth"
          });
        });
      },
      focusIndicator({ context, event, scope, refs }) {
        if (!event.focusIndicator) return;
        const el = getIndicatorEl(scope, context.get("page"));
        if (!el) return;
        refs.get("focusFrame").request(() => el.focus({ preventScroll: true }));
      },
      resumeAutoplayCountdown({ refs, computed, send }) {
        resumeCountdown({
          refs,
          computed,
          send
        });
      },
      pauseAutoplayCountdown({ refs }) {
        refs.get("autoplayCountdown").pause();
      },
      resetAutoplayCountdown({ refs }) {
        refs.get("autoplayCountdown").reset();
      },
      restartAutoplayCountdown({ state, refs, computed, send }) {
        if (!state.matches("autoplay.running")) return;
        refs.get("autoplayCountdown").reset();
        resumeCountdown({
          refs,
          computed,
          send
        });
      },
      clearAutoplayCountdown({ refs }) {
        refs.get("autoplayCountdown").clear();
      },
      skipAutoplayForReducedMotion({ state, prop, scope, send }) {
        if (prop("playing") !== void 0 || !state.matches("autoplay")) return;
        if (!prefersReducedMotion(scope.getWin())) return;
        send({
          type: "AUTOPLAY.PAUSE",
          src: "reduced-motion"
        });
      },
      clearScrollEndTimeout({ refs }) {
        refs.get("scrollEndTimeout").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("scrollFrame").cancel();
        refs.get("focusFrame").cancel();
      },
      invokeOnDragStart({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging.start",
          isDragging: true,
          page: context.get("page")
        });
      },
      invokeOnDragMove({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging",
          isDragging: true,
          page: context.get("page")
        });
      },
      invokeOnDragEnd({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging.end",
          isDragging: false,
          page: context.get("page")
        });
      },
      invokeOnPlay({ prop, event }) {
        prop("onPlayingChange")?.({
          playing: true,
          reason: getPlayingChangeReason(event)
        });
      },
      invokeOnStop({ prop, event }) {
        prop("onPlayingChange")?.({
          playing: false,
          reason: getPlayingChangeReason(event)
        });
      }
    }
  }
});
function resumeCountdown({ refs, computed, send }) {
  refs.get("autoplayCountdown").resume(computed("autoplayInterval"), () => {
    if (computed("canScrollNext")) send({
      type: "AUTOPLAY.TICK",
      src: "autoplay"
    });
    else send({
      type: "AUTOPLAY.PAUSE",
      src: "end"
    });
  });
}

// components/carousel.ts
var parts2 = anatomy.build();
var Carousel = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  updateProps(props) {
    const applied = super.updateProps(props);
    this.machine.service.send({ type: "SNAP.REFRESH" });
    return applied;
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const viewportEl = this.queryPart(parts2.viewport);
    if (viewportEl) this.spreadProps(viewportEl, this.api.getViewportProps());
    const slideCount = Number(this.el.dataset.slideCount) || 0;
    for (let i = 0; i < slideCount; i++) {
      const itemEl = this.el.querySelector(`[data-carousel-item][data-index="${i}"]`);
      if (itemEl) {
        this.spreadProps(itemEl, this.api.getItemProps({ index: i }));
        this.syncSlideInert(itemEl);
      }
    }
    const previousTriggerEl = this.queryPart(parts2.previousTrigger);
    if (previousTriggerEl) this.spreadProps(previousTriggerEl, this.api.getPreviousTriggerProps());
    const nextTriggerEl = this.queryPart(parts2.nextTrigger);
    if (nextTriggerEl) this.spreadProps(nextTriggerEl, this.api.getNextTriggerProps());
    const autoplayTriggerEl = this.queryPart(parts2.autoplayTrigger);
    if (autoplayTriggerEl) this.spreadProps(autoplayTriggerEl, this.api.getAutoplayTriggerProps());
    const indicatorGroupEl = this.queryPart(parts2.indicatorGroup);
    if (indicatorGroupEl) this.spreadProps(indicatorGroupEl, this.api.getIndicatorGroupProps());
    const indicatorCount = this.api.pageSnapPoints.length;
    for (let i = 0; i < indicatorCount; i++) {
      const indicatorEl = this.el.querySelector(
        `[data-carousel-indicator][data-index="${i}"]`
      );
      if (indicatorEl)
        this.spreadProps(indicatorEl, this.api.getIndicatorProps({ index: i }));
    }
    const progressTextEl = this.queryPart(parts2.progressText);
    if (progressTextEl) this.spreadProps(progressTextEl, this.api.getProgressTextProps());
  }
  syncSlideInert(itemEl) {
    itemEl.inert = itemEl.getAttribute("aria-hidden") === "true";
  }
};

// hooks/carousel.ts
function toZagPage(page) {
  if (page == null) return void 0;
  return Math.max(0, page - 1);
}
function fromZagPage(page) {
  return page + 1;
}
function readCorexPage(el, attr) {
  const dataKey = attr === "page" ? "page" : "defaultPage";
  return toZagPage(getNumber(el, dataKey));
}
function readInstant(detail) {
  if (detail && typeof detail === "object" && "instant" in detail) {
    const v = detail.instant;
    return v === true || v === "true";
  }
  return false;
}
var CarouselHook = createZagLiveHook({
  key: "carousel",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const slideCount = getNumber(el, "slideCount");
    if (slideCount == null || slideCount < 1) {
      return;
    }
    const zag = new Carousel(el, {
      id: el.id,
      count: slideCount,
      defaultPage: readCorexPage(el, "defaultPage"),
      dir: getDir(el),
      orientation: getString(el, "orientation"),
      slidesPerPage: getNumber(el, "slidesPerPage"),
      slidesPerMove: getString(el, "slidesPerMove") === "auto" ? "auto" : getNumber(el, "slidesPerMove"),
      loop: getBoolean(el, "loop"),
      autoPlay: getBoolean(el, "autoplay") ? { delay: getNumber(el, "autoplayDelay") } : false,
      allowMouseDrag: getBoolean(el, "allowMouseDrag"),
      spacing: getString(el, "spacing"),
      itemSpacing: getString(el, "padding"),
      inViewThreshold: getNumber(el, "inViewThreshold"),
      snapType: getString(el, "snapType"),
      autoSize: getBoolean(el, "autoSize"),
      onPageChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            page: fromZagPage(details.page),
            pageSnapPoint: details.pageSnapPoint
          },
          serverEventName: getString(el, "onPageChange"),
          clientEventName: getString(el, "onPageChangeClient")
        });
      }
    });
    dom.add("corex:carousel:play", () => {
      zag.api.play();
    });
    dom.add("corex:carousel:pause", () => {
      zag.api.pause();
    });
    dom.add("corex:carousel:scroll-next", (event) => {
      zag.api.scrollNext(readInstant(event.detail));
    });
    dom.add("corex:carousel:scroll-prev", (event) => {
      zag.api.scrollPrevious(readInstant(event.detail));
    });
    server.add("carousel_play", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.play();
    });
    server.add("carousel_pause", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.pause();
    });
    server.add("carousel_scroll_next", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.scrollNext(readInstant(payload));
    });
    server.add("carousel_scroll_prev", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.scrollPrevious(readInstant(payload));
    });
    return zag;
  },
  update(hook, zag) {
    const slideCount = getNumber(hook.el, "slideCount");
    if (slideCount == null || slideCount < 1) return;
    zag.updateProps({
      id: hook.el.id,
      count: slideCount,
      dir: getDir(hook.el),
      orientation: getString(hook.el, "orientation"),
      slidesPerPage: getNumber(hook.el, "slidesPerPage"),
      slidesPerMove: getString(hook.el, "slidesPerMove") === "auto" ? "auto" : getNumber(hook.el, "slidesPerMove"),
      loop: getBoolean(hook.el, "loop"),
      autoPlay: getBoolean(hook.el, "autoplay") ? { delay: getNumber(hook.el, "autoplayDelay") } : false,
      allowMouseDrag: getBoolean(hook.el, "allowMouseDrag"),
      spacing: getString(hook.el, "spacing"),
      itemSpacing: getString(hook.el, "padding"),
      inViewThreshold: getNumber(hook.el, "inViewThreshold"),
      snapType: getString(hook.el, "snapType"),
      autoSize: getBoolean(hook.el, "autoSize")
    });
  }
});
export {
  CarouselHook as Carousel,
  fromZagPage,
  readCorexPage,
  readInstant,
  toZagPage
};
