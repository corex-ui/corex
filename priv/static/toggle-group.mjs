import "./chunks/chunk-EC2CDZ7M.mjs";
import "./chunks/chunk-CGXNHQNC.mjs";
import {
  readStringListControlledZagUpdate
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  scrollToNearest
} from "./chunks/chunk-HPKGPDNM.mjs";
import "./chunks/chunk-LGQNYI4H.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import {
  getFocusTarget
} from "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import "./chunks/chunk-PQOQYG4U.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addOrRemove,
  canPushEvent,
  contains,
  createAnatomy,
  createGuards,
  createMachine,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getDir,
  getEventKey,
  getEventTarget,
  getString,
  getStringList,
  isArray,
  isEqual,
  isSafari,
  next,
  partSelector,
  prev
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+toggle-group@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle-group/dist/toggle-group.anatomy.mjs
var anatomy = createAnatomy("toggle-group").parts("root", "item");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+toggle-group@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle-group/dist/toggle-group.dom.mjs
var getItemId = (ctx, value) => ctx.ids?.item?.(value) ?? `${ctx.id}:${value}`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getElements = (ctx) => {
  return ctx.queryAll(`${ctx.selector(parts.item)}:not([data-disabled])`);
};
var getFirstEl = (ctx) => getElements(ctx)[0];
var getLastEl = (ctx) => {
  const els = getElements(ctx);
  return els[els.length - 1];
};
var getEntryEl = (ctx) => {
  const els = getElements(ctx);
  return els.find((el) => el.hasAttribute("data-pressed")) ?? els[0];
};
var hasFocusableItem = (ctx) => getElements(ctx).some((el) => el.tabIndex === 0);
var getNextEl = (ctx, id, loopFocus) => {
  const els = getElements(ctx);
  return next(els, els.findIndex((el) => el.id === id), { loop: loopFocus });
};
var getPrevEl = (ctx, id, loopFocus) => {
  const els = getElements(ctx);
  return prev(els, els.findIndex((el) => el.id === id), { loop: loopFocus });
};
var focusItem = (ctx, el) => {
  if (!el) return;
  el.focus({ preventScroll: true });
  scrollToNearest(el, { rootEl: getRootEl(ctx) });
};

