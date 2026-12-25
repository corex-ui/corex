import "./chunks/chunk-EC2CDZ7M.mjs";
import "./chunks/chunk-CGXNHQNC.mjs";
import {
  readStringControlledZagProps,
  readStringControlledZagUpdate
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  getFocusables
} from "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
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
  VanillaMachine,
  addDomEvent,
  callAll,
  canPushEvent,
  contains,
  createAnatomy,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  escapeSelectorValue,
  getDir,
  getEventKey,
  getEventTarget,
  getRelativeDirection,
  getString,
  isAnchorElement,
  isComposingEvent,
  isDownloadingEvent,
  isEqual,
  isModifierKey,
  isOpeningInNewTab,
  isSafari,
  next,
  prev,
  setup,
  toPx,
  whenNode
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+tabs@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tabs/dist/tabs.anatomy.mjs
var anatomy = createAnatomy("tabs").parts("root", "list", "trigger", "content", "indicator");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+tabs@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tabs/dist/tabs.dom.mjs
var getContentId = (ctx, value) => ctx.ids?.content?.(value) ?? `${ctx.id}:content:${value}`;
var getTriggerId = (ctx, value) => ctx.ids?.trigger?.(value) ?? `${ctx.id}:trigger:${value}`;
var getListEl = (ctx) => ctx.query(ctx.selector(parts.list));
var getContentEl = (ctx, value) => ctx.getById(getContentId(ctx, value));
var getTriggerEl = (ctx, value) => value != null ? ctx.query(`${ctx.selector(parts.trigger)}[data-value="${escapeSelectorValue(value)}"]`) : null;
var getIndicatorEl = (ctx) => ctx.query(ctx.selector(parts.indicator));
var getElements = (ctx) => {
  return ctx.queryAll(`${ctx.selector(parts.trigger)}:not([disabled])`);
};
var getFirstTriggerEl = (ctx) => getElements(ctx)[0];
var getLastTriggerEl = (ctx) => {
  const els = getElements(ctx);
  return els[els.length - 1];
};
var getNextTriggerEl = (ctx, opts) => {
  const els = getElements(ctx);
  const id = getTriggerId(ctx, opts.value);
  return next(els, els.findIndex((el) => el.id === id), { loop: opts.loopFocus });
};
var getPrevTriggerEl = (ctx, opts) => {
  const els = getElements(ctx);
  const id = getTriggerId(ctx, opts.value);
  return prev(els, els.findIndex((el) => el.id === id), { loop: opts.loopFocus });
};
var getSiblingTriggerEl = (ctx, value, step, loopFocus) => {
  if (value == null) return step > 0 ? getFirstTriggerEl(ctx) : getLastTriggerEl(ctx);
  return step > 0 ? getNextTriggerEl(ctx, {
    value,
    loopFocus
  }) : getPrevTriggerEl(ctx, {
    value,
    loopFocus
  });
};
var getTriggerRect = (ctx, triggerEl) => {
  const container = getIndicatorEl(ctx)?.offsetParent ?? triggerEl.offsetParent;
  let x = 0;
  let y = 0;
  let node = triggerEl;
  while (node && node !== container) {
    x += node.offsetLeft;
    y += node.offsetTop;
    const parent = node.offsetParent;
    for (let el = node.parentElement; el && el !== parent; el = el.parentElement) {
      x -= el.scrollLeft;
      y -= el.scrollTop;
    }
    if (parent && parent !== container) {
      x += parent.clientLeft - parent.scrollLeft;
      y += parent.clientTop - parent.scrollTop;
    }
    node = parent;
  }
  return {
    x,
    y,
    width: triggerEl.offsetWidth,
    height: triggerEl.offsetHeight
  };
};
var getActivationDirection = (ctx, prevValue, value, orientation) => {
  if (prevValue === value) return "none";
  return getRelativeDirection(getTriggerEl(ctx, prevValue), getTriggerEl(ctx, value), { orientation });
};

