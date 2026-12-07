import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  Timeout,
  VanillaMachine,
  add,
  addDomEvent,
  ariaAttr,
  callAll,
  canPushEvent,
  clampValue,
  contains,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getComputedStyle,
  getDir,
  getEventKey,
  getEventTarget,
  getNumber,
  getScale,
  getString,
  getTabbables,
  isFocusable,
  isLeftClick,
  isObject,
  mergeWithDefault,
  nextIndex,
  prevIndex,
  queryAll,
  raf,
  remove,
  resizeObserverBorderBox,
  throttle,
  trackPointerMove,
  trackScrollEnd,
  uniq
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.4/node_modules/@zag-js/carousel/dist/carousel.anatomy.mjs
var anatomy = createAnatomy("carousel").parts("root", "itemGroup", "item", "control", "nextTrigger", "previousTrigger", "indicatorGroup", "indicator", "autoplayTrigger", "progressText");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.4/node_modules/@zag-js/carousel/dist/carousel.dom.mjs
var getItemId = (ctx, index) => ctx.ids?.item?.(index) ?? `${ctx.id}:item:${index}`;
var getItemGroupId = (ctx) => ctx.ids?.itemGroup ?? `${ctx.id}:item-group`;
var getNextTriggerId = (ctx) => ctx.ids?.nextTrigger ?? `${ctx.id}:next-trigger`;
var getPreviousTriggerId = (ctx) => ctx.ids?.previousTrigger ?? `${ctx.id}:previous-trigger`;
var getItemGroupEl = (ctx) => ctx.query(ctx.selector(parts.itemGroup));
var getItemEls = (ctx) => queryAll(getItemGroupEl(ctx), `[${parts.item.attr}]`);
var getIndicatorEl = (ctx, page) => ctx.query(`${ctx.selector(parts.indicator)}[data-index="${page}"]`);
var syncTabIndex = (ctx) => {
  const el = getItemGroupEl(ctx);
  if (!el) return;
  const tabbables = getTabbables(el);
  el.setAttribute("tabindex", tabbables.length > 0 ? "-1" : "0");
};

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.4/node_modules/@zag-js/carousel/dist/carousel.utils.mjs
var getSlidesPerMove = (slidesPerMove, slidesPerPage) => slidesPerMove === "auto" ? Math.floor(slidesPerPage) : slidesPerMove;
var isSnapTarget = (index, perMove) => (index + perMove) % perMove === 0;
var getPageForIndex = (index, perMove, pageCount) => {
  if (perMove <= 0 || pageCount <= 0) return;
  return clampValue(Math.floor(index / perMove), 0, pageCount - 1);
};
var VELOCITY_WINDOW = 100;
var IDLE_TIMEOUT = 50;
var FLICK_VELOCITY = 0.3;
var FLICK_DISTANCE = 10;
var getReleaseVelocity = (samples, releaseTime, distance) => {
  const last = samples[samples.length - 1];
  if (!last || releaseTime - last.time > IDLE_TIMEOUT || Math.abs(distance) < FLICK_DISTANCE) return 0;
  let sum = 0;
  let start = releaseTime;
  for (const sample of samples) {
    if (releaseTime - sample.time > VELOCITY_WINDOW) continue;
    sum += sample.delta;
    start = Math.min(start, sample.time);
  }
  const velocity = sum / Math.max(releaseTime - start, 16);
  return Math.abs(velocity) < FLICK_VELOCITY ? 0 : velocity;
};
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

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.4/node_modules/@zag-js/carousel/dist/carousel.connect.mjs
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
  const itemSpacing = prop("itemSpacing");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getItemState(props) {
    return {
      index: props.index,
      inView: context.get("slidesInView").includes(props.index)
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
        instant
      });
    },
    scrollTo(index, instant) {
      send({
        type: "PAGE.SET",
        index,
        instant
      });
    },
    scrollNext(instant) {
      send({
        type: "PAGE.NEXT",
        instant
      });
    },
    scrollPrevious(instant) {
      send({
        type: "PAGE.PREV",
        instant
      });
    },
    play() {
      send({ type: "AUTOPLAY.START" });
    },
    pause() {
      send({ type: "AUTOPLAY.PAUSE" });
    },
    isInView(index) {
      return Array.from(context.get("slidesInView")).includes(index);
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
        style: {
          "--slides-per-page": slidesPerPage,
          "--slide-spacing": prop("spacing"),
          "--slide-item-size": autoSize ? "auto" : "calc(100% / var(--slides-per-page) - var(--slide-spacing) * (var(--slides-per-page) - 1) / var(--slides-per-page))"
        }
      });
    },
    getItemGroupProps() {
      return normalize.element({
        ...parts.itemGroup.attrs(scope.id),
        id: getItemGroupId(scope),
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
          send({ type: "DRAGGING.START" });
        },
        onWheel: throttle((event) => {
          const axis = prop("orientation") === "horizontal" ? "deltaX" : "deltaY";
          if (event[axis] < 0 && !computed("canScrollPrevious")) return;
          if (event[axis] > 0 && !computed("canScrollNext")) return;
          send({ type: "USER.SCROLL" });
        }, 150),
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
          [horizontal ? "scrollPaddingInline" : "scrollPaddingBlock"]: itemSpacing,
          [horizontal ? "paddingInline" : "paddingBlock"]: itemSpacing,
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
        style: {
          flex: "0 0 auto",
          [horizontal ? "maxWidth" : "maxHeight"]: "100%",
          scrollSnapAlign: isSnapTarget(props.index, getSlidesPerMove(prop("slidesPerMove"), prop("slidesPerPage"))) ? props.snapAlign ?? "start" : void 0
        }
      });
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
        "aria-controls": getItemGroupId(scope),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "PAGE.PREV",
            src: "trigger"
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
        "aria-controls": getItemGroupId(scope),
        disabled: !canScrollNext,
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "PAGE.NEXT",
            src: "trigger"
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
          const src = "indicator";
          const exec = {
            ArrowDown(event2) {
              if (horizontal) return;
              send({
                type: "PAGE.NEXT",
                src
              });
              event2.preventDefault();
            },
            ArrowUp(event2) {
              if (horizontal) return;
              send({
                type: "PAGE.PREV",
                src
              });
              event2.preventDefault();
            },
            ArrowRight(event2) {
              if (!horizontal) return;
              send({
                type: "PAGE.NEXT",
                src
              });
              event2.preventDefault();
            },
            ArrowLeft(event2) {
              if (!horizontal) return;
              send({
                type: "PAGE.PREV",
                src
              });
              event2.preventDefault();
            },
            Home(event2) {
              send({
                type: "PAGE.SET",
                index: 0,
                src
              });
              event2.preventDefault();
            },
            End(event2) {
              send({
                type: "PAGE.SET",
                index: pageSnapPoints.length - 1,
                src
              });
              event2.preventDefault();
            }
          }[getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          })];
          exec?.(event);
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
            src: "indicator"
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
          send({ type: isPlaying ? "AUTOPLAY.PAUSE" : "AUTOPLAY.START" });
        }
      });
    },
    getProgressTextProps() {
      return normalize.element({ ...parts.progressText.attrs(scope.id) });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+scroll-snap@2.0.0-next.4/node_modules/@zag-js/scroll-snap/dist/utils.mjs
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
var uniq2 = (arr) => [...new Set(arr)];
var clamp = (value, max) => Math.max(0, Math.min(max, value));

// ../node_modules/.pnpm/@zag-js+scroll-snap@2.0.0-next.4/node_modules/@zag-js/scroll-snap/dist/snap-positions.mjs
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
    x: uniq2(x.map((v) => v.position)),
    y: uniq2(y.map((v) => v.position))
  };
}
function findSnapPoint(parent, axis, predicate) {
  return resolveScrollSnapPositions(parent)[axis].find((v) => predicate(v.node))?.position;
}

