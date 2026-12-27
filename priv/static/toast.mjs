import {
  trackDrag
} from "./chunks/chunk-OQYR57F5.mjs";
import "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import {
  trackPersistentLayer
} from "./chunks/chunk-XZWD6BGR.mjs";
import "./chunks/chunk-W7YX3QUV.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-N7RO4C6C.mjs";
import {
  performRedirect
} from "./chunks/chunk-ORB3TABY.mjs";
import {
  canScrollWithFinger
} from "./chunks/chunk-PQ7TNQFE.mjs";
import "./chunks/chunk-CP6JUCUQ.mjs";
import "./chunks/chunk-PXDJQMJH.mjs";
import {
  resizeObserverBorderBox
} from "./chunks/chunk-WHJHXKLB.mjs";
import {
  AnimationFrame,
  AnimationFrameTimeout,
  Component,
  Timeout,
  VanillaMachine,
  addDomEvent,
  addGlobalEvent,
  callAll,
  cloneTemplateChildren,
  compact,
  contains,
  corexPart,
  createAnatomy,
  createSharedMutationObserver,
  dataAttr,
  ensureProps,
  generateId,
  getBoolean,
  getDir,
  getElementText,
  getEventTarget,
  getNativeEvent,
  getNumber,
  getString,
  hasProp,
  isEditableElement,
  isHTMLElement,
  isInputElement,
  mergeWithDefault,
  partSelector,
  query,
  queryAll,
  raf,
  runIfFn,
  setup,
  toPx,
  uuid,
  warn,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.anatomy.mjs
var anatomy = createAnatomy("toast").parts("group", "root", "content", "title", "description", "actionTrigger", "closeTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.dom.mjs
var contentObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true,
  characterData: true
});
var getRegionId = (ctx, placement) => `toast-group:${ctx.id}:${placement}`;
var getTitleId = (ctx) => `${ctx.id}:title`;
var getDescriptionId = (ctx) => `${ctx.id}:description`;
var getRegionEl = (ctx, placement) => ctx.getById(getRegionId(ctx, placement));
var getToastEls = (ctx, placement) => queryAll(getRegionEl(ctx, placement), `[${parts.root.attr}]`);
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getTitleEl = (ctx) => ctx.query(ctx.selector(parts.title));
var getDescriptionEl = (ctx) => ctx.query(ctx.selector(parts.description));
function observeContent(contentEl, options) {
  const { onChange, onMutate } = options;
  const frame = AnimationFrame.create();
  const stopResizeObserver = resizeObserverBorderBox.observe(contentEl, () => frame.request(onChange));
  const stopMutationObserver = contentObserver.observe(contentEl, () => {
    frame.cancel();
    onChange();
    onMutate?.();
  });
  return () => {
    stopMutationObserver();
    stopResizeObserver();
    frame.cancel();
  };
}
var isFiniteAnimation = (animation) => animation.effect?.getTiming().iterations !== Infinity;
function waitForAnimations(getEls, onSettle) {
  const frame = AnimationFrame.create();
  let cancelled = false;
  const check = () => {
    const running = getEls().flatMap((el) => el.getAnimations?.() ?? []).filter(isFiniteAnimation);
    if (!running.length) return onSettle();
    Promise.allSettled(running.map((animation) => animation.finished)).then(() => {
      if (!cancelled) frame.request(check);
    });
  };
  frame.request(check);
  return () => {
    cancelled = true;
    frame.cancel();
  };
}

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.utils.mjs
var defaultTimeouts = {
  info: 5e3,
  error: 5e3,
  success: 2e3,
  loading: Infinity,
  warning: 5e3,
  DEFAULT: 5e3
};
function getToastDuration(duration, type) {
  return duration ?? defaultTimeouts[type] ?? defaultTimeouts.DEFAULT;
}
var getOffsets = (offsets) => typeof offsets === "string" ? {
  left: offsets,
  right: offsets,
  bottom: offsets,
  top: offsets
} : offsets;
function getGroupPlacementStyle(service, placement) {
  const { prop, computed, context } = service;
  const { offsets, gap } = prop("store").attrs;
  const heights = context.get("heights");
  const computedOffset = getOffsets(offsets);
  const rtl = prop("dir") === "rtl";
  const computedPlacement = placement.replace("-start", rtl ? "-right" : "-left").replace("-end", rtl ? "-left" : "-right");
  const isRighty = computedPlacement.includes("right");
  const isLefty = computedPlacement.includes("left");
  const styles = {
    position: "fixed",
    pointerEvents: computed("count") > 0 ? void 0 : "none",
    display: "flex",
    flexDirection: "column",
    "--gap": toPx(gap),
    "--first-height": toPx(heights[0]?.height || 0),
    "--viewport-offset-left": computedOffset.left,
    "--viewport-offset-right": computedOffset.right,
    "--viewport-offset-top": computedOffset.top,
    "--viewport-offset-bottom": computedOffset.bottom
  };
  let alignItems = "center";
  if (isRighty) alignItems = "flex-end";
  if (isLefty) alignItems = "flex-start";
  styles.alignItems = alignItems;
  if (computedPlacement.includes("top")) styles.top = `max(env(safe-area-inset-top, 0px), ${computedOffset.top})`;
  if (computedPlacement.includes("bottom")) styles.bottom = `max(env(safe-area-inset-bottom, 0px), ${computedOffset.bottom})`;
  if (!computedPlacement.includes("left")) styles.insetInlineEnd = `calc(env(safe-area-inset-right, 0px) + ${computedOffset.right})`;
  if (!computedPlacement.includes("right")) styles.insetInlineStart = `calc(env(safe-area-inset-left, 0px) + ${computedOffset.left})`;
  return styles;
}
function getPlacementStyle(service, visible) {
  const { prop, context, computed } = service;
  const [side] = prop("parent").computed("placement").split("-");
  const mounted = context.get("mounted");
  const height = computed("height");
  const frontmost = computed("frontmost");
  const sibling = !frontmost;
  const stacked = prop("parent").state.matches("stack");
  const overlap = !stacked;
  const type = prop("type");
  const totalDuration = getToastDuration(prop("duration"), type);
  const duration = type === "loading" || !Number.isFinite(totalDuration) ? Number.MAX_SAFE_INTEGER : totalDuration;
  const offset = computed("offset");
  const swipeOffset = context.get("swipeOffset");
  const swipedOut = !visible ? context.get("swipeDirection") : null;
  const exiting = !visible && !swipedOut;
  const styles = {
    position: "absolute",
    pointerEvents: "auto",
    "--opacity": "0",
    "--remove-delay": `${prop("removeDelay")}ms`,
    "--duration": `${duration}ms`,
    "--initial-height": toPx(height),
    "--offset": toPx(offset),
    "--index": prop("index"),
    "--z-index": computed("zIndex"),
    "--lift-amount": "calc(var(--lift) * var(--gap))",
    "--y": "100%",
    "--x": "0px",
    "--swipe-x": toPx(swipeOffset.x),
    "--swipe-y": toPx(swipeOffset.y)
  };
  const assign = (overrides) => Object.assign(styles, overrides);
  if (side === "top") assign({
    top: "0",
    "--sign": "-1",
    "--y": "-100%",
    "--lift": "1"
  });
  else if (side === "bottom") assign({
    bottom: "0",
    "--sign": "1",
    "--y": "100%",
    "--lift": "-1"
  });
  if (mounted) {
    assign({
      "--y": "0",
      "--opacity": "1"
    });
    if (stacked) assign({
      "--y": "calc(var(--lift) * var(--offset))",
      "--height": "var(--initial-height)"
    });
  }
  if (!visible) assign({
    "--opacity": "0",
    pointerEvents: "none"
  });
  if (sibling && overlap) {
    assign({
      "--base-scale": "var(--index) * 0.05 + 1",
      "--y": "calc(var(--lift-amount) * var(--index))",
      "--scale": "calc(-1 * var(--base-scale))",
      "--height": "var(--first-height)"
    });
    if (exiting) assign({ "--y": "calc(var(--sign) * 40%)" });
  }
  if (sibling && stacked && exiting) assign({ "--y": "calc(var(--lift) * var(--offset) + var(--lift) * -100%)" });
  if (frontmost && exiting) assign({ "--y": "calc(var(--lift) * -100%)" });
  const [throwX, throwY] = swipedOut ? swipeThrow[swipedOut] : ["0px", "0px"];
  assign({
    "--x": `calc(${styles["--x"]} + var(--swipe-x) + ${throwX})`,
    "--y": `calc(${styles["--y"]} + var(--swipe-y) + ${throwY})`
  });
  return styles;
}
var swipeThrow = {
  up: ["0px", "-100%"],
  down: ["0px", "100%"],
  left: ["-100%", "0px"],
  right: ["100%", "0px"]
};
function getGhostBeforeStyle(service, visible) {
  const { computed } = service;
  const styles = {
    position: "absolute",
    inset: "0",
    scale: "1 2",
    pointerEvents: visible ? "none" : "auto"
  };
  const assign = (overrides) => Object.assign(styles, overrides);
  if (computed("frontmost") && !visible) assign({ height: "calc(var(--initial-height) + 80%)" });
  return styles;
}
function getGhostAfterStyle() {
  return {
    position: "absolute",
    left: "0",
    height: "calc(var(--gap) + 2px)",
    bottom: "100%",
    width: "100%"
  };
}
function setHeight(parent, item) {
  const { id, height } = item;
  parent.context.set("heights", (prev) => {
    const existing = prev.find((i) => i.id === id);
    if (existing) {
      if (existing.height === height) return prev;
      return prev.map((i) => i.id === id ? {
        ...i,
        height
      } : i);
    }
    const toasts = parent.context.get("toasts");
    const rank = (id2) => toasts.findIndex((t) => t.id === id2);
    const index = rank(id);
    let insertAt = prev.findIndex((i) => {
      const r = rank(i.id);
      return r === -1 || r > index;
    });
    if (insertAt === -1) insertAt = prev.length;
    return [
      ...prev.slice(0, insertAt),
      {
        id,
        height
      },
      ...prev.slice(insertAt)
    ];
  });
}
function getDefaultSwipeDirections(placement, dir = "ltr") {
  const [side, align] = placement.split("-");
  const directions = [side === "top" ? "up" : "down"];
  if (align) {
    const towardEnd = align === "end";
    directions.push(towardEnd !== (dir === "rtl") ? "right" : "left");
  }
  return directions;
}
function isTwoWay(directions, direction) {
  return (direction === "left" || direction === "right" ? ["left", "right"] : ["up", "down"]).every((each) => directions.includes(each));
}
function getPartText(value, el) {
  if (typeof value === "string") return value.trim();
  if (value == null || value === false || !el) return "";
  return getElementText(el);
}
function getAnnouncement(toast, rootEl) {
  const titleEl = query(rootEl, `[${parts.title.attr}]`);
  const descriptionEl = query(rootEl, `[${parts.description.attr}]`);
  return [getPartText(toast.title, titleEl), getPartText(toast.description, descriptionEl)].filter(Boolean).join(". ");
}
function removeHeight(parent, id) {
  parent.context.set("heights", (prev) => {
    if (!prev.some((i) => i.id === id)) return prev;
    return prev.filter((i) => i.id !== id);
  });
}

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast-group.connect.mjs
var KEY_PREFIX_RE = /Key|Digit/g;
function groupConnect(service, normalize) {
  const { context, prop, send, refs, computed, scope } = service;
  function getGroupState() {
    const placement = computed("placement");
    const [side, align = "center"] = placement.split("-");
    return {
      placement,
      side,
      align
    };
  }
  return {
    getCount() {
      return context.get("toasts").length;
    },
    getToasts() {
      return context.get("toasts");
    },
    getGroupState,
    getGroupProps(options = {}) {
      const { label = "Notifications" } = options;
      const { hotkey } = prop("store").attrs;
      const hotkeyLabel = hotkey.join("+").replace(KEY_PREFIX_RE, "");
      const { placement, side, align } = getGroupState();
      return normalize.element({
        ...parts.group.attrs(scope.id),
        dir: prop("dir"),
        tabIndex: -1,
        role: "region",
        "aria-label": `${label}, ${placement} (${hotkeyLabel})`,
        id: getRegionId(scope, placement),
        "data-placement": placement,
        "data-side": side,
        "data-align": align,
        style: getGroupPlacementStyle(service, placement),
        onMouseEnter(event) {
          send({
            type: "REGION.POINTER_ENTER",
            placement,
            position: getPointerPosition(event)
          });
        },
        onMouseMove(event) {
          send({
            type: "REGION.POINTER_ENTER",
            placement,
            position: getPointerPosition(event)
          });
        },
        onMouseLeave(event) {
          send({
            type: "REGION.POINTER_LEAVE",
            placement,
            position: getPointerPosition(event)
          });
        },
        onFocus(event) {
          send({
            type: "REGION.FOCUS",
            target: event.relatedTarget
          });
        },
        onBlur(event) {
          if (refs.get("isFocusWithin") && !contains(event.currentTarget, event.relatedTarget)) queueMicrotask(() => send({ type: "REGION.BLUR" }));
        }
      });
    },
    subscribe(fn) {
      return prop("store").subscribe(() => fn(context.get("toasts")));
    }
  };
}
var getPointerPosition = (event) => ({
  x: event.clientX,
  y: event.clientY
});

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast-group.machine.mjs
var { and, createMachine } = setup();
var ANNOUNCE_BATCH_MS = 100;
var groupMachine = createMachine({
  props({ props }) {
    return {
      dir: "ltr",
      id: uuid(),
      ...props,
      store: props.store
    };
  },
  initialState({ prop }) {
    return prop("store").attrs.overlap ? "overlap" : "stack";
  },
  refs() {
    return {
      lastFocusedEl: null,
      isFocusWithin: false,
      isPointerWithin: false,
      isWindowBlurred: false,
      pointerPosition: null,
      layoutSettleCleanup: null,
      dismissableCleanup: void 0
    };
  },
  context({ bindable }) {
    return {
      toasts: bindable(() => ({
        defaultValue: [],
        sync: true,
        hash: (toasts) => toasts.map((t) => t.id).join(",")
      })),
      heights: bindable(() => ({
        defaultValue: [],
        sync: true,
        hash: (heights) => heights.map((h) => `${h.id}:${h.height}`).join(",")
      }))
    };
  },
  computed: {
    count: ({ context }) => context.get("toasts").length,
    overlap: ({ prop }) => prop("store").attrs.overlap,
    placement: ({ prop }) => prop("store").attrs.placement
  },
  effects: [
    "subscribeToStore",
    "subscribeToLayout",
    "trackPageIdle",
    "trackHotKeyPress",
    "announceToasts"
  ],
  watch({ track, context, action }) {
    track([() => context.hash("toasts")], () => {
      queueMicrotask(() => {
        action([
          "removeStaleHeights",
          "collapsedIfEmpty",
          "trackPersistentLayer",
          "resetInteractionIfEmpty"
        ]);
      });
    });
    track([() => context.hash("heights")], () => {
      action(["waitForLayoutSettle"]);
    });
  },
  exit: [
    "clearPersistentLayer",
    "clearLastFocusedEl",
    "clearLayoutSettle"
  ],
  on: {
    PAUSE_ALL: { actions: ["pauseToasts"] },
    RESUME_ALL: { actions: ["resumeToasts"] },
    "DOC.HOTKEY": { actions: ["focusRegionEl"] },
    "REGION.BLUR": [
      {
        guard: and("isOverlapping", "isPointerOut"),
        target: "overlap",
        actions: ["resumeToasts", "restoreFocusIfPointerOut"]
      },
      {
        guard: "isPointerOut",
        target: "stack",
        actions: ["resumeToasts", "restoreFocusIfPointerOut"]
      },
      { actions: ["clearFocusWithin"] }
    ],
    "TOAST.DISMISS": { actions: ["moveFocusOnDismiss"] },
    "TOAST.REMOVE": { actions: ["removeToast", "waitForLayoutSettle"] },
    "TOAST.PAUSE": { actions: ["pauseToasts"] },
    "TOAST.SWIPE_END": { actions: ["resumeToasts"] }
  },
  states: {
    stack: { on: {
      "REGION.POINTER_LEAVE": [
        {
          guard: "isLayoutSettling",
          actions: ["setPointerPosition"]
        },
        {
          guard: "isOverlapping",
          target: "overlap",
          actions: ["clearPointerWithin", "resumeToasts"]
        },
        { actions: ["clearPointerWithin", "resumeToasts"] }
      ],
      "REGION.OVERLAP": { target: "overlap" },
      "REGION.FOCUS": { actions: ["setLastFocusedEl", "pauseToasts"] },
      "REGION.POINTER_ENTER": { actions: [
        "setPointerWithin",
        "setPointerPosition",
        "pauseToasts"
      ] }
    } },
    overlap: { on: {
      "REGION.STACK": { target: "stack" },
      "REGION.POINTER_ENTER": {
        target: "stack",
        actions: [
          "setPointerWithin",
          "setPointerPosition",
          "pauseToasts"
        ]
      },
      "REGION.POINTER_LEAVE": [{
        guard: "isLayoutSettling",
        actions: ["setPointerPosition"]
      }, { actions: ["clearPointerWithin", "resumeToasts"] }],
      "REGION.FOCUS": {
        target: "stack",
        actions: ["setLastFocusedEl", "pauseToasts"]
      }
    } }
  },
  implementations: {
    guards: {
      isOverlapping: ({ computed }) => computed("overlap"),
      isPointerOut: ({ refs }) => !refs.get("isPointerWithin"),
      isLayoutSettling: ({ refs }) => refs.get("layoutSettleCleanup") != null
    },
    effects: {
      announceToasts({ prop, scope }) {
        const doc = scope.getDoc();
        const regions = {
          polite: createLiveRegion({
            level: "polite",
            document: doc
          }),
          assertive: createLiveRegion({
            level: "assertive",
            document: doc
          })
        };
        const pending = {
          polite: /* @__PURE__ */ new Map(),
          assertive: /* @__PURE__ */ new Map()
        };
        const announced = /* @__PURE__ */ new Map();
        const batch = Timeout.create();
        const flush = () => {
          for (const level of ["assertive", "polite"]) {
            const texts = [];
            pending[level].forEach((toast, id) => {
              const text = getAnnouncement(toast, scope.getById(id));
              if (!text || announced.get(id) === text) return;
              announced.set(id, text);
              texts.push(text);
            });
            if (texts.length) regions[level].announce(texts.join(". "));
            pending[level].clear();
          }
        };
        const unsubscribe = prop("store").subscribe((toast) => {
          if (toast.dismiss) {
            announced.delete(toast.id);
            pending.polite.delete(toast.id);
            pending.assertive.delete(toast.id);
            return;
          }
          const level = toast.announce ?? (toast.type === "error" ? "assertive" : "polite");
          pending[level === "assertive" ? "polite" : "assertive"].delete(toast.id);
          pending[level].set(toast.id, toast);
          if (!batch.isActive()) batch.start(ANNOUNCE_BATCH_MS, flush);
        });
        return () => {
          unsubscribe();
          batch.cancel();
          regions.polite.destroy();
          regions.assertive.destroy();
        };
      },
      subscribeToStore({ context, prop }) {
        const store = prop("store");
        context.set("toasts", store.getVisibleToasts());
        return store.subscribe((toast) => {
          if (toast.dismiss) {
            context.set("toasts", (prev) => prev.filter((t) => t.id !== toast.id));
            return;
          }
          context.set("toasts", (prev) => {
            const index = prev.findIndex((t) => t.id === toast.id);
            if (index !== -1) return [
              ...prev.slice(0, index),
              {
                ...prev[index],
                ...toast
              },
              ...prev.slice(index + 1)
            ];
            return [toast, ...prev];
          });
        });
      },
      subscribeToLayout({ prop, send }) {
        return prop("store").subscribeLayout((stacked) => {
          send({ type: stacked ? "REGION.STACK" : "REGION.OVERLAP" });
        });
      },
      trackHotKeyPress({ prop, send, scope }) {
        const handleKeyDown = (event) => {
          const { hotkey } = prop("store").attrs;
          if (!hotkey.every((key) => event[key] || event.code === key)) return;
          send({ type: "DOC.HOTKEY" });
        };
        return addGlobalEvent(scope.getDoc(), "keydown", handleKeyDown, { capture: true });
      },
      trackPageIdle({ prop, send, scope, refs }) {
        const { pauseOnPageIdle } = prop("store").attrs;
        if (!pauseOnPageIdle) return;
        const doc = scope.getDoc();
        const win = scope.getWin();
        if (doc.visibilityState === "hidden") send({ type: "PAUSE_ALL" });
        const onVisibilityChange = () => {
          send({ type: doc.visibilityState === "hidden" ? "PAUSE_ALL" : "RESUME_ALL" });
        };
        const onWindowBlur = () => {
          refs.set("isWindowBlurred", true);
          send({ type: "PAUSE_ALL" });
        };
        const onWindowFocus = () => {
          refs.set("isWindowBlurred", false);
          send({ type: "RESUME_ALL" });
        };
        return callAll(addGlobalEvent(doc, "visibilitychange", onVisibilityChange), addGlobalEvent(win, "blur", onWindowBlur), addGlobalEvent(win, "focus", onWindowFocus), () => refs.set("isWindowBlurred", false));
      }
    },
    actions: {
      trackPersistentLayer({ refs, context, computed, scope }) {
        const toasts = context.get("toasts");
        const placement = computed("placement");
        const hasToasts = toasts.length > 0;
        if (!hasToasts) {
          refs.get("dismissableCleanup")?.();
          refs.set("dismissableCleanup", void 0);
          return;
        }
        if (hasToasts && refs.get("dismissableCleanup")) return;
        const groupEl = () => getRegionEl(scope, placement);
        const cleanup = trackPersistentLayer(groupEl, {
          defer: true,
          getRootNode: scope.getRootNode
        });
        refs.set("dismissableCleanup", cleanup);
      },
      clearPersistentLayer({ refs }) {
        refs.get("dismissableCleanup")?.();
        refs.set("dismissableCleanup", void 0);
      },
      focusRegionEl({ scope, computed }) {
        if (computed("count") === 0) return;
        queueMicrotask(() => {
          getRegionEl(scope, computed("placement"))?.focus();
        });
      },
      pauseToasts({ prop }) {
        prop("store").pause();
      },
      resumeToasts({ prop, refs, scope, event }) {
        if (event.type === "REGION.BLUR") refs.set("isFocusWithin", false);
        const hidden = scope.getDoc().visibilityState === "hidden";
        if (prop("store").attrs.pauseOnPageIdle && (hidden || refs.get("isWindowBlurred")) || refs.get("isPointerWithin") || refs.get("isFocusWithin")) return;
        prop("store").resume();
      },
      removeToast({ prop, event }) {
        prop("store").remove(event.id);
      },
      removeStaleHeights({ context }) {
        const ids = new Set(context.get("toasts").map((toast) => toast.id));
        context.set("heights", (heights) => {
          const next = heights.filter((height) => ids.has(height.id));
          return next.length === heights.length ? heights : next;
        });
      },
      setPointerPosition({ refs, event }) {
        if (event.position) refs.set("pointerPosition", event.position);
      },
      collapsedIfEmpty({ send, computed }) {
        if (!computed("overlap") || computed("count") > 1) return;
        send({ type: "REGION.OVERLAP" });
      },
      setLastFocusedEl({ refs, event }) {
        if (refs.get("isFocusWithin")) return;
        refs.set("isFocusWithin", true);
        refs.set("lastFocusedEl", event.target ?? null);
      },
      moveFocusOnDismiss({ refs, scope, computed, event }) {
        if (event.focusVisible) {
          const toastEls = getToastEls(scope, computed("placement"));
          const index = toastEls.findIndex((el) => contains(el, scope.getActiveElement()));
          const nextEl = findOpenToast(toastEls, index + 1, 1) ?? findOpenToast(toastEls, index - 1, -1);
          if (nextEl) {
            nextEl.focus({ preventScroll: true });
            return;
          }
        }
        const lastFocusedEl = refs.get("lastFocusedEl");
        if (event.focusVisible && lastFocusedEl) lastFocusedEl.focus({ preventScroll: true });
        else scope.getActiveElement()?.blur();
      },
      resetInteractionIfEmpty({ refs, prop, scope, computed }) {
        if (computed("count") > 0) return;
        refs.set("isFocusWithin", false);
        refs.set("isPointerWithin", false);
        refs.set("pointerPosition", null);
        refs.set("lastFocusedEl", null);
        const hidden = scope.getDoc().visibilityState === "hidden";
        if (!(prop("store").attrs.pauseOnPageIdle && (hidden || refs.get("isWindowBlurred")))) prop("store").resume();
      },
      restoreFocusIfPointerOut({ refs }) {
        if (!refs.get("lastFocusedEl") || refs.get("isPointerWithin")) return;
        refs.get("lastFocusedEl")?.focus({ preventScroll: true });
        refs.set("lastFocusedEl", null);
        refs.set("isFocusWithin", false);
      },
      setPointerWithin({ refs }) {
        refs.set("isPointerWithin", true);
      },
      clearPointerWithin({ refs }) {
        refs.set("isPointerWithin", false);
        if (refs.get("lastFocusedEl") && !refs.get("isFocusWithin")) {
          refs.get("lastFocusedEl")?.focus({ preventScroll: true });
          refs.set("lastFocusedEl", null);
        }
      },
      clearFocusWithin({ refs }) {
        refs.set("isFocusWithin", false);
      },
      clearLastFocusedEl({ refs }) {
        if (!refs.get("lastFocusedEl")) return;
        refs.get("lastFocusedEl")?.focus({ preventScroll: true });
        refs.set("lastFocusedEl", null);
        refs.set("isFocusWithin", false);
      },
      waitForLayoutSettle({ refs, scope, computed, send }) {
        refs.get("layoutSettleCleanup")?.();
        const doc = scope.getDoc();
        const placement = computed("placement");
        const isPointerOverRegion = () => {
          const position = refs.get("pointerPosition");
          if (!position) return false;
          return contains(getRegionEl(scope, placement), doc.elementFromPoint(position.x, position.y));
        };
        const stop = callAll(addGlobalEvent(doc, "pointermove", (event) => {
          refs.set("pointerPosition", {
            x: event.clientX,
            y: event.clientY
          });
        }), addGlobalEvent(doc, "pointerout", (event) => {
          if (!event.relatedTarget) refs.set("pointerPosition", null);
        }), waitForAnimations(() => getToastEls(scope, placement), () => {
          stop();
          refs.set("layoutSettleCleanup", null);
          if (!refs.get("isPointerWithin") || isPointerOverRegion()) return;
          send({
            type: "REGION.POINTER_LEAVE",
            placement
          });
        }));
        refs.set("layoutSettleCleanup", stop);
      },
      clearLayoutSettle({ refs }) {
        refs.get("layoutSettleCleanup")?.();
        refs.set("layoutSettleCleanup", null);
      }
    }
  }
});
function findOpenToast(toastEls, from, step) {
  for (let i = from; i >= 0 && i < toastEls.length; i += step) if (toastEls[i].dataset.state === "open") return toastEls[i];
  return null;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/swipe/direction.mjs
var axisOf = (direction) => direction === "left" || direction === "right" ? "x" : "y";
var crossAxisOf = (axis) => axis === "x" ? "y" : "x";
function directionOf(axis, value) {
  if (axis === "x") return value > 0 ? "right" : "left";
  return value > 0 ? "down" : "up";
}
function getSwipeDisplacement(direction, offset) {
  switch (direction) {
    case "up":
      return -offset.y;
    case "down":
      return offset.y;
    case "left":
      return -offset.x;
    case "right":
      return offset.x;
  }
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/swipe/ignore.mjs
var IGNORE_SELECTOR = "[data-swipe-ignore],[data-no-drag]";
function ignoresAxis(el, axis) {
  const value = el.getAttribute("data-swipe-ignore") ?? el.getAttribute("data-no-drag");
  return value !== "x" && value !== "y" || !axis || value === axis;
}
function isIgnoredElement(target, axis) {
  if (!isHTMLElement(target)) return false;
  let marked = target.closest(IGNORE_SELECTOR);
  while (marked) {
    if (ignoresAxis(marked, axis)) return true;
    marked = marked.parentElement?.closest(IGNORE_SELECTOR) ?? null;
  }
  for (let el = target; el; el = el.parentElement) if (isEditableElement(el)) return true;
  const input = target.closest("input");
  return isInputElement(input) && (input.type === "range" || input.type === "file");
}
function isSwipeIgnored(event, axis) {
  return (typeof event.composedPath === "function" ? event.composedPath() : []).some((node) => isIgnoredElement(node, axis)) || isIgnoredElement(event.target, axis);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/swipe/release.mjs
function isDismissSwipe(options) {
  const { displacement, velocity, distance = 40, flickVelocity = 0.3, flickDistance = 8, pullBack = 10 } = options;
  const furthest = options.furthest ?? displacement;
  if (displacement <= 0) return false;
  if (furthest - displacement >= pullBack) return false;
  return displacement > distance || displacement > flickDistance && velocity >= flickVelocity;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/swipe/track-swipe.mjs
var SCROLL_CHECK_DISTANCE = 0.3;
var CROSS_SCROLL_BIAS = 0.58;
function trackSwipe(doc, options) {
  const { directions, resistance = Math.sqrt, releaseOffAxis = false, canStart, target, scrollContainer } = options;
  const allows = (direction) => directions.includes(direction);
  const hasX = allows("left") || allows("right");
  const hasY = allows("up") || allows("down");
  const state = {
    axis: hasX && hasY ? null : hasX ? "x" : "y",
    direction: null,
    furthest: {}
  };
  function decide(offset, event) {
    const decision = canStart ? canStart(offset, event) : true;
    if (decision !== true) return decision;
    if (offset.x === 0 && offset.y === 0) return void 0;
    const leading = Math.abs(offset.x) > Math.abs(offset.y) ? "x" : "y";
    if (state.axis === null) state.axis = leading;
    else if (leading !== state.axis) return releaseOffAxis ? false : void 0;
    if (scrollContainer && waitsForScroll(offset, state.axis)) return void 0;
    return true;
  }
  function waitsForScroll(offset, axis) {
    const crossAxis = crossAxisOf(axis);
    const main = offset[axis];
    const cross = offset[crossAxis];
    if (Math.abs(main) < SCROLL_CHECK_DISTANCE) return true;
    if (Math.abs(cross) > Math.abs(main) * CROSS_SCROLL_BIAS) {
      if ([directionOf(crossAxis, 1), directionOf(crossAxis, -1)].some((direction) => canScrollWithFinger(target ?? null, scrollContainer, direction))) return true;
    }
    return canScrollWithFinger(target ?? null, scrollContainer, directionOf(axis, main));
  }
  function resist(value) {
    return Math.sign(value) * resistance(Math.abs(value));
  }
  function shape(offset) {
    const x = state.axis === "x" ? offset.x : 0;
    const y = state.axis === "y" ? offset.y : 0;
    return {
      x: x === 0 || allows(directionOf("x", x)) ? x : resist(x),
      y: y === 0 || allows(directionOf("y", y)) ? y : resist(y)
    };
  }
  const offsetOf = (event) => ({
    x: event.clientX - options.startPoint.x,
    y: event.clientY - options.startPoint.y
  });
  function record(offset) {
    const axis = state.axis;
    if (!axis) return;
    const value = offset[axis];
    if (!state.direction && value !== 0 && allows(directionOf(axis, value))) state.direction = directionOf(axis, value);
    for (const direction of directions) {
      if (axisOf(direction) !== axis) continue;
      state.furthest[direction] = Math.max(state.furthest[direction] ?? 0, getSwipeDisplacement(direction, offset));
    }
  }
  function measuredDirection() {
    if (state.direction) return state.direction;
    return directions.find((direction) => axisOf(direction) === state.axis) ?? null;
  }
  function endDirection(offset) {
    const axis = state.axis;
    if (axis && state.direction) {
      const value = offset[axis];
      if (value !== 0 && allows(directionOf(axis, value))) return directionOf(axis, value);
    }
    return measuredDirection();
  }
  return trackDrag(doc, {
    startPoint: options.startPoint,
    pointerId: options.pointerId,
    threshold: options.threshold,
    capture: options.capture,
    cancelOnEscape: options.cancelOnEscape,
    input: options.input,
    canStart: decide,
    onStart: options.onStart,
    onMove({ offset, velocity, events, event }) {
      for (const each of events) record(offsetOf(each));
      const measured = measuredDirection();
      options.onMove({
        offset: shape(offset),
        direction: state.direction,
        displacement: measured ? getSwipeDisplacement(measured, offset) : 0,
        velocity,
        event
      });
    },
    onEnd({ offset, velocity, started, cancelled, event }) {
      if (started) record(offset);
      const direction = started ? endDirection(offset) : null;
      options.onEnd({
        direction,
        displacement: direction ? getSwipeDisplacement(direction, offset) : 0,
        furthest: direction ? state.furthest[direction] ?? 0 : 0,
        velocity: direction ? getSwipeDisplacement(direction, velocity) : 0,
        offset: shape(offset),
        started,
        cancelled,
        event
      });
    }
  });
}

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.connect.mjs
var defaultTranslations = { closeTriggerLabel: "Dismiss notification" };
var CONTROL_SELECTOR = 'button,a,input,textarea,select,[role="button"]';
function connect(service, normalize) {
  const { state, send, prop, scope, context, computed } = service;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const visible = state.hasTag("visible");
  const paused = state.hasTag("paused");
  const mounted = context.get("mounted");
  const rendered = context.get("rendered");
  const frontmost = computed("frontmost");
  const placement = prop("parent").computed("placement");
  const type = prop("type");
  const stacked = prop("parent").state.matches("stack");
  const title = prop("title");
  const description = prop("description");
  const action = prop("action");
  const [side, align = "center"] = placement.split("-");
  const swiping = state.matches("visible.swiping");
  const swipeDirection = context.get("swipeDirection");
  function getRootState() {
    return {
      visible,
      paused,
      mounted,
      frontmost,
      stacked: !!stacked,
      type,
      placement,
      side,
      align,
      swiping,
      swipeDirection
    };
  }
  return {
    type,
    title,
    description,
    placement,
    visible,
    paused,
    closable: !!prop("closable"),
    pause() {
      prop("parent").prop("store").pause(prop("id"));
    },
    resume() {
      prop("parent").prop("store").resume(prop("id"));
    },
    dismiss() {
      send({
        type: "DISMISS",
        src: "script"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-state": rootState.visible ? "open" : "closed",
        "data-type": rootState.type,
        "data-placement": rootState.placement,
        "data-align": rootState.align,
        "data-side": rootState.side,
        "data-mounted": dataAttr(rootState.mounted),
        "data-paused": dataAttr(rootState.paused),
        "data-first": dataAttr(rootState.frontmost),
        "data-sibling": dataAttr(!rootState.frontmost),
        "data-stack": dataAttr(rootState.stacked),
        "data-overlap": dataAttr(!rootState.stacked),
        "data-swiping": dataAttr(rootState.swiping),
        "data-swipe-direction": rootState.swipeDirection ?? void 0,
        role: "group",
        "aria-describedby": description && rendered.description ? getDescriptionId(scope) : void 0,
        "aria-labelledby": title && rendered.title ? getTitleId(scope) : void 0,
        tabIndex: 0,
        style: getPlacementStyle(service, visible),
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (event.key == "Escape" && prop("closable")) {
            send({
              type: "DISMISS",
              src: "escape-key"
            });
            event.preventDefault();
          }
        },
        onPointerDown(event) {
          if (event.defaultPrevented || event.button !== 0) return;
          if (getEventTarget(event)?.closest(CONTROL_SELECTOR) || isSwipeIgnored(event)) return;
          send({
            type: "SWIPE.START",
            point: {
              x: event.clientX,
              y: event.clientY
            },
            pointerId: event.pointerId
          });
        }
      });
    },
    getContentProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        "data-state": rootState.visible ? "open" : "closed",
        "data-first": dataAttr(rootState.frontmost),
        "data-sibling": dataAttr(!rootState.frontmost),
        "data-stack": dataAttr(rootState.stacked),
        "data-overlap": dataAttr(!rootState.stacked)
      });
    },
    getGhostBeforeProps() {
      return normalize.element({
        "data-ghost": "before",
        style: getGhostBeforeStyle(service, visible)
      });
    },
    getGhostAfterProps() {
      return normalize.element({
        "data-ghost": "after",
        style: getGhostAfterStyle()
      });
    },
    getTitleProps() {
      return normalize.element({
        ...parts.title.attrs(scope.id),
        id: getTitleId(scope)
      });
    },
    getDescriptionProps() {
      return normalize.element({
        ...parts.description.attrs(scope.id),
        id: getDescriptionId(scope)
      });
    },
    getActionTriggerProps() {
      return normalize.button({
        ...parts.actionTrigger.attrs(scope.id),
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          const nativeEvent = getNativeEvent(event);
          action?.onClick?.(nativeEvent);
          if (nativeEvent.defaultPrevented) return;
          send({
            type: "DISMISS",
            src: "action"
          });
        }
      });
    },
    getCloseTriggerProps() {
      return normalize.button({
        ...parts.closeTrigger.attrs(scope.id),
        type: "button",
        "aria-label": translations?.closeTriggerLabel,
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "DISMISS",
            src: "close-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.machine.mjs
var { not, createMachine: createMachine2, choose } = setup();
var machine = createMachine2({
  props({ props }) {
    ensureProps(props, [
      "id",
      "type",
      "parent",
      "removeDelay"
    ], "toast");
    return {
      closable: true,
      ...props,
      duration: getToastDuration(props.duration, props.type)
    };
  },
  initialState({ prop }) {
    if (prop("message") === "DISMISS") return "dismissing";
    return prop("type") === "loading" || prop("duration") === Infinity || prop("paused") ? "visible.paused" : "visible.running";
  },
  context({ prop, bindable }) {
    return {
      remainingTime: bindable(() => ({ defaultValue: getToastDuration(prop("duration"), prop("type")) })),
      createdAt: bindable(() => ({ defaultValue: Date.now() })),
      mounted: bindable(() => ({ defaultValue: false })),
      initialHeight: bindable(() => ({ defaultValue: 0 })),
      rendered: bindable(() => ({ defaultValue: {
        title: true,
        description: true
      } })),
      swipeOffset: bindable(() => ({ defaultValue: {
        x: 0,
        y: 0
      } })),
      swipeDirection: bindable(() => ({ defaultValue: null })),
      layoutAtDismiss: bindable(() => ({ defaultValue: null }))
    };
  },
  refs() {
    return {
      closeTimerStartTime: Date.now(),
      lastCloseStartTimerStartTime: 0,
      swipeStart: null,
      mountFrame: AnimationFrame.create()
    };
  },
  computed: {
    zIndex: ({ prop }) => {
      const toasts = prop("parent").context.get("toasts");
      const index = toasts.findIndex((toast) => toast.id === prop("id"));
      return toasts.length - index;
    },
    height: ({ prop, context }) => {
      const layoutAtDismiss = context.get("layoutAtDismiss");
      if (layoutAtDismiss) return layoutAtDismiss.height;
      return prop("parent").context.get("heights").find((height) => height.id === prop("id"))?.height ?? 0;
    },
    heightIndex: ({ prop }) => {
      return prop("parent").context.get("heights").findIndex((height) => height.id === prop("id"));
    },
    frontmost: ({ prop }) => prop("index") === 0,
    heightBefore: ({ prop }) => {
      const heights = prop("parent").context.get("heights");
      const heightIndex = heights.findIndex((height) => height.id === prop("id"));
      return heights.reduce((prev, curr, reducerIndex) => {
        if (reducerIndex >= heightIndex) return prev;
        return prev + curr.height;
      }, 0);
    },
    offset: ({ prop, context, computed }) => {
      const layoutAtDismiss = context.get("layoutAtDismiss");
      if (layoutAtDismiss) return layoutAtDismiss.offset;
      const heightIndex = computed("heightIndex");
      if (heightIndex === -1) return 0;
      const { gap } = prop("parent").prop("store").attrs;
      return heightIndex * gap + computed("heightBefore");
    },
    shouldPersist: ({ prop }) => prop("type") === "loading" || prop("duration") === Infinity,
    swipeDirections: ({ prop }) => prop("swipeDirections") ?? getDefaultSwipeDirections(prop("parent").computed("placement"), prop("dir"))
  },
  watch({ track, prop, send }) {
    track([() => prop("paused")], () => {
      send({ type: prop("paused") ? "PAUSE" : "RESUME" });
    });
    track([() => prop("type"), () => prop("duration")], () => {
      send({ type: "UPDATE" });
    });
  },
  entry: choose([{
    guard: "isVisible",
    actions: [
      "setMounted",
      "measureHeight",
      "invokeOnVisible"
    ]
  }, { actions: ["setMounted", "invokeOnVisible"] }]),
  exit: ["cancelMountFrame"],
  effects: ["trackContent", "trackStoreDismiss"],
  states: {
    visible: {
      tags: ["visible"],
      initial: "running",
      on: {
        DISMISS: { target: "dismissing" },
        UPDATE: [{
          guard: "shouldPause",
          target: ".paused",
          actions: ["resetCloseTimer"]
        }, {
          target: ".updating",
          actions: ["resetCloseTimer"]
        }]
      },
      states: {
        updating: {
          tags: ["updating"],
          effects: ["waitForNextTick"],
          on: {
            PAUSE: { target: "paused" },
            SHOW: { target: "running" }
          }
        },
        running: {
          effects: ["waitForDuration"],
          on: {
            PAUSE: {
              target: "paused",
              actions: ["syncRemainingTime"]
            },
            "SWIPE.START": {
              guard: "canSwipe",
              target: "swiping",
              actions: ["syncRemainingTime", "setSwipeStart"]
            }
          }
        },
        paused: {
          tags: ["paused"],
          on: {
            RESUME: {
              guard: not("shouldPause"),
              target: "running",
              actions: ["setCloseTimer"]
            },
            "SWIPE.START": {
              guard: "canSwipe",
              target: "swiping",
              actions: ["setSwipeStart"]
            }
          }
        },
        swiping: {
          tags: ["paused"],
          entry: ["pauseGroup"],
          exit: ["resumeGroup"],
          effects: ["trackSwipe"],
          on: {
            "SWIPE.MOVE": { actions: ["setSwipeOffset"] },
            "SWIPE.END": [
              {
                guard: "isSwipeDismiss",
                target: "dismissing",
                actions: ["setSwipeDirection"]
              },
              {
                guard: "shouldPause",
                target: "paused",
                actions: ["resetSwipe"]
              },
              {
                target: "running",
                actions: ["resetSwipe", "setCloseTimer"]
              }
            ],
            "SWIPE.CANCEL": [{
              guard: "shouldPause",
              target: "paused",
              actions: ["resetSwipe"]
            }, {
              target: "running",
              actions: ["resetSwipe", "setCloseTimer"]
            }],
            DISMISS: {
              target: "dismissing",
              actions: ["resetSwipe"]
            },
            UPDATE: { actions: ["resetCloseTimer"] }
          }
        }
      }
    },
    dismissing: {
      entry: [
        "setLayoutAtDismiss",
        "removeHeight",
        "notifyParentOfDismiss",
        "invokeOnDismiss"
      ],
      effects: ["waitForRemoveDelay"],
      on: { REMOVE: {
        target: "unmounted",
        actions: ["notifyParentToRemove"]
      } }
    },
    unmounted: { entry: ["invokeOnUnmount"] }
  },
  implementations: {
    effects: {
      trackStoreDismiss({ prop, send }) {
        return prop("parent").prop("store").subscribe((toast) => {
          if (toast.id !== prop("id") || toast.message !== "DISMISS") return;
          send({
            type: "DISMISS",
            src: "script"
          });
        });
      },
      waitForRemoveDelay({ prop, send }) {
        const timeout = AnimationFrameTimeout.create();
        timeout.start(prop("removeDelay"), () => send({
          type: "REMOVE",
          src: "timer"
        }));
        return timeout.cancel;
      },
      waitForDuration({ send, context, computed }) {
        if (computed("shouldPersist")) return;
        const timeout = AnimationFrameTimeout.create();
        timeout.start(context.get("remainingTime"), () => send({
          type: "DISMISS",
          src: "timeout"
        }));
        return timeout.cancel;
      },
      waitForNextTick({ send }) {
        return raf(() => send({
          type: "SHOW",
          src: "timer"
        }));
      },
      trackContent({ scope, prop, context, state }) {
        return raf(() => {
          const rootEl = getRootEl(scope);
          if (!rootEl) return;
          const syncHeight = () => {
            if (!state.hasTag("visible") || !rootEl.isConnected) return;
            const height = measureLayoutHeight(rootEl);
            setHeight(prop("parent"), {
              id: prop("id"),
              height
            });
          };
          const syncRenderedElements = () => {
            context.set("rendered", {
              title: !!getTitleEl(scope),
              description: !!getDescriptionEl(scope)
            });
          };
          syncRenderedElements();
          const contentEl = getContentEl(scope);
          if (!contentEl) {
            warn("[zag-js/toast] Render the content part (`api.getContentProps()`) so the toast height follows its content.");
            return;
          }
          return observeContent(contentEl, {
            onChange: syncHeight,
            onMutate: syncRenderedElements
          });
        });
      },
      trackSwipe({ scope, refs, send, computed }) {
        const rootEl = getRootEl(scope);
        const start = refs.get("swipeStart");
        if (!rootEl || !start) return;
        const directions = computed("swipeDirections");
        return callAll(trackSwipe(scope.getDoc(), {
          startPoint: start.point,
          pointerId: start.pointerId,
          capture: rootEl,
          threshold: 1,
          directions,
          onMove({ offset, direction }) {
            send({
              type: "SWIPE.MOVE",
              offset,
              direction
            });
          },
          onEnd({ direction, displacement, furthest, velocity, cancelled }) {
            if (cancelled) return send({ type: "SWIPE.CANCEL" });
            send({
              type: "SWIPE.END",
              direction: direction != null && isDismissSwipe({
                displacement,
                furthest,
                velocity,
                pullBack: isTwoWay(directions, direction) ? Infinity : void 0
              }) ? direction : null,
              src: "swipe"
            });
          }
        }), addDomEvent(rootEl, "touchmove", (event) => event.preventDefault(), { passive: false }));
      }
    },
    guards: {
      isVisible: ({ state }) => state.hasTag("visible"),
      shouldPause: ({ computed, prop }) => computed("shouldPersist") || !!prop("paused"),
      canSwipe: ({ prop, computed }) => !!prop("closable") && computed("swipeDirections").length > 0,
      isSwipeDismiss: ({ event }) => event.direction != null
    },
    actions: {
      setSwipeStart({ refs, event }) {
        refs.set("swipeStart", {
          point: event.point,
          pointerId: event.pointerId
        });
      },
      setSwipeOffset({ context, event }) {
        context.set("swipeOffset", event.offset);
        context.set("swipeDirection", event.direction);
      },
      setSwipeDirection({ context, event }) {
        context.set("swipeDirection", event.direction);
      },
      resetSwipe({ context, refs }) {
        context.set("swipeOffset", {
          x: 0,
          y: 0
        });
        context.set("swipeDirection", null);
        refs.set("swipeStart", null);
      },
      pauseGroup({ prop }) {
        prop("parent").send({ type: "TOAST.PAUSE" });
      },
      resumeGroup({ prop }) {
        prop("parent").send({ type: "TOAST.SWIPE_END" });
      },
      setMounted({ context, refs }) {
        refs.get("mountFrame").request(() => {
          context.set("mounted", true);
        });
      },
      cancelMountFrame({ refs }) {
        refs.get("mountFrame").cancel();
      },
      measureHeight({ scope, prop, context }) {
        queueMicrotask(() => {
          const rootEl = getRootEl(scope);
          if (!rootEl) return;
          const height = measureLayoutHeight(rootEl);
          context.set("initialHeight", height);
          const item = {
            id: prop("id"),
            height
          };
          setHeight(prop("parent"), item);
        });
      },
      setLayoutAtDismiss({ context, computed }) {
        context.set("layoutAtDismiss", {
          offset: computed("offset"),
          height: computed("height")
        });
      },
      removeHeight({ prop }) {
        removeHeight(prop("parent"), prop("id"));
      },
      setCloseTimer({ refs }) {
        refs.set("closeTimerStartTime", Date.now());
      },
      resetCloseTimer({ context, refs, prop }) {
        refs.set("closeTimerStartTime", Date.now());
        context.set("remainingTime", getToastDuration(prop("duration"), prop("type")));
      },
      syncRemainingTime({ context, refs }) {
        context.set("remainingTime", (prev) => {
          const closeTimerStartTime = refs.get("closeTimerStartTime");
          const elapsedTime = Date.now() - closeTimerStartTime;
          refs.set("lastCloseStartTimerStartTime", Date.now());
          return prev - elapsedTime;
        });
      },
      notifyParentToRemove({ prop }) {
        prop("parent").send({
          type: "TOAST.REMOVE",
          id: prop("id")
        });
      },
      notifyParentOfDismiss({ prop, scope }) {
        const activeEl = scope.getActiveElement();
        if (!contains(getRootEl(scope), activeEl)) return;
        const focusVisible = !!activeEl?.matches(":focus-visible");
        prop("parent").send({
          type: "TOAST.DISMISS",
          focusVisible
        });
      },
      invokeOnDismiss({ prop, event }) {
        prop("parent").prop("store").dismiss(prop("id"));
        prop("onStatusChange")?.({
          status: "dismissing",
          reason: event.src
        });
      },
      invokeOnUnmount({ prop }) {
        prop("onStatusChange")?.({ status: "unmounted" });
      },
      invokeOnVisible({ prop }) {
        prop("onStatusChange")?.({ status: "visible" });
      }
    }
  }
});
function measureLayoutHeight(el) {
  const prevHeight = el.style.height;
  el.style.height = "auto";
  const height = el.offsetHeight;
  el.style.height = prevHeight;
  return height;
}

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/toast.store.mjs
var withDefaults = (options, defaults) => {
  return {
    ...defaults,
    ...compact(options)
  };
};
var priorities = {
  error: [1, 2],
  warning: [3, 6],
  loading: [4, 5],
  success: [5, 7],
  info: [6, 8]
};
var DEFAULT_TYPE = "info";
var getPriorityForType = (type, hasAction) => {
  const key = type ?? DEFAULT_TYPE;
  const [actionable, nonActionable] = hasProp(priorities, key) ? priorities[key] : priorities[DEFAULT_TYPE];
  return hasAction ? actionable : nonActionable;
};
var sortToastsByPriority = (toastArray) => {
  return toastArray.sort((a, b) => {
    return (a.priority ?? getPriorityForType(a.type, !!a.action)) - (b.priority ?? getPriorityForType(b.type, !!b.action));
  });
};
function createToastStore(props = {}) {
  const attrs = withDefaults(props, {
    placement: "bottom",
    overlap: false,
    max: 24,
    gap: 16,
    offsets: "1rem",
    hotkey: ["altKey", "KeyT"],
    removeDelay: 200,
    pauseOnPageIdle: true
  });
  let subscribers = [];
  let toasts = [];
  let dismissedToasts = /* @__PURE__ */ new Set();
  let toastQueue = [];
  const closingToasts = /* @__PURE__ */ new Set();
  const promiseTokens = /* @__PURE__ */ new Map();
  let paused = false;
  const layoutSubscribers = /* @__PURE__ */ new Set();
  const subscribe = (subscriber) => {
    subscribers.push(subscriber);
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      const index = subscribers.indexOf(subscriber);
      if (index !== -1) subscribers.splice(index, 1);
    };
  };
  const notifications = [];
  let publishing = false;
  const publish = (...data) => {
    notifications.push(...data);
    if (publishing) return data;
    publishing = true;
    try {
      while (notifications.length) {
        const next = notifications.shift();
        subscribers.slice().forEach((subscriber) => subscriber(next));
      }
    } finally {
      publishing = false;
      notifications.length = 0;
    }
    return data;
  };
  const addToast = (data) => {
    if (toasts.length >= attrs.max) {
      toastQueue.push(data);
      return;
    }
    toasts.unshift(data);
    publish(data);
  };
  const processQueue = () => {
    toastQueue = sortToastsByPriority(toastQueue);
    while (toastQueue.length > 0 && toasts.length < attrs.max) {
      const nextToast = toastQueue.shift();
      if (nextToast) {
        const toast = {
          ...nextToast,
          paused: paused || nextToast.paused
        };
        toasts.unshift(toast);
        publish(toast);
      }
    }
  };
  const create = (data) => {
    const id = data.id ?? `toast:${uuid()}`;
    const exists = toasts.find((toast) => toast.id === id) ?? toastQueue.find((toast) => toast.id === id);
    if (closingToasts.has(id)) return id;
    if (hasProp(data, "promise") && data.promise !== exists?.promise) promiseTokens.delete(id);
    dismissedToasts.delete(id);
    if (exists) {
      const next = {
        ...exists,
        ...data,
        id
      };
      if (toasts.some((toast) => toast.id === id)) {
        toasts = toasts.map((toast) => toast.id === id ? next : toast);
        publish(next);
      } else toastQueue = toastQueue.map((toast) => toast.id === id ? next : toast);
    } else {
      const newToast = {
        id,
        duration: attrs.duration,
        removeDelay: attrs.removeDelay,
        swipeDirections: attrs.swipeDirections,
        type: DEFAULT_TYPE,
        ...data,
        gap: attrs.gap,
        paused
      };
      const priority = newToast.priority ?? getPriorityForType(newToast.type, !!newToast.action);
      addToast({
        ...newToast,
        priority
      });
    }
    return id;
  };
  const remove = (id) => {
    const removed = id == null ? [...toasts, ...toastQueue] : [...toasts, ...toastQueue].filter((toast) => toast.id === id);
    const visible = id == null ? toasts : toasts.filter((toast) => toast.id === id);
    removed.forEach((toast) => {
      dismissedToasts.add(toast.id);
      closingToasts.delete(toast.id);
      promiseTokens.delete(toast.id);
    });
    if (id != null) dismissedToasts.add(id);
    toasts = id == null ? [] : toasts.filter((toast) => toast.id !== id);
    toastQueue = id == null ? [] : toastQueue.filter((toast) => toast.id !== id);
    if (id != null && !visible.length) publish({
      id,
      dismiss: true
    });
    publish(...visible.map((toast) => ({
      id: toast.id,
      dismiss: true
    })));
    processQueue();
    return id;
  };
  const error = (data) => {
    return create({
      ...data,
      type: "error"
    });
  };
  const success = (data) => {
    return create({
      ...data,
      type: "success"
    });
  };
  const info = (data) => {
    return create({
      ...data,
      type: "info"
    });
  };
  const warning = (data) => {
    return create({
      ...data,
      type: "warning"
    });
  };
  const loading = (data) => {
    return create({
      ...data,
      type: "loading"
    });
  };
  const getVisibleToasts = () => {
    return toasts.filter((toast) => !dismissedToasts.has(toast.id));
  };
  const getCount = () => {
    return toasts.length;
  };
  const promise = (promise2, options, shared = {}) => {
    if (!options || !options.loading) {
      warn("[zag-js > toast] toaster.promise() requires at least a 'loading' option to be specified");
      return;
    }
    const id = create({
      ...shared,
      ...options.loading,
      promise: promise2,
      type: "loading"
    });
    const token = Symbol();
    if ((toasts.find((toast) => toast.id === id) ?? toastQueue.find((toast) => toast.id === id))?.promise === promise2 && !closingToasts.has(id)) promiseTokens.set(id, token);
    const isCurrent = () => promiseTokens.get(id) === token && !closingToasts.has(id);
    let removable = true;
    let result;
    const prom = runIfFn(promise2).then(async (response) => {
      result = ["resolve", response];
      if (isHttpResponse(response) && !response.ok) {
        removable = false;
        const errorOptions = runIfFn(options.error, `HTTP Error! status: ${response.status}`);
        if (isCurrent()) create({
          ...shared,
          ...errorOptions,
          id,
          type: "error"
        });
      } else if (options.success !== void 0) {
        removable = false;
        const successOptions = runIfFn(options.success, response);
        if (isCurrent()) create({
          ...shared,
          ...successOptions,
          id,
          type: successOptions.type ?? "success"
        });
      }
    }).catch(async (error2) => {
      result = ["reject", error2];
      if (options.error !== void 0) {
        removable = false;
        const errorOptions = runIfFn(options.error, error2);
        if (isCurrent()) create({
          ...shared,
          ...errorOptions,
          id,
          type: "error"
        });
      }
    }).finally(() => {
      if (removable && isCurrent()) remove(id);
      if (promiseTokens.get(id) === token) promiseTokens.delete(id);
      options.finally?.();
    });
    const unwrap = () => new Promise((resolve, reject) => prom.then(() => result[0] === "reject" ? reject(result[1]) : resolve(result[1])).catch(reject));
    return {
      id,
      unwrap
    };
  };
  const update = (id, data) => {
    if (closingToasts.has(id)) return id;
    if (typeof data !== "function") return create({
      ...data,
      id
    });
    const current = toasts.find((toast) => toast.id === id) ?? toastQueue.find((toast) => toast.id === id);
    if (!current) return id;
    const next = {
      ...data({ ...current }),
      id
    };
    if (closingToasts.has(id)) return id;
    if (toasts.some((toast) => toast.id === id)) return create(next);
    if (!toastQueue.some((toast) => toast.id === id)) return id;
    return create(next);
  };
  const changeToasts = (data, id) => {
    const changed = [];
    toasts = toasts.map((toast) => {
      if (id != null && toast.id !== id || closingToasts.has(toast.id)) return toast;
      const next = {
        ...toast,
        ...data
      };
      changed.push(next);
      return next;
    });
    toastQueue = toastQueue.map((toast) => id == null || toast.id === id ? {
      ...toast,
      ...data
    } : toast);
    publish(...changed);
  };
  const pause = (id) => {
    if (id == null) paused = true;
    changeToasts({ paused: true }, id);
  };
  const resume = (id) => {
    if (id == null) paused = false;
    changeToasts({ paused: false }, id);
  };
  const dismiss = (id) => {
    const queued = toastQueue.filter((toast) => id == null || toast.id === id);
    toastQueue = toastQueue.filter((toast) => id != null && toast.id !== id);
    queued.forEach((toast) => {
      dismissedToasts.add(toast.id);
      promiseTokens.delete(toast.id);
    });
    const changed = toasts.filter((toast) => (id == null || toast.id === id) && !closingToasts.has(toast.id));
    changed.forEach((toast) => closingToasts.add(toast.id));
    toasts = toasts.map((toast) => closingToasts.has(toast.id) ? {
      ...toast,
      message: "DISMISS"
    } : toast);
    publish(...changed.map((toast) => ({
      ...toast,
      message: "DISMISS"
    })));
  };
  const isVisible = (id) => {
    return !dismissedToasts.has(id) && !!toasts.find((toast) => toast.id === id);
  };
  const isDismissed = (id) => {
    return dismissedToasts.has(id);
  };
  const subscribeLayout = (subscriber) => {
    layoutSubscribers.add(subscriber);
    return () => {
      layoutSubscribers.delete(subscriber);
    };
  };
  const expand = () => layoutSubscribers.forEach((subscriber) => subscriber(true));
  const collapse = () => layoutSubscribers.forEach((subscriber) => subscriber(false));
  return {
    attrs,
    subscribe,
    create,
    update,
    remove,
    dismiss,
    error,
    success,
    info,
    warning,
    loading,
    getVisibleToasts,
    getCount,
    promise,
    pause,
    resume,
    isVisible,
    isDismissed,
    expand,
    collapse,
    subscribeLayout
  };
}
var isHttpResponse = (data) => {
  return data && typeof data === "object" && "ok" in data && typeof data.ok === "boolean" && "status" in data && typeof data.status === "number";
};

// ../node_modules/.pnpm/@zag-js+toast@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toast/dist/index.mjs
var group = {
  connect: groupConnect,
  machine: groupMachine
};

// components/toast.ts
var toastParts = anatomy.build();
var DEFAULT_TOAST_ITEM_MARKUP = `
  <span data-toast-ghost-before></span>
  <div data-toast-content>
    <div data-toast-progressbar></div>
    <div data-toast-header>
      <div data-toast-loading-spinner style="display: none;"></div>
      <div data-toast-title></div>
      <button type="button" data-toast-close-trigger></button>
    </div>
    <div data-toast-description></div>
    <div data-toast-actions>
      <button type="button" data-toast-action-trigger hidden></button>
    </div>
  </div>
  <span data-toast-ghost-after></span>
`;
function mountToastItemMarkup(el) {
  const host = el.closest('[phx-hook="Toast"]') ?? el.parentElement?.parentElement;
  const template = host?.querySelector("[data-toast-item-template]");
  if (cloneTemplateChildren(template, el)) return;
  const fallback = document.createElement("div");
  fallback.innerHTML = DEFAULT_TOAST_ITEM_MARKUP;
  cloneTemplateChildren(fallback, el);
}
function actionClassTokens(action) {
  if (action == null || typeof action !== "object") return [];
  const cn = action.className;
  if (typeof cn !== "string") return [];
  return cn.trim().split(/\s+/).filter(Boolean);
}
function actionLabelHtml(action) {
  return action != null && typeof action === "object" && action.labelHtml === true;
}
var toastGroups = /* @__PURE__ */ new Map();
var toastStores = /* @__PURE__ */ new Map();
var ToastItem = class extends Component {
  parts;
  latestProps;
  hadAction = false;
  duration;
  showLoading;
  constructor(el, props) {
    super(el, props);
    this.latestProps = props;
    this.duration = props.duration;
    this.showLoading = props.meta?.loading === true;
    this.hadAction = Boolean(props.action?.label);
    this.el.setAttribute(toastParts.root.attr, this.machine.scope.id ?? "");
    mountToastItemMarkup(this.el);
    this.parts = {
      title: this.el.querySelector(partSelector(toastParts.title)),
      description: this.el.querySelector(partSelector(toastParts.description)),
      close: this.el.querySelector(partSelector(toastParts.closeTrigger)),
      action: this.el.querySelector(partSelector(toastParts.actionTrigger)),
      ghostBefore: this.el.querySelector(partSelector(corexPart("toast", "ghost-before"))),
      ghostAfter: this.el.querySelector(partSelector(corexPart("toast", "ghost-after"))),
      progressbar: this.el.querySelector(partSelector(corexPart("toast", "progressbar"))),
      loadingSpinner: this.el.querySelector(partSelector(corexPart("toast", "loading-spinner")))
    };
  }
  updateProps(props) {
    Object.assign(this.latestProps, props);
    return super.updateProps(props);
  }
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("toast", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    this.spreadProps(this.el, this.api.getRootProps());
    this.spreadProps(this.parts.close, this.api.getCloseTriggerProps());
    this.spreadProps(this.parts.ghostBefore, this.api.getGhostBeforeProps());
    this.spreadProps(this.parts.ghostAfter, this.api.getGhostAfterProps());
    const toastGroup = this.el.closest('[phx-hook="Toast"]');
    const loadingIconTemplate = toastGroup?.querySelector(
      "[data-loading-icon-template]"
    );
    const closeIconTemplate = toastGroup?.querySelector(
      "[data-close-icon-template]"
    );
    if (!cloneTemplateChildren(closeIconTemplate, this.parts.close)) {
      if (this.parts.close.childNodes.length === 0 && !this.parts.close.textContent) {
        this.parts.close.textContent = "\xD7";
      }
    }
    if (this.parts.title.textContent !== this.api.title) {
      this.parts.title.textContent = this.api.title ?? "";
    }
    if (this.parts.description.textContent !== this.api.description) {
      this.parts.description.textContent = this.api.description ?? "";
    }
    this.spreadProps(this.parts.title, this.api.getTitleProps());
    this.spreadProps(this.parts.description, this.api.getDescriptionProps());
    const hasAction = Boolean(this.latestProps.action?.label);
    if (this.hadAction && !hasAction) {
      const next = document.createElement("button");
      next.type = "button";
      next.setAttribute(toastParts.actionTrigger.attr, this.machine.scope.id ?? "");
      next.hidden = true;
      this.parts.action.replaceWith(next);
      this.parts.action = next;
    }
    this.hadAction = hasAction;
    if (hasAction) {
      this.parts.action.hidden = false;
      this.spreadProps(this.parts.action, this.api.getActionTriggerProps());
      const label = this.latestProps.action?.label ?? "";
      const labelHtml = actionLabelHtml(this.latestProps.action);
      if (labelHtml) {
        if (this.parts.action.innerHTML !== label) {
          this.parts.action.innerHTML = label;
        }
      } else if (this.parts.action.textContent !== label) {
        this.parts.action.textContent = label;
      }
      const extraClasses = actionClassTokens(this.latestProps.action);
      for (const token of [...this.parts.action.classList]) {
        if (token.startsWith("ui-") || token === "button") {
          this.parts.action.classList.remove(token);
        }
      }
      if (extraClasses.length) this.parts.action.classList.add(...extraClasses);
    } else {
      this.parts.action.hidden = true;
      if (this.parts.action.textContent) {
        this.parts.action.textContent = "";
      }
      if (this.parts.action.innerHTML) {
        this.parts.action.innerHTML = "";
      }
    }
    const duration = this.duration;
    const isInfinity = duration === "Infinity" || duration === Infinity || duration === Number.POSITIVE_INFINITY;
    if (isInfinity) {
      this.parts.progressbar.style.display = "none";
      this.el.setAttribute("data-duration-infinity", "true");
    } else {
      this.parts.progressbar.style.display = "block";
      this.el.removeAttribute("data-duration-infinity");
    }
    if (this.showLoading) {
      this.parts.loadingSpinner.style.display = "flex";
      cloneTemplateChildren(loadingIconTemplate, this.parts.loadingSpinner);
    } else {
      this.parts.loadingSpinner.style.display = "none";
    }
  }
  destroy = () => {
    this.unsubscribe?.();
    this.unsubscribe = void 0;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
    this.el.remove();
  };
};
var ToastGroup = class extends Component {
  toastComponents = /* @__PURE__ */ new Map();
  groupEl;
  store;
  constructor(el, props) {
    super(el, props);
    this.store = props.store;
    this.groupEl = el.querySelector(partSelector(toastParts.group)) ?? (() => {
      const g = document.createElement("div");
      g.setAttribute(toastParts.group.attr, this.machine.scope.id ?? "");
      el.appendChild(g);
      return g;
    })();
  }
  initMachine(props) {
    return new VanillaMachine(group.machine, withSpecIds("toast", props));
  }
  initApi() {
    return this.zagConnect(group.connect);
  }
  render() {
    this.spreadProps(this.groupEl, this.api.getGroupProps());
    const toasts = this.api.getToasts().filter((t) => typeof t.id === "string");
    const nextIds = new Set(toasts.map((t) => t.id));
    toasts.forEach((toastData, index) => {
      let item = this.toastComponents.get(toastData.id);
      if (!item) {
        const el = document.createElement("div");
        el.setAttribute(toastParts.root.attr, "");
        this.groupEl.appendChild(el);
        item = new ToastItem(el, {
          ...toastData,
          parent: this.machine.service,
          index
        });
        item.init();
        this.toastComponents.set(toastData.id, item);
      } else {
        item.duration = toastData.duration;
        item.showLoading = toastData.meta?.loading === true;
        const changed = item.updateProps({
          ...toastData,
          parent: this.machine.service,
          index
        });
        if (!changed) {
          item.api = item.initApi();
          item.render();
        }
      }
    });
    for (const [id, comp] of this.toastComponents) {
      if (!nextIds.has(id)) {
        comp.destroy();
        this.toastComponents.delete(id);
      }
    }
  }
  destroy = () => {
    for (const comp of this.toastComponents.values()) {
      comp.destroy();
    }
    this.toastComponents.clear();
    this.unsubscribe?.();
    this.unsubscribe = void 0;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };
};
function createToastGroup(container, options) {
  const groupId = options?.id ?? container.id;
  if (toastGroups.has(groupId)) {
    disposeToastGroup(groupId);
  }
  const store = options?.store ?? createToastStore({
    placement: options?.placement ?? "bottom-end",
    overlap: options?.overlap,
    max: options?.max,
    gap: options?.gap,
    offsets: options?.offsets ?? "1rem",
    pauseOnPageIdle: options?.pauseOnPageIdle,
    // Match Zag shared toast.css open transitions (400ms height/translate/scale).
    removeDelay: options?.removeDelay ?? 400
  });
  const group2 = new ToastGroup(container, { id: groupId, store, dir: getDir(container) });
  group2.init();
  toastGroups.set(groupId, group2);
  toastStores.set(groupId, store);
  container.dataset.toastGroup = "true";
  container.dataset.toastGroupId = groupId;
  return { group: group2, store };
}
function disposeToastGroup(groupId) {
  const group2 = toastGroups.get(groupId);
  if (!group2) return;
  const container = group2.el;
  group2.destroy();
  toastGroups.delete(groupId);
  toastStores.delete(groupId);
  delete container.dataset.toastGroup;
  delete container.dataset.toastGroupId;
}
function getToastStore(groupId) {
  if (groupId) return toastStores.get(groupId);
  const el = document.querySelector("[data-toast-group]");
  if (!el) return;
  const id = el.dataset.toastGroupId || el.id;
  return id ? toastStores.get(id) : void 0;
}

// hooks/toast.ts
function asRecord(v) {
  return v != null && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function parseServerActionSpec(raw) {
  const o = asRecord(raw);
  const label = o.label;
  if (typeof label !== "string" || label.length === 0) return null;
  const spec = { label };
  const event = o.event;
  if (typeof event === "string" && event.trim()) spec.event = event.trim();
  if (o.value != null && typeof o.value === "object" && !Array.isArray(o.value)) {
    spec.value = o.value;
  }
  const to = o.to;
  if (typeof to === "string" && to.trim()) spec.to = to.trim();
  if (o.mode === "navigate" || o.mode === "patch") spec.mode = o.mode;
  if (o.dismiss === true || o.dismiss === "true") spec.dismiss = true;
  if (!spec.event && !spec.to && !spec.dismiss) return null;
  const className = o.class;
  if (typeof className === "string" && className.trim()) {
    spec.className = className.trim();
  }
  if (o.labelHtml === true) {
    spec.labelHtml = true;
  }
  return spec;
}
var parseActionSpec = parseServerActionSpec;
function buildZagAction(spec, rt, toastId) {
  const action = {
    label: spec.label,
    onClick: () => {
      if (spec.event) rt.pushEvent(spec.event, spec.value ?? {});
      if (spec.dismiss) rt.dismiss(toastId);
      if (spec.to) {
        performRedirect({ destination: spec.to, mode: spec.mode ?? "patch" }, rt.redirectCtx);
      }
    }
  };
  if (spec.className) action.className = spec.className;
  if (spec.labelHtml) action.labelHtml = true;
  return action;
}
var loadingMeta = (loading) => loading === true || loading === "true" ? { meta: { loading: true } } : {};
var ToastGroupHandle = class {
  constructor(el, options) {
    this.el = el;
    this.options = options;
  }
  init() {
    createToastGroup(this.el, this.options);
    this.el.setAttribute("data-ready", "");
    this.createFlashToasts();
  }
  destroy() {
    disposeToastGroup(this.options.id);
  }
  createFlashToasts() {
    const store = getToastStore(this.options.id);
    if (!store) return;
    for (const { type, body, title, duration, fallbackTitle } of readFlashToasts(this.el)) {
      try {
        store.create({
          title: title || fallbackTitle,
          description: body,
          type,
          id: generateId(void 0, "toast"),
          duration: parseToastDuration(duration ?? void 0)
        });
      } catch (error) {
        console.error(`Failed to create flash ${type} toast:`, error);
      }
    }
  }
};
function readFlashToasts(el) {
  const specs = [
    {
      type: "info",
      fallbackTitle: "Success",
      title: el.getAttribute("data-flash-info-title"),
      duration: el.getAttribute("data-flash-info-duration")
    },
    {
      type: "error",
      fallbackTitle: "Error",
      title: el.getAttribute("data-flash-error-title"),
      duration: el.getAttribute("data-flash-error-duration")
    }
  ];
  return specs.flatMap((spec) => {
    const body = el.getAttribute(`data-flash-${spec.type}`);
    return body ? [{ ...spec, body }] : [];
  });
}
function parseToastDuration(duration) {
  if (duration === "Infinity" || duration === Infinity) return Infinity;
  if (typeof duration === "string") return parseInt(duration, 10) || void 0;
  return duration;
}
function buildRuntime(self, groupId) {
  return {
    pushEvent: (event, payload) => {
      self.pushEvent(event, payload ?? {});
    },
    dismiss: (id) => {
      getToastStore(groupId)?.dismiss(id);
    },
    redirectCtx: { liveSocket: self.liveSocket }
  };
}
var ToastHook = zagHook({
  key: "toastGroup",
  scope: "toast",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    if (!el.id) {
      el.id = generateId(el, "toast");
    }
    hook.groupId = el.id;
    const parseOffsets = (offsetsString) => {
      if (!offsetsString) return void 0;
      try {
        return offsetsString.includes("{") ? JSON.parse(offsetsString) : offsetsString;
      } catch {
        return offsetsString;
      }
    };
    const parseDuration = parseToastDuration;
    const parsePriority = (raw) => {
      if (raw === void 0 || raw === null) return void 0;
      const n = typeof raw === "string" ? parseInt(raw, 10) : raw;
      if (!Number.isFinite(n) || n < 1 || n > 8) return void 0;
      return n;
    };
    const placement = getString(el, "placement", [
      "top-start",
      "top",
      "top-end",
      "bottom-start",
      "bottom",
      "bottom-end"
    ]) ?? "bottom-end";
    const group2 = new ToastGroupHandle(el, {
      id: hook.groupId,
      placement,
      overlap: getBoolean(el, "overlap"),
      max: getNumber(el, "max"),
      gap: getNumber(el, "gap"),
      offsets: parseOffsets(getString(el, "offset")),
      pauseOnPageIdle: getBoolean(el, "pauseOnPageIdle")
    });
    const rt = buildRuntime(hook, hook.groupId);
    const buildCreateOptions = (payload, trusted) => {
      const spec = trusted ? parseServerActionSpec(payload.action) : null;
      const id = payload.id || generateId(void 0, "toast");
      const base = {
        title: payload.title ?? "",
        description: payload.description,
        type: payload.type || "info",
        id,
        duration: parseDuration(payload.duration),
        ...loadingMeta(payload.loading)
      };
      if (spec) {
        base.action = buildZagAction(spec, rt, id);
      }
      const pr = parsePriority(payload.priority);
      if (pr !== void 0) base.priority = pr;
      return base;
    };
    const buildUpdatePatch = (payload, trusted) => {
      const patch = {};
      if (payload.title !== void 0) patch.title = payload.title;
      if (payload.description !== void 0) patch.description = payload.description;
      if (payload.type !== void 0) patch.type = payload.type;
      if (payload.duration !== void 0) patch.duration = parseDuration(payload.duration);
      if (payload.loading === true || payload.loading === "true") {
        patch.meta = { loading: true };
      } else if (payload.loading === false || payload.loading === "false") {
        patch.meta = { loading: false };
      }
      const spec = trusted ? parseServerActionSpec(payload.action) : null;
      if (spec) {
        patch.action = buildZagAction(spec, rt, payload.id);
      } else if (payload.action === null) {
        patch.action = void 0;
      }
      const pr = parsePriority(payload.priority);
      if (pr !== void 0) patch.priority = pr;
      return patch;
    };
    const matchesGroup = (payload) => typeof payload.group_id === "string" && payload.group_id === hook.groupId;
    const handleDismissPayload = (payload) => {
      if (!matchesGroup(payload)) return;
      const st = getToastStore(payload.group_id);
      if (!st) return;
      try {
        st.dismiss(payload.id);
      } catch (error) {
        console.error("Failed to dismiss toast:", error);
      }
    };
    const handleRemovePayload = (payload) => {
      if (!matchesGroup(payload)) return;
      const st = getToastStore(payload.group_id);
      if (!st) return;
      try {
        st.remove(payload.id);
      } catch (error) {
        console.error("Failed to remove toast:", error);
      }
    };
    const createToast = (payload, trusted) => {
      if (!matchesGroup(payload)) return;
      const st = getToastStore(payload.group_id);
      if (!st) return;
      try {
        st.create(buildCreateOptions(payload, trusted));
      } catch (error) {
        console.error("Failed to create toast:", error);
      }
    };
    const updateToast = (payload, trusted) => {
      if (!matchesGroup(payload) || !payload.id) return;
      const st = getToastStore(payload.group_id);
      if (!st) return;
      try {
        st.update(payload.id, buildUpdatePatch(payload, trusted));
      } catch (error) {
        console.error("Failed to update toast:", error);
      }
    };
    server.add("corex:toast:create", (payload) => createToast(payload, true));
    server.add("corex:toast:update", (payload) => updateToast(payload, true));
    server.add("corex:toast:dismiss", handleDismissPayload);
    server.add("corex:toast:remove", handleRemovePayload);
    dom.add(
      "corex:toast:create",
      (event) => createToast(event.detail, false)
    );
    dom.add(
      "corex:toast:update",
      (event) => updateToast(event.detail, false)
    );
    dom.add(
      "corex:toast:dismiss",
      (event) => handleDismissPayload(event.detail)
    );
    dom.add(
      "corex:toast:remove",
      (event) => handleRemovePayload(event.detail)
    );
    return group2;
  }
});
export {
  ToastHook as Toast,
  parseActionSpec,
  parseServerActionSpec
};