// ../node_modules/.pnpm/@zag-js+tabs@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tabs/dist/tabs.connect.mjs
function connect(service, normalize) {
  const { state, send, context, prop, scope, computed } = service;
  const translations = prop("translations");
  const focused = state.matches("focused");
  const isVertical = prop("orientation") === "vertical";
  const isHorizontal = prop("orientation") === "horizontal";
  const virtualFocus = prop("virtualFocus");
  const tabStopValue = context.get("tabStopValue") ?? context.get("value");
  const activationDirection = computed("activationDirection");
  const indicatorRect = context.get("indicatorRect");
  const indicatorPending = context.get("ssr") || indicatorRect != null && isRectEmpty(indicatorRect);
  function moveFocus(to) {
    send({
      type: "FOCUS.MOVE",
      to,
      src: "keyboard"
    });
  }
  function getRootState() {
    return {
      focused,
      orientation: prop("orientation"),
      activationDirection
    };
  }
  function getTriggerState(props) {
    return {
      selected: context.get("value") === props.value,
      focused: context.get("focusedValue") === props.value,
      disabled: !!props.disabled
    };
  }
  function getContentState(props) {
    return {
      ...getRootState(),
      selected: context.get("value") === props.value
    };
  }
  function getIndicatorState() {
    const rect = context.get("indicatorRect");
    return {
      ...getRootState(),
      visible: !isRectEmpty(rect),
      instant: context.get("indicatorInstant"),
      previewing: computed("indicatorValue") !== context.get("value")
    };
  }
  return {
    value: context.get("value"),
    focusedValue: context.get("focusedValue"),
    activationDirection,
    setValue(value, reason = "script") {
      send({
        type: "VALUE.SET",
        value,
        src: reason
      });
    },
    clearValue() {
      send({
        type: "VALUE.SET",
        value: null,
        src: "script"
      });
    },
    setIndicatorRect(value) {
      send({
        type: "INDICATOR.SET",
        value
      });
    },
    syncTabIndex() {
      send({ type: "CONTENT.SYNC" });
    },
    selectNext(fromValue) {
      send({
        type: "VALUE.STEP",
        step: 1,
        from: fromValue,
        src: "script"
      });
    },
    selectPrevious(fromValue) {
      send({
        type: "VALUE.STEP",
        step: -1,
        from: fromValue,
        src: "script"
      });
    },
    focus() {
      const value = context.get("value");
      if (!value) return;
      getTriggerEl(scope, value)?.focus();
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        "data-orientation": rootState.orientation,
        "data-focus": dataAttr(rootState.focused),
        "data-activation-direction": rootState.activationDirection,
        dir: prop("dir")
      });
    },
    getListProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.list.attrs(scope.id),
        role: "tablist",
        dir: prop("dir"),
        "data-focus": dataAttr(rootState.focused),
        "aria-orientation": rootState.orientation,
        "data-orientation": rootState.orientation,
        "data-activation-direction": rootState.activationDirection,
        "aria-label": translations?.listLabel,
        onPointerLeave() {
          if (context.get("previewValue") == null) return;
          send({ type: "LIST.POINTER_LEAVE" });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          if (isModifierKey(event) || event.shiftKey) return;
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          const exec = {
            ArrowDown() {
              if (isHorizontal) return;
              moveFocus("next");
            },
            ArrowUp() {
              if (isHorizontal) return;
              moveFocus("prev");
            },
            ArrowLeft() {
              if (isVertical) return;
              moveFocus("prev");
            },
            ArrowRight() {
              if (isVertical) return;
              moveFocus("next");
            },
            Home() {
              moveFocus("first");
            },
            End() {
              moveFocus("last");
            }
          }[getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          })];
          if (exec) {
            event.preventDefault();
            exec(event);
            return;
          }
        }
      });
    },
    getTriggerState,
    getTriggerProps(props) {
      const { value, disabled } = props;
      const triggerState = getTriggerState(props);
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        role: "tab",
        type: "button",
        disabled,
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-disabled": dataAttr(disabled),
        "aria-disabled": disabled,
        "data-value": value,
        "aria-selected": triggerState.selected,
        "data-selected": dataAttr(triggerState.selected),
        "data-focus": dataAttr(triggerState.focused),
        "aria-controls": triggerState.selected ? getContentId(scope, value) : void 0,
        "data-indicator-pending": dataAttr(indicatorPending),
        "data-activation-direction": activationDirection,
        id: getTriggerId(scope, value),
        tabIndex: !virtualFocus && tabStopValue === value ? 0 : -1,
        onPointerMove(event) {
          if (disabled || !prop("previewOnHover")) return;
          if (context.get("previewValue") === value) return;
          send({
            type: "TRIGGER.POINTER_MOVE",
            value,
            pointerType: event.pointerType
          });
        },
        onFocus() {
          send({
            type: "TRIGGER.FOCUS",
            value
          });
        },
        onBlur(event) {
          if (contains(getListEl(scope), event.relatedTarget)) return;
          send({ type: "TRIGGER.BLUR" });
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (isDownloadingEvent(event)) return;
          if (isOpeningInNewTab(event)) return;
          if (event.shiftKey && isAnchorElement(event.currentTarget)) return;
          if (disabled) return;
          if (isSafari()) event.currentTarget.focus();
          const node = event.currentTarget;
          if (prop("navigate") != null && isAnchorElement(node)) event.preventDefault();
          send({
            type: "TRIGGER.CLICK",
            value,
            src: "trigger-click"
          });
        }
      });
    },
    getContentState,
    getContentProps(props) {
      const { value } = props;
      const contentState = getContentState(props);
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        id: getContentId(scope, value),
        "data-value": value,
        tabIndex: virtualFocus ? -1 : contentState.selected && context.get("hasFocusableContent") ? void 0 : 0,
        "aria-labelledby": getTriggerId(scope, value),
        role: "tabpanel",
        "data-selected": dataAttr(contentState.selected),
        "data-orientation": contentState.orientation,
        "data-activation-direction": contentState.activationDirection,
        hidden: !contentState.selected
      });
    },
    getIndicatorState,
    getIndicatorProps() {
      const indicatorState = getIndicatorState();
      const rect = context.get("indicatorRect");
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        "data-orientation": indicatorState.orientation,
        "data-instant": dataAttr(indicatorState.instant),
        "data-hover": dataAttr(indicatorState.previewing),
        "data-activation-direction": indicatorState.activationDirection,
        hidden: !indicatorState.visible,
        style: {
          "--left": toPx(rect?.x),
          "--top": toPx(rect?.y),
          "--width": toPx(rect?.width),
          "--height": toPx(rect?.height),
          position: "absolute",
          [isHorizontal ? "left" : "top"]: isHorizontal ? "var(--left)" : "var(--top)"
        }
      });
    }
  };
}
var isRectEmpty = (rect) => rect == null || rect.width === 0 && rect.height === 0 && rect.x === 0 && rect.y === 0;

