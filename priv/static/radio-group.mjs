import {
  isFocusVisible,
  trackFocusVisible
} from "./chunks/chunk-KM66DJG6.mjs";
import {
  dispatchFormInputEvents,
  hiddenInputPropsWithoutChecked,
  notifyPhoenixFormChange,
  reapplyLiveViewValueInputUsage
} from "./chunks/chunk-422EUDLN.mjs";
import {
  readStringControlledZagProps,
  readUpdatedServerString
} from "./chunks/chunk-ZGXHBDA3.mjs";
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
  VanillaMachine,
  canPushEvent,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  dispatchInputCheckedEvent,
  getBoolean,
  getDir,
  getString,
  isEqual,
  isLeftClick,
  isSafari,
  partSelector,
  resizeObserverBorderBox,
  syncInputFormAssociation,
  toPx,
  trackFormControl,
  visuallyHiddenStyle
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+radio-group@2.0.0-next.4/node_modules/@zag-js/radio-group/dist/radio-group.anatomy.mjs
var anatomy = createAnatomy("radio-group").parts("root", "label", "item", "itemText", "itemControl", "indicator");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+radio-group@2.0.0-next.4/node_modules/@zag-js/radio-group/dist/radio-group.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getItemId = (ctx, value) => ctx.ids?.item?.(value) ?? `${ctx.id}:radio:${value}`;
var getItemHiddenInputId = (ctx, value) => ctx.ids?.itemHiddenInput?.(value) ?? `${ctx.id}:radio-input:${value}`;
var getItemLabelId = (ctx, value) => ctx.ids?.itemLabel?.(value) ?? `${ctx.id}:radio-label:${value}`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getItemHiddenInputEl = (ctx, value) => ctx.getById(getItemHiddenInputId(ctx, value));
var getIndicatorEl = (ctx) => ctx.query(ctx.selector(parts.indicator));
var getFirstEnabledInputEl = (ctx) => getRootEl(ctx)?.querySelector("input:not(:disabled)");
var getFirstEnabledAndCheckedInputEl = (ctx) => getRootEl(ctx)?.querySelector("input:not(:disabled):checked");
var getInputEls = (ctx) => {
  return ctx.queryAll(`${ctx.selector(parts.item)} input[type=radio]`);
};
var getRadioEl = (ctx, value) => {
  if (!value) return;
  return ctx.getById(getItemId(ctx, value));
};
var getOffsetRect = (el) => ({
  x: el?.offsetLeft ?? 0,
  y: el?.offsetTop ?? 0,
  width: el?.offsetWidth ?? 0,
  height: el?.offsetHeight ?? 0
});

