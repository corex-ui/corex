import "./chunks/chunk-EC2CDZ7M.mjs";
import "./chunks/chunk-3TTPDPDA.mjs";
import {
  getTabbables
} from "./chunks/chunk-233FFHZ6.mjs";
import {
  readBooleanControlledZagProps,
  readBooleanControlledZagUpdate
} from "./chunks/chunk-JWFD6LO2.mjs";
import "./chunks/chunk-GFZUNJEL.mjs";
import {
  createValueEmitter,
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
  createMachine,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getComputedStyle,
  getDir,
  getEventTarget,
  getString,
  nextTick,
  raf,
  setAttribute,
  setStyle,
  toPx
} from "./chunks/chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+collapsible@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collapsible/dist/collapsible.anatomy.mjs
var anatomy = createAnatomy("collapsible").parts("root", "trigger", "content", "indicator");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+collapsible@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collapsible/dist/collapsible.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));

// ../node_modules/.pnpm/@zag-js+collapsible@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collapsible/dist/collapsible.connect.mjs
function connect(service, normalize) {
  const { state, send, context, scope, prop } = service;
  const visible = state.matches("open") || state.matches("closing");
  const open = state.matches("open");
  const closed = state.matches("closed");
  const { width, height } = context.get("size");
  const disabled = !!prop("disabled");
  const collapsedHeight = prop("collapsedHeight");
  const collapsedWidth = prop("collapsedWidth");
  const hasCollapsedHeight = collapsedHeight != null;
  const hasCollapsedWidth = collapsedWidth != null;
  const hasCollapsedSize = hasCollapsedHeight || hasCollapsedWidth;
  const hiddenValue = prop("hiddenUntilFound") ? "until-found" : true;
  function getRootState() {
    return {
      open,
      visible,
      disabled
    };
  }
  function getContentState() {
    return {
      ...getRootState(),
      hasCollapsedSize,
      instant: !context.get("initial") && open
    };
  }
  return {
    disabled,
    visible,
    open,
    measureSize() {
      send({ type: "size.measure" });
    },
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "open" : "close",
        src: reason,
        replaces: "open"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled),
        dir: prop("dir")
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        id: getContentId(scope),
        "data-collapsible": "",
        "data-state": contentState.instant ? void 0 : contentState.open ? "open" : "closed",
        "data-disabled": dataAttr(contentState.disabled),
        "data-has-collapsed-size": dataAttr(contentState.hasCollapsedSize),
        hidden: !contentState.visible && !contentState.hasCollapsedSize ? hiddenValue : false,
        dir: prop("dir"),
        style: {
          "--height": toPx(height),
          "--width": toPx(width),
          "--collapsed-height": toPx(collapsedHeight),
          "--collapsed-width": toPx(collapsedWidth),
          ...closed && hasCollapsedHeight && {
            overflow: "hidden",
            minHeight: toPx(collapsedHeight),
            maxHeight: toPx(collapsedHeight)
          },
          ...closed && hasCollapsedWidth && {
            overflow: "hidden",
            minWidth: toPx(collapsedWidth),
            maxWidth: toPx(collapsedWidth)
          }
        }
      });
    },
    getTriggerProps() {
      const rootState = getRootState();
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        id: getTriggerId(scope),
        dir: prop("dir"),
        type: "button",
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled),
        disabled: rootState.disabled,
        "aria-controls": getContentId(scope),
        "aria-expanded": rootState.visible || false,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (rootState.disabled) return;
          send({
            type: rootState.open ? "close" : "open",
            src: "trigger-click"
          });
        }
      });
    },
    getIndicatorProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled)
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+collapsible@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collapsible/dist/collapsible.machine.mjs
var contentObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
var machine = createMachine({
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") ? "open" : "closed";
  },
  context({ bindable }) {
    return {
      size: bindable(() => ({
        defaultValue: {
          height: 0,
          width: 0
        },
        sync: true
      })),
      initial: bindable(() => ({ defaultValue: false }))
    };
  },
  refs() {
    return {
      cleanup: void 0,
      stylesRef: void 0,
      revealedByFind: false
    };
  },
  watch({ track, prop, action }) {
    track([() => prop("open")], () => {
      action([
        "setInitial",
        "computeSize",
        "toggleVisibility"
      ]);
    });
  },
  entry: ["measureSizeOnMount"],
  exit: ["cleanupNode"],
  states: {
    closed: {
      effects: ["trackTabbableElements", "trackBeforeMatch"],
      on: {
        "controlled.open": { target: "open" },
        open: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setInitial",
            "computeSize",
            "invokeOnOpen"
          ]
        }]
      }
    },
    closing: {
      effects: ["trackExitAnimation"],
      on: {
        "controlled.close": { target: "closed" },
        "controlled.open": { target: "open" },
        open: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["setInitial", "invokeOnOpen"]
        }],
        close: [{
          guard: "isOpenControlled",
          actions: ["invokeOnExitComplete"]
        }, {
          target: "closed",
          actions: [
            "setInitial",
            "computeSize",
            "invokeOnExitComplete"
          ]
        }],
        "animation.end": {
          target: "closed",
          actions: ["invokeOnExitComplete", "clearInitial"]
        }
      }
    },
    open: {
      effects: ["trackEnterAnimation"],
      on: {
        "controlled.close": { target: "closing" },
        close: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closing",
          actions: [
            "setInitial",
            "computeSize",
            "invokeOnClose"
          ]
        }],
        "size.measure": { actions: ["measureSize"] },
        "animation.end": { actions: ["clearInitial"] }
      }
    }
  },
  implementations: {
    guards: { isOpenControlled: ({ prop }) => prop("open") != void 0 },
    effects: {
      trackEnterAnimation: ({ send, scope }) => {
        let cleanup;
        const rafCleanup = raf(() => {
          const contentEl = getContentEl(scope);
          if (!contentEl) return;
          const animationName = getComputedStyle(contentEl).animationName;
          if (!animationName || animationName === "none") {
            send({ type: "animation.end" });
            return;
          }
          const onEnd = (event) => {
            if (getEventTarget(event) === contentEl) send({ type: "animation.end" });
          };
          contentEl.addEventListener("animationend", onEnd);
          cleanup = () => {
            contentEl.removeEventListener("animationend", onEnd);
          };
        });
        return () => {
          rafCleanup();
          cleanup?.();
        };
      },
      trackExitAnimation: ({ send, scope }) => {
        let cleanup;
        const rafCleanup = raf(() => {
          const contentEl = getContentEl(scope);
          if (!contentEl) return;
          const animationName = getComputedStyle(contentEl).animationName;
          if (!animationName || animationName === "none") {
            send({ type: "animation.end" });
            return;
          }
          const onEnd = (event) => {
            if (getEventTarget(event) === contentEl) send({ type: "animation.end" });
          };
          contentEl.addEventListener("animationend", onEnd);
          const restoreStyles = setStyle(contentEl, { animationFillMode: "forwards" });
          cleanup = () => {
            contentEl.removeEventListener("animationend", onEnd);
            nextTick(() => restoreStyles());
          };
        });
        return () => {
          rafCleanup();
          cleanup?.();
        };
      },
      trackBeforeMatch: ({ scope, prop, refs, send }) => {
        if (!prop("hiddenUntilFound") || prop("disabled")) return;
        let active = true;
        const revertTimer = Timeout.create();
        const revertFrame = AnimationFrame.create();
        const frameCleanup = raf(() => {
          const contentEl = getContentEl(scope);
          if (!contentEl) return;
          if (contentEl.hidden) contentEl.setAttribute("hidden", "until-found");
          const onBeforeMatch = () => {
            refs.set("revealedByFind", true);
            send({
              type: "open",
              src: "find-in-page"
            });
            if (!active) return;
            revertTimer.start(0, () => {
              revertFrame.request(() => {
                refs.set("revealedByFind", false);
                contentEl.setAttribute("hidden", "until-found");
              });
            });
          };
          return addDomEvent(contentEl, "beforematch", onBeforeMatch);
        });
        return () => {
          active = false;
          frameCleanup();
          revertTimer.cancel();
          revertFrame.cancel();
        };
      },
      trackTabbableElements: ({ scope, prop }) => {
        if (!prop("collapsedHeight") && !prop("collapsedWidth")) return;
        const contentEl = getContentEl(scope);
        if (!contentEl) return;
        const applyInertToTabbables = () => {
          const restoreAttrs = getTabbables(contentEl).map((tabbable) => setAttribute(tabbable, "inert", ""));
          return () => {
            restoreAttrs.forEach((attr) => attr());
          };
        };
        let restoreInert = applyInertToTabbables();
        const observerCleanup = contentObserver.observe(contentEl, () => {
          restoreInert();
          restoreInert = applyInertToTabbables();
        });
        return () => {
          restoreInert();
          observerCleanup();
        };
      }
    },
    actions: {
      setInitial: ({ context, flush, refs }) => {
        const animate = !refs.get("revealedByFind");
        refs.set("revealedByFind", false);
        flush(() => {
          context.set("initial", animate);
        });
      },
      clearInitial: ({ context }) => {
        context.set("initial", false);
      },
      cleanupNode: ({ refs }) => {
        refs.get("cleanup")?.();
        refs.set("stylesRef", null);
      },
      measureSizeOnMount: ({ prop, context, scope }) => {
        if (!(prop("open") ?? prop("defaultOpen"))) return;
        setMeasuredSize({
          context,
          scope
        });
      },
      measureSize: setMeasuredSize,
      computeSize: ({ refs, scope, context }) => {
        refs.get("cleanup")?.();
        const rafCleanup = raf(() => {
          const contentEl = getContentEl(scope);
          if (!contentEl) return;
          const hidden = contentEl.hidden;
          contentEl.style.animationName = "none";
          contentEl.style.animationDuration = "0s";
          contentEl.hidden = false;
          const rect = contentEl.getBoundingClientRect();
          context.set("size", {
            height: rect.height,
            width: rect.width
          });
          if (context.get("initial")) {
            contentEl.style.animationName = "";
            contentEl.style.animationDuration = "";
          }
          contentEl.hidden = hidden;
        });
        refs.set("cleanup", rafCleanup);
      },
      invokeOnOpen: ({ prop, event }) => {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose: ({ prop, event }) => {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnExitComplete: ({ prop }) => {
        prop("onExitComplete")?.();
      },
      toggleVisibility: ({ prop, send }) => {
        send({ type: prop("open") ? "controlled.open" : "controlled.close" });
      }
    }
  }
});
function getOpenChangeReason(event) {
  return "src" in event ? event.src : void 0;
}
function setMeasuredSize({ context, scope }) {
  const contentEl = getContentEl(scope);
  if (!contentEl) return;
  const { height, width } = contentEl.getBoundingClientRect();
  context.set("size", {
    height,
    width
  });
}

