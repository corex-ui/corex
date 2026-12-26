import {
  diffStringValues
} from "./chunks/chunk-JDGMEOQK.mjs";
import {
  closestPartValue,
  isJsAnimation,
  prepareJsHeightInitialState,
  runHeightOpenTransition,
  stripHiddenFromProps
} from "./chunks/chunk-3TTWBTSH.mjs";
import {
  parseDatasetValueList,
  readControlledOrDefaultStringList,
  readStringListControlledZagProps,
  readStringListControlledZagUpdate
} from "./chunks/chunk-PDUCMOD3.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  createValueEmitter,
  emitResponse,
  idMatches,
  notifyChange,
  parseRespondTo,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  Timeout,
  VanillaMachine,
  addDomEvent,
  canPushEvent,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  escapeSelectorValue,
  getBoolean,
  getDir,
  getEventTarget,
  getString,
  isSafari,
  partSelector,
  queryAll,
  raf
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+accordion@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/accordion/dist/accordion.anatomy.mjs
var anatomy = createAnatomy("accordion").parts("root", "item", "itemHeader", "itemTrigger", "itemContent", "itemIndicator");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+accordion@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/accordion/dist/accordion.dom.mjs
var getItemId = (ctx, value) => ctx.ids?.item?.(value) ?? `${ctx.id}:item:${value}`;
var getItemContentId = (ctx, value) => ctx.ids?.itemContent?.(value) ?? `${ctx.id}:content:${value}`;
var getItemTriggerId = (ctx, value) => ctx.ids?.itemTrigger?.(value) ?? `${ctx.id}:trigger:${value}`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getItemContentEls = (ctx) => {
  const ownerId = escapeSelectorValue(ctx.id);
  return queryAll(getRootEl(ctx), `[${parts.itemContent.attr}="${ownerId}"]`);
};
var syncHiddenUntilFound = (ctx) => {
  getItemContentEls(ctx).forEach((contentEl) => {
    if (contentEl.hidden) contentEl.setAttribute("hidden", "until-found");
  });
};
var restoreHiddenUntilFound = (ctx, expanded) => {
  getItemContentEls(ctx).forEach((contentEl) => {
    const value = contentEl.dataset.value;
    if (contentEl.hidden || value != null && expanded.includes(value)) return;
    contentEl.setAttribute("hidden", "until-found");
  });
};

