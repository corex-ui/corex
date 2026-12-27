import {
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  addGlobalEvent,
  ariaAttr,
  canPushEvent,
  createAnatomy,
  createMachine,
  dataAttr,
  getBoolean,
  getDir,
  getNativeEvent,
  getString,
  idMatches,
  isLeftClick,
  isVirtualClick,
  mergeWithDefault,
  notifyChange,
  readPayloadId,
  readPayloadVisible,
  specBind,
  uuid,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/password-input/dist/password-input.anatomy.mjs
var anatomy = createAnatomy("password-input").parts("root", "input", "label", "control", "indicator", "visibilityTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/password-input/dist/password-input.dom.mjs
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/password-input/dist/password-input.connect.mjs
var defaultTranslations = { visibilityTrigger: (visible) => visible ? "Hide password" : "Show password" };
function connect(service, normalize) {
  const { scope, prop, context, send } = service;
  const visible = context.get("visible");
  const capsLock = context.get("capsLock");
  const disabled = !!prop("disabled");
  const invalid = !!prop("invalid");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getRootState() {
    return {
      disabled,
      invalid,
      readOnly,
      required,
      visible,
      capsLock
    };
  }
  function syncCapsLock(event) {
    const next = !!event.getModifierState?.("CapsLock");
    if (next !== capsLock) send({
      type: "CAPS_LOCK.SET",
      value: next
    });
  }
  return {
    visible,
    capsLock,
    disabled,
    invalid,
    focus() {
      getInputEl(scope)?.focus();
    },
    setVisible(value) {
      send({
        type: "VISIBILITY.SET",
        value
      });
    },
    toggleVisible() {
      send({ type: "VISIBILITY.TOGGLE" });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-capslock": dataAttr(rootState.capsLock),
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
        "data-capslock": dataAttr(rootState.capsLock),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-required": dataAttr(rootState.required)
      });
    },
    getInputProps() {
      const rootState = getRootState();
      return normalize.input({
        ...parts.input.attrs(scope.id),
        id: getInputId(scope),
        "aria-labelledby": prop("field")?.labelId,
        "aria-describedby": prop("field")?.ariaDescribedby,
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
        "data-capslock": dataAttr(rootState.capsLock),
        "data-readonly": dataAttr(rootState.readOnly),
        ...prop("ignorePasswordManagers") ? passwordManagerProps : {},
        onKeyDown: syncCapsLock,
        onKeyUp: syncCapsLock,
        onPointerDown: syncCapsLock,
        onBlur() {
          if (capsLock) send({
            type: "CAPS_LOCK.SET",
            value: false
          });
        }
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
        "data-capslock": dataAttr(rootState.capsLock),
        "aria-label": translations?.visibilityTrigger?.(rootState.visible),
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          if (disabled) return;
          event.preventDefault();
          send({
            type: "TRIGGER.CLICK",
            src: "pointer"
          });
        },
        onClick(event) {
          if (!isVirtualClick(getNativeEvent(event))) return;
          if (disabled) return;
          send({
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
        "data-capslock": dataAttr(rootState.capsLock),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-capslock": dataAttr(rootState.capsLock),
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

// ../node_modules/.pnpm/@zag-js+password-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/password-input/dist/password-input.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      id: uuid(),
      defaultVisible: false,
      autoComplete: "current-password",
      ignorePasswordManagers: false,
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  context({ prop, bindable }) {
    return {
      visible: bindable(() => ({
        value: prop("visible"),
        defaultValue: prop("defaultVisible")
      })),
      capsLock: bindable(() => ({ defaultValue: false }))
    };
  },
  initialState() {
    return "idle";
  },
  effects: ["trackFormEvents", "trackPageHide"],
  states: { idle: { on: {
    "VISIBILITY.SET": { actions: ["setVisibility"] },
    "VISIBILITY.TOGGLE": { actions: ["toggleVisibility"] },
    "FORM.SUBMIT": { actions: ["hideOnFormSubmit"] },
    "FORM.RESET": { actions: ["resetVisibility"] },
    "PAGE.HIDE": { actions: ["hideOnPageHide"] },
    "CAPS_LOCK.SET": { actions: ["setCapsLock"] },
    "TRIGGER.CLICK": [{
      guard: "isKeyboardClick",
      actions: ["toggleVisibilityFromTrigger"]
    }, { actions: ["toggleVisibilityFromTrigger", "focusInputEl"] }]
  } } },
  implementations: {
    guards: { isKeyboardClick: ({ event }) => event.src === "keyboard" },
    actions: {
      setVisibility(params) {
        setVisibility(params, params.event.value, "script");
      },
      setCapsLock({ context, event }) {
        context.set("capsLock", event.value);
      },
      toggleVisibility(params) {
        setVisibility(params, !params.context.get("visible"), "script");
      },
      toggleVisibilityFromTrigger(params) {
        setVisibility(params, !params.context.get("visible"), "trigger-click");
      },
      hideOnFormSubmit(params) {
        setVisibility(params, false, "form-submit");
      },
      hideOnPageHide(params) {
        setVisibility(params, false, "page-hide");
      },
      resetVisibility(params) {
        setVisibility(params, !!params.prop("defaultVisible"), "form-reset");
      },
      focusInputEl({ scope }) {
        getInputEl(scope)?.focus();
      }
    },
    effects: {
      trackFormEvents({ scope, send }) {
        const form = getInputEl(scope)?.form;
        if (!form) return;
        const cleanups = [addGlobalEvent(form, "submit", () => {
          send({ type: "FORM.SUBMIT" });
        }), addGlobalEvent(form, "reset", (event) => {
          if (event.defaultPrevented) return;
          send({ type: "FORM.RESET" });
        })];
        return () => cleanups.forEach((cleanup) => cleanup());
      },
      trackPageHide({ scope, send }) {
        return addGlobalEvent(scope.getWin(), "pagehide", () => {
          send({ type: "PAGE.HIDE" });
        });
      }
    }
  }
});
function setVisibility(params, visible, reason) {
  const { context, prop } = params;
  if (visible === context.get("visible")) return;
  context.set("visible", visible);
  prop("onVisibilityChange")?.({
    visible,
    reason
  });
}

// components/password-input.ts
var parts2 = anatomy.build();
var PasswordInput = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("password-input", props));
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
var PasswordInputHook = zagHook({
  key: "passwordInput",
  scope: "password-input",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const zag = new PasswordInput(el, {
      id: el.id,
      ...specBind("password-input", el, SPEC_BINDINGS["password-input"]),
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
    server.add("corex:password-input:set-visible", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const vis = readPayloadVisible(payload);
      if (typeof vis === "boolean") zag.api.setVisible(vis);
    });
    server.add("corex:password-input:toggle-visible", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.toggleVisible();
    });
    server.add("corex:password-input:focus", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.focus();
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    zag.updateProps({
      id: el.id,
      ...specBind("password-input", el, SPEC_BINDINGS["password-input"]),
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