// components/collapsible.ts
var parts2 = anatomy.build();
var Collapsible = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const orientation = this.el.dataset.orientation;
    const rootEl = this.queryPart(parts2.root);
    if (rootEl) {
      this.spreadProps(rootEl, this.api.getRootProps());
      if (orientation) rootEl.dataset.orientation = orientation;
      const triggerEl = this.queryPart(parts2.trigger, { root: rootEl });
      if (triggerEl) {
        this.spreadProps(triggerEl, this.api.getTriggerProps());
        if (orientation) triggerEl.dataset.orientation = orientation;
      }
      const contentEl = this.queryPart(parts2.content, { root: rootEl });
      if (contentEl) {
        this.spreadProps(contentEl, this.api.getContentProps());
        if (orientation) contentEl.dataset.orientation = orientation;
      }
    }
  }
};

// hooks/collapsible.ts
function openChangePayload(el, details) {
  return {
    id: el.id,
    open: details.open
  };
}
var CollapsibleHook = createZagLiveHook({
  key: "collapsible",
  controlledKeys: ["open"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const collapsible = new Collapsible(el, {
      id: el.id,
      ...readBooleanControlledZagProps(el, "open", "defaultOpen"),
      disabled: getBoolean(el, "disabled"),
      dir: getDir(el),
      onOpenChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: openChangePayload(el, details),
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
      }
    });
    const emitOpen = createValueEmitter(
      { el, pushEvent, canPushServer: canPush },
      {
        getPayload: () => ({
          id: el.id,
          open: collapsible.api.open,
          disabled: collapsible.api.disabled
        }),
        serverEventName: "collapsible_open_response",
        domEventName: "collapsible-open"
      }
    );
    dom.add("corex:collapsible:set-open", (event) => {
      collapsible.api.setOpen(event.detail.open);
    });
    dom.add("corex:collapsible:open", (event) => {
      emitOpen(parseRespondTo(event.detail));
    });
    server.add("collapsible_set_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      collapsible.api.setOpen(payload.open);
    });
    server.add("collapsible_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitOpen(parseRespondTo(payload));
    });
    return collapsible;
  },
  update(hook, collapsible) {
    const openPatch = readBooleanControlledZagUpdate(
      hook.el,
      "open",
      "defaultOpen",
      hook.beforeAttrs
    );
    collapsible.updateProps({
      id: hook.el.id,
      ...openPatch,
      disabled: getBoolean(hook.el, "disabled"),
      dir: getDir(hook.el)
    });
  }
});
export {
  CollapsibleHook as Collapsible,
  openChangePayload
};
