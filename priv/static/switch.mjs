import {
  trackPress
} from "./chunks/chunk-MMEKNY5T.mjs";
import "./chunks/chunk-OVJO4I7W.mjs";
import {
  mountCheckedBinding,
  readUpdatedServerChecked
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  isFocusVisible,
  trackFocusVisible
} from "./chunks/chunk-TQP7BMWF.mjs";
import {
  syncCheckableHiddenInput,
  syncCheckedHiddenInput
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  dispatchInputCheckedEvent,
  isInternalChangeEvent,
  setElementChecked,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  trackRenderedParts
} from "./chunks/chunk-PQOQYG4U.mjs";
import {
  checkedChangePayload,
  idMatches,
  notifyChange,
  readPayloadChecked,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  VanillaMachine,
  canPushEvent,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getEventTarget,
  getNativeEvent,
  getString,
  isSafari,
  partSelector,
  visuallyHiddenStyle
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+switch@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/switch/dist/switch.anatomy.mjs
var anatomy = createAnatomy("switch").parts("root", "label", "control", "thumb", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+switch@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/switch/dist/switch.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:input`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getLabelEl = (ctx) => ctx.getById(getLabelId(ctx));
var syncHiddenInput = (ctx, checked) => {
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) return;
  setElementChecked(inputEl, checked);
};

// ../node_modules/.pnpm/@zag-js+switch@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/switch/dist/switch.connect.mjs
function connect(service, normalize) {
  const { context, send, prop, scope, computed } = service;
  const rendered = context.get("rendered");
  const disabled = !!computed("isDisabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const checked = !!context.get("checked");
  const focused = !disabled && context.get("focused");
  const focusVisible = !disabled && context.get("focusVisible");
  const active = !disabled && context.get("active");
  const invalid = !!prop("invalid");
  function getRootState() {
    return {
      checked,
      disabled,
      invalid,
      required,
      readOnly,
      focused,
      focusVisible,
      hovered: context.get("hovered"),
      active
    };
  }
  return {
    checked,
    disabled,
    focused,
    setChecked(checked2) {
      send({
        type: "CHECKED.SET",
        checked: checked2,
        isTrusted: false
      });
    },
    toggleChecked() {
      send({
        type: "CHECKED.TOGGLE",
        checked,
        isTrusted: false
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.root.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        htmlFor: getHiddenInputId(scope),
        onPointerMove() {
          if (disabled) return;
          send({
            type: "CONTEXT.SET",
            context: { hovered: true }
          });
        },
        onPointerLeave() {
          if (disabled) return;
          send({
            type: "CONTEXT.SET",
            context: { hovered: false }
          });
        },
        onClick(event) {
          if (disabled) return;
          if (getEventTarget(event) === getHiddenInputEl(scope)) event.stopPropagation();
          if (isSafari()) getHiddenInputEl(scope)?.focus();
        }
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.label.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        id: getLabelId(scope)
      });
    },
    getThumbProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.thumb.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        "aria-hidden": true
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        "aria-hidden": true
      });
    },
    getHiddenInputProps() {
      const rootState = getRootState();
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        id: getHiddenInputId(scope),
        type: "checkbox",
        role: "switch",
        required: prop("required"),
        defaultChecked: rootState.checked,
        disabled: rootState.disabled,
        "aria-labelledby": rendered.label ? getLabelId(scope) : prop("field")?.labelId,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "aria-invalid": rootState.invalid,
        name: prop("name"),
        form: prop("form"),
        value: prop("value"),
        style: visuallyHiddenStyle,
        onFocus() {
          const focusVisible2 = isFocusVisible();
          send({
            type: "CONTEXT.SET",
            context: {
              focused: true,
              focusVisible: focusVisible2
            }
          });
        },
        onBlur() {
          send({
            type: "CONTEXT.SET",
            context: {
              focused: false,
              focusVisible: false
            }
          });
        },
        onClick(event) {
          if (isInternalChangeEvent(getNativeEvent(event))) return;
          if (readOnly) {
            event.preventDefault();
            return;
          }
          const checked2 = event.currentTarget.checked;
          send({
            type: "CHECKED.SET",
            checked: checked2,
            isTrusted: true
          });
        }
      });
    }
  };
}
function getDataAttrs(rootState) {
  return {
    "data-active": dataAttr(rootState.active),
    "data-focus": dataAttr(rootState.focused),
    "data-focus-visible": dataAttr(rootState.focusVisible),
    "data-readonly": dataAttr(rootState.readOnly),
    "data-hover": dataAttr(rootState.hovered),
    "data-disabled": dataAttr(rootState.disabled),
    "data-state": rootState.checked ? "checked" : "unchecked",
    "data-invalid": dataAttr(rootState.invalid),
    "data-required": dataAttr(rootState.required)
  };
}

// ../node_modules/.pnpm/@zag-js+switch@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/switch/dist/switch.machine.mjs
var { not } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      defaultChecked: false,
      label: "switch",
      value: "on",
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  initialState() {
    return "ready";
  },
  context({ prop, bindable }) {
    return {
      checked: bindable(() => ({
        defaultValue: prop("defaultChecked"),
        value: prop("checked"),
        onChange(value) {
          prop("onCheckedChange")?.({ checked: value });
        }
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      focusVisible: bindable(() => ({ defaultValue: false })),
      active: bindable(() => ({ defaultValue: false })),
      focused: bindable(() => ({ defaultValue: false })),
      hovered: bindable(() => ({ defaultValue: false })),
      rendered: bindable(() => ({ defaultValue: { label: true } }))
    };
  },
  computed: { isDisabled: ({ context, prop }) => prop("disabled") || context.get("fieldsetDisabled") },
  watch({ track, prop, context, action }) {
    track([() => prop("disabled")], () => {
      action(["removeFocusIfNeeded"]);
    });
    track([() => context.get("checked")], () => {
      action(["syncInputElement"]);
    });
  },
  effects: [
    "trackFormControlState",
    "trackPressEvent",
    "trackFocusVisible",
    "trackRenderedElements"
  ],
  on: {
    "CHECKED.TOGGLE": [{
      guard: not("isTrusted"),
      actions: ["toggleChecked", "dispatchChangeEvent"]
    }, { actions: ["toggleChecked"] }],
    "CHECKED.SET": [
      {
        guard: not("isTrusted"),
        actions: ["setChecked", "dispatchChangeEvent"]
      },
      {
        guard: "isControlled",
        actions: ["setChecked", "restoreInputElement"]
      },
      { actions: ["setChecked"] }
    ],
    "CONTEXT.SET": { actions: ["setContext"] }
  },
  states: { ready: {} },
  implementations: {
    guards: {
      isTrusted: ({ event }) => !!event.isTrusted,
      isControlled: ({ prop }) => prop("checked") !== void 0
    },
    effects: {
      trackPressEvent({ computed, scope, context }) {
        if (computed("isDisabled")) return;
        return trackPress({
          pointerNode: getRootEl(scope),
          keyboardNode: getHiddenInputEl(scope),
          isValidKey: (event) => event.key === " ",
          onPressStart: () => context.set("active", true),
          onPressEnd: () => context.set("active", false)
        });
      },
      trackFocusVisible({ computed, scope }) {
        if (computed("isDisabled")) return;
        return trackFocusVisible({ root: scope.getRootNode() });
      },
      trackFormControlState({ context, send, scope }) {
        return trackFormControl(getHiddenInputEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({
              type: "CHECKED.SET",
              checked: !!context.initial("checked"),
              src: "form-reset"
            });
          }
        });
      },
      trackRenderedElements({ context, scope }) {
        return trackRenderedParts({
          getContainerEl: () => getRootEl(scope),
          getRootNode: () => scope.getRootNode(),
          parts: { label: () => getLabelEl(scope) },
          onChange: (rendered) => context.set("rendered", rendered)
        });
      }
    },
    actions: {
      setContext({ context, event }) {
        for (const key in event.context) context.set(key, event.context[key]);
      },
      syncInputElement({ context, scope }) {
        syncHiddenInput(scope, !!context.get("checked"));
      },
      restoreInputElement({ context, scope }) {
        queueMicrotask(() => {
          syncHiddenInput(scope, !!context.get("checked"));
        });
      },
      removeFocusIfNeeded({ context, prop }) {
        if (prop("disabled")) context.set("focused", false);
      },
      setChecked({ context, event }) {
        context.set("checked", event.checked);
      },
      toggleChecked({ context }) {
        context.set("checked", !context.get("checked"));
      },
      dispatchChangeEvent({ context, scope }) {
        queueMicrotask(() => {
          const inputEl = getHiddenInputEl(scope);
          dispatchInputCheckedEvent(inputEl, { checked: context.get("checked") });
        });
      }
    }
  }
});

// components/switch.ts
var parts2 = anatomy.build();
var Switch = class extends Component {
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
    const inputEl = this.queryPart(corexPart("switch", "hidden-input"), {
      root: rootEl,
      direct: true
    });
    if (inputEl instanceof HTMLInputElement) {
      syncCheckableHiddenInput(
        inputEl,
        this.el,
        this.api.checked === true,
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps()
      );
    }
    rootEl.querySelectorAll(":scope > [data-switch-label]").forEach((labelEl) => {
      this.spreadProps(labelEl, this.api.getLabelProps());
    });
    const controlEl = this.queryPart(parts2.control, { root: rootEl, direct: true });
    if (controlEl) {
      this.spreadProps(controlEl, this.api.getControlProps());
      const thumbEl = this.queryPart(parts2.thumb, { root: controlEl, direct: true });
      if (thumbEl) {
        this.spreadProps(thumbEl, this.api.getThumbProps());
      }
    }
  }
};

// hooks/switch.ts
var SwitchHook = createZagLiveHook({
  key: "switchComponent",
  controlledKeys: ["checked"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const switchComponent = new Switch(el, {
      id: el.id,
      ...(() => {
        const binding = mountCheckedBinding(el);
        if ("checked" in binding) {
          return { checked: binding.checked === true };
        }
        return { defaultChecked: binding.defaultChecked === true };
      })(),
      disabled: getBoolean(el, "disabled"),
      name: getString(el, "name"),
      form: getString(el, "form"),
      value: getString(el, "value"),
      dir: getDir(el),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      readOnly: getBoolean(el, "readonly"),
      onCheckedChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: checkedChangePayload(el, details),
          serverEventName: getString(el, "onCheckedChange"),
          clientEventName: getString(el, "onCheckedChangeClient")
        });
        const input = el.querySelector(
          partSelector(corexPart("switch", "hidden-input"))
        );
        if (input) {
          syncCheckedHiddenInput(input, details.checked === true, { markUsed: false });
        }
      }
    });
    dom.add("corex:switch:set-checked", (event) => {
      const { checked } = event.detail;
      switchComponent.api.setChecked(checked);
    });
    dom.add("corex:switch:toggle-checked", () => {
      switchComponent.api.toggleChecked();
    });
    server.add("switch_set_checked", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const checked = readPayloadChecked(payload);
      if (typeof checked === "boolean") switchComponent.api.setChecked(checked);
    });
    server.add("switch_toggle_checked", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      switchComponent.api.toggleChecked();
    });
    server.add("switch_checked", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("switch_checked_response", {
        id: el.id,
        value: switchComponent.api.checked
      });
    });
    server.add("switch_focused", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("switch_focused_response", {
        id: el.id,
        value: switchComponent.api.focused
      });
    });
    server.add("switch_disabled", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("switch_disabled_response", {
        id: el.id,
        value: switchComponent.api.disabled
      });
    });
    return switchComponent;
  },
  update(hook, switchComponent) {
    const checkedPatch = readUpdatedServerChecked(hook.el, hook.beforeAttrs);
    switchComponent.updateProps({
      id: hook.el.id,
      ..."checked" in checkedPatch ? { checked: checkedPatch.checked === true } : {},
      disabled: getBoolean(hook.el, "disabled"),
      name: getString(hook.el, "name"),
      form: getString(hook.el, "form"),
      value: getString(hook.el, "value"),
      dir: getDir(hook.el),
      invalid: getBoolean(hook.el, "invalid"),
      required: getBoolean(hook.el, "required"),
      readOnly: getBoolean(hook.el, "readonly")
    });
  }
});
export {
  SwitchHook as Switch,
  checkedChangePayload
};
