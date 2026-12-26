import {
  getClickInteraction,
  trackPopup
} from "./chunks/chunk-OTWAXN65.mjs";
import {
  isJsAnimation,
  prepareJsScaleInitialState,
  readScaleAnimationOptions,
  runScaleAnimation,
  stripHiddenFromProps
} from "./chunks/chunk-3TTWBTSH.mjs";
import "./chunks/chunk-XWSQJ2K6.mjs";
import "./chunks/chunk-CGXNHQNC.mjs";
import {
  bindOpen,
  readOpenOrDefault
} from "./chunks/chunk-DZOOJE2X.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissedFromInside
} from "./chunks/chunk-MS556G77.mjs";
import "./chunks/chunk-QW53NIRO.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import "./chunks/chunk-TQP7BMWF.mjs";
import "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  canPushEvent,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  escapeSelectorValue,
  getBoolean,
  getDir,
  getString,
  isFunction,
  partSelector
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dialog/dist/dialog.anatomy.mjs
var anatomy = createAnatomy("dialog").parts("trigger", "backdrop", "positioner", "content", "title", "description", "closeTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dialog/dist/dialog.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getTriggerId = (ctx, value) => {
  const customId = ctx.ids?.trigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `${ctx.id}:trigger:${value}` : `${ctx.id}:trigger`;
};
var getTitleId = (ctx) => ctx.ids?.title ?? `${ctx.id}:title`;
var getDescriptionId = (ctx) => ctx.ids?.description ?? `${ctx.id}:description`;
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getTitleEl = (ctx) => ctx.query(ctx.selector(parts.title));
var getDescriptionEl = (ctx) => ctx.query(ctx.selector(parts.description));
var getCloseTriggerEl = (ctx) => ctx.query(ctx.selector(parts.closeTrigger));
var getTriggerEls = (ctx) => ctx.queryAll(ctx.selector(parts.trigger));
var getActiveTriggerEl = (ctx, value) => {
  if (value == null) return getTriggerEls(ctx)[0];
  return ctx.query(`${ctx.selector(parts.trigger)}[data-value="${escapeSelectorValue(value)}"]`);
};
var getReturnFocusEl = (ctx, options) => {
  const finalFocusEl = options.finalFocusEl?.();
  if (finalFocusEl) return finalFocusEl;
  if (options.triggerValue) {
    const activeTriggerEl = getActiveTriggerEl(ctx, options.triggerValue);
    if (activeTriggerEl) return activeTriggerEl;
  }
  return getTriggerEls(ctx)[0] ?? null;
};

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dialog/dist/dialog.connect.mjs
function connect(service, normalize) {
  const { state, send, context, prop, scope, refs } = service;
  const ariaLabel = prop("aria-label");
  const open = state.matches("open");
  const triggerValue = context.get("triggerValue");
  const layer = context.get("layer");
  function getTriggerState(props = {}) {
    const { value } = props;
    const current = value == null ? false : triggerValue === value;
    return {
      value,
      current,
      open: value == null ? open : open && current
    };
  }
  function getBackdropState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  function getPositionerState() {
    return {
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  function getContentState() {
    return {
      open,
      modal: prop("modal"),
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  return {
    open,
    modal: prop("modal"),
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    triggerValue,
    setTriggerValue(value) {
      send({
        type: "TRIGGER_VALUE.SET",
        value
      });
    },
    getTriggerState,
    getTriggerProps(props = {}) {
      const { value } = props;
      const triggerState = getTriggerState(props);
      const { current } = triggerState;
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        dir: prop("dir"),
        id: getTriggerId(scope, value),
        "data-value": value,
        "aria-haspopup": "dialog",
        type: "button",
        "aria-expanded": triggerState.open,
        "data-state": open ? "open" : "closed",
        "aria-controls": getContentId(scope),
        "data-current": dataAttr(current),
        onPointerDown(event) {
          refs.set("triggerPointerType", event.pointerType);
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          refs.set("openInteraction", getClickInteraction(event, refs.get("triggerPointerType")));
          refs.set("triggerPointerType", null);
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "TOGGLE",
            value,
            src: "trigger-click"
          });
        }
      });
    },
    getBackdropState,
    getBackdropProps() {
      const backdropState = getBackdropState();
      return normalize.element({
        ...parts.backdrop.attrs(scope.id),
        dir: prop("dir"),
        hidden: !backdropState.open,
        "data-state": backdropState.open ? "open" : "closed",
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer)
      });
    },
    getPositionerState,
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...getDismissableLayerStyle(layer),
          pointerEvents: !open || prop("modal") !== true ? "none" : void 0
        }
      });
    },
    getContentState,
    getContentProps() {
      const rendered = context.get("rendered");
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        role: prop("role"),
        hidden: !contentState.open,
        id: getContentId(scope),
        tabIndex: -1,
        "data-state": contentState.open ? "open" : "closed",
        "aria-modal": contentState.modal === true,
        "aria-label": ariaLabel || void 0,
        "aria-labelledby": ariaLabel || !rendered.title ? void 0 : getTitleId(scope),
        "aria-describedby": rendered.description ? getDescriptionId(scope) : void 0,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true })
      });
    },
    getTitleProps() {
      return normalize.element({
        ...parts.title.attrs(scope.id),
        dir: prop("dir"),
        id: getTitleId(scope)
      });
    },
    getDescriptionProps() {
      return normalize.element({
        ...parts.description.attrs(scope.id),
        dir: prop("dir"),
        id: getDescriptionId(scope)
      });
    },
    getCloseTriggerProps() {
      return normalize.button({
        ...parts.closeTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          event.stopPropagation();
          send({
            type: "CLOSE",
            src: "close-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dialog/dist/dialog.machine.mjs
var machine = createMachine({
  props({ props, scope }) {
    const initialFocusEl = props.role === "alertdialog" ? () => getCloseTriggerEl(scope) : void 0;
    return {
      role: "dialog",
      modal: props.modal ?? true,
      dismissable: getDefaultDismissable(props),
      initialFocusEl,
      ...props
    };
  },
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") ? "open" : "closed";
  },
  context({ bindable, prop, scope }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      rendered: bindable(() => ({ defaultValue: {
        title: true,
        description: true
      } })),
      triggerValue: bindable(() => ({
        defaultValue: prop("defaultTriggerValue") ?? null,
        value: prop("triggerValue"),
        onChange(value) {
          const onTriggerValueChange = prop("onTriggerValueChange");
          if (!onTriggerValueChange) return;
          onTriggerValueChange({
            value,
            triggerElement: getActiveTriggerEl(scope, value)
          });
        }
      }))
    };
  },
  refs() {
    return {
      renderedFrame: AnimationFrame.create(),
      triggerPointerType: null,
      openInteraction: null
    };
  },
  exit: ["cancelFrames"],
  watch({ track, action, prop }) {
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  on: { "TRIGGER_VALUE.SET": { actions: ["setTriggerValue"] } },
  states: {
    open: {
      entry: ["checkRenderedElements"],
      exit: ["clearOpenInteraction"],
      effects: ["trackPopup"],
      on: {
        "CONTROLLED.CLOSE": { target: "closed" },
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }],
        TOGGLE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose"]
        }]
      }
    },
    closed: { on: {
      "CONTROLLED.OPEN": { target: "open" },
      OPEN: [{
        guard: "isOpenControlled",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }, {
        target: "open",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }],
      TOGGLE: [{
        guard: "isOpenControlled",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }, {
        target: "open",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }]
    } }
  },
  implementations: {
    guards: { isOpenControlled: ({ prop }) => prop("open") != void 0 },
    effects: { trackPopup({ scope, send, prop, context, watchEffect, refs }) {
      return watchEffect([() => prop("modal")], () => trackPopup(() => getContentEl(scope), () => ({
        type: "dialog",
        modal: prop("modal"),
        id: scope.id,
        parentId: prop("parentId"),
        getOpeningElement: () => getActiveTriggerEl(scope, context.get("triggerValue")) ?? getTriggerEl(scope),
        getRootNode: scope.getRootNode,
        getTriggerEls: () => [getTriggerEl(scope), ...getTriggerEls(scope)],
        persistentElements: prop("persistentElements"),
        dismissable: prop("dismissable"),
        initialFocusEl: prop("initialFocusEl"),
        getOpenInteraction: () => refs.get("openInteraction"),
        finalFocusEl: prop("finalFocusEl") === false ? false : () => getReturnFocusEl(scope, {
          finalFocusEl: prop("finalFocusEl") || void 0,
          triggerValue: context.get("triggerValue")
        }),
        onLayerChange: (layer) => context.set("layer", layer),
        onDismiss: ({ reason }) => send({
          type: "CLOSE",
          src: reason
        })
      })));
    } },
    actions: {
      checkRenderedElements({ context, scope, refs }) {
        refs.get("renderedFrame").request(() => {
          context.set("rendered", {
            title: !!getTitleEl(scope),
            description: !!getDescriptionEl(scope)
          });
        });
      },
      clearOpenInteraction({ refs }) {
        refs.set("openInteraction", null);
      },
      cancelFrames({ refs }) {
        refs.get("renderedFrame").cancel();
      },
      invokeOnClose({ prop, event }) {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnOpen({ prop, event }) {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      setTriggerValue({ context, event }) {
        if (event.value === void 0) return;
        context.set("triggerValue", event.value);
      },
      toggleVisibility({ prop, send, event }) {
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
function getDefaultDismissable(props) {
  return props.modal !== false && props.role !== "alertdialog" ? true : isDismissedFromInside;
}

// components/dialog.ts
function dialogInitialAriaLabel(rootEl) {
  const titleEl = rootEl.querySelector(partSelector(parts2.title));
  if (titleEl?.textContent?.trim()) return void 0;
  const fromDataset = getString(rootEl, "dialogDefaultLabel")?.trim();
  if (fromDataset) return fromDataset;
  return "Dialog";
}
function syncDialogContentAriaRefs(rootEl, contentEl) {
  const titleEl = rootEl.querySelector(partSelector(parts2.title));
  if (!titleEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-labelledby");
    const label = dialogInitialAriaLabel(rootEl);
    if (label) {
      contentEl.setAttribute("aria-label", label);
    } else {
      contentEl.removeAttribute("aria-label");
    }
  } else {
    contentEl.removeAttribute("aria-label");
  }
  const descriptionEl = rootEl.querySelector(partSelector(parts2.description));
  if (!descriptionEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-describedby");
  }
}
var parts2 = anatomy.build();
var Dialog = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.el;
    const animation = rootEl.dataset.animation ?? "instant";
    const triggerEl = this.queryPart(parts2.trigger, { root: rootEl });
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());
    const backdropEl = this.queryPart(parts2.backdrop, { root: rootEl });
    if (backdropEl) {
      const rawBackdrop = this.api.getBackdropProps();
      if (animation === "instant") {
        this.spreadProps(backdropEl, rawBackdrop);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(backdropEl, stripHiddenFromProps(rawBackdrop));
        backdropEl.removeAttribute("hidden");
      }
    }
    const positionerEl = this.queryPart(parts2.positioner, { root: rootEl });
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());
    const contentEl = this.queryPart(parts2.content, { root: rootEl });
    if (contentEl) {
      const rawContent = this.api.getContentProps();
      if (animation === "instant") {
        this.spreadProps(contentEl, rawContent);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(contentEl, stripHiddenFromProps(rawContent));
        contentEl.removeAttribute("hidden");
        if (!this.api.open) {
          contentEl.style.removeProperty("pointer-events");
        }
      }
      syncDialogContentAriaRefs(rootEl, contentEl);
    }
    const titleEl = this.queryPart(parts2.title, { root: rootEl });
    if (titleEl) this.spreadProps(titleEl, this.api.getTitleProps());
    const descriptionEl = this.queryPart(parts2.description, { root: rootEl });
    if (descriptionEl) this.spreadProps(descriptionEl, this.api.getDescriptionProps());
    const closeTriggerEl = this.queryPart(parts2.closeTrigger, { root: rootEl });
    if (closeTriggerEl) this.spreadProps(closeTriggerEl, this.api.getCloseTriggerProps());
  }
};

// lib/focus.ts
function resolveFocusElement(root, id) {
  if (!id) return null;
  const scoped = root.querySelector(`#${CSS.escape(id)}`);
  if (scoped) return scoped;
  const byId = document.getElementById(id);
  if (byId && root.contains(byId)) return byId;
  return null;
}

// hooks/dialog.ts
var parts3 = anatomy.build();
var DIALOG_SCALE_SELECTOR = "[data-dialog-backdrop], [data-dialog-content]";
function readDialogLayoutProps(el) {
  const role = getString(el, "role", ["dialog", "alertdialog"]) ?? "dialog";
  const initialFocusId = getString(el, "initialFocus");
  const finalFocusId = getString(el, "finalFocus");
  return {
    id: el.id,
    ids: {
      trigger: (value) => value ? `dialog:${el.id}:trigger:${value}` : `dialog:${el.id}:trigger`,
      positioner: `dialog:${el.id}:positioner`,
      backdrop: `dialog:${el.id}:backdrop`,
      content: `dialog:${el.id}:content`,
      title: `dialog:${el.id}:title`,
      description: `dialog:${el.id}:description`
    },
    role,
    modal: getBoolean(el, "modal"),
    closeOnInteractOutside: getBoolean(el, "closeOnInteractOutside"),
    closeOnEscape: getBoolean(el, "closeOnEscapeKeyDown"),
    preventScroll: getBoolean(el, "preventScroll"),
    restoreFocus: getBoolean(el, "restoreFocus"),
    dir: getDir(el),
    initialFocusEl: initialFocusId ? () => resolveFocusElement(el, initialFocusId) : void 0,
    finalFocusEl: finalFocusId ? () => resolveFocusElement(el, finalFocusId) : void 0
  };
}
function runDialogScaleTransitions(el, isOpen) {
  const opts = readScaleAnimationOptions(el);
  const blockRoot = opts.blockInteraction ? el : void 0;
  const backdrop = el.querySelector(partSelector(parts3.backdrop));
  const content = el.querySelector(partSelector(parts3.content));
  if (backdrop) runScaleAnimation(backdrop, isOpen, opts, blockRoot);
  if (content) runScaleAnimation(content, isOpen, opts, blockRoot);
}
function runDialogScaleIfJs(el, isOpen) {
  if (!isJsAnimation(el)) return;
  runDialogScaleTransitions(el, isOpen);
}
var DialogHook = createZagLiveHook({
  key: "dialog",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    self.lastOpen = readOpenOrDefault(el);
    const dialog = new Dialog(el, {
      ...readDialogLayoutProps(el),
      ...bindOpen(el),
      "aria-label": dialogInitialAriaLabel(el),
      onOpenChange: (details) => {
        const controlled = getBoolean(el, "controlled");
        const previousOpen = controlled ? readOpenOrDefault(el) : self.lastOpen ?? false;
        if (!controlled) {
          self.lastOpen = details.open;
        }
        const payload = {
          id: el.id,
          open: details.open,
          previousOpen
        };
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload,
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
        if (isJsAnimation(el) && !getBoolean(el, "controlled")) {
          runDialogScaleTransitions(el, details.open);
        }
      }
    });
    prepareJsScaleInitialState(el, DIALOG_SCALE_SELECTOR, (sub) => {
      if (sub.dataset.part === "backdrop") return { scale: false };
    });
    dom.add("corex:dialog:set-open", (event) => {
      const { open } = event.detail;
      dialog.api.setOpen(open);
    });
    server.add("dialog_set_open", (payload) => {
      if (!payload || typeof payload !== "object") return;
      const o = payload;
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof o.open === "boolean") dialog.api.setOpen(o.open);
    });
    server.add("dialog_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("dialog_open_response", {
        id: el.id,
        value: dialog.api.open
      });
    });
    return dialog;
  },
  beforeUpdate(hook) {
    const { el } = hook;
    if (getBoolean(el, "controlled") && isJsAnimation(el)) {
      hook.previousOpen = getBoolean(el, "open");
    }
  },
  update(hook, dialog) {
    const { el } = hook;
    const layout = readDialogLayoutProps(el);
    if (!getBoolean(el, "controlled")) {
      dialog.updateProps(layout);
      return;
    }
    const nextOpen = getBoolean(el, "open") ?? false;
    const prevOpen = hook.previousOpen ?? hook.lastOpen ?? false;
    hook.previousOpen = void 0;
    hook.lastOpen = nextOpen;
    dialog.updateProps({ ...layout, open: nextOpen });
    if (nextOpen !== prevOpen) {
      runDialogScaleIfJs(el, nextOpen);
    }
  }
});
export {
  DialogHook as Dialog,
  readDialogLayoutProps
};