// ../node_modules/.pnpm/@zag-js+accordion@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/accordion/dist/accordion.connect.mjs
function connect(service, normalize) {
  const { send, context, prop, scope } = service;
  const focusedValue = context.get("focusedValue");
  const value = context.get("value");
  const multiple = prop("multiple");
  function setValue(value2, reason = "script") {
    let nextValue = value2;
    if (!multiple && nextValue.length > 1) nextValue = [nextValue[0]];
    send({
      type: "VALUE.SET",
      value: nextValue,
      src: reason
    });
  }
  function getItemState(props) {
    return {
      expanded: value.includes(props.value),
      focused: focusedValue === props.value,
      disabled: Boolean(props.disabled || prop("disabled"))
    };
  }
  return {
    focusedValue,
    value,
    setValue,
    getItemState,
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-orientation": prop("orientation")
      });
    },
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        id: getItemId(scope, props.value),
        "data-state": itemState.expanded ? "open" : "closed",
        "data-focus": dataAttr(itemState.focused),
        "data-disabled": dataAttr(itemState.disabled),
        "data-orientation": prop("orientation")
      });
    },
    getItemContentProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemContent.attrs(scope.id),
        dir: prop("dir"),
        role: "region",
        id: getItemContentId(scope, props.value),
        "aria-labelledby": getItemTriggerId(scope, props.value),
        "data-value": props.value,
        hidden: itemState.expanded ? false : prop("hiddenUntilFound") ? "until-found" : true,
        "data-state": itemState.expanded ? "open" : "closed",
        "data-disabled": dataAttr(itemState.disabled),
        "data-focus": dataAttr(itemState.focused),
        "data-orientation": prop("orientation")
      });
    },
    getItemIndicatorProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemIndicator.attrs(scope.id),
        dir: prop("dir"),
        "aria-hidden": true,
        "data-state": itemState.expanded ? "open" : "closed",
        "data-disabled": dataAttr(itemState.disabled),
        "data-focus": dataAttr(itemState.focused),
        "data-orientation": prop("orientation")
      });
    },
    getItemHeaderProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemHeader.attrs(scope.id),
        dir: prop("dir"),
        "data-state": itemState.expanded ? "open" : "closed",
        "data-focus": dataAttr(itemState.focused),
        "data-disabled": dataAttr(itemState.disabled),
        "data-orientation": prop("orientation")
      });
    },
    getItemTriggerProps(props) {
      const { value: value2 } = props;
      const itemState = getItemState(props);
      return normalize.button({
        ...parts.itemTrigger.attrs(scope.id),
        type: "button",
        dir: prop("dir"),
        id: getItemTriggerId(scope, value2),
        "data-value": value2,
        "aria-controls": getItemContentId(scope, value2),
        "data-controls": getItemContentId(scope, value2),
        "aria-expanded": itemState.expanded,
        disabled: itemState.disabled,
        "data-orientation": prop("orientation"),
        "data-state": itemState.expanded ? "open" : "closed",
        "data-focus": dataAttr(itemState.focused),
        onFocus() {
          if (itemState.disabled) return;
          send({
            type: "TRIGGER.FOCUS",
            value: value2
          });
        },
        onBlur() {
          if (itemState.disabled) return;
          send({ type: "TRIGGER.BLUR" });
        },
        onClick(event) {
          if (itemState.disabled) return;
          if (isSafari()) event.currentTarget.focus();
          send({
            type: "TRIGGER.CLICK",
            value: value2,
            src: "trigger-click"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+accordion@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/accordion/dist/accordion.machine.mjs
var { and, not } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      collapsible: true,
      multiple: false,
      orientation: "vertical",
      defaultValue: [],
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  refs() {
    return { syncFrame: AnimationFrame.create() };
  },
  context({ prop, bindable, getEvent }) {
    return {
      focusedValue: bindable(() => ({
        defaultValue: null,
        sync: true,
        onChange(value) {
          prop("onFocusChange")?.({ value });
        }
      })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        hash: (value) => value.join(","),
        onChange(value) {
          prop("onValueChange")?.({
            value,
            reason: getValueChangeReason(getEvent())
          });
        }
      }))
    };
  },
  watch({ track, context, prop, action }) {
    track([() => context.hash("value"), () => prop("hiddenUntilFound")], () => {
      action(["syncHiddenUntilFound"]);
    });
  },
  effects: ["trackBeforeMatch"],
  exit: ["cancelSyncFrame"],
  on: {
    "VALUE.SET": { actions: ["setValue"] },
    "ITEM.MATCH": {
      guard: not("isExpanded"),
      actions: ["expand"]
    }
  },
  states: {
    idle: { on: { "TRIGGER.FOCUS": {
      target: "focused",
      actions: ["setFocusedValue"]
    } } },
    focused: { on: {
      "TRIGGER.CLICK": [{
        guard: and("isExpanded", "canToggle"),
        actions: ["collapse"]
      }, {
        guard: not("isExpanded"),
        actions: ["expand"]
      }],
      "TRIGGER.BLUR": {
        target: "idle",
        actions: ["clearFocusedValue"]
      }
    } }
  },
  implementations: {
    effects: { trackBeforeMatch({ scope, prop, context, send }) {
      if (!prop("hiddenUntilFound")) return;
      const revertTimer = Timeout.create();
      const revertFrame = AnimationFrame.create();
      const frameCleanup = raf(() => {
        syncHiddenUntilFound(scope);
        const rootEl = getRootEl(scope);
        if (!rootEl) return;
        const onBeforeMatch = (event) => {
          const contentEl = getEventTarget(event);
          if (!contentEl || contentEl.getAttribute(parts.itemContent.attr) !== scope.id) return;
          const value = contentEl.dataset.value;
          const disabled = contentEl.hasAttribute("data-disabled");
          if (value != null && !disabled) send({
            type: "ITEM.MATCH",
            value,
            src: "find-in-page"
          });
          revertTimer.start(0, () => {
            revertFrame.request(() => restoreHiddenUntilFound(scope, context.get("value")));
          });
        };
        return addDomEvent(rootEl, "beforematch", onBeforeMatch, true);
      });
      return () => {
        frameCleanup();
        revertTimer.cancel();
        revertFrame.cancel();
      };
    } },
    guards: {
      canToggle: ({ prop }) => !!prop("collapsible") || !!prop("multiple"),
      isExpanded: ({ context, event }) => context.get("value").includes(event.value)
    },
    actions: {
      collapse({ context, prop, event }) {
        const next = prop("multiple") ? context.get("value").filter((v) => v !== event.value) : [];
        context.set("value", next);
      },
      expand({ context, prop, event }) {
        const next = prop("multiple") ? [...context.get("value"), event.value] : [event.value];
        context.set("value", next);
      },
      setFocusedValue({ context, event }) {
        context.set("focusedValue", event.value);
      },
      clearFocusedValue({ context }) {
        context.set("focusedValue", null);
      },
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      syncHiddenUntilFound({ scope, prop, refs }) {
        if (!prop("hiddenUntilFound")) return;
        refs.get("syncFrame").request(() => syncHiddenUntilFound(scope));
      },
      cancelSyncFrame({ refs }) {
        refs.get("syncFrame").cancel();
      }
    }
  }
});
function getValueChangeReason(event) {
  return event.src;
}

// components/accordion.ts
var parts2 = anatomy.build();
var Accordion = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const itemEls = rootEl.querySelectorAll(partSelector(parts2.item));
    const animation = this.el.dataset.animation ?? "instant";
    for (const itemEl of itemEls) {
      if (itemEl.closest(partSelector(parts2.root)) !== rootEl) continue;
      const value = itemEl.dataset.value;
      if (!value) continue;
      const disabled = itemEl.hasAttribute("data-disabled");
      this.spreadProps(itemEl, this.api.getItemProps({ value, disabled }));
      const triggerEl = this.queryPart(parts2.itemTrigger, { root: itemEl });
      if (triggerEl) {
        this.spreadProps(triggerEl, this.api.getItemTriggerProps({ value, disabled }));
      }
      const indicatorEl = this.queryPart(parts2.itemIndicator, { root: itemEl });
      if (indicatorEl) {
        this.spreadProps(indicatorEl, this.api.getItemIndicatorProps({ value, disabled }));
      }
      const contentEl = this.queryPart(parts2.itemContent, { root: itemEl });
      if (contentEl) {
        if (animation === "instant") {
          this.spreadProps(contentEl, this.api.getItemContentProps({ value, disabled }));
        } else if (animation === "js" || animation === "custom") {
          this.spreadProps(
            contentEl,
            stripHiddenFromProps(
              this.api.getItemContentProps({ value, disabled })
            )
          );
          contentEl.removeAttribute("hidden");
        }
      }
    }
  }
};

