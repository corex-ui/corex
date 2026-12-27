import {
  trackPress
} from "./chunks/chunk-AELDXOWT.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import {
  isFocusVisible,
  trackFocusVisible
} from "./chunks/chunk-Q3U7LV3R.mjs";
import {
  syncCheckableHiddenInput,
  syncCheckedHiddenInput
} from "./chunks/chunk-C4HPXJE2.mjs";
import {
  dispatchInputCheckedEvent,
  isInternalChangeEvent,
  setElementChecked,
  trackFormControl
} from "./chunks/chunk-HB7DKNR2.mjs";
import {
  trackRenderedParts
} from "./chunks/chunk-WHJHXKLB.mjs";
import {
  Component,
  VanillaMachine,
  canPushEvent,
  checkedChangePayload,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  dataAttr,
  getEventTarget,
  getNativeEvent,
  getString,
  notifyChange,
  partSelector,
  visuallyHiddenStyle,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+checkbox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/checkbox/dist/checkbox.anatomy.mjs
var anatomy = createAnatomy("checkbox").parts("root", "label", "control", "indicator", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+checkbox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/checkbox/dist/checkbox.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:input`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getLabelEl = (ctx) => ctx.getById(getLabelId(ctx));
var syncHiddenInput = (ctx, checked) => {
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) return;
  setElementChecked(inputEl, checked === true);
  inputEl.indeterminate = checked === "indeterminate";
};

// ../node_modules/.pnpm/@zag-js+checkbox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/checkbox/dist/checkbox.connect.mjs
function connect(service, normalize) {
  const { send, context, prop, computed, scope } = service;
  const rendered = context.get("rendered");
  const disabled = computed("disabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const invalid = !!prop("invalid");
  const focused = !disabled && context.get("focused");
  const focusVisible = !disabled && context.get("focusVisible");
  const checked = computed("checked");
  const indeterminate = computed("indeterminate");
  function getRootState() {
    return {
      checked,
      indeterminate,
      disabled,
      invalid,
      required,
      readOnly,
      focused,
      focusVisible,
      hovered: context.get("hovered"),
      active: context.get("active")
    };
  }
  return {
    checked,
    disabled,
    indeterminate,
    focused,
    checkedState: context.get("checked"),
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
          if (getEventTarget(event) === getHiddenInputEl(scope)) event.stopPropagation();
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
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        "aria-hidden": true
      });
    },
    getIndicatorProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        ...getDataAttrs(rootState),
        dir: prop("dir"),
        hidden: !rootState.indeterminate && !rootState.checked
      });
    },
    getHiddenInputProps() {
      const rootState = getRootState();
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        id: getHiddenInputId(scope),
        type: "checkbox",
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
    "data-state": rootState.indeterminate ? "indeterminate" : rootState.checked ? "checked" : "unchecked",
    "data-invalid": dataAttr(rootState.invalid),
    "data-required": dataAttr(rootState.required)
  };
}

// ../node_modules/.pnpm/@zag-js+checkbox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/checkbox/dist/checkbox.machine.mjs
var { not } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      value: "on",
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      defaultChecked: props.defaultChecked ?? false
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
        onChange(checked) {
          prop("onCheckedChange")?.({ checked });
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
  entry: ["syncInputElement"],
  watch({ track, context, prop, action }) {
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
  computed: {
    indeterminate: ({ context }) => isIndeterminate(context.get("checked")),
    checked: ({ context }) => isChecked(context.get("checked")),
    disabled: ({ context, prop }) => !!prop("disabled") || context.get("fieldsetDisabled")
  },
  states: { ready: {} },
  implementations: {
    guards: {
      isTrusted: ({ event }) => !!event.isTrusted,
      isControlled: ({ prop }) => prop("checked") !== void 0
    },
    effects: {
      trackPressEvent({ context, computed, scope }) {
        if (computed("disabled")) return;
        return trackPress({
          pointerNode: getRootEl(scope),
          keyboardNode: getHiddenInputEl(scope),
          isValidKey: (event) => event.key === " ",
          onPressStart: () => context.set("active", true),
          onPressEnd: () => context.set("active", false)
        });
      },
      trackFocusVisible({ computed, scope }) {
        if (computed("disabled")) return;
        return trackFocusVisible({ root: scope.getRootNode?.() });
      },
      trackFormControlState({ context, scope }) {
        return trackFormControl(getHiddenInputEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            context.set("checked", context.initial("checked"));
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
        syncHiddenInput(scope, context.get("checked"));
      },
      restoreInputElement({ context, scope }) {
        queueMicrotask(() => {
          syncHiddenInput(scope, context.get("checked"));
        });
      },
      removeFocusIfNeeded({ context, prop }) {
        if (prop("disabled") && context.get("focused")) {
          context.set("focused", false);
          context.set("focusVisible", false);
        }
      },
      setChecked({ context, event }) {
        context.set("checked", event.checked);
      },
      toggleChecked({ context, computed }) {
        const checked = isIndeterminate(computed("checked")) ? true : !computed("checked");
        context.set("checked", checked);
      },
      dispatchChangeEvent({ computed, scope }) {
        queueMicrotask(() => {
          const inputEl = getHiddenInputEl(scope);
          dispatchInputCheckedEvent(inputEl, { checked: computed("checked") });
        });
      }
    }
  }
});
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function isChecked(checked) {
  return isIndeterminate(checked) ? false : !!checked;
}

// components/checkbox.ts
var parts2 = anatomy.build();
var Checkbox = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("checkbox", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    const inputEl = this.queryPart(corexPart("checkbox", "hidden-input"), {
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
    const labelEl = this.queryPart(parts2.label, { root: rootEl, direct: true });
    if (labelEl) {
      this.spreadProps(labelEl, this.api.getLabelProps());
    }
    const controlEl = this.queryPart(parts2.control, { root: rootEl, direct: true });
    if (controlEl) {
      this.spreadProps(controlEl, this.api.getControlProps());
      const indicatorEl = this.queryPart(parts2.indicator, { root: controlEl, direct: true });
      if (indicatorEl) {
        this.spreadProps(indicatorEl, this.api.getIndicatorProps());
      }
    }
  }
};

// hooks/checkbox.ts
var CheckboxHook = zagHook({
  scope: "checkbox",
  key: "checkbox",
  component: Checkbox,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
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
          partSelector(corexPart("checkbox", "hidden-input"))
        );
        if (input) {
          syncCheckedHiddenInput(input, details.checked === true, { markUsed: false });
        }
      }
    };
  }
});
export {
  CheckboxHook as Checkbox,
  checkedChangePayload
};