// ../node_modules/.pnpm/@zag-js+scroll-snap@2.0.0-next.4/node_modules/@zag-js/scroll-snap/dist/snap-selection.mjs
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

// ../node_modules/.pnpm/@zag-js+carousel@2.0.0-next.4/node_modules/@zag-js/carousel/dist/carousel.machine.mjs
var DRIFT_THRESHOLD = 1;
var machine = createMachine({
  props({ props }) {
    ensureProps(props, ["count"], "carousel");
    return {
      dir: "ltr",
      defaultPage: 0,
      orientation: "horizontal",
      snapType: "mandatory",
      loop: !!props.autoPlay,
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
      scrollFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create()
    };
  },
  initialState({ prop }) {
    return prop("autoPlay") ? "autoplay" : "idle";
  },
  context({ prop, bindable, getContext }) {
    return {
      page: bindable(() => ({
        defaultValue: prop("defaultPage"),
        value: prop("page"),
        onChange(page) {
          const pageSnapPoints = getContext().get("pageSnapPoints");
          prop("onPageChange")?.({
            page,
            pageSnapPoint: pageSnapPoints[page]
          });
        }
      })),
      pageSnapPoints: bindable(() => {
        return { defaultValue: prop("autoSize") ? Array.from({ length: prop("count") }, (_, i) => i) : getPageSnapPoints(prop("count"), prop("slidesPerMove"), prop("slidesPerPage")) };
      }),
      slidesInView: bindable(() => ({ defaultValue: [] }))
    };
  },
  computed: {
    isRtl: ({ prop }) => prop("dir") === "rtl",
    isHorizontal: ({ prop }) => prop("orientation") === "horizontal",
    canScrollNext: ({ prop, context }) => prop("loop") || context.get("page") < context.get("pageSnapPoints").length - 1,
    canScrollPrevious: ({ prop, context }) => prop("loop") || context.get("page") > 0,
    autoplayInterval: ({ prop }) => {
      const autoPlay = prop("autoPlay");
      return isObject(autoPlay) ? autoPlay.delay : 4e3;
    }
  },
  watch({ track, action, context, prop, send, flush }) {
    track([() => prop("slidesPerPage"), () => prop("slidesPerMove")], () => {
      action(["setSnapPoints"]);
    });
    track([() => context.get("page")], () => {
      action(["scrollToPage", "focusIndicatorEl"]);
    });
    track([
      () => prop("orientation"),
      () => prop("autoSize"),
      () => prop("dir")
    ], () => {
      flush(() => action(["setSnapPoints", "scrollToPage"]));
    });
    track([() => context.get("pageSnapPoints").join(",")], () => {
      send({ type: "SNAP.CHANGE" });
    });
    track([() => prop("count")], () => {
      send({
        type: "SNAP.REFRESH",
        src: "slide.count"
      });
    });
    track([() => !!prop("autoPlay")], () => {
      send({
        type: prop("autoPlay") ? "AUTOPLAY.START" : "AUTOPLAY.PAUSE",
        src: "autoplay.prop.change"
      });
    });
  },
  on: {
    "PAGE.NEXT": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setNextPage"]
    },
    "PAGE.PREV": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setPrevPage"]
    },
    "PAGE.SET": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setPage"]
    },
    "INDEX.SET": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setMatchingPage"]
    },
    "SNAP.REFRESH": { actions: ["setSnapPoints"] },
    "PAGE.SCROLL": { actions: ["scrollToPage"] }
  },
  effects: [
    "trackSlideMutation",
    "trackSlideIntersections",
    "trackSlideResize"
  ],
  entry: ["setSnapPoints", "setPage"],
  exit: ["clearScrollEndTimer", "cancelFrames"],
  states: {
    idle: { on: {
      "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
      "DRAGGING.START": {
        target: "dragging",
        actions: ["invokeDragStart"]
      },
      "AUTOPLAY.START": {
        target: "autoplay",
        actions: ["invokeAutoplayStart"]
      },
      "USER.SCROLL": { target: "userScroll" },
      "VIEWPORT.FOCUS": { target: "focus" }
    } },
    focus: {
      effects: ["trackKeyboardScroll"],
      on: {
        "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
        "VIEWPORT.BLUR": { target: "idle" },
        "PAGE.NEXT": { actions: ["clearScrollEndTimer", "setNextPage"] },
        "PAGE.PREV": { actions: ["clearScrollEndTimer", "setPrevPage"] },
        "PAGE.SET": { actions: ["clearScrollEndTimer", "setPage"] },
        "INDEX.SET": { actions: ["clearScrollEndTimer", "setMatchingPage"] },
        "USER.SCROLL": { target: "userScroll" }
      }
    },
    dragging: {
      effects: ["trackPointerMove"],
      on: {
        DRAGGING: { actions: ["scrollSlides", "invokeDragging"] },
        "DRAGGING.END": {
          target: "settling",
          actions: ["endDragging"]
        }
      }
    },
    settling: {
      effects: ["trackSettlingScroll"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["clearScrollEndTimer", "invokeDragStart"]
        },
        "SCROLL.END": [{
          guard: "isFocused",
          target: "focus",
          actions: [
            "clearScrollEndTimer",
            "setClosestPage",
            "invokeDraggingEnd"
          ]
        }, {
          target: "idle",
          actions: [
            "clearScrollEndTimer",
            "setClosestPage",
            "invokeDraggingEnd"
          ]
        }]
      }
    },
    userScroll: {
      effects: ["trackScroll"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeDragStart"]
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
      effects: [
        "trackDocumentVisibility",
        "trackScroll",
        "autoUpdateSlide"
      ],
      exit: ["invokeAutoplayEnd"],
      on: {
        "SNAP.CHANGE": { actions: ["scrollToPageIfDrifted"] },
        "AUTOPLAY.TICK": { actions: ["setNextPage", "invokeAutoplay"] },
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeDragStart"]
        },
        "AUTOPLAY.PAUSE": { target: "idle" }
      }
    }
  },
  implementations: {
    guards: { isFocused: ({ scope }) => scope.isActiveElement(getItemGroupEl(scope)) },
    effects: {
      autoUpdateSlide({ computed, send }) {
        const id = setInterval(() => {
          send({
            type: computed("canScrollNext") ? "AUTOPLAY.TICK" : "AUTOPLAY.PAUSE",
            src: "autoplay.interval"
          });
        }, computed("autoplayInterval"));
        return () => clearInterval(id);
      },
      trackSlideMutation({ scope, send }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const observer = new (scope.getWin()).MutationObserver(() => {
          send({
            type: "SNAP.REFRESH",
            src: "slide.mutation"
          });
          syncTabIndex(scope);
        });
        syncTabIndex(scope);
        observer.observe(el, {
          childList: true,
          subtree: true
        });
        return () => observer.disconnect();
      },
      trackSlideResize({ scope, send }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const exec = () => {
          send({
            type: "SNAP.REFRESH",
            src: "slide.resize"
          });
        };
        const cancelInitialSync = raf(() => {
          exec();
          return raf(() => {
            send({
              type: "PAGE.SCROLL",
              instant: true
            });
          });
        });
        const itemEls = getItemEls(scope);
        itemEls.forEach(exec);
        const cleanups = [
          resizeObserverBorderBox.observe(el, exec),
          ...itemEls.map((el2) => resizeObserverBorderBox.observe(el2, exec)),
          cancelInitialSync
        ];
        return callAll(...cleanups);
      },
      trackSlideIntersections({ scope, prop, context }) {
        const el = getItemGroupEl(scope);
        const observer = new (scope.getWin()).IntersectionObserver((entries) => {
          const slidesInView = entries.reduce((acc, entry) => {
            const target = entry.target;
            const index = Number(target.dataset.index ?? "-1");
            if (index == null || Number.isNaN(index) || index === -1) return acc;
            return entry.isIntersecting ? add(acc, index) : remove(acc, index);
          }, context.get("slidesInView"));
          context.set("slidesInView", uniq(slidesInView));
        }, {
          root: el,
          threshold: prop("inViewThreshold")
        });
        getItemEls(scope).forEach((slide) => observer.observe(slide));
        return () => observer.disconnect();
      },
      trackScroll({ send, refs, scope }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        return trackScrollEnd(el, () => send({ type: "SCROLL.END" }), { timeout: refs.get("scrollEndTimeout") });
      },
      trackSettlingScroll({ send, refs, scope }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        return trackScrollEnd(el, () => send({ type: "SCROLL.END" }), {
          delay: 200,
          immediate: true,
          timeout: refs.get("scrollEndTimeout")
        });
      },
      trackDocumentVisibility({ scope, send }) {
        const doc = scope.getDoc();
        const onVisibilityChange = () => {
          if (doc.visibilityState === "visible") return;
          send({
            type: "AUTOPLAY.PAUSE",
            src: "doc.hidden"
          });
        };
        return addDomEvent(doc, "visibilitychange", onVisibilityChange);
      },
      trackPointerMove({ scope, send, computed }) {
        const samples = [];
        let distance = 0;
        return trackPointerMove(scope.getDoc(), {
          onPointerMove({ event }) {
            const left = -event.movementX;
            const top = -event.movementY;
            const delta = computed("isHorizontal") ? left : top;
            distance += delta;
            samples.push({
              time: event.timeStamp,
              delta
            });
            send({
              type: "DRAGGING",
              left,
              top
            });
          },
          onPointerUp({ event }) {
            send({
              type: "DRAGGING.END",
              velocity: event.type === "pointerup" ? getReleaseVelocity(samples, event.timeStamp, distance) : 0
            });
          }
        });
      },
      trackKeyboardScroll({ scope, send, context }) {
        const win = scope.getWin();
        const onKeyDown = (event) => {
          switch (event.key) {
            case "ArrowRight":
              event.preventDefault();
              send({ type: "PAGE.NEXT" });
              break;
            case "ArrowLeft":
              event.preventDefault();
              send({ type: "PAGE.PREV" });
              break;
            case "Home":
              event.preventDefault();
              send({
                type: "PAGE.SET",
                index: 0
              });
              break;
            case "End":
              event.preventDefault();
              send({
                type: "PAGE.SET",
                index: context.get("pageSnapPoints").length - 1
              });
          }
        };
        return addDomEvent(win, "keydown", onKeyDown, { capture: true });
      }
    },
    actions: {
      clearScrollEndTimer({ refs }) {
        refs.get("scrollEndTimeout").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("scrollFrame").cancel();
        refs.get("focusFrame").cancel();
      },
      scrollToPage({ context, event, scope, computed, flush }) {
        const behavior = event.instant ? "instant" : "smooth";
        const index = clampValue(context.get("page"), 0, context.get("pageSnapPoints").length - 1);
        const el = getItemGroupEl(scope);
        if (!el) return;
        const axis = computed("isHorizontal") ? "left" : "top";
        flush(() => {
          el.scrollTo({
            [axis]: context.get("pageSnapPoints")[index],
            behavior
          });
        });
      },
      scrollToPageIfDrifted({ context, scope, computed }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const snapPoint = context.get("pageSnapPoints")[context.get("page")];
        if (snapPoint == null) return;
        const scrollPos = computed("isHorizontal") ? el.scrollLeft : el.scrollTop;
        if (Math.abs(scrollPos - snapPoint) <= DRIFT_THRESHOLD) return;
        const axis = computed("isHorizontal") ? "left" : "top";
        el.scrollTo({
          [axis]: snapPoint,
          behavior: "instant"
        });
      },
      setClosestPage({ context, scope, computed }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const scrollPosition = computed("isHorizontal") ? el.scrollLeft : el.scrollTop;
        const snapPoints = context.get("pageSnapPoints");
        if (!snapPoints.length) return;
        context.set("page", getClosestSnapIndex(snapPoints, scrollPosition));
      },
      setNextPage({ context, prop, state }) {
        const loop = state.matches("autoplay") || prop("loop");
        const page = nextIndex(context.get("pageSnapPoints"), context.get("page"), { loop });
        context.set("page", page);
      },
      setPrevPage({ context, prop, state }) {
        const loop = state.matches("autoplay") || prop("loop");
        const page = prevIndex(context.get("pageSnapPoints"), context.get("page"), { loop });
        context.set("page", page);
      },
      setMatchingPage({ context, event, computed, scope, prop }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const pageSnapPoints = context.get("pageSnapPoints");
        const snapPoint = findSnapPoint(el, computed("isHorizontal") ? "x" : "y", (node) => node.dataset.index === event.index.toString());
        const page = snapPoint == null ? -1 : pageSnapPoints.findIndex((point) => Math.abs(point - snapPoint) < 1);
        if (page !== -1) {
          context.set("page", page);
          return;
        }
        const perMove = getSlidesPerMove(prop("slidesPerMove"), prop("slidesPerPage"));
        const fallbackPage = getPageForIndex(event.index, perMove, pageSnapPoints.length);
        if (fallbackPage != null) context.set("page", fallbackPage);
      },
      setPage({ context, event }) {
        const page = event.index ?? context.get("page");
        context.set("page", page);
      },
      setSnapPoints({ context, computed, scope }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const scrollSnapPoints = getScrollSnapPositions(el);
        const pageSnapPoints = computed("isHorizontal") ? scrollSnapPoints.x : scrollSnapPoints.y;
        context.set("pageSnapPoints", pageSnapPoints);
        if (!pageSnapPoints.length) return;
        const page = context.get("page");
        const index = clampValue(page, 0, pageSnapPoints.length - 1);
        if (index !== page) context.set("page", index);
      },
      scrollSlides({ scope, event }) {
        getItemGroupEl(scope)?.scrollBy({
          left: event.left,
          top: event.top,
          behavior: "instant"
        });
      },
      endDragging({ scope, context, computed, event, refs }) {
        const el = getItemGroupEl(scope);
        if (!el) return;
        const isHorizontal = computed("isHorizontal");
        const scrollPos = isHorizontal ? el.scrollLeft : el.scrollTop;
        const snapPoints = context.get("pageSnapPoints");
        if (!snapPoints.length) return;
        const target = snapPoints[getReleaseSnapIndex(snapPoints, scrollPos, event.velocity)];
        refs.get("scrollFrame").request(() => {
          el.scrollTo({
            left: isHorizontal ? target : el.scrollLeft,
            top: isHorizontal ? el.scrollTop : target,
            behavior: "smooth"
          });
        });
      },
      focusIndicatorEl({ context, event, scope, refs }) {
        if (event.src !== "indicator") return;
        const el = getIndicatorEl(scope, context.get("page"));
        if (!el) return;
        refs.get("focusFrame").request(() => el.focus({ preventScroll: true }));
      },
      invokeDragStart({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging.start",
          isDragging: true,
          page: context.get("page")
        });
      },
      invokeDragging({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging",
          isDragging: true,
          page: context.get("page")
        });
      },
      invokeDraggingEnd({ context, prop }) {
        prop("onDragStatusChange")?.({
          type: "dragging.end",
          isDragging: false,
          page: context.get("page")
        });
      },
      invokeAutoplay({ context, prop }) {
        prop("onAutoplayStatusChange")?.({
          type: "autoplay",
          isPlaying: true,
          page: context.get("page")
        });
      },
      invokeAutoplayStart({ context, prop }) {
        prop("onAutoplayStatusChange")?.({
          type: "autoplay.start",
          isPlaying: true,
          page: context.get("page")
        });
      },
      invokeAutoplayEnd({ context, prop }) {
        prop("onAutoplayStatusChange")?.({
          type: "autoplay.stop",
          isPlaying: false,
          page: context.get("page")
        });
      }
    }
  }
});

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
    const itemGroupEl = this.queryPart(parts2.itemGroup);
    if (itemGroupEl) this.spreadProps(itemGroupEl, this.api.getItemGroupProps());
    const slideCount = Number(this.el.dataset.slideCount) || 0;
    for (let i = 0; i < slideCount; i++) {
      const itemEl = this.el.querySelector(
        `[data-carousel-item][data-index="${i}"]`
      );
      if (itemEl) {
        this.spreadProps(itemEl, this.api.getItemProps({ index: i }));
        this.syncSlideInert(itemEl);
      }
    }
    const prevTriggerEl = this.queryPart(parts2.previousTrigger);
    if (prevTriggerEl) this.spreadProps(prevTriggerEl, this.api.getPreviousTriggerProps());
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
      padding: getString(el, "padding"),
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
      padding: getString(hook.el, "padding"),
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