// ../node_modules/.pnpm/@zag-js+toggle-group@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle-group/dist/toggle-group.connect.mjs
function connect(service, normalize) {
  const { context, send, prop, scope } = service;
  const value = context.get("value");
  const disabled = !!prop("disabled");
  const multiple = !!prop("multiple");
  const rovingFocus = prop("rovingFocus");
  const isHorizontal = prop("orientation") === "horizontal";
  const isWithinToolbar = context.get("isWithinToolbar");
  function getRootState() {
    return {
      disabled,
      multiple,
      orientation: prop("orientation")
    };
  }
  function getItemState(props) {
    return {
      id: getItemId(scope, props.value),
      disabled: Boolean(props.disabled || disabled),
      pressed: !!value.includes(props.value),
      focused: context.get("focusedValue") === props.value
    };
  }
  return {
    value,
    setValue(value2) {
      send({
        type: "VALUE.SET",
        value: value2
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        role: "group",
        tabIndex: isWithinToolbar || disabled || !rovingFocus ? void 0 : context.get("hasInteracted") ? -1 : 0,
        "data-disabled": dataAttr(rootState.disabled),
        "data-multiple": dataAttr(rootState.multiple),
        "data-orientation": rootState.orientation,
        style: { outline: "none" },
        onMouseDown(event) {
          if (disabled) return;
          const root = event.currentTarget;
          const target = getEventTarget(event);
          if (contains(root, target) && getFocusTarget(root, target) === root) {
            event.preventDefault();
            return;
          }
          send({ type: "ROOT.MOUSE_DOWN" });
        },
        onFocus(event) {
          if (disabled) return;
          if (event.currentTarget !== getEventTarget(event)) return;
          if (context.get("isClickFocus")) return;
          send({ type: "ROOT.FOCUS" });
        },
        onBlur(event) {
          const target = event.relatedTarget;
          if (contains(event.currentTarget, target)) return;
          if (disabled) return;
          const toolbar = isWithinToolbar ? event.currentTarget.closest("[role=toolbar]") : null;
          send({
            type: "ROOT.BLUR",
            withinToolbar: contains(toolbar, target)
          });
        }
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      const rovingTabIndex = itemState.focused ? 0 : -1;
      return normalize.button({
        ...parts.item.attrs(scope.id),
        id: itemState.id,
        "data-value": props.value,
        type: "button",
        disabled: itemState.disabled,
        tabIndex: rovingFocus ? rovingTabIndex : void 0,
        "aria-pressed": itemState.pressed,
        "data-pressed": dataAttr(itemState.pressed),
        "data-disabled": dataAttr(itemState.disabled),
        "data-orientation": prop("orientation"),
        dir: prop("dir"),
        onFocus() {
          if (itemState.disabled) return;
          send({
            type: "TOGGLE.FOCUS",
            value: props.value
          });
        },
        onClick(event) {
          if (itemState.disabled) return;
          send({
            type: "TOGGLE.CLICK",
            value: props.value
          });
          if (isSafari()) event.currentTarget.focus({ preventScroll: true });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          if (itemState.disabled) return;
          const key = getEventKey(event, {
            dir: prop("dir"),
            orientation: prop("orientation")
          });
          if (!rovingFocus) return;
          const currentLoopFocus = prop("loopFocus") && !isWithinToolbar;
          const hasNext = () => getNextEl(scope, itemState.id, currentLoopFocus)?.id !== itemState.id;
          const hasPrev = () => getPrevEl(scope, itemState.id, currentLoopFocus)?.id !== itemState.id;
          let handled = false;
          if (isHorizontal && key === "ArrowLeft" && hasPrev()) {
            send({ type: "TOGGLE.FOCUS_PREV" });
            handled = true;
          } else if (isHorizontal && key === "ArrowRight" && hasNext()) {
            send({ type: "TOGGLE.FOCUS_NEXT" });
            handled = true;
          } else if (!isHorizontal && key === "ArrowUp" && hasPrev()) {
            send({ type: "TOGGLE.FOCUS_PREV" });
            handled = true;
          } else if (!isHorizontal && key === "ArrowDown" && hasNext()) {
            send({ type: "TOGGLE.FOCUS_NEXT" });
            handled = true;
          } else if (key === "Home" && !isWithinToolbar) {
            send({ type: "TOGGLE.FOCUS_FIRST" });
            handled = true;
          } else if (key === "End" && !isWithinToolbar) {
            send({ type: "TOGGLE.FOCUS_LAST" });
            handled = true;
          }
          if (handled) {
            event.preventDefault();
            event.stopPropagation();
          }
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+toggle-group@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle-group/dist/toggle-group.machine.mjs
var { not } = createGuards();
var itemObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true,
  attributeFilter: ["disabled", "data-disabled"]
});
var machine = createMachine({
  props({ props }) {
    return {
      defaultValue: [],
      orientation: "horizontal",
      rovingFocus: true,
      loopFocus: true,
      deselectable: true,
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  effects: ["trackItemMutations"],
  context({ prop, bindable }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          prop("onValueChange")?.({ value });
        }
      })),
      focusedValue: bindable(() => ({ defaultValue: null })),
      hasInteracted: bindable(() => ({ defaultValue: false })),
      isClickFocus: bindable(() => ({ defaultValue: false })),
      isWithinToolbar: bindable(() => ({ defaultValue: false }))
    };
  },
  computed: { currentLoopFocus: ({ context, prop }) => prop("loopFocus") && !context.get("isWithinToolbar") },
  refs() {
    return { focusFrame: AnimationFrame.create() };
  },
  entry: ["checkIfWithinToolbar"],
  exit: ["cancelFocusFrame"],
  on: {
    "VALUE.SET": { actions: ["setValue"] },
    "TOGGLE.CLICK": { actions: ["setValue"] },
    "ROOT.MOUSE_DOWN": { actions: ["setClickFocus"] },
    "ROOT.BLUR": { actions: ["clearClickFocus"] },
    "ITEMS.CHANGE": { actions: ["syncHasInteracted"] }
  },
  states: {
    idle: { on: {
      "ROOT.FOCUS": {
        target: "focused",
        guard: not("isClickFocus"),
        actions: [
          "focusEntryToggle",
          "setHasInteracted",
          "clearClickFocus"
        ]
      },
      "TOGGLE.FOCUS": {
        target: "focused",
        actions: ["setFocusedValue", "setHasInteracted"]
      }
    } },
    focused: {
      exit: ["cancelFocusFrame"],
      on: {
        "ROOT.BLUR": [{
          guard: "isFocusWithinToolbar",
          actions: [
            "clearClickFocus",
            "cancelFocusFrame",
            "clearFocusedValue"
          ]
        }, { actions: ["clearClickFocus", "cancelFocusFrame"] }],
        "ROOT.FOCUS": {
          guard: not("isClickFocus"),
          actions: ["focusEntryToggle", "clearClickFocus"]
        },
        "TOGGLE.FOCUS": { actions: ["setFocusedValue"] },
        "TOGGLE.FOCUS_NEXT": { actions: ["focusNextToggle"] },
        "TOGGLE.FOCUS_PREV": { actions: ["focusPrevToggle"] },
        "TOGGLE.FOCUS_FIRST": { actions: ["focusFirstToggle"] },
        "TOGGLE.FOCUS_LAST": { actions: ["focusLastToggle"] }
      }
    }
  },
  implementations: {
    guards: {
      isClickFocus: ({ context }) => context.get("isClickFocus"),
      isFocusWithinToolbar: ({ event }) => !!event.withinToolbar
    },
    actions: {
      setClickFocus({ context }) {
        context.set("isClickFocus", true);
      },
      clearClickFocus({ context }) {
        context.set("isClickFocus", false);
      },
      setHasInteracted({ context }) {
        context.set("hasInteracted", true);
      },
      syncHasInteracted({ context, scope }) {
        if (!context.get("hasInteracted")) return;
        if (hasFocusableItem(scope)) return;
        context.set("hasInteracted", false);
        context.set("focusedValue", null);
      },
      checkIfWithinToolbar({ context, scope }) {
        const closestToolbar = getRootEl(scope)?.closest("[role=toolbar]");
        context.set("isWithinToolbar", !!closestToolbar);
      },
      setFocusedValue({ context, event }) {
        context.set("focusedValue", event.value);
      },
      clearFocusedValue({ context }) {
        context.set("focusedValue", null);
      },
      setValue({ context, event, prop }) {
        ensureProps(event, ["value"]);
        let next2 = context.get("value");
        if (isArray(event.value)) next2 = event.value;
        else if (prop("multiple")) {
          next2 = addOrRemove(next2, event.value);
          if (!next2.length && !prop("deselectable")) return;
        } else next2 = isEqual(next2, [event.value]) && prop("deselectable") ? [] : [event.value];
        context.set("value", next2);
      },
      focusNextToggle({ context, scope, computed, refs }) {
        refs.get("focusFrame").request(() => {
          const focusedValue = context.get("focusedValue");
          if (!focusedValue) return;
          const id = getItemId(scope, focusedValue);
          focusItem(scope, getNextEl(scope, id, computed("currentLoopFocus")));
        });
      },
      focusPrevToggle({ context, scope, computed, refs }) {
        refs.get("focusFrame").request(() => {
          const focusedValue = context.get("focusedValue");
          if (!focusedValue) return;
          const id = getItemId(scope, focusedValue);
          focusItem(scope, getPrevEl(scope, id, computed("currentLoopFocus")));
        });
      },
      focusEntryToggle({ scope, refs }) {
        refs.get("focusFrame").request(() => {
          focusItem(scope, getEntryEl(scope));
        });
      },
      focusFirstToggle({ scope, refs }) {
        refs.get("focusFrame").request(() => {
          focusItem(scope, getFirstEl(scope));
        });
      },
      focusLastToggle({ scope, refs }) {
        refs.get("focusFrame").request(() => {
          focusItem(scope, getLastEl(scope));
        });
      },
      cancelFocusFrame({ refs }) {
        refs.get("focusFrame").cancel();
      }
    },
    effects: { trackItemMutations({ scope, send }) {
      const root = getRootEl(scope);
      if (!root) return;
      return itemObserver.observe(root, () => send({ type: "ITEMS.CHANGE" }));
    } }
  }
});

// components/toggle-group.ts
var parts2 = anatomy.build();
var ToggleGroup = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    const items = this.el.querySelectorAll(partSelector(parts2.item));
    for (const itemEl of items) {
      const value = getString(itemEl, "value");
      if (!value) continue;
      const disabled = getBoolean(itemEl, "disabled");
      this.spreadProps(itemEl, this.api.getItemProps({ value, disabled }));
      itemEl.setAttribute(
        "data-state",
        this.api.getItemState({ value, disabled }).pressed ? "on" : "off"
      );
    }
  }
};

// hooks/toggle-group.ts
function valueChangePayload(el, details) {
  return {
    id: el.id,
    value: details.value
  };
}
function readToggleGroupPayloadValue(payload) {
  if (!payload || typeof payload !== "object") return void 0;
  const o = payload;
  const v = o.value ?? o["value"];
  if (Array.isArray(v) && v.every((x) => typeof x === "string")) return v;
  return void 0;
}
var ToggleGroupHook = createZagLiveHook({
  key: "toggleGroup",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const props = {
      id: el.id,
      ...getBoolean(el, "controlled") ? { value: getStringList(el, "value") } : { defaultValue: getStringList(el, "defaultValue") },
      deselectable: getBoolean(el, "deselectable"),
      loopFocus: getBoolean(el, "loopFocus"),
      rovingFocus: getBoolean(el, "rovingFocus"),
      disabled: getBoolean(el, "disabled"),
      multiple: getBoolean(el, "multiple"),
      orientation: getString(el, "orientation"),
      dir: getDir(el),
      onValueChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: valueChangePayload(el, details),
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      }
    };
    const toggleGroup = new ToggleGroup(el, props);
    dom.add("corex:toggle-group:set-value", (event) => {
      const { value } = event.detail;
      toggleGroup.api.setValue(value);
    });
    server.add("toggle_group_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const value = readToggleGroupPayloadValue(payload);
      if (value) toggleGroup.api.setValue(value);
    });
    server.add("toggle-group:value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("toggle-group:value_response", {
        id: el.id,
        value: toggleGroup.api.value
      });
    });
    return toggleGroup;
  },
  update(hook, toggleGroup) {
    toggleGroup.updateProps({
      ...readStringListControlledZagUpdate(hook.el, "value", "defaultValue", hook.beforeAttrs),
      deselectable: getBoolean(hook.el, "deselectable"),
      loopFocus: getBoolean(hook.el, "loopFocus"),
      rovingFocus: getBoolean(hook.el, "rovingFocus"),
      disabled: getBoolean(hook.el, "disabled"),
      multiple: getBoolean(hook.el, "multiple"),
      orientation: getString(hook.el, "orientation"),
      dir: getDir(hook.el)
    });
  }
});
export {
  ToggleGroupHook as ToggleGroup,
  readToggleGroupPayloadValue,
  valueChangePayload
};