// ../node_modules/.pnpm/@zag-js+radio-group@2.0.0-next.4/node_modules/@zag-js/radio-group/dist/radio-group.connect.mjs
function connect(service, normalize) {
  const { context, send, computed, prop, scope } = service;
  const groupDisabled = computed("isDisabled");
  const groupInvalid = !!prop("invalid");
  const readOnly = !!prop("readOnly");
  function getRootState() {
    return {
      disabled: groupDisabled,
      invalid: groupInvalid,
      required: !!prop("required"),
      readOnly,
      orientation: prop("orientation")
    };
  }
  function getItemState(props) {
    return {
      value: props.value,
      invalid: !!props.invalid || !!groupInvalid,
      disabled: !!props.disabled || groupDisabled,
      checked: context.get("value") === props.value,
      focused: context.get("focusedValue") === props.value,
      focusVisible: context.get("focusVisibleValue") === props.value,
      hovered: context.get("hoveredValue") === props.value,
      active: context.get("activeValue") === props.value
    };
  }
  const indicatorRect = context.get("indicatorRect");
  const indicatorPending = context.get("ssr") || indicatorRect != null && isRectEmpty(indicatorRect);
  function getItemDataAttrs(props) {
    const itemState = getItemState(props);
    return {
      "data-focus": dataAttr(itemState.focused),
      "data-focus-visible": dataAttr(itemState.focusVisible),
      "data-disabled": dataAttr(itemState.disabled),
      "data-readonly": dataAttr(readOnly),
      "data-state": itemState.checked ? "checked" : "unchecked",
      "data-hover": dataAttr(itemState.hovered),
      "data-invalid": dataAttr(itemState.invalid),
      "data-orientation": prop("orientation"),
      "data-indicator-pending": dataAttr(indicatorPending)
    };
  }
  const focus = () => {
    (getFirstEnabledAndCheckedInputEl(scope) ?? getFirstEnabledInputEl(scope))?.focus();
  };
  return {
    focus,
    value: context.get("value"),
    setValue(value) {
      send({
        type: "SET_VALUE",
        value,
        isTrusted: false
      });
    },
    clearValue() {
      send({
        type: "SET_VALUE",
        value: null,
        isTrusted: false
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        role: "radiogroup",
        "aria-labelledby": getLabelId(scope),
        "aria-required": rootState.required || void 0,
        "aria-disabled": rootState.disabled || void 0,
        "aria-readonly": rootState.readOnly || void 0,
        "data-orientation": rootState.orientation,
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-required": dataAttr(rootState.required),
        "aria-orientation": rootState.orientation,
        dir: prop("dir"),
        style: { position: "relative" }
      });
    },
    getLabelProps() {
      return normalize.element({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-disabled": dataAttr(groupDisabled),
        "data-invalid": dataAttr(groupInvalid),
        "data-required": dataAttr(prop("required")),
        id: getLabelId(scope),
        onClick: focus
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.label({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        id: getItemId(scope, props.value),
        htmlFor: getItemHiddenInputId(scope, props.value),
        ...getItemDataAttrs(props),
        onPointerMove() {
          if (itemState.disabled) return;
          if (itemState.hovered) return;
          send({
            type: "SET_HOVERED",
            value: props.value,
            hovered: true
          });
        },
        onPointerLeave() {
          if (itemState.disabled) return;
          send({
            type: "SET_HOVERED",
            value: null
          });
        },
        onPointerDown(event) {
          if (itemState.disabled) return;
          if (!isLeftClick(event)) return;
          if (itemState.focused && event.pointerType === "mouse") event.preventDefault();
          send({
            type: "SET_ACTIVE",
            value: props.value,
            active: true
          });
        },
        onPointerUp() {
          if (itemState.disabled) return;
          send({
            type: "SET_ACTIVE",
            value: null
          });
        },
        onClick() {
          if (!itemState.disabled && isSafari()) getItemHiddenInputEl(scope, props.value)?.focus();
        }
      });
    },
    getItemTextProps(props) {
      return normalize.element({
        ...parts.itemText.attrs(scope.id),
        dir: prop("dir"),
        id: getItemLabelId(scope, props.value),
        ...getItemDataAttrs(props)
      });
    },
    getItemControlProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemControl.attrs(scope.id),
        dir: prop("dir"),
        "data-active": dataAttr(itemState.active),
        "aria-hidden": true,
        ...getItemDataAttrs(props)
      });
    },
    getItemHiddenInputProps(props) {
      const itemState = getItemState(props);
      return normalize.input({
        id: getItemHiddenInputId(scope, props.value),
        type: "radio",
        name: prop("name") || prop("id"),
        form: prop("form"),
        value: props.value,
        required: prop("required"),
        "aria-labelledby": getItemLabelId(scope, props.value),
        "aria-invalid": itemState.invalid || void 0,
        onClick(event) {
          if (readOnly) {
            event.preventDefault();
            return;
          }
          if (event.currentTarget.checked) send({
            type: "SET_VALUE",
            value: props.value,
            isTrusted: true
          });
        },
        onBlur() {
          send({
            type: "SET_FOCUSED",
            value: null,
            focused: false,
            focusVisible: false
          });
        },
        onFocus() {
          const focusVisible = isFocusVisible();
          send({
            type: "SET_FOCUSED",
            value: props.value,
            focused: true,
            focusVisible
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (event.key === " ") send({
            type: "SET_ACTIVE",
            value: props.value,
            active: true
          });
        },
        onKeyUp(event) {
          if (event.defaultPrevented) return;
          if (event.key === " ") send({
            type: "SET_ACTIVE",
            value: null
          });
        },
        disabled: itemState.disabled,
        defaultChecked: itemState.checked,
        style: visuallyHiddenStyle
      });
    },
    getIndicatorProps() {
      const rect = context.get("indicatorRect");
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        hidden: context.get("value") == null || isRectEmpty(rect),
        "data-disabled": dataAttr(groupDisabled),
        "data-orientation": prop("orientation"),
        "data-instant": dataAttr(context.get("indicatorInstant")),
        style: {
          "--left": toPx(rect?.x),
          "--top": toPx(rect?.y),
          "--width": toPx(rect?.width),
          "--height": toPx(rect?.height),
          position: "absolute",
          [prop("orientation") === "horizontal" ? "left" : "top"]: prop("orientation") === "horizontal" ? "var(--left)" : "var(--top)"
        }
      });
    }
  };
}
var isRectEmpty = (rect) => rect == null || rect.width === 0 && rect.height === 0 && rect.x === 0 && rect.y === 0;