// hooks/accordion.ts
var ITEM_CONTENT_SELECTOR = "[data-accordion-item-content]";
var ITEM_SELECTOR = "[data-accordion-item]";
var ITEM_TRIGGER_SELECTOR = "[data-accordion-item-trigger]";
var resolveAccordionValue = closestPartValue(ITEM_SELECTOR);
function enabledAccordionTriggers(root) {
  const rootPart = root.matches("[data-accordion-root]") ? root : root.querySelector("[data-accordion-root]");
  return [...root.querySelectorAll(ITEM_TRIGGER_SELECTOR)].filter(
    (trigger) => trigger.closest("[data-accordion-root]") === rootPart && !trigger.hasAttribute("disabled") && trigger.getAttribute("aria-disabled") !== "true"
  );
}
function moveAccordionFocus(root, event) {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.matches(ITEM_TRIGGER_SELECTOR)) return;
  const triggers = enabledAccordionTriggers(root);
  const index = triggers.indexOf(target);
  if (index < 0 || triggers.length === 0) return;
  const orientation = root.dataset.orientation ?? "vertical";
  const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
  const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  let nextIndex;
  if (event.key === nextKey) nextIndex = (index + 1) % triggers.length;
  else if (event.key === prevKey) nextIndex = (index - 1 + triggers.length) % triggers.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = triggers.length - 1;
  else return;
  event.preventDefault();
  triggers[nextIndex]?.focus();
}
function readAccordionLayoutProps(el) {
  return {
    id: el.id,
    collapsible: getBoolean(el, "collapsible"),
    multiple: getBoolean(el, "multiple"),
    orientation: getString(el, "orientation"),
    dir: getDir(el)
  };
}
var AccordionHook = createZagLiveHook({
  key: "accordion",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    self.lastValue = readControlledOrDefaultStringList(el, "value", "defaultValue");
    dom.add("keydown", (event) => {
      moveAccordionFocus(el, event);
    });
    const accordion = new Accordion(el, {
      id: el.id,
      ids: {
        root: el.id,
        item: (value) => `accordion:${el.id}:item:${value}`,
        itemContent: (value) => `accordion:${el.id}:content:${value}`,
        itemTrigger: (value) => `accordion:${el.id}:trigger:${value}`
      },
      ...readStringListControlledZagProps(el, "value", "defaultValue"),
      collapsible: getBoolean(el, "collapsible"),
      multiple: getBoolean(el, "multiple"),
      orientation: getString(el, "orientation"),
      dir: getDir(el),
      onValueChange: (details) => {
        const next = details.value ?? [];
        const previousValue = self.lastValue ?? [];
        const { added, removed } = diffStringValues(next, previousValue);
        self.lastValue = next;
        const payload = {
          id: el.id,
          value: next,
          previousValue,
          added,
          removed
        };
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload,
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
        if (isJsAnimation(el) && !getBoolean(el, "controlled")) {
          runHeightOpenTransition({
            el,
            selector: ITEM_CONTENT_SELECTOR,
            prevOpen: previousValue,
            nextOpen: next,
            resolveValue: resolveAccordionValue
          });
        }
      },
      onFocusChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, value: details.value ?? null },
          serverEventName: getString(el, "onFocusChange"),
          clientEventName: getString(el, "onFocusChangeClient")
        });
      }
    });
    prepareJsHeightInitialState(el, ITEM_CONTENT_SELECTOR);
    const hookApi = { el, pushEvent, canPushServer: canPush };
    const emitValue = createValueEmitter(hookApi, {
      getValue: () => accordion.api.value,
      serverEventName: "accordion_value_response",
      domEventName: "accordion-value"
    });
    const emitFocusedValue = createValueEmitter(hookApi, {
      getValue: () => accordion.api.focusedValue,
      serverEventName: "accordion_focused_response",
      domEventName: "accordion-focused"
    });
    const emitItemState = (itemValue, disabled, respondTo) => {
      const props = { value: itemValue, disabled };
      const state = accordion.api.getItemState(props);
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "accordion_item_state_response",
        serverPayload: {
          id: el.id,
          value: itemValue,
          state: {
            expanded: state.expanded,
            focused: state.focused,
            disabled: state.disabled
          }
        },
        el,
        domEventName: "accordion-item-state",
        domDetail: { id: el.id, value: itemValue, state }
      });
    };
    dom.add("corex:accordion:set-value", (event) => {
      accordion.api.setValue(event.detail.value);
    });
    dom.add("corex:accordion:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    dom.add("corex:accordion:focused", (event) => {
      emitFocusedValue(parseRespondTo(event.detail));
    });
    dom.add(
      "corex:accordion:item-state",
      (event) => {
        const d = event.detail;
        const v = d?.value;
        if (typeof v !== "string" || v === "") return;
        emitItemState(v, d?.disabled === true, parseRespondTo(d));
      }
    );
    server.add("accordion_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      accordion.api.setValue(payload.value);
    });
    server.add("accordion_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    server.add("accordion_focused", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitFocusedValue(parseRespondTo(payload));
    });
    server.add(
      "accordion_item_state",
      (payload) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        if (typeof payload?.value !== "string" || payload.value === "") return;
        emitItemState(payload.value, payload.disabled === true, parseRespondTo(payload));
      }
    );
    return accordion;
  },
  afterInit(_hook, accordion) {
    accordion.updateProps(readAccordionLayoutProps(accordion.el));
  },
  update(hook, accordion) {
    const { el } = hook;
    const layout = readAccordionLayoutProps(el);
    const valuePatch = readStringListControlledZagUpdate(
      el,
      "value",
      "defaultValue",
      hook.beforeAttrs
    );
    if ("value" in valuePatch) {
      const nextValue = valuePatch.value ?? [];
      const prevValue = parseDatasetValueList(hook.beforeAttrs?.value);
      runHeightOpenTransition({
        el,
        selector: ITEM_CONTENT_SELECTOR,
        prevOpen: prevValue,
        nextOpen: nextValue,
        resolveValue: resolveAccordionValue
      });
      hook.lastValue = nextValue;
    }
    const propsApplied = accordion.updateProps({
      ...layout,
      ...valuePatch
    });
    if (!propsApplied) {
      accordion.render();
    }
  }
});
export {
  AccordionHook as Accordion,
  readAccordionLayoutProps
};
