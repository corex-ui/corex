import {
  setElementValue
} from "./chunks/chunk-26SH5X2E.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  Timeout,
  VanillaMachine,
  canPushEvent,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getNumber,
  getString,
  mergeWithDefault
} from "./chunks/chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+clipboard@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/clipboard/dist/clipboard.anatomy.mjs
var anatomy = createAnatomy("clipboard").parts("root", "control", "trigger", "indicator", "input", "label");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+clipboard@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/clipboard/dist/clipboard.dom.mjs
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var writeToClipboard = (ctx, value) => {
  const clipboard = ctx.getWin().navigator.clipboard;
  if (!clipboard) return Promise.reject(/* @__PURE__ */ new Error("The Clipboard API is not available"));
  return clipboard.writeText(value);
};

// ../node_modules/.pnpm/@zag-js+clipboard@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/clipboard/dist/clipboard.connect.mjs
var defaultTranslations = { triggerLabel: (copied) => copied ? "Copied to clipboard" : "Copy to clipboard" };
function connect(service, normalize) {
  const { state, send, context, scope, prop } = service;
  const copied = state.matches("copied");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getRootState() {
    return { copied };
  }
  function getIndicatorState(props) {
    return {
      copied: props.copied,
      visible: props.copied === copied
    };
  }
  return {
    copied,
    value: context.get("value"),
    setValue(value) {
      send({
        type: "VALUE.SET",
        value
      });
    },
    copy() {
      send({ type: "COPY" });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        "data-copied": dataAttr(rootState.copied)
      });
    },
    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs(scope.id),
        htmlFor: getInputId(scope),
        "data-copied": dataAttr(copied),
        id: getLabelId(scope)
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        "data-copied": dataAttr(copied)
      });
    },
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        defaultValue: context.get("value"),
        "data-copied": dataAttr(copied),
        readOnly: true,
        "data-readonly": "true",
        id: getInputId(scope),
        onFocus(event) {
          event.currentTarget.select();
        },
        onCopy() {
          send({ type: "INPUT.COPY" });
        }
      });
    },
    getTriggerProps() {
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        type: "button",
        "aria-label": translations.triggerLabel?.(copied),
        "data-copied": dataAttr(copied),
        onClick() {
          send({ type: "COPY" });
        }
      });
    },
    getIndicatorState,
    getIndicatorProps(props) {
      const indicatorState = getIndicatorState(props);
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        hidden: !indicatorState.visible
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+clipboard@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/clipboard/dist/clipboard.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      timeout: 3e3,
      defaultValue: "",
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable }) {
    return { value: bindable(() => ({
      defaultValue: prop("defaultValue"),
      value: prop("value"),
      onChange(value) {
        prop("onValueChange")?.({ value });
      }
    })) };
  },
  watch({ track, context, action }) {
    track([() => context.get("value")], () => {
      action(["syncInputElement"]);
    });
  },
  on: {
    "VALUE.SET": { actions: ["setValue"] },
    COPY: { actions: ["copyToClipboard"] },
    "COPY.SUCCESS": {
      target: "copied",
      reenter: true,
      actions: ["invokeOnCopy"]
    },
    "INPUT.COPY": {
      target: "copied",
      reenter: true,
      actions: ["invokeOnCopy"]
    },
    "COPY.ERROR": {
      target: "idle",
      actions: ["invokeOnCopyError"]
    }
  },
  states: {
    idle: {},
    copied: {
      effects: ["waitForTimeout"],
      on: { "COPY.DONE": {
        target: "idle",
        actions: ["invokeOnCopyEnd"]
      } }
    }
  },
  implementations: {
    effects: { waitForTimeout({ prop, send }) {
      const timeout = Timeout.create();
      timeout.start(prop("timeout"), () => send({ type: "COPY.DONE" }));
      return timeout.cancel;
    } },
    actions: {
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      copyToClipboard({ context, scope, send }) {
        writeToClipboard(scope, context.get("value")).then(() => send({ type: "COPY.SUCCESS" }), (error) => send({
          type: "COPY.ERROR",
          error
        }));
      },
      invokeOnCopy({ prop }) {
        prop("onStatusChange")?.({ copied: true });
      },
      invokeOnCopyEnd({ prop }) {
        prop("onStatusChange")?.({ copied: false });
      },
      invokeOnCopyError({ prop, event }) {
        prop("onStatusChange")?.({
          copied: false,
          error: event.error
        });
      },
      syncInputElement({ context, scope }) {
        const inputEl = getInputEl(scope);
        if (!inputEl) return;
        setElementValue(inputEl, context.get("value"));
      }
    }
  }
});

// components/clipboard.ts
var parts2 = anatomy.build();
var Clipboard = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (rootEl) {
      this.spreadProps(rootEl, this.api.getRootProps());
      const labelEl = this.queryPart(parts2.label, { root: rootEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getLabelProps());
      }
      const controlEl = this.queryPart(parts2.control, { root: rootEl });
      if (controlEl) {
        this.spreadProps(controlEl, this.api.getControlProps());
        const inputEl = this.queryPart(parts2.input, { root: controlEl });
        if (inputEl) {
          const inputProps = { ...this.api.getInputProps() };
          const inputAriaLabel = this.el.dataset.inputAriaLabel;
          if (inputAriaLabel) {
            inputProps["aria-label"] = inputAriaLabel;
          }
          this.spreadProps(inputEl, inputProps);
        }
        const triggerEl = this.queryPart(parts2.trigger, { root: controlEl });
        if (triggerEl) {
          const triggerProps = { ...this.api.getTriggerProps() };
          const ariaLabel = this.el.dataset.triggerAriaLabel;
          if (ariaLabel) {
            triggerProps["aria-label"] = ariaLabel;
          }
          this.spreadProps(triggerEl, triggerProps);
        }
      }
    }
  }
};

// hooks/clipboard.ts
function copyPayload(el, value) {
  return { id: el.id, value };
}
var ClipboardHook = createZagLiveHook({
  key: "clipboard",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const clipboard = new Clipboard(el, {
      id: el.id,
      timeout: getNumber(el, "timeout"),
      defaultValue: getString(el, "defaultValue"),
      onStatusChange: (details) => {
        if (details?.copied !== true) return;
        const value = clipboard.api.value ?? getString(el, "defaultValue");
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: copyPayload(el, value),
          serverEventName: getString(el, "onCopy"),
          clientEventName: getString(el, "onCopyClient")
        });
      }
    });
    dom.add("corex:clipboard:copy", () => {
      clipboard.api.copy();
    });
    dom.add("corex:clipboard:set-value", (event) => {
      const v = event.detail?.value;
      if (typeof v === "string") clipboard.api.setValue(v);
    });
    server.add("clipboard_copy", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      clipboard.api.copy();
    });
    server.add("clipboard_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!payload || typeof payload !== "object") return;
      const o = payload;
      const v = o.value ?? o["value"];
      if (typeof v === "string") clipboard.api.setValue(v);
    });
    return clipboard;
  },
  update(hook, clipboard) {
    clipboard.updateProps({
      id: hook.el.id,
      timeout: getNumber(hook.el, "timeout")
    });
  }
});
export {
  ClipboardHook as Clipboard,
  copyPayload
};