// ../node_modules/.pnpm/@zag-js+radio-group@2.0.0-next.4/node_modules/@zag-js/radio-group/dist/radio-group.machine.mjs
var { not } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      orientation: "vertical",
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          prop("onValueChange")?.({ value });
        }
      })),
      activeValue: bindable(() => ({ defaultValue: null })),
      focusedValue: bindable(() => ({ defaultValue: null })),
      focusVisibleValue: bindable(() => ({ defaultValue: null })),
      hoveredValue: bindable(() => ({ defaultValue: null })),
      indicatorRect: bindable(() => ({ defaultValue: null })),
      indicatorInstant: bindable(() => ({ defaultValue: false })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      ssr: bindable(() => ({ defaultValue: true }))
    };
  },
  refs() {
    return {
      indicatorCleanup: null,
      indicatorFrame: AnimationFrame.create(),
      focusVisibleValue: null
    };
  },
  computed: { isDisabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled") },
  entry: ["syncIndicatorRect", "syncSsr"],
  exit: ["cleanupObserver", "cancelIndicatorFrame"],
  effects: ["trackFormControlState", "trackFocusVisible"],
  watch({ track, action, context }) {
    track([() => context.get("value")], () => {
      action(["syncIndicatorRect", "syncInputElements"]);
    });
  },
  on: {
    SET_VALUE: [{
      guard: not("isTrusted"),
      actions: ["setValue", "dispatchChangeEvent"]
    }, { actions: ["setValue"] }],
    SET_HOVERED: { actions: ["setHovered"] },
    SET_ACTIVE: { actions: ["setActive"] },
    SET_FOCUSED: { actions: ["setFocused"] },
    INDICATOR_RESIZE: [{
      guard: "isIndicatorTransitioning",
      actions: ["setResizedIndicatorRect"]
    }, { actions: ["snapIndicator", "setResizedIndicatorRect"] }]
  },
  states: { idle: {} },
  implementations: {
    guards: {
      isTrusted: ({ event }) => !!event.isTrusted,
      isIndicatorTransitioning: ({ event }) => !!event.transitioning
    },
    effects: {
      trackFormControlState({ context, scope }) {
        return trackFormControl(getRootEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            context.set("value", context.initial("value"));
          }
        });
      },
      trackFocusVisible({ scope }) {
        return trackFocusVisible({ root: scope.getRootNode?.() });
      }
    },
    actions: {
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      setHovered({ context, event }) {
        context.set("hoveredValue", event.value);
      },
      setActive({ context, event }) {
        context.set("activeValue", event.value);
      },
      setFocused({ context, event }) {
        context.set("focusedValue", event.value);
        const focusVisibleValue = event.value != null && event.focusVisible ? event.value : null;
        context.set("focusVisibleValue", focusVisibleValue);
      },
      snapIndicator({ context, refs }) {
        const frame = refs.get("indicatorFrame");
        context.set("indicatorInstant", true);
        frame.request(() => frame.request(() => context.set("indicatorInstant", false)));
      },
      cancelIndicatorFrame({ refs }) {
        refs.get("indicatorFrame").cancel();
      },
      syncInputElements({ context, scope }) {
        getInputEls(scope).forEach((input) => {
          input.checked = input.value === context.get("value");
        });
      },
      cleanupObserver({ refs }) {
        refs.get("indicatorCleanup")?.();
      },
      syncSsr({ context }) {
        context.set("ssr", false);
      },
      setResizedIndicatorRect({ context, event }) {
        context.set("indicatorRect", event.rect);
      },
      syncIndicatorRect({ context, scope, refs, send }) {
        refs.get("indicatorCleanup")?.();
        const indicatorEl = getIndicatorEl(scope);
        if (!indicatorEl) return;
        const value = context.get("value");
        const radioEl = getRadioEl(scope, value);
        if (value == null || !radioEl) {
          context.set("indicatorRect", null);
          return;
        }
        context.set("indicatorRect", getOffsetRect(radioEl));
        const onResize = () => {
          const rect = getOffsetRect(radioEl);
          if (isEqual(context.get("indicatorRect"), rect)) return;
          send({
            type: "INDICATOR_RESIZE",
            rect,
            transitioning: indicatorEl.getAnimations?.().length > 0
          });
        };
        const indicatorCleanup = resizeObserverBorderBox.observe(radioEl, onResize);
        refs.set("indicatorCleanup", indicatorCleanup);
      },
      dispatchChangeEvent({ context, scope }) {
        getInputEls(scope).forEach((inputEl) => {
          const checked = inputEl.value === context.get("value");
          if (checked === inputEl.checked) return;
          dispatchInputCheckedEvent(inputEl, { checked });
        });
      }
    }
  }
});

