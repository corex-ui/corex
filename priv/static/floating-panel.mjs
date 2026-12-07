import {
  applyMove,
  applyResize,
  centerInRect,
  clampPoint,
  clampSize,
  constrainRect,
  createRect,
  getDirectionDelta,
  getElementRect,
  getWindowRect,
  isPointEqual,
  isSizeEqual,
  subtractPoints
} from "./chunks/chunk-F3XRXUJH.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-G5VWPLJK.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addDomEvent,
  canPushEvent,
  clampValue,
  createAnatomy,
  createGuards,
  createMachine,
  createStore,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getDir,
  getEventKey,
  getEventStep,
  getEventTarget,
  getOverflowAncestors,
  getString,
  isHTMLElement,
  isLeftClick,
  match,
  mergeWithDefault,
  pick,
  raf,
  resizeObserverBorderBox,
  toPx,
  trackPointerMove
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/floating-panel.anatomy.mjs
var anatomy = createAnatomy("floating-panel").parts("trigger", "positioner", "content", "header", "body", "title", "resizeTrigger", "dragTrigger", "stageTrigger", "closeTrigger", "control");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/floating-panel.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getTitleId = (ctx) => ctx.ids?.title ?? `${ctx.id}:title`;
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getHeaderEl = (ctx) => ctx.query(ctx.selector(parts.header));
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

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/get-resize-placement-style.mjs
function getResizePlacementStyle(placement) {
  switch (placement) {
    case "n":
      return {
        cursor: "n-resize",
        width: "100%",
        top: 0,
        left: "50%",
        translate: "-50%"
      };
    case "e":
      return {
        cursor: "e-resize",
        height: "100%",
        right: 0,
        top: "50%",
        translate: "0 -50%"
      };
    case "s":
      return {
        cursor: "s-resize",
        width: "100%",
        bottom: 0,
        left: "50%",
        translate: "-50%"
      };
    case "w":
      return {
        cursor: "w-resize",
        height: "100%",
        left: 0,
        top: "50%",
        translate: "0 -50%"
      };
    case "se":
      return {
        cursor: "se-resize",
        bottom: 0,
        right: 0
      };
    case "sw":
      return {
        cursor: "sw-resize",
        bottom: 0,
        left: 0
      };
    case "ne":
      return {
        cursor: "ne-resize",
        top: 0,
        right: 0
      };
    case "nw":
      return {
        cursor: "nw-resize",
        top: 0,
        left: 0
      };
    default:
      throw new Error(`Invalid placement: ${placement}`);
  }
}

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/floating-panel.connect.mjs
var defaultTranslations = {
  minimize: "Minimize window",
  maximize: "Maximize window",
  restore: "Restore window"
};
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
        position: position2
      });
    },
    setSize(size2) {
      send({
        type: "SET_SIZE",
        size: size2
      });
    },
    minimize() {
      send({ type: "MINIMIZE" });
    },
    maximize() {
      send({ type: "MAXIMIZE" });
    },
    restore() {
      send({ type: "RESTORE" });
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
            send({ type: "ESCAPE" });
            return;
          }
          if (event.currentTarget !== getEventTarget(event)) return;
          const step = getEventStep(event) * prop("gridSize");
          const handler = {
            ArrowLeft() {
              send({
                type: "MOVE",
                direction: "left",
                step
              });
            },
            ArrowRight() {
              send({
                type: "MOVE",
                direction: "right",
                step
              });
            },
            ArrowUp() {
              send({
                type: "MOVE",
                direction: "up",
                step
              });
            },
            ArrowDown() {
              send({
                type: "MOVE",
                direction: "down",
                step
              });
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (handler) {
            event.preventDefault();
            handler(event);
          }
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
          send({ type: type.toUpperCase() });
        }
      });
    },
    getResizeTriggerState,
    getResizeTriggerProps(props) {
      const resizeTriggerState = getResizeTriggerState(props);
      return normalize.element({
        ...parts.resizeTrigger.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(resizeTriggerState.disabled),
        "data-placement": resizeTriggerState.placement,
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
            }
          });
        },
        onPointerUp(event) {
          if (!canResize) return;
          const node = event.currentTarget;
          if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
        },
        style: {
          position: "absolute",
          touchAction: "none",
          ...getResizePlacementStyle(props.placement)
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
          event.currentTarget.setPointerCapture(event.pointerId);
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
        onPointerUp(event) {
          if (!canDrag) return;
          const node = event.currentTarget;
          if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
        },
        onDoubleClick(event) {
          if (event.defaultPrevented) return;
          if (!prop("resizable")) return;
          send({ type: isStaged ? "RESTORE" : "MAXIMIZE" });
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

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/floating-panel.store.mjs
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

// ../node_modules/.pnpm/@zag-js+floating-panel@2.0.0-next.4/node_modules/@zag-js/floating-panel/dist/floating-panel.machine.mjs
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
  context({ prop, bindable }) {
    return {
      size: bindable(() => ({
        defaultValue: prop("defaultSize") ?? FALLBACK_SIZE,
        value: prop("size"),
        isEqual: isSizeEqual,
        hash(v) {
          return `W:${v.width} H:${v.height}`;
        },
        onChange(value) {
          prop("onSizeChange")?.({ size: value });
        }
      })),
      position: bindable(() => ({
        defaultValue: prop("defaultPosition") ?? FALLBACK_POSITION,
        value: prop("position"),
        isEqual: isPointEqual,
        hash(v) {
          return `X:${v.x} Y:${v.y}`;
        },
        onChange(value) {
          prop("onPositionChange")?.({ position: value });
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
      lastEventPosition: bindable(() => ({ defaultValue: null })),
      prevPosition: bindable(() => ({ defaultValue: null })),
      prevSize: bindable(() => ({ defaultValue: null })),
      isTopmost: bindable(() => ({ defaultValue: void 0 })),
      stackIndex: bindable(() => ({ defaultValue: -1 }))
    };
  },
  refs() {
    return {
      offsetOriginFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create()
    };
  },
  computed: {
    isMaximized: ({ context }) => context.get("stage") === "maximized",
    isMinimized: ({ context }) => context.get("stage") === "minimized",
    isStaged: ({ context }) => context.get("stage") !== "default",
    hasSpecifiedPosition: ({ prop }) => prop("defaultPosition") != null || prop("position") != null,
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
            "setAnchorPosition",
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
            "setAnchorPosition",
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
              actions: ["setPrevPosition"]
            },
            RESIZE_START: {
              guard: not("isMinimized"),
              target: "resizing",
              actions: ["setPrevSize"]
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
            MOVE: { actions: ["setPositionFromKeyboard"] }
          }
        },
        dragging: {
          effects: ["trackPointerMove"],
          on: {
            DRAG: { actions: ["setPositionFromDrag"] },
            DRAG_END: {
              target: "idle",
              actions: ["invokeOnDragEnd", "clearPrevPosition"]
            },
            ESCAPE: {
              target: "idle",
              actions: ["restorePosition", "clearPrevPosition"]
            }
          }
        },
        resizing: {
          effects: ["trackPointerMove"],
          on: {
            DRAG: { actions: ["setSizeFromDrag"] },
            DRAG_END: {
              target: "idle",
              actions: ["invokeOnResizeEnd", "clearPrevSize"]
            },
            ESCAPE: {
              target: "idle",
              actions: ["restoreSize", "clearPrevSize"]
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
      trackPointerMove({ scope, send, event: evt, prop }) {
        const doc = scope.getDoc();
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        return trackPointerMove(doc, {
          onPointerMove({ point, event }) {
            const { altKey, shiftKey } = event;
            send({
              type: "DRAG",
              position: {
                x: clampValue(point.x, boundaryRect.x, boundaryRect.x + boundaryRect.width),
                y: clampValue(point.y, boundaryRect.y, boundaryRect.y + boundaryRect.height)
              },
              placement: evt.placement,
              altKey,
              shiftKey
            });
          },
          onPointerUp() {
            send({ type: "DRAG_END" });
          }
        });
      },
      trackBoundaryRect({ context, scope, prop, computed }) {
        const win = scope.getWin();
        const readRect = () => getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        let prevRect = readRect();
        const syncPosition = (rect) => {
          const dx = rect.x - prevRect.x;
          const dy = rect.y - prevRect.y;
          if (dx === 0 && dy === 0) return;
          const position = context.get("position");
          context.set("position", {
            x: position.x + dx,
            y: position.y + dy
          });
        };
        const syncSize = (rect) => {
          if (rect.width === prevRect.width && rect.height === prevRect.height) return;
          const panelRect = {
            ...context.get("position"),
            ...context.get("size")
          };
          const nextRect = computed("isMaximized") ? rect : constrainRect(panelRect, rect);
          context.set("size", pick(nextRect, ["width", "height"]));
          context.set("position", pick(nextRect, ["x", "y"]));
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
        } else cleanups.push(addDomEvent(win, "resize", sync));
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
      setPosition({ context, event, prop, scope }) {
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, prop("allowOverflow"));
        const position = clampPoint(event.position, context.get("size"), boundaryRect);
        context.set("position", position);
      },
      setSize({ context, event, scope, prop }) {
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        let nextSize = event.size;
        nextSize = clampSize(nextSize, prop("minSize"), prop("maxSize"));
        nextSize = clampSize(nextSize, prop("minSize"), boundaryRect);
        const nextPosition = clampPoint(context.get("position"), nextSize, boundaryRect);
        context.set("size", nextSize);
        context.set("position", nextPosition);
      },
      setAnchorPosition({ context, computed, prop, scope }) {
        if (computed("hasSpecifiedPosition")) return;
        const hasPrevRect = context.get("prevPosition") || context.get("prevSize");
        if (prop("persistRect") && hasPrevRect) return;
        const triggerRect = getTriggerEl(scope);
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        let anchorPosition = prop("getAnchorPosition")?.({
          triggerRect: triggerRect ? DOMRect.fromRect(getElementRect(triggerRect)) : null,
          boundaryRect: DOMRect.fromRect(boundaryRect)
        });
        if (!anchorPosition) anchorPosition = centerInRect(context.get("size"), boundaryRect);
        if (!anchorPosition) return;
        context.set("position", anchorPosition);
      },
      setPrevPosition({ context, event }) {
        context.set("prevPosition", { ...context.get("position") });
        context.set("lastEventPosition", event.position);
      },
      clearPrevPosition({ context, prop }) {
        if (!prop("persistRect")) context.set("prevPosition", null);
        context.set("lastEventPosition", null);
      },
      restorePosition({ context }) {
        const prevPosition = context.get("prevPosition");
        if (prevPosition) context.set("position", prevPosition);
      },
      setPositionFromDrag({ context, event, prop, scope }) {
        const prevPosition = context.get("prevPosition");
        if (!prevPosition) return;
        const delta = subtractPoints(event.position, context.get("lastEventPosition"));
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, prop("allowOverflow"));
        const size = context.get("size");
        const result = applyMove({
          ...prevPosition,
          ...size
        }, delta, {
          boundary: boundaryRect,
          gridSize: prop("gridSize")
        });
        context.set("position", pick(result, ["x", "y"]));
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
      setPrevSize({ context, event }) {
        context.set("prevSize", { ...context.get("size") });
        context.set("prevPosition", { ...context.get("position") });
        context.set("lastEventPosition", event.position);
      },
      clearPrevSize({ context }) {
        context.set("prevSize", null);
        context.set("prevPosition", null);
        context.set("lastEventPosition", null);
      },
      restoreSize({ context }) {
        const prevSize = context.get("prevSize");
        if (prevSize) context.set("size", prevSize);
        const prevPosition = context.get("prevPosition");
        if (prevPosition) context.set("position", prevPosition);
      },
      setSizeFromDrag({ context, event, scope, prop }) {
        const prevSize = context.get("prevSize");
        const prevPosition = context.get("prevPosition");
        const lastEventPosition = context.get("lastEventPosition");
        if (!prevSize || !prevPosition || !lastEventPosition) return;
        const delta = subtractPoints(event.position, lastEventPosition);
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        const aspectRatio = !!prop("lockAspectRatio") || event.shiftKey ? prevSize.width / prevSize.height : void 0;
        const result = applyResize({
          ...prevPosition,
          ...prevSize
        }, delta, event.placement, {
          boundary: boundaryRect,
          minSize: prop("minSize"),
          maxSize: prop("maxSize"),
          aspectRatio,
          origin: event.altKey ? "center" : "extent"
        });
        context.set("size", pick(result, ["width", "height"]));
        context.set("position", pick(result, ["x", "y"]));
      },
      setSizeStyle({ scope, context }) {
        queueMicrotask(() => {
          const el = getPositionerEl(scope);
          const size = context.get("size");
          el?.style.setProperty("--width", `${size.width}px`);
          el?.style.setProperty("--height", `${size.height}px`);
        });
      },
      setMaximized({ context, prop, scope }) {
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
        context.set("position", nextPosition);
        context.set("size", nextSize);
      },
      setMinimized({ context, scope }) {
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
        const size = {
          ...currentSize,
          height: headerEl?.offsetHeight
        };
        context.set("size", size);
      },
      setRestored({ context, prop, scope }) {
        const boundaryRect = getBoundaryRect(scope, prop("getBoundaryEl")?.(), false);
        context.set("stage", "default");
        let restoredSize = context.get("size");
        const prevSize = context.get("prevSize");
        if (prevSize) {
          restoredSize = clampSize(prevSize, prop("minSize"), prop("maxSize"));
          restoredSize = clampSize(restoredSize, prop("minSize"), boundaryRect);
        }
        let restoredPosition = context.get("position");
        const prevPosition = context.get("prevPosition");
        if (prevPosition) restoredPosition = clampPoint(prevPosition, restoredSize, boundaryRect);
        context.set("size", restoredSize);
        context.set("position", restoredPosition);
        context.set("prevSize", null);
        context.set("prevPosition", null);
      },
      setPositionFromKeyboard({ context, event, prop, scope }) {
        const size = context.get("size");
        const position = context.get("position");
        const boundaryEl = prop("getBoundaryEl")?.();
        const boundaryRect = getBoundaryRect(scope, boundaryEl, false);
        const delta = getDirectionDelta(event.direction, event.step);
        const result = applyMove({
          ...position,
          ...size
        }, delta, { boundary: boundaryRect });
        context.set("position", pick(result, ["x", "y"]));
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
        prop("onPositionChangeEnd")?.({ position: context.get("position") });
      },
      invokeOnResizeEnd({ context, prop }) {
        prop("onSizeChangeEnd")?.({ size: context.get("size") });
      },
      setFinalFocus({ scope, prop, refs }) {
        if (prop("restoreFocus") === false) return;
        refs.get("focusFrame").request(() => {
          (prop("finalFocusEl")?.() ?? getTriggerEl(scope))?.focus({ preventScroll: true });
        });
      },
      setInitialFocus({ scope, prop, refs }) {
        refs.get("focusFrame").request(() => {
          const initialEl = prop("initialFocusEl")?.();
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
  if (event.type === "ESCAPE") return "escape-key";
  return event.src;
}

// components/floating-panel.ts
var parts2 = anatomy.build();
var FloatingPanel = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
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
      if (resizeEl)
        this.spreadProps(resizeEl, this.api.getResizeTriggerProps({ placement: axis }));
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
var FloatingPanelHook = createZagLiveHook({
  key: "floatingPanel",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const size = parseSize(el.dataset.size);
    const defaultSize = parseSize(el.dataset.defaultSize);
    const anchorProps = buildAnchorProps(el);
    const zag = new FloatingPanel(el, {
      id: el.id,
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
    server.add("floating_panel_set_open", (payload) => {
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
