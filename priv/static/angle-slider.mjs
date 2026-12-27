import "./chunks/chunk-AWAO67BS.mjs";
import {
  trackDrag
} from "./chunks/chunk-OQYR57F5.mjs";
import "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import {
  notifyPhoenixFormChange,
  syncHiddenInputValue
} from "./chunks/chunk-C4HPXJE2.mjs";
import {
  dispatchInputValueEvent
} from "./chunks/chunk-HB7DKNR2.mjs";
import {
  AnimationFrame,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  bindProps,
  canPushEvent,
  corexPart,
  createAnatomy,
  createMachine,
  createRect,
  dataAttr,
  emitResponse,
  getBoolean,
  getDir,
  getEventMove,
  getEventPoint,
  getNativeEvent,
  getPointAngle,
  getString,
  idMatches,
  isLeftClick,
  mod,
  notifyChange,
  parseRespondTo,
  partSelector,
  readPayloadId,
  readUpdatedProps,
  requireBindings,
  roundToStepPrecision,
  snapValueToStep,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+angle-slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/angle-slider/dist/angle-slider.anatomy.mjs
var anatomy = createAnatomy("angle-slider").parts("root", "label", "thumb", "valueText", "control", "track", "markerGroup", "marker", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+angle-slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/angle-slider/dist/angle-slider.dom.mjs
var getThumbId = (ctx) => ctx.ids?.thumb ?? `${ctx.id}:thumb`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:input`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getThumbEl = (ctx) => ctx.query(ctx.selector(parts.thumb));

// ../node_modules/.pnpm/@zag-js+angle-slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/angle-slider/dist/angle-slider.utils.mjs
function mirrorAngle(angle) {
  return (360 - angle) % 360;
}
function getAngle(controlEl, point, angularOffset, dir) {
  const rect = createRect(controlEl.getBoundingClientRect());
  let angle = getPointAngle(rect, point);
  if (angularOffset != null) return angle - angularOffset;
  if (dir === "rtl") angle = mirrorAngle(angle);
  return angle;
}
function getPointerValue(controlEl, point, angularOffset, value, dir) {
  if (angularOffset == null) return getAngle(controlEl, point, null, dir);
  const angle = getAngle(controlEl, point);
  const clickAngle = value + angularOffset;
  return dir === "rtl" ? value + clickAngle - angle : angle - angularOffset;
}
function getDisplayAngle(value, dir) {
  return dir === "rtl" ? mirrorAngle(value) : value;
}
function clampAngle(degree) {
  return Math.min(Math.max(degree, 0), 359);
}
function constrainAngle(degree, step) {
  return roundToStepPrecision(mod(Math.round(degree / step) * step, 360), step);
}
function snapAngleToStep(value, step) {
  return snapValueToStep(value, 0, 359, step);
}

// ../node_modules/.pnpm/@zag-js+angle-slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/angle-slider/dist/angle-slider.connect.mjs
function connect(service, normalize) {
  const { state, send, context, prop, computed, scope } = service;
  const dragging = state.matches("dragging");
  const value = context.get("value");
  const valueAsDegree = computed("valueAsDegree");
  const dir = prop("dir");
  const displayAngle = getDisplayAngle(value, dir);
  const disabled = !!prop("disabled");
  const invalid = !!prop("invalid");
  const readOnly = !!prop("readOnly");
  const interactive = computed("interactive");
  const ariaLabel = prop("aria-label");
  const ariaLabelledBy = prop("aria-labelledby");
  function getRootState() {
    return {
      disabled,
      invalid,
      readOnly
    };
  }
  function getMarkerState(props) {
    const { value: markerValue } = props;
    let markerState;
    if (markerValue < value) markerState = "under-value";
    else if (markerValue > value) markerState = "over-value";
    else markerState = "at-value";
    return {
      value: markerValue,
      disabled,
      state: markerState
    };
  }
  return {
    value,
    valueAsDegree,
    dragging,
    setValue(value2) {
      send({
        type: "VALUE.SET",
        value: value2,
        src: "script"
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
        "data-readonly": dataAttr(rootState.readOnly),
        style: {
          "--value": value,
          "--angle": `${displayAngle}deg`
        }
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        onClick(event) {
          if (!interactive) return;
          event.preventDefault();
          getThumbEl(scope)?.focus({ focusVisible: false });
        }
      });
    },
    getHiddenInputProps() {
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        type: "hidden",
        value,
        name: prop("name"),
        disabled,
        id: getHiddenInputId(scope),
        dir: prop("dir")
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        role: "presentation",
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          const point = getEventPoint(event);
          const controlEl = event.currentTarget;
          const thumbEl = getThumbEl(scope);
          const composedPath = getNativeEvent(event).composedPath();
          const isOverThumb = thumbEl && composedPath.includes(thumbEl);
          let angularOffset = null;
          if (isOverThumb) angularOffset = getAngle(controlEl, point) - value;
          send({
            type: "CONTROL.POINTER_DOWN",
            point,
            angularOffset,
            pointerId: event.pointerId,
            src: isOverThumb ? "drag" : "track-click"
          });
          event.stopPropagation();
        },
        style: {
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getThumbProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.thumb.attrs(scope.id),
        id: getThumbId(scope),
        role: "slider",
        dir: prop("dir"),
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy ?? prop("field")?.labelId ?? getLabelId(scope),
        "aria-describedby": prop("field")?.ariaDescribedby,
        "aria-valuemax": 360,
        "aria-valuemin": 0,
        "aria-valuenow": value,
        tabIndex: rootState.readOnly || interactive ? 0 : void 0,
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        onFocus() {
          send({ type: "THUMB.FOCUS" });
        },
        onBlur() {
          send({ type: "THUMB.BLUR" });
        },
        onKeyDown(event) {
          if (!interactive) return;
          const move = getEventMove(event, { dir: prop("dir") });
          if (!move) return;
          if ("bound" in move) send({
            type: move.bound === "min" ? "THUMB.HOME" : "THUMB.END",
            src: "keyboard"
          });
          else {
            const step = move.size === "large" ? prop("step") * 10 : prop("step");
            send({
              type: move.direction > 0 ? "THUMB.ARROW_INC" : "THUMB.ARROW_DEC",
              step,
              src: "keyboard"
            });
          }
          event.preventDefault();
        },
        style: { rotate: `var(--angle)` }
      });
    },
    getValueTextProps() {
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir: prop("dir")
      });
    },
    getMarkerGroupProps() {
      return normalize.element({
        ...parts.markerGroup.attrs(scope.id),
        dir: prop("dir")
      });
    },
    getMarkerState,
    getMarkerProps(props) {
      const markerState = getMarkerState(props);
      const markerDisplayAngle = getDisplayAngle(props.value, dir);
      return normalize.element({
        ...parts.marker.attrs(scope.id),
        dir: prop("dir"),
        "data-value": markerState.value,
        "data-state": markerState.state,
        "data-disabled": dataAttr(markerState.disabled),
        style: {
          "--marker-value": props.value,
          "--marker-display-value": markerDisplayAngle,
          rotate: `calc(var(--marker-display-value) * 1deg)`
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+angle-slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/angle-slider/dist/angle-slider.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      step: 1,
      defaultValue: 0,
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  context({ prop, bindable, getEvent }) {
    return { value: bindable(() => ({
      defaultValue: prop("defaultValue"),
      value: prop("value"),
      onChange(value) {
        const reason = getEvent().src;
        prop("onValueChange")?.({
          value,
          valueAsDegree: `${value}deg`,
          reason
        });
      }
    })) };
  },
  refs() {
    return {
      thumbDragOffset: null,
      pointerReason: void 0,
      focusFrame: AnimationFrame.create()
    };
  },
  computed: {
    interactive: ({ prop }) => !(prop("disabled") || prop("readOnly")),
    valueAsDegree: ({ context }) => `${context.get("value")}deg`
  },
  watch({ track, context, action }) {
    track([() => context.get("value")], () => {
      action(["syncInputElement"]);
    });
  },
  initialState() {
    return "idle";
  },
  exit: ["cancelFocusFrame"],
  on: { "VALUE.SET": { actions: ["setValue"] } },
  states: {
    idle: { on: {
      "CONTROL.POINTER_DOWN": {
        target: "dragging",
        actions: [
          "setThumbDragOffset",
          "setPointerReason",
          "setPointerValue",
          "focusThumb"
        ]
      },
      "THUMB.FOCUS": { target: "focused" }
    } },
    focused: { on: {
      "CONTROL.POINTER_DOWN": {
        target: "dragging",
        actions: [
          "setThumbDragOffset",
          "setPointerReason",
          "setPointerValue",
          "focusThumb"
        ]
      },
      "THUMB.ARROW_DEC": { actions: ["decrementValue", "invokeOnChangeEnd"] },
      "THUMB.ARROW_INC": { actions: ["incrementValue", "invokeOnChangeEnd"] },
      "THUMB.HOME": { actions: ["setValueToMin", "invokeOnChangeEnd"] },
      "THUMB.END": { actions: ["setValueToMax", "invokeOnChangeEnd"] },
      "THUMB.BLUR": { target: "idle" }
    } },
    dragging: {
      entry: ["focusThumb"],
      effects: ["trackDrag"],
      on: {
        "DOC.POINTER_UP": {
          target: "focused",
          actions: [
            "invokeOnChangeEnd",
            "clearThumbDragOffset",
            "clearPointerReason"
          ]
        },
        "DOC.POINTER_MOVE": { actions: ["setDragReason", "setPointerValue"] }
      }
    }
  },
  implementations: {
    effects: { trackDrag({ scope, send, event, refs }) {
      return trackDrag(scope.getDoc(), {
        startPoint: event.point,
        pointerId: event.pointerId,
        onMove({ point }) {
          send({
            type: "DOC.POINTER_MOVE",
            point,
            src: "drag"
          });
        },
        onEnd() {
          send({
            type: "DOC.POINTER_UP",
            src: refs.get("pointerReason")
          });
        }
      });
    } },
    actions: {
      syncInputElement({ scope, context }) {
        dispatchInputValueEvent(getHiddenInputEl(scope), { value: context.get("value") });
      },
      invokeOnChangeEnd({ context, prop, computed, event }) {
        const reason = event.src;
        prop("onValueChangeEnd")?.({
          value: context.get("value"),
          valueAsDegree: computed("valueAsDegree"),
          reason
        });
      },
      setPointerReason({ refs, event }) {
        refs.set("pointerReason", event.src);
      },
      setDragReason({ refs }) {
        refs.set("pointerReason", "drag");
      },
      clearPointerReason({ refs }) {
        refs.set("pointerReason", void 0);
      },
      setPointerValue({ scope, event, context, prop, refs }) {
        const controlEl = getControlEl(scope);
        if (!controlEl) return;
        const angularOffset = refs.get("thumbDragOffset");
        const value = context.get("value");
        const deg = getPointerValue(controlEl, event.point, angularOffset, value, prop("dir"));
        context.set("value", constrainAngle(deg, prop("step")));
      },
      setValueToMin({ context }) {
        context.set("value", 0);
      },
      setValueToMax({ context }) {
        context.set("value", 359);
      },
      setValue({ context, event }) {
        context.set("value", clampAngle(event.value));
      },
      decrementValue({ context, event, prop }) {
        const value = snapAngleToStep(context.get("value") - event.step, prop("step"));
        context.set("value", value);
      },
      incrementValue({ context, event, prop }) {
        const value = snapAngleToStep(context.get("value") + event.step, prop("step"));
        context.set("value", value);
      },
      focusThumb({ scope, refs }) {
        refs.get("focusFrame").request(() => {
          getThumbEl(scope)?.focus({
            preventScroll: true,
            focusVisible: false
          });
        });
      },
      cancelFocusFrame({ refs }) {
        refs.get("focusFrame").cancel();
      },
      setThumbDragOffset({ refs, event }) {
        refs.set("thumbDragOffset", event.angularOffset ?? null);
      },
      clearThumbDragOffset({ refs }) {
        refs.set("thumbDragOffset", null);
      }
    }
  }
});

// components/angle-slider.ts
var parts2 = anatomy.build();
var AngleSlider = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("angle-slider", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const hiddenInputEl = this.queryPart(
      corexPart("angle-slider", "hidden-input")
    );
    if (hiddenInputEl instanceof HTMLInputElement) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        String(this.api.value),
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps()
      );
      const submitName = this.el.dataset.submitName;
      const gatedName = this.el.dataset.name;
      if (submitName && !gatedName) {
        hiddenInputEl.removeAttribute("name");
        hiddenInputEl.removeAttribute("form");
      }
    }
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const thumbEl = this.queryPart(parts2.thumb);
    if (thumbEl) this.spreadProps(thumbEl, this.api.getThumbProps());
    const valueTextEl = this.queryPart(parts2.valueText);
    if (valueTextEl) {
      this.spreadProps(valueTextEl, this.api.getValueTextProps());
      const valueSpan = this.queryPart(corexPart("angle-slider", "value"), {
        root: valueTextEl
      });
      const format = this.el.dataset.valueTextAs;
      const nextValue = format === "raw" ? String(this.api.value) : String(this.api.valueAsDegree ?? this.api.value);
      if (valueSpan && valueSpan.textContent !== nextValue) valueSpan.textContent = nextValue;
    }
    const markerGroupEl = this.queryPart(parts2.markerGroup);
    if (markerGroupEl) this.spreadProps(markerGroupEl, this.api.getMarkerGroupProps());
    this.el.querySelectorAll("[data-angle-slider-marker]").forEach((markerEl) => {
      const valueStr = markerEl.dataset.value;
      if (valueStr == null) return;
      const value = Number(valueStr);
      if (Number.isNaN(value)) return;
      this.spreadProps(markerEl, this.api.getMarkerProps({ value }));
    });
  }
};

// hooks/angle-slider.ts
var BINDINGS = requireBindings(SPEC_BINDINGS["angle-slider"], "angle-slider");
function valueChangePayload(el, details) {
  return {
    id: el.id,
    value: details.value,
    valueAsDegree: details.valueAsDegree
  };
}
function formSubmitName(el) {
  return getString(el, "submitName") ?? getString(el, "name");
}
function hiddenInput(el) {
  return el.querySelector(
    partSelector(corexPart("angle-slider", "hidden-input"))
  );
}
function ensureHiddenInputName(el) {
  const input = hiddenInput(el);
  if (!input) return null;
  const name = formSubmitName(el);
  if (name && !input.getAttribute("name")) {
    input.setAttribute("name", name);
  }
  return input;
}
function stripHiddenInputName(el) {
  const input = hiddenInput(el);
  if (!input) return;
  input.removeAttribute("name");
  input.removeAttribute("form");
}
function zagNameForForm(el) {
  return hiddenInput(el)?.getAttribute("name") ?? void 0;
}
function queueFormBubblingInputForPhoenix(el, getZag, opts = {}) {
  queueMicrotask(() => {
    const zag = getZag();
    const input = ensureHiddenInputName(el);
    if (!input) return;
    notifyPhoenixFormChange(input, String(zag.api.value), {
      force: true,
      markUsed: opts.markUsed
    });
  });
}
function shouldGateHiddenName(el) {
  return Boolean(formSubmitName(el)) && getString(el, "name") === void 0;
}
var AngleSliderHook = zagHook({
  key: "angleSlider",
  scope: "angle-slider",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;
    const zag = new AngleSlider(el, {
      id: el.id,
      ...bindProps(el, BINDINGS),
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      invalid: getBoolean(el, "invalid"),
      name: zagNameForForm(el),
      dir: getDir(el),
      "aria-label": getString(el, "aria-label"),
      "aria-labelledby": getString(el, "aria-labelledby"),
      onValueChange: (details) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: valueChangePayload(el, details),
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      },
      onValueChangeEnd: (details) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: valueChangePayload(el, details),
          serverEventName: getString(el, "onValueChangeEnd"),
          clientEventName: getString(el, "onValueChangeEndClient")
        });
        queueFormBubblingInputForPhoenix(el, () => zag);
      }
    });
    const emitValue = (respondTo) => {
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "corex:angle-slider:value-response",
        serverPayload: {
          id: el.id,
          value: zag.api.value,
          valueAsDegree: zag.api.valueAsDegree,
          dragging: zag.api.dragging
        },
        el,
        domEventName: "corex:angle-slider:value",
        domDetail: {
          id: el.id,
          value: zag.api.value,
          valueAsDegree: zag.api.valueAsDegree,
          dragging: zag.api.dragging
        }
      });
    };
    dom.add("corex:angle-slider:set-value", (event) => {
      hook.fieldTouched = true;
      zag.api.setValue(event.detail.value);
      queueFormBubblingInputForPhoenix(el, () => zag);
    });
    dom.add("corex:angle-slider:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    server.add("corex:angle-slider:set-value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setValue(payload.value);
      queueFormBubblingInputForPhoenix(el, () => zag, { markUsed: false });
    });
    server.add("corex:angle-slider:value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    return zag;
  },
  afterInit(hook, zag) {
    if (!hook.fieldTouched && shouldGateHiddenName(hook.el)) {
      stripHiddenInputName(hook.el);
      zag.updateProps({ name: void 0 });
      zag.render();
    }
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedProps(el, BINDINGS, hook.beforeAttrs);
    if (getBoolean(el, "fieldUsed")) {
      hook.fieldTouched = true;
    }
    const name = hook.fieldTouched ? formSubmitName(el) : shouldGateHiddenName(el) ? void 0 : getString(el, "name") ?? formSubmitName(el);
    zag.updateProps({
      id: el.id,
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      invalid: getBoolean(el, "invalid"),
      name,
      dir: getDir(el),
      ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {},
      ...valuePatch.step !== void 0 ? { step: valuePatch.step } : {}
    });
    zag.render();
    if (!hook.fieldTouched && shouldGateHiddenName(el)) {
      stripHiddenInputName(el);
    }
  }
});
export {
  AngleSliderHook as AngleSlider,
  valueChangePayload
};