// components/radio-group.ts
var parts2 = anatomy.build();
var RadioGroup = class extends Component {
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
    const indicatorEl = this.queryPart(parts2.indicator);
    if (indicatorEl) this.spreadProps(indicatorEl, this.api.getIndicatorProps());
    this.el.querySelectorAll("[data-radio-group-item]").forEach((itemEl) => {
      const value = itemEl.dataset.value;
      if (value == null) return;
      const disabled = itemEl.dataset.disabled === "true";
      const invalid = itemEl.dataset.invalid === "true";
      this.spreadProps(itemEl, this.api.getItemProps({ value, disabled, invalid }));
      const textEl = this.queryPart(parts2.itemText, { root: itemEl });
      if (textEl)
        this.spreadProps(
          textEl,
          this.api.getItemTextProps({ value, disabled, invalid })
        );
      const controlEl = this.queryPart(parts2.itemControl, { root: itemEl });
      if (controlEl)
        this.spreadProps(
          controlEl,
          this.api.getItemControlProps({
            value,
            disabled,
            invalid
          })
        );
      const hiddenInputEl = this.queryPart(
        corexPart("radio-group", "item-hidden-input"),
        { root: itemEl }
      );
      if (hiddenInputEl instanceof HTMLInputElement) {
        this.spreadProps(
          hiddenInputEl,
          hiddenInputPropsWithoutChecked(
            this.api.getItemHiddenInputProps({
              value,
              disabled,
              invalid
            })
          )
        );
        hiddenInputEl.checked = this.api.value === value;
        syncInputFormAssociation(hiddenInputEl, this.el);
      }
    });
  }
};