// ../node_modules/.pnpm/@zag-js+tabs@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tabs/dist/tabs.machine.mjs
var triggerObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true,
  attributeFilter: ["disabled"]
});
var { createMachine } = setup();
var machine = createMachine({
  props({ props }) {
    return {
      dir: "ltr",
      orientation: "horizontal",
      activationMode: "automatic",
      loopFocus: true,
      defaultValue: null,
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, scope, getEvent }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value, prevValue) {
          const activationDirection = getActivationDirection(scope, prevValue ?? null, value, prop("orientation"));
          const reason = getEvent().src;
          prop("onValueChange")?.({
            value,
            activationDirection,
            reason
          });
        }
      })),
      focusedValue: bindable(() => ({
        defaultValue: prop("value") || prop("defaultValue"),
        sync: true,
        onChange(value) {
          prop("onFocusChange")?.({ focusedValue: value });
        }
      })),
      ssr: bindable(() => ({ defaultValue: true })),
      previewValue: bindable(() => ({ defaultValue: null })),
      indicatorRect: bindable(() => ({ defaultValue: null })),
      indicatorInstant: bindable(() => ({ defaultValue: false })),
      tabStopValue: bindable(() => ({ defaultValue: null })),
      hasFocusableContent: bindable(() => ({ defaultValue: false })),
      activationDirection: bindable(() => ({ defaultValue: "none" }))
    };
  },
  refs({ prop }) {
    return {
      previousValue: prop("value") ?? prop("defaultValue") ?? null,
      indicatorCleanup: null,
      indicatorFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create(),
      selectFrame: AnimationFrame.create(),
      tabIndexFrame: AnimationFrame.create(),
      directionFrame: AnimationFrame.create()
    };
  },
  computed: {
    activationDirection({ context, refs, scope, prop }) {
      const value = context.get("value");
      const previousValue = refs.get("previousValue");
      if (value === previousValue) return context.get("activationDirection");
      return getActivationDirection(scope, previousValue, value, prop("orientation"));
    },
    indicatorValue({ context, prop }) {
      const previewValue = context.get("previewValue");
      return prop("previewOnHover") && previewValue != null ? previewValue : context.get("value");
    }
  },
  watch({ context, prop, track, action, computed }) {
    track([() => context.get("value")], () => {
      action([
        "setActivationDirection",
        "syncTabIndex",
        "syncTabStopValue"
      ]);
    });
    track([() => computed("indicatorValue")], () => {
      action(["syncIndicatorRect"]);
    });
    track([() => prop("previewOnHover")], () => {
      action(["clearPreviewValue"]);
    });
    track([() => prop("dir"), () => prop("orientation")], () => {
      action(["snapIndicator", "syncIndicatorRect"]);
    });
  },
  on: {
    "TRIGGER.FOCUS": {
      target: "focused",
      actions: ["setFocusedValue"]
    },
    "TRIGGER.CLICK": {
      target: "focused",
      actions: [
        "setFocusedValue",
        "toggleValue",
        "requestNavigation"
      ]
    },
    "TRIGGERS.CHANGE": { actions: ["syncTabStopValue", "syncIndicatorRect"] },
    "VALUE.SET": { actions: ["setValue"] },
    "VALUE.STEP": [{
      guard: "isVirtualFocus",
      target: "focused",
      actions: ["stepValue"]
    }, { actions: ["stepValue"] }],
    "TRIGGER.POINTER_MOVE": { actions: ["setPreviewValue"] },
    "LIST.POINTER_LEAVE": { actions: ["clearPreviewValue"] },
    "INDICATOR.SET": { actions: ["setIndicatorRect"] },
    "INDICATOR.RESIZE": [{
      guard: "isIndicatorTransitioning",
      actions: ["setResizedIndicatorRect"]
    }, { actions: ["snapIndicator", "setResizedIndicatorRect"] }],
    "CONTENT.SYNC": { actions: ["syncTabIndex"] }
  },
  effects: ["trackTriggers"],
  entry: [
    "syncIndicatorRect",
    "syncTabIndex",
    "syncTabStopValue",
    "syncSsr"
  ],
  exit: ["cleanupObserver", "cancelFrames"],
  states: {
    idle: {},
    focused: {
      exit: ["cancelFocusFrame"],
      on: {
        "FOCUS.MOVE": [{
          guard: "selectOnFocus",
          actions: ["moveFocus", "selectFocusedTab"]
        }, { actions: ["moveFocus"] }],
        "TRIGGER.BLUR": {
          target: "idle",
          actions: ["clearFocusedValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      selectOnFocus: ({ prop }) => prop("activationMode") === "automatic",
      isIndicatorTransitioning: ({ event }) => !!event.transitioning,
      isVirtualFocus: ({ prop }) => !!prop("virtualFocus")
    },
    actions: {
      selectFocusedTab({ context, prop, event, scope, refs, send }) {
        refs.get("selectFrame").request(() => {
          const value = context.get("focusedValue");
          if (!value || context.get("value") === value) return;
          if (event.src === "keyboard") {
            const triggerEl = getTriggerEl(scope, value);
            if (isAnchorElement(triggerEl) && prop("navigate") !== null) {
              triggerEl.click();
              return;
            }
          }
          send({
            type: "VALUE.SET",
            value,
            src: "keyboard"
          });
        });
      },
      setFocusedValue({ context, event, flush }) {
        if (event.value == null) return;
        flush(() => {
          context.set("focusedValue", event.value);
        });
      },
      clearFocusedValue({ context }) {
        context.set("focusedValue", null);
      },
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      toggleValue({ context, event, prop }) {
        const deselect = prop("deselectable") && context.get("value") === event.value;
        context.set("value", deselect ? null : event.value);
      },
      syncTabStopValue({ context, scope }) {
        const selectedEl = getTriggerEl(scope, context.get("value"));
        const reachable = selectedEl != null && !selectedEl.hasAttribute("disabled");
        context.set("tabStopValue", reachable ? null : getFirstTriggerEl(scope)?.dataset.value ?? null);
      },
      moveFocus(params) {
        const { context, prop, scope, event } = params;
        const focusedValue = context.get("focusedValue");
        focusTrigger(params, () => {
          if (event.to === "first") return getFirstTriggerEl(scope);
          if (event.to === "last") return getLastTriggerEl(scope);
          if (!focusedValue) return null;
          return getSiblingTriggerEl(scope, focusedValue, event.to === "next" ? 1 : -1, prop("loopFocus"));
        });
      },
      stepValue({ context, prop, scope, event }) {
        const value = getSiblingTriggerEl(scope, event.from ?? context.get("value"), event.step, prop("loopFocus"))?.dataset.value;
        if (value == null) return;
        context.set("value", value);
        if (prop("virtualFocus")) context.set("focusedValue", value);
      },
      setActivationDirection({ refs, computed, context, scope, prop }) {
        const previousValue = refs.get("previousValue");
        const value = context.get("value");
        context.set("activationDirection", computed("activationDirection"));
        refs.set("previousValue", value);
        if (value == null || getTriggerEl(scope, value)) return;
        refs.get("directionFrame").request(() => {
          context.set("activationDirection", getActivationDirection(scope, previousValue, value, prop("orientation")));
        });
      },
      syncTabIndex({ context, scope, refs }) {
        refs.get("tabIndexFrame").request(() => {
          const contentEl = getContentEl(scope, context.get("value") ?? "");
          context.set("hasFocusableContent", contentEl != null && getFocusables(contentEl).length > 0);
        });
      },
      cancelFocusFrame({ refs }) {
        refs.get("focusFrame").cancel();
      },
      cancelFrames({ context, refs }) {
        refs.get("focusFrame").cancel();
        refs.get("indicatorFrame").cancel();
        context.set("indicatorInstant", false);
        refs.get("selectFrame").cancel();
        refs.get("tabIndexFrame").cancel();
        refs.get("directionFrame").cancel();
      },
      cleanupObserver({ refs }) {
        const cleanup = refs.get("indicatorCleanup");
        if (cleanup) cleanup();
      },
      setPreviewValue({ context, event, prop }) {
        if (!prop("previewOnHover") || event.pointerType === "touch") return;
        context.set("previewValue", event.value);
      },
      clearPreviewValue({ context }) {
        context.set("previewValue", null);
      },
      setIndicatorRect({ context, event, scope, computed }) {
        if (!getIndicatorEl(scope)) return;
        const triggerEl = getTriggerEl(scope, event.value ?? computed("indicatorValue"));
        if (!triggerEl) return;
        context.set("indicatorRect", getTriggerRect(scope, triggerEl));
      },
      syncSsr({ context }) {
        context.set("ssr", false);
      },
      snapIndicator({ context, refs }) {
        snapIndicator({
          context,
          refs
        });
      },
      setResizedIndicatorRect({ context, event }) {
        context.set("indicatorRect", event.rect);
      },
      syncIndicatorRect({ context, refs, scope, send, computed }) {
        const cleanup = refs.get("indicatorCleanup");
        if (cleanup) cleanup();
        const indicatorEl = getIndicatorEl(scope);
        if (!indicatorEl) return;
        const getRect = () => {
          const triggerEl = getTriggerEl(scope, computed("indicatorValue"));
          return triggerEl ? getTriggerRect(scope, triggerEl) : null;
        };
        const rect = getRect();
        if (computed("indicatorValue") == null) context.set("indicatorRect", null);
        if (rect) {
          if (isRectEmpty2(context.get("indicatorRect"))) snapIndicator({
            context,
            refs
          });
          context.set("indicatorRect", (prev2) => isEqual(prev2, rect) ? prev2 : rect);
        }
        const onResize = () => {
          const rect2 = getRect();
          if (!rect2 || isEqual(context.get("indicatorRect"), rect2)) return;
          send({
            type: "INDICATOR.RESIZE",
            rect: rect2,
            transitioning: indicatorEl.getAnimations?.().length > 0
          });
        };
        const triggerEls = getElements(scope);
        const listEl = getListEl(scope);
        const indicatorCleanup = callAll(...triggerEls.map((el) => resizeObserverBorderBox.observe(el, onResize)), ...listEl ? [resizeObserverBorderBox.observe(listEl, onResize), addDomEvent(listEl, "scroll", onResize, { passive: true })] : []);
        refs.set("indicatorCleanup", indicatorCleanup);
      },
      requestNavigation({ event, prop, scope }) {
        const navigate = prop("navigate");
        if (!navigate || event.value == null) return;
        const node = getTriggerEl(scope, event.value);
        if (!isAnchorElement(node)) return;
        navigate({
          value: event.value,
          node,
          href: node.href
        });
      }
    },
    effects: { trackTriggers({ scope, send }) {
      return whenNode(() => getListEl(scope), (el) => triggerObserver.observe(el, () => send({ type: "TRIGGERS.CHANGE" })));
    } }
  }
});
function focusTrigger(params, getTriggerEl2) {
  const { context, prop, refs } = params;
  refs.get("focusFrame").request(() => {
    const triggerEl = getTriggerEl2();
    if (!prop("virtualFocus")) {
      triggerEl?.focus();
      return;
    }
    if (triggerEl?.dataset.value != null) context.set("focusedValue", triggerEl.dataset.value);
  });
}
function snapIndicator({ context, refs }) {
  const frame = refs.get("indicatorFrame");
  context.set("indicatorInstant", true);
  frame.request(() => frame.request(() => context.set("indicatorInstant", false)));
}
var isRectEmpty2 = (rect) => rect == null || rect.width === 0 && rect.height === 0;

// components/tabs.ts
function tabsDomIds(rootId) {
  return {
    root: `tabs-${rootId}-root`,
    list: `tabs-${rootId}-list`,
    indicator: `tabs-${rootId}-indicator`,
    content: (value) => `tabs-${rootId}-content-${value}`,
    trigger: (value) => `tabs-${rootId}-trigger-${value}`
  };
}
var parts2 = anatomy.build();
var Tabs = class extends Component {
  withDomIds(props) {
    const id = props.id ?? this.el.id;
    return { ...props, id, ids: tabsDomIds(id) };
  }
  initMachine(props) {
    return new VanillaMachine(machine, this.withDomIds(props));
  }
  updateProps(props) {
    return super.updateProps(this.withDomIds(props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    const listEl = this.queryPart(parts2.list, { root: rootEl, direct: true });
    if (!listEl) return;
    this.spreadProps(listEl, this.api.getListProps());
    const triggers = listEl.querySelectorAll(":scope > [data-tabs-trigger]");
    triggers.forEach((triggerEl) => {
      const value = triggerEl.dataset.value;
      const disabled = triggerEl.dataset.disabled === "";
      if (!value) return;
      this.spreadProps(triggerEl, this.api.getTriggerProps({ value, disabled }));
    });
    const contents = rootEl.querySelectorAll(":scope > [data-tabs-content]");
    contents.forEach((contentEl) => {
      const value = contentEl.dataset.value;
      if (!value) return;
      this.spreadProps(contentEl, this.api.getContentProps({ value }));
    });
  }
};

// hooks/tabs.ts
function tabsValueChangePayload(el, details) {
  return { id: el.id, value: details.value ?? null };
}
function tabsFocusChangePayload(el, details) {
  return { id: el.id, value: details.focusedValue ?? null };
}
function readTabsLayoutProps(el) {
  return {
    orientation: getString(el, "orientation"),
    dir: getDir(el)
  };
}
var TabsHook = createZagLiveHook({
  key: "tabs",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const tabs = new Tabs(el, {
      id: el.id,
      ...readStringControlledZagProps(el, "value", "defaultValue"),
      ...readTabsLayoutProps(el),
      onValueChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: tabsValueChangePayload(el, details),
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      },
      onFocusChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: tabsFocusChangePayload(el, details),
          serverEventName: getString(el, "onFocusChange"),
          clientEventName: getString(el, "onFocusChangeClient")
        });
      }
    });
    dom.add("corex:tabs:set-value", (event) => {
      tabs.api.setValue(event.detail.value);
    });
    server.add("tabs_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      tabs.api.setValue(payload.value);
    });
    server.add("tabs_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("tabs_value_response", {
        id: el.id,
        value: tabs.api.value
      });
    });
    server.add("tabs_focused_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("tabs_focused_value_response", {
        id: el.id,
        value: tabs.api.focusedValue
      });
    });
    return tabs;
  },
  update(hook, tabs) {
    tabs.updateProps({
      id: hook.el.id,
      ...readStringControlledZagUpdate(hook.el, "value", "defaultValue", hook.beforeAttrs),
      ...readTabsLayoutProps(hook.el)
    });
  }
});
export {
  TabsHook as Tabs,
  readTabsLayoutProps,
  tabsFocusChangePayload,
  tabsValueChangePayload
};
