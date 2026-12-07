import {
  idMatches,
  notifyChange,
  readPayloadId,
  readPayloadVisible
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  VanillaMachine,
  ariaAttr,
  canPushEvent,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getNativeEvent,
  getString,
  isLeftClick,
  isVirtualClick,
  mergeWithDefault,
  uuid
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.4/node_modules/@zag-js/password-input/dist/password-input.anatomy.mjs
var anatomy = createAnatomy("password-input").parts("root", "input", "label", "control", "indicator", "visibilityTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.4/node_modules/@zag-js/password-input/dist/password-input.dom.mjs
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.4/node_modules/@zag-js/password-input/dist/password-input.connect.mjs
var defaultTranslations = { visibilityTrigger: (visible) => visible ? "Hide password" : "Show password" };
function connect(service, normalize) {
  const { scope, prop, context } = service;
  const visible = context.get("visible");
  const disabled = !!prop("disabled");
  const invalid = !!prop("invalid");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const interactive = !(readOnly || disabled);
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getRootState() {
    return {
      disabled,
      invalid,
      readOnly,
      required,
      visible
    };
  }
  return {
    visible,
    disabled,
    invalid,
    focus() {
      getInputEl(scope)?.focus();
    },
    setVisible(value) {
      service.send({
        type: "VISIBILITY.SET",
        value
      });
    },
    toggleVisible() {
      service.send({
        type: "VISIBILITY.SET",
        value: !visible
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        htmlFor: getInputId(scope),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-required": dataAttr(rootState.required)
      });
    },
    getInputProps() {
      const rootState = getRootState();
      return normalize.input({
        ...parts.input.attrs(scope.id),
        id: getInputId(scope),
        autoCapitalize: "off",
        name: prop("name"),
        required: rootState.required,
        autoComplete: prop("autoComplete"),
        spellCheck: false,
        readOnly: rootState.readOnly,
        disabled: rootState.disabled,
        type: rootState.visible ? "text" : "password",
        "data-state": rootState.visible ? "visible" : "hidden",
        "aria-invalid": ariaAttr(rootState.invalid),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        ...prop("ignorePasswordManagers") ? passwordManagerProps : {}
      });
    },
    getVisibilityTriggerProps() {
      const rootState = getRootState();
      return normalize.button({
        ...parts.visibilityTrigger.attrs(scope.id),
        type: "button",
        "aria-controls": getInputId(scope),
        "data-readonly": dataAttr(rootState.readOnly),
        disabled: rootState.disabled,
        "data-disabled": dataAttr(rootState.disabled),
        "data-state": rootState.visible ? "visible" : "hidden",
        "aria-label": translations?.visibilityTrigger?.(rootState.visible),
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          if (!interactive) return;
          event.preventDefault();
          service.send({
            type: "TRIGGER.CLICK",
            src: "pointer"
          });
        },
        onClick(event) {
          if (!isVirtualClick(getNativeEvent(event))) return;
          if (!interactive) return;
          service.send({
            type: "TRIGGER.CLICK",
            src: "keyboard"
          });
        }
      });
    },
    getIndicatorProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        "aria-hidden": true,
        "data-state": rootState.visible ? "visible" : "hidden",
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    }
  };
}
var passwordManagerProps = {
  "data-1p-ignore": "",
  "data-lpignore": "true",
  "data-bwignore": "true",
  "data-form-type": "other",
  "data-protonpass-ignore": "true"
};

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.4/node_modules/@zag-js/password-input/dist/password-input.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      id: uuid(),
      defaultVisible: false,
      autoComplete: "current-password",
      ignorePasswordManagers: false,
      ...props
    };
  },
  context({ prop, bindable }) {
    return { visible: bindable(() => ({
      value: prop("visible"),
      defaultValue: prop("defaultVisible"),
      onChange(value) {
        prop("onVisibilityChange")?.({ visible: value });
      }
    })) };
  },
  initialState() {
    return "idle";
  },
  effects: ["trackFormEvents"],
  states: { idle: { on: {
    "VISIBILITY.SET": { actions: ["setVisibility"] },
    "TRIGGER.CLICK": [{
      guard: "isKeyboardClick",
      actions: ["toggleVisibility"]
    }, { actions: ["toggleVisibility", "focusInputEl"] }]
  } } },
  implementations: {
    guards: { isKeyboardClick: ({ event }) => event.src === "keyboard" },
    actions: {
      setVisibility({ context, event }) {
        context.set("visible", event.value);
      },
      toggleVisibility({ context }) {
        context.set("visible", (c) => !c);
      },
      focusInputEl({ scope }) {
        getInputEl(scope)?.focus();
      }
    },
    effects: { trackFormEvents({ scope, send }) {
      const form = getInputEl(scope)?.form;
      if (!form) return;
      const controller = new (scope.getWin()).AbortController();
      form.addEventListener("reset", (event) => {
        if (event.defaultPrevented) return;
        send({
          type: "VISIBILITY.SET",
          value: false
        });
      }, { signal: controller.signal });
      form.addEventListener("submit", () => {
        send({
          type: "VISIBILITY.SET",
          value: false
        });
      }, { signal: controller.signal });
      return () => controller.abort();
    } }
  }
});

// components/password-input.ts
var parts2 = anatomy.build();
var PasswordInput = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const inputEl = this.queryPart(parts2.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());
    const triggerEl = this.queryPart(parts2.visibilityTrigger);
    if (triggerEl) this.spreadProps(triggerEl, this.api.getVisibilityTriggerProps());
    const indicatorEl = this.queryPart(parts2.indicator);
    if (indicatorEl) this.spreadProps(indicatorEl, this.api.getIndicatorProps());
  }
};

// hooks/password-input.ts
function visibilityChangePayload(el, details) {
  return { id: el.id, visible: details.visible };
}
var PasswordInputHook = createZagLiveHook({
  key: "passwordInput",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const zag = new PasswordInput(el, {
      id: el.id,
      defaultVisible: getBoolean(el, "defaultVisible"),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      ignorePasswordManagers: getBoolean(el, "ignorePasswordManagers"),
      name: getString(el, "name"),
      dir: getDir(el),
      autoComplete: getString(el, "autoComplete"),
      onVisibilityChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: visibilityChangePayload(el, details),
          serverEventName: getString(el, "onVisibilityChange"),
          clientEventName: getString(el, "onVisibilityChangeClient")
        });
      }
    });
    hook.handlers = [];
    dom.add("corex:password-input:set-visible", (event) => {
      const vis = event.detail?.visible;
      if (typeof vis === "boolean") zag.api.setVisible(vis);
    });
    dom.add("corex:password-input:toggle-visible", () => {
      zag.api.toggleVisible();
    });
    dom.add("corex:password-input:focus", () => {
      zag.api.focus();
    });
    server.add("password_input_set_visible", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const vis = readPayloadVisible(payload);
      if (typeof vis === "boolean") zag.api.setVisible(vis);
    });
    server.add("password_input_toggle_visible", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.toggleVisible();
    });
    server.add("password_input_focus", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.focus();
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    zag.updateProps({
      id: el.id,
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      name: getString(el, "name"),
      dir: getDir(el)
    });
  }
});
export {
  PasswordInputHook as PasswordInput,
  visibilityChangePayload
};