// lib/form-field-feedback.ts
function isCorexFormField(el) {
  return getBoolean(el, "formField");
}
function setHostDataInvalid(el, invalid) {
  if (invalid) {
    el.setAttribute("data-invalid", "");
  } else {
    el.removeAttribute("data-invalid");
  }
}
function setScopeErrorsVisible(el, scope, visible) {
  el.querySelectorAll(`[data-${scope}-error]`).forEach((node) => {
    node.hidden = !visible;
  });
}
function clearCorexFormFieldFeedback(el, scope) {
  setHostDataInvalid(el, false);
  setScopeErrorsVisible(el, scope, false);
}
function hasCorexFormFieldValue(value) {
  return value != null && value !== "";
}

// hooks/radio-group.ts
function syncRadioGroupValueInputForPhoenix(el, value, options = {}) {
  const valueInput = el.querySelector(
    partSelector(corexPart("radio-group", "value-input"))
  );
  if (!valueInput) return;
  notifyPhoenixFormChange(valueInput, value ?? "", options);
}
function valueChangePayload(el, details) {
  return {
    id: el.id,
    value: details.value
  };
}
var RadioGroupHook = createZagLiveHook({
  key: "radioGroup",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const zag = new RadioGroup(el, {
      id: el.id,
      ...readStringControlledZagProps(el, "value", "defaultValue"),
      name: getString(el, "name"),
      form: getString(el, "form"),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      readOnly: getBoolean(el, "readonly"),
      dir: getDir(el),
      orientation: getString(el, "orientation"),
      onValueChange: (details) => {
        const selected = details.value;
        el.querySelectorAll(
          partSelector(corexPart("radio-group", "item-hidden-input"))
        ).forEach((input) => {
          const on = input.value === selected;
          if (input.checked !== on) input.checked = on;
          syncInputFormAssociation(input, el);
        });
        syncRadioGroupValueInputForPhoenix(el, selected);
        if (isCorexFormField(el) && hasCorexFormFieldValue(selected)) {
          clearCorexFormFieldFeedback(el, "radio-group");
          zag.updateProps({ invalid: false });
        }
        const valueInput2 = el.querySelector(
          partSelector(corexPart("radio-group", "value-input"))
        );
        if (!valueInput2) {
          const checked = el.querySelector(
            "[data-radio-group-item-hidden-input]:checked"
          );
          if (checked) {
            reapplyLiveViewValueInputUsage(checked);
            dispatchFormInputEvents(checked);
          }
        }
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: valueChangePayload(el, details),
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      }
    });
    queueMicrotask(() => {
      if (!isCorexFormField(el)) return;
      syncRadioGroupValueInputForPhoenix(el, zag.api.value ?? null, { markUsed: false });
    });
    const valueInput = el.querySelector(
      partSelector(corexPart("radio-group", "value-input"))
    );
    if (valueInput) syncInputFormAssociation(valueInput, el);
    const emitValue = createValueEmitter(
      { el, pushEvent, canPushServer: canPush },
      {
        getValue: () => zag.api.value,
        serverEventName: "radio_group_value_response",
        domEventName: "radio-group-value"
      }
    );
    dom.add("corex:radio-group:set-value", (event) => {
      zag.api.setValue(event.detail.value);
    });
    dom.add("corex:radio-group:clear-value", () => {
      zag.api.clearValue();
    });
    dom.add("corex:radio-group:focus", () => {
      zag.api.focus();
    });
    dom.add("corex:radio-group:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    server.add("radio_group_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setValue(payload.value);
    });
    server.add("radio_group_clear_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearValue();
    });
    server.add("radio_group_focus", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.focus();
    });
    server.add("radio_group_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedServerString(el, hook.beforeAttrs);
    zag.updateProps({
      id: el.id,
      ...valuePatch,
      name: getString(el, "name"),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      readOnly: getBoolean(el, "readonly"),
      orientation: getString(el, "orientation"),
      dir: getDir(el)
    });
    zag.render();
    if ("value" in valuePatch) {
      syncRadioGroupValueInputForPhoenix(el, valuePatch.value ?? null, { markUsed: false });
    }
  }
});
export {
  RadioGroupHook as RadioGroup,
  valueChangePayload
};
