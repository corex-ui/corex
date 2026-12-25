import "./chunks/chunk-RNN5POQZ.mjs";
import {
  trackDrag
} from "./chunks/chunk-IIFX4CRV.mjs";
import "./chunks/chunk-XWSQJ2K6.mjs";
import "./chunks/chunk-OVJO4I7W.mjs";
import {
  bindProps,
  readUpdatedProps
} from "./chunks/chunk-7I36NYBS.mjs";
import {
  notifyPhoenixFormChange,
  syncHiddenInputValue
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  dispatchInputValueEvent,
  setElementValue,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  resizeObserverBorderBox
} from "./chunks/chunk-PQOQYG4U.mjs";
import {
  emitResponse,
  idMatches,
  notifyChange,
  parseRespondTo,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  ariaAttr,
  callAll,
  canPushEvent,
  clampPercent,
  clampValue,
  corexPart,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getEventMove,
  getEventPoint,
  getNumber,
  getPercentValue,
  getString,
  getValuePercent,
  getValueRanges,
  isEqual,
  isLeftClick,
  isModifierKey,
  isValueWithinRange,
  memo,
  partSelector,
  setValueAtIndex,
  snapValueToStep,
  toPx
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.anatomy.mjs
var anatomy = createAnatomy("slider").parts("root", "label", "thumb", "valueText", "track", "range", "control", "markerGroup", "marker", "draggingIndicator", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.utils.mjs
var NO_DISABLED = /* @__PURE__ */ new Set();
function getThumbBounds(ctx) {
  const { index, values, min, max, gap } = ctx;
  const prevThumb = values[index - 1];
  const nextThumb = values[index + 1];
  return {
    min: prevThumb != null ? prevThumb + gap : min,
    max: nextThumb != null ? nextThumb - gap : max
  };
}
function round(value) {
  return Math.round(value * 1e10) / 1e10;
}
function handleNone(ctx) {
  const { index, value, values } = ctx;
  const bounds = getThumbBounds(ctx);
  const nextValues = values.slice();
  nextValues[index] = round(clampValue(value, bounds.min, bounds.max));
  return {
    values: nextValues,
    index,
    swapped: false
  };
}
function getDisabledBounds(ctx) {
  const { index, values, gap, disabled } = ctx;
  let lower = -Infinity;
  let upper = Infinity;
  for (let i = index - 1; i >= 0; i--) if (disabled.has(i)) {
    lower = values[i] + (index - i) * gap;
    break;
  }
  for (let i = index + 1; i < values.length; i++) if (disabled.has(i)) {
    upper = values[i] - (i - index) * gap;
    break;
  }
  return {
    lower,
    upper
  };
}
function handlePush(ctx) {
  const { index, value, values, min, max, gap } = ctx;
  const nextValues = values.slice();
  const walls = getDisabledBounds(ctx);
  const absoluteMin = Math.max(min + index * gap, walls.lower);
  const absoluteMax = Math.min(max - (values.length - 1 - index) * gap, walls.upper);
  nextValues[index] = round(clampValue(value, absoluteMin, absoluteMax));
  for (let i = index + 1; i < values.length; i++) {
    const minAllowed = nextValues[i - 1] + gap;
    if (nextValues[i] < minAllowed) nextValues[i] = round(minAllowed);
  }
  for (let i = index - 1; i >= 0; i--) {
    const maxAllowed = nextValues[i + 1] - gap;
    if (nextValues[i] > maxAllowed) nextValues[i] = round(maxAllowed);
  }
  return {
    values: nextValues,
    index,
    swapped: false
  };
}
function handleSwap(ctx, startValue) {
  const { index, value, values, gap } = ctx;
  const prevThumb = values[index - 1];
  const nextThumb = values[index + 1];
  const crossingNext = nextThumb != null && value >= nextThumb && value > startValue;
  const crossingPrev = prevThumb != null && value <= prevThumb && value < startValue;
  if (!crossingNext && !crossingPrev) return handleNone(ctx);
  const swapIndex = crossingNext ? index + 1 : index - 1;
  if (ctx.disabled.has(swapIndex)) return handleNone(ctx);
  const nextValues = values.slice();
  const bounds = getThumbBounds({
    ...ctx,
    index: swapIndex
  });
  nextValues[swapIndex] = round(clampValue(value, bounds.min, bounds.max));
  nextValues[index] = values[swapIndex];
  if (crossingNext && nextValues[index] > nextValues[swapIndex] - gap) nextValues[index] = round(nextValues[swapIndex] - gap);
  else if (crossingPrev && nextValues[index] < nextValues[swapIndex] + gap) nextValues[index] = round(nextValues[swapIndex] + gap);
  return {
    values: nextValues,
    index: swapIndex,
    swapped: true
  };
}
function resolveThumbCollision(behavior, index, value, values, min, max, step, minStepsBetweenThumbs, startValue, disabled = NO_DISABLED) {
  if (values.length === 1) return {
    values: [round(clampValue(value, min, max))],
    index: 0,
    swapped: false
  };
  const ctx = {
    behavior,
    index,
    value,
    values,
    min,
    max,
    gap: step * minStepsBetweenThumbs,
    disabled
  };
  switch (behavior) {
    case "push":
      return handlePush(ctx);
    case "swap":
      return handleSwap(ctx, startValue ?? values[index]);
    default:
      return handleNone(ctx);
  }
}
function normalizeValues(params, nextValues) {
  return nextValues.map((value, index) => {
    return constrainValue(params, value, index);
  });
}
function getRangeAtIndex(params, index) {
  const { context, prop } = params;
  const step = prop("step") * prop("minStepsBetweenThumbs");
  return getValueRanges(context.get("value"), prop("min"), prop("max"), step)[index];
}
function constrainValue(params, value, index) {
  const { prop } = params;
  const range = getRangeAtIndex(params, index);
  const snapValue = snapValueToStep(value, prop("min"), prop("max"), prop("step"));
  return clampValue(snapValue, range.min, range.max);
}
function stepThumb(params, delta, index) {
  const { context, prop } = params;
  const idx = index ?? context.get("focusedIndex");
  const values = context.get("value");
  const value = values[idx];
  const scale = prop("scale");
  let next = value + delta;
  if (scale !== "linear") {
    const distance = Math.abs(delta) >= prop("largeStep") ? 0.1 : 0.01;
    const percent = getValuePercent(value, prop("min"), prop("max"), scale) + Math.sign(delta) * distance;
    const scaled = getPercentValue(clampPercent(percent), prop("min"), prop("max"), prop("step"), scale);
    if (scaled !== value) next = scaled;
  }
  return setValueAtIndex(values, idx, constrainValue(params, next, idx));
}
function getClosestIndex(params, pointValue, disabled = NO_DISABLED) {
  const { context } = params;
  const values = context.get("value");
  let closestIndex = -1;
  let minDistance = Infinity;
  for (let i = 0; i < values.length; i++) {
    if (disabled.has(i)) continue;
    const distance = Math.abs(values[i] - pointValue);
    if (distance <= minDistance) {
      closestIndex = i;
      minDistance = distance;
    }
  }
  return closestIndex === -1 ? -1 : selectMovableThumb(params, closestIndex, disabled);
}
function resolveStackedThumb(values, index, pointValue, disabled = NO_DISABLED) {
  const value = values[index];
  const dir = pointValue < value ? -1 : pointValue > value ? 1 : 0;
  if (dir === 0) return index;
  let next = index;
  while (values[next + dir] === value && !disabled.has(next + dir)) next += dir;
  return next;
}
function selectMovableThumb(params, index, disabled = NO_DISABLED) {
  const { context, prop } = params;
  const values = context.get("value");
  const max = prop("max");
  if (values[index] === max) {
    let movableIndex = index;
    while (movableIndex > 0 && values[movableIndex - 1] === max && !disabled.has(movableIndex - 1)) movableIndex -= 1;
    return movableIndex;
  }
  return index;
}
function getOriginPercent(origin, min, max, scale = "linear") {
  if (typeof origin === "number") return clampValue(100 * getValuePercent(origin, min, max, scale), 0, 100);
  switch (origin) {
    case "end":
      return 100;
    case "center":
      return 50;
    default:
      return 0;
  }
}
function getFillSpan(params) {
  const { computed, prop } = params;
  const percents = computed("valuePercent");
  if (percents.length > 1) return [percents[0], percents[percents.length - 1]];
  const origin = getOriginPercent(prop("origin"), prop("min"), prop("max"), prop("scale"));
  const value = percents[0];
  return value < origin ? [value, origin] : [origin, value];
}
function getThumbExtent(params) {
  const { context, prop } = params;
  if (prop("thumbAlignment") !== "contain") return 0;
  const size = context.get("thumbSize");
  return (prop("orientation") === "vertical" ? size?.height : size?.width) ?? 0;
}
var toThumbSize = (size) => {
  if (size == null) return null;
  return typeof size === "number" ? {
    width: size,
    height: size
  } : size;
};

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.dom.mjs
var getHiddenInputId = (ctx, index) => ctx.ids?.hiddenInput?.(index) ?? `${ctx.id}:input:${index}`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getThumbEl = (ctx, index) => ctx.query(`${ctx.selector(parts.thumb)}[data-index="${index}"]`);
var getThumbEls = (ctx) => ctx.queryAll(ctx.selector(parts.thumb));
var isThumbDisabled = (el) => !!el?.hasAttribute("data-disabled");
var getFirstEnabledThumbEl = (ctx) => getThumbEls(ctx).find((el) => !isThumbDisabled(el));
var getDisabledThumbIndices = (ctx) => {
  const indices = /* @__PURE__ */ new Set();
  for (const el of getThumbEls(ctx)) if (isThumbDisabled(el)) indices.add(Number(el.getAttribute("data-index")));
  return indices;
};
var getHiddenInputEl = (ctx, index) => ctx.getById(getHiddenInputId(ctx, index));
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getPointValue = (params, point) => {
  const { prop, scope, refs } = params;
  const controlEl = getControlEl(scope);
  if (!controlEl) return;
  const offset = refs.get("thumbDragOffset");
  const rect = controlEl.getBoundingClientRect();
  const inset = getThumbExtent(params) / 2;
  let percent;
  if (prop("orientation") === "vertical") {
    const length = rect.height - inset * 2;
    percent = length > 0 ? 1 - clampPercent((point.y - (offset?.y ?? 0) - rect.top - inset) / length) : 0;
  } else {
    const length = rect.width - inset * 2;
    const x = length > 0 ? clampPercent((point.x - (offset?.x ?? 0) - rect.left - inset) / length) : 0;
    percent = prop("dir") === "rtl" ? 1 - x : x;
  }
  return getPercentValue(percent, prop("min"), prop("max"), prop("step"), prop("scale"));
};
var dispatchChangeEvent = (ctx, value) => {
  value.forEach((value2, index) => {
    const inputEl = getHiddenInputEl(ctx, index);
    if (!inputEl) return;
    dispatchInputValueEvent(inputEl, { value: value2 });
  });
};

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.style.mjs
function getRangeOffsets(params) {
  const [from, to] = getFillSpan(params);
  const extent = getThumbExtent(params);
  const toEdge = (percent, flip = false) => {
    const inset = percent === 0 || percent === 100 ? 0 : toInset(percent, extent);
    const edge = flip ? 100 - percent : percent;
    if (!inset) return `${edge}%`;
    return flip ? `calc(${edge}% + ${inset}px)` : `calc(${edge}% - ${inset}px)`;
  };
  return {
    start: toEdge(from),
    end: toEdge(to, true)
  };
}
function getRangeStyle(params) {
  const { computed } = params;
  const isVertical = computed("isVertical");
  const isRtl = computed("isRtl");
  if (isVertical) return {
    position: "absolute",
    bottom: "var(--slider-range-start)",
    top: "var(--slider-range-end)"
  };
  return {
    position: "absolute",
    [isRtl ? "right" : "left"]: "var(--slider-range-start)",
    [isRtl ? "left" : "right"]: "var(--slider-range-end)"
  };
}
function toInset(percent, extent) {
  return +(extent * (percent / 100 - 0.5)).toFixed(2);
}
function getThumbOffset(params, value) {
  const { prop } = params;
  const percent = getValuePercent(value, prop("min"), prop("max"), prop("scale")) * 100;
  const inset = toInset(percent, getThumbExtent(params));
  return inset ? `calc(${percent}% - ${inset}px)` : `${percent}%`;
}
function getVisibility(params) {
  const { computed, prop } = params;
  let visibility = "visible";
  if (prop("thumbAlignment") === "contain" && !computed("hasMeasuredThumbSize")) visibility = "hidden";
  return visibility;
}
function getThumbStyle(params, index) {
  const { computed, context } = params;
  const placementProp = computed("isVertical") ? "bottom" : "insetInlineStart";
  const focusedIndex = context.get("focusedIndex");
  return {
    visibility: getVisibility(params),
    position: "absolute",
    transform: "var(--slider-thumb-transform)",
    [placementProp]: `var(--slider-thumb-offset-${index})`,
    zIndex: focusedIndex === index ? 1 : void 0
  };
}
function getControlStyle() {
  return {
    touchAction: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    position: "relative"
  };
}
function getRootStyle(params) {
  const { context, computed } = params;
  const isVertical = computed("isVertical");
  const isRtl = computed("isRtl");
  const range = getRangeOffsets(params);
  const thumbSize = context.get("thumbSize");
  return {
    ...context.get("value").reduce((styles, value, index) => {
      const offset = getThumbOffset(params, value);
      return {
        ...styles,
        [`--slider-thumb-offset-${index}`]: offset
      };
    }, {}),
    "--slider-thumb-width": toPx(thumbSize?.width),
    "--slider-thumb-height": toPx(thumbSize?.height),
    "--slider-thumb-transform": isVertical ? "translateY(50%)" : isRtl ? "translateX(50%)" : "translateX(-50%)",
    "--slider-range-start": range.start,
    "--slider-range-end": range.end
  };
}
function getMarkerStyle(params, value) {
  const { computed } = params;
  const isHorizontal = computed("isHorizontal");
  const isRtl = computed("isRtl");
  return {
    visibility: getVisibility(params),
    position: "absolute",
    pointerEvents: "none",
    [isHorizontal ? "insetInlineStart" : "bottom"]: getThumbOffset(params, value),
    translate: "var(--translate-x) var(--translate-y)",
    "--translate-x": isHorizontal ? isRtl ? "50%" : "-50%" : "0%",
    "--translate-y": !isHorizontal ? "50%" : "0%"
  };
}
function getMarkerGroupStyle() {
  return {
    userSelect: "none",
    WebkitUserSelect: "none",
    pointerEvents: "none",
    position: "relative"
  };
}

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.connect.mjs
function connect(service, normalize2) {
  const { state, send, context, prop, computed, scope } = service;
  const sliderValue = context.get("value");
  const focusedIndex = context.get("focusedIndex");
  const focused = state.matches("focus");
  const dragging = state.matches("dragging");
  const disabled = computed("isDisabled");
  const invalid = !!prop("invalid");
  const readOnly = !!prop("readOnly");
  const interactive = computed("isInteractive");
  function getValuePercentFn(value) {
    return getValuePercent(value, prop("min"), prop("max"), prop("scale"));
  }
  function getPercentValueFn(percent) {
    return getPercentValue(percent, prop("min"), prop("max"), prop("step"), prop("scale"));
  }
  function getRootState() {
    return {
      disabled,
      readOnly,
      invalid,
      dragging,
      focused,
      orientation: prop("orientation")
    };
  }
  const stateAttrs = {
    dir: prop("dir"),
    "data-disabled": dataAttr(disabled),
    "data-readonly": dataAttr(readOnly),
    "data-orientation": prop("orientation"),
    "data-dragging": dataAttr(dragging),
    "data-invalid": dataAttr(invalid),
    "data-focus": dataAttr(focused)
  };
  function getThumbState(props) {
    const { index } = props;
    return {
      index,
      value: sliderValue[index],
      disabled: disabled || !!props.disabled,
      focused: focused && focusedIndex === index,
      dragging: dragging && focusedIndex === index
    };
  }
  function getMarkerState(props) {
    const { value } = props;
    let markerState;
    if (value < sliderValue[0]) markerState = "under-value";
    else if (value > sliderValue[sliderValue.length - 1]) markerState = "over-value";
    else markerState = "at-value";
    const [fillFrom, fillTo] = getFillSpan(service);
    const percent = getValuePercentFn(value) * 100;
    return {
      value,
      disabled,
      state: markerState,
      inRange: percent >= fillFrom && percent <= fillTo
    };
  }
  return {
    value: sliderValue,
    dragging,
    focused,
    setValue(value) {
      send({
        type: "SET_VALUE",
        value,
        src: "script"
      });
    },
    getThumbValue(index) {
      return sliderValue[index];
    },
    setThumbValue(index, value) {
      send({
        type: "SET_VALUE",
        index,
        value,
        src: "script"
      });
    },
    getValuePercent: getValuePercentFn,
    getPercentValue: getPercentValueFn,
    getThumbPercent(index) {
      return getValuePercentFn(sliderValue[index]);
    },
    setThumbPercent(index, percent) {
      const value = getPercentValueFn(percent);
      send({
        type: "SET_VALUE",
        index,
        value,
        src: "script"
      });
    },
    getThumbMin(index) {
      return getRangeAtIndex(service, index).min;
    },
    getThumbMax(index) {
      return getRangeAtIndex(service, index).max;
    },
    increment(index) {
      send({
        type: "INCREMENT",
        index,
        src: "script"
      });
    },
    decrement(index) {
      send({
        type: "DECREMENT",
        index,
        src: "script"
      });
    },
    focus() {
      if (!interactive) return;
      const thumbEl = getFirstEnabledThumbEl(scope);
      if (thumbEl) send({
        type: "FOCUS",
        index: Number(thumbEl.getAttribute("data-index"))
      });
    },
    getRootState,
    getLabelProps() {
      return normalize2.label({
        ...parts.label.attrs(scope.id),
        ...stateAttrs,
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope, 0),
        onClick(event) {
          if (!interactive) return;
          event.preventDefault();
          getFirstEnabledThumbEl(scope)?.focus({ focusVisible: false });
        },
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getRootProps() {
      return normalize2.element({
        ...parts.root.attrs(scope.id),
        ...stateAttrs,
        style: getRootStyle(service)
      });
    },
    getValueTextProps() {
      return normalize2.element({
        ...parts.valueText.attrs(scope.id),
        ...stateAttrs
      });
    },
    getTrackProps() {
      return normalize2.element({
        ...parts.track.attrs(scope.id),
        ...stateAttrs,
        style: { position: "relative" }
      });
    },
    getThumbState,
    getThumbProps(props) {
      const { index = 0, name } = props;
      const thumbState = getThumbState({
        ...props,
        index
      });
      const thumbInteractive = interactive && !thumbState.disabled;
      const range = getRangeAtIndex(service, index);
      const valueText = prop("getAriaValueText")?.({
        value: thumbState.value,
        index
      });
      const ariaLabel = prop("getAriaLabel")?.({ index });
      const ariaLabelledBy = prop("getAriaLabelledBy")?.({ index }) ?? (ariaLabel ? void 0 : prop("field")?.labelId ?? getLabelId(scope));
      return normalize2.element({
        ...parts.thumb.attrs(scope.id),
        dir: prop("dir"),
        "data-index": index,
        "data-name": name,
        "data-disabled": dataAttr(thumbState.disabled),
        "data-readonly": dataAttr(readOnly),
        "data-invalid": dataAttr(invalid),
        "data-orientation": prop("orientation"),
        "data-focus": dataAttr(thumbState.focused),
        "data-dragging": dataAttr(thumbState.dragging),
        draggable: false,
        "aria-disabled": ariaAttr(thumbState.disabled),
        "aria-invalid": ariaAttr(invalid),
        "aria-readonly": ariaAttr(prop("readOnly")),
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "aria-orientation": prop("orientation"),
        "aria-valuemax": range.max,
        "aria-valuemin": range.min,
        "aria-valuenow": thumbState.value,
        "aria-valuetext": valueText,
        role: "slider",
        tabIndex: thumbState.disabled ? void 0 : 0,
        style: getThumbStyle(service, index),
        onPointerDown(event) {
          if (thumbState.disabled) event.stopPropagation();
          if (!thumbInteractive) return;
          if (!isLeftClick(event)) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const midpoint = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
          };
          const offset = {
            x: event.clientX - midpoint.x,
            y: event.clientY - midpoint.y
          };
          send({
            type: "THUMB_POINTER_DOWN",
            index,
            offset,
            point: getEventPoint(event),
            pointerId: event.pointerId
          });
          event.stopPropagation();
        },
        onBlur() {
          if (!thumbInteractive) return;
          send({ type: "BLUR" });
        },
        onFocus() {
          if (!thumbInteractive) return;
          send({
            type: "FOCUS",
            index
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!thumbInteractive) return;
          const move = getEventMove(event, {
            dir: prop("dir"),
            orientation: prop("orientation"),
            arrows: prop("orientation")
          });
          if (!move) return;
          if ("bound" in move) send({
            type: move.bound === "min" ? "HOME" : "END",
            src: "keyboard"
          });
          else {
            const step = move.size === "large" ? prop("largeStep") : prop("step");
            send({
              type: move.direction > 0 ? "ARROW_INC" : "ARROW_DEC",
              step,
              src: "keyboard"
            });
          }
          event.preventDefault();
          event.stopPropagation();
        }
      });
    },
    getHiddenInputProps(props) {
      const { index = 0, name } = props;
      const thumbState = getThumbState({
        ...props,
        index
      });
      return normalize2.input({
        ...parts.hiddenInput.attrs(scope.id),
        name: name ?? prop("name"),
        form: prop("form"),
        type: "text",
        hidden: true,
        disabled: thumbState.disabled,
        defaultValue: thumbState.value,
        id: getHiddenInputId(scope, index)
      });
    },
    getRangeProps() {
      return normalize2.element({
        ...parts.range.attrs(scope.id),
        ...stateAttrs,
        style: getRangeStyle(service)
      });
    },
    getControlProps() {
      return normalize2.element({
        ...parts.control.attrs(scope.id),
        ...stateAttrs,
        style: getControlStyle(),
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          if (!getFirstEnabledThumbEl(scope)) return;
          const point = getEventPoint(event);
          send({
            type: "POINTER_DOWN",
            point,
            src: "track-click",
            pointerId: event.pointerId
          });
          event.preventDefault();
          event.stopPropagation();
        }
      });
    },
    getMarkerGroupProps() {
      return normalize2.element({
        ...parts.markerGroup.attrs(scope.id),
        role: "presentation",
        dir: prop("dir"),
        "aria-hidden": true,
        "data-orientation": prop("orientation"),
        style: getMarkerGroupStyle()
      });
    },
    getMarkerState,
    getMarkerProps(props) {
      const style = getMarkerStyle(service, props.value);
      const markerState = getMarkerState(props);
      return normalize2.element({
        ...parts.marker.attrs(scope.id),
        role: "presentation",
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-value": markerState.value,
        "data-disabled": dataAttr(markerState.disabled),
        "data-state": markerState.state,
        "data-in-range": dataAttr(markerState.inRange),
        style
      });
    },
    getDraggingIndicatorProps(props) {
      const { index = 0 } = props;
      const thumbState = getThumbState({ index });
      return normalize2.element({
        ...parts.draggingIndicator.attrs(scope.id),
        role: "presentation",
        dir: prop("dir"),
        hidden: !thumbState.dragging,
        "data-orientation": prop("orientation"),
        "data-state": thumbState.dragging ? "open" : "closed",
        style: getThumbStyle(service, index)
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+slider@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/slider/dist/slider.machine.mjs
var normalize = (value, min, max, step, minStepsBetweenThumbs) => {
  const clamped = value.map((v) => clampValue(v, min, max));
  return getValueRanges(clamped, min, max, minStepsBetweenThumbs * step).map((range) => {
    const snapValue = snapValueToStep(range.value, range.min, range.max, step);
    const rangeValue = clampValue(snapValue, range.min, range.max);
    if (!isValueWithinRange(rangeValue, min, max)) throw new Error("[zag-js/slider] The configured `min`, `max`, `step` or `minStepsBetweenThumbs` values are invalid");
    return rangeValue;
  });
};
var machine = createMachine({
  props({ props }) {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    const step = props.step ?? 1;
    const defaultValue = props.defaultValue ?? [min];
    const minStepsBetweenThumbs = props.minStepsBetweenThumbs ?? 0;
    return {
      dir: "ltr",
      thumbAlignment: "contain",
      origin: "start",
      scale: "linear",
      orientation: "horizontal",
      thumbCollisionBehavior: "none",
      minStepsBetweenThumbs,
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      readOnly: props.readOnly || props.field?.readOnly,
      largeStep: props.largeStep ?? 10 * step,
      defaultValue: normalize(defaultValue, min, max, step, minStepsBetweenThumbs),
      value: props.value ? normalize(props.value, min, max, step, minStepsBetweenThumbs) : void 0,
      max,
      step,
      min
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, getContext, getEvent }) {
    return {
      thumbSize: bindable(() => ({ defaultValue: toThumbSize(prop("thumbSize")) })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual,
        hash(a) {
          return a.join(",");
        },
        onChange(value) {
          prop("onValueChange")?.({
            value,
            reason: getEvent().src
          });
        }
      })),
      focusedIndex: bindable(() => ({
        defaultValue: -1,
        onChange(value) {
          const ctx = getContext();
          prop("onFocusChange")?.({
            focusedIndex: value,
            value: ctx.get("value")
          });
        }
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false }))
    };
  },
  refs() {
    return {
      thumbDragOffset: null,
      startValue: null,
      pointerReason: void 0,
      focusFrame: AnimationFrame.create()
    };
  },
  computed: {
    isHorizontal: ({ prop }) => prop("orientation") === "horizontal",
    isVertical: ({ prop }) => prop("orientation") === "vertical",
    isRtl: ({ prop }) => prop("orientation") === "horizontal" && prop("dir") === "rtl",
    isDisabled: ({ context, prop }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    isInteractive: ({ prop, computed }) => !(prop("readOnly") || computed("isDisabled")),
    hasMeasuredThumbSize: ({ context }) => context.get("thumbSize") != null,
    valuePercent: memo(({ context, prop }) => [
      context.get("value"),
      prop("min"),
      prop("max"),
      prop("scale")
    ], ([value, min, max, scale]) => value.map((value2) => 100 * getValuePercent(value2, min, max, scale)))
  },
  watch({ track, action, context, computed, prop, send }) {
    track([() => prop("min"), () => prop("max")], () => {
      send({
        type: "BOUNDS.CHANGE",
        src: "script"
      });
    });
    track([() => context.hash("value")], () => {
      action(["syncInputElements", "dispatchChangeEvent"]);
    });
    track([() => computed("isDisabled")], () => {
      if (computed("isDisabled")) send({ type: "POINTER_CANCEL" });
    });
  },
  effects: ["trackFormControlState", "trackThumbSize"],
  exit: ["cancelFocusFrame"],
  on: {
    "BOUNDS.CHANGE": { actions: ["constrainValueToBounds"] },
    SET_VALUE: [{
      guard: "hasIndex",
      actions: [
        "setStartValue",
        "setValueAtIndex",
        "invokeOnChangeEnd"
      ]
    }, { actions: [
      "setStartValue",
      "setValue",
      "invokeOnChangeEnd"
    ] }],
    INCREMENT: { actions: [
      "setStartValue",
      "incrementThumbAtIndex",
      "invokeOnChangeEnd"
    ] },
    DECREMENT: { actions: [
      "setStartValue",
      "decrementThumbAtIndex",
      "invokeOnChangeEnd"
    ] }
  },
  states: {
    idle: { on: {
      POINTER_DOWN: {
        target: "dragging",
        actions: [
          "setClosestThumbIndex",
          "setStartValue",
          "setPointerValue",
          "focusThumbFromPointer"
        ]
      },
      FOCUS: {
        target: "focus",
        actions: ["setFocusedIndex", "focusActiveThumb"]
      },
      THUMB_POINTER_DOWN: {
        target: "dragging",
        actions: [
          "setFocusedIndex",
          "setThumbDragOffset",
          "setStartValue",
          "focusThumbFromPointer"
        ]
      }
    } },
    focus: { on: {
      POINTER_DOWN: {
        target: "dragging",
        actions: [
          "setClosestThumbIndex",
          "setStartValue",
          "setPointerValue",
          "focusThumbFromPointer"
        ]
      },
      THUMB_POINTER_DOWN: {
        target: "dragging",
        actions: [
          "setFocusedIndex",
          "setThumbDragOffset",
          "setStartValue",
          "focusThumbFromPointer"
        ]
      },
      ARROW_DEC: { actions: [
        "setStartValue",
        "decrementThumbAtIndex",
        "invokeOnChangeEnd"
      ] },
      ARROW_INC: { actions: [
        "setStartValue",
        "incrementThumbAtIndex",
        "invokeOnChangeEnd"
      ] },
      HOME: { actions: [
        "setStartValue",
        "setFocusedThumbToMin",
        "invokeOnChangeEnd"
      ] },
      END: { actions: [
        "setStartValue",
        "setFocusedThumbToMax",
        "invokeOnChangeEnd"
      ] },
      BLUR: {
        target: "idle",
        actions: ["clearFocusedIndex"]
      }
    } },
    dragging: {
      entry: ["focusThumbFromPointer"],
      effects: ["trackDrag"],
      on: {
        POINTER_UP: {
          target: "focus",
          actions: ["invokeOnChangeEnd", "clearDragState"]
        },
        POINTER_MOVE: { actions: ["setPointerValue"] },
        POINTER_CANCEL: {
          target: "idle",
          actions: ["clearFocusedIndex", "clearDragState"]
        }
      }
    }
  },
  implementations: {
    guards: { hasIndex: ({ event }) => event.index != null },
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
      trackDrag({ scope, send, event, refs }) {
        return trackDrag(scope.getDoc(), {
          startPoint: event.point,
          pointerId: event.pointerId,
          onMove({ point }) {
            send({
              type: "POINTER_MOVE",
              point,
              src: "drag"
            });
          },
          onEnd() {
            send({
              type: "POINTER_UP",
              src: refs.get("pointerReason")
            });
          }
        });
      },
      trackThumbSize({ context, scope, prop }) {
        if (prop("thumbAlignment") !== "contain" || prop("thumbSize")) return;
        const exec = (el) => {
          const size = {
            width: el.offsetWidth,
            height: el.offsetHeight
          };
          if (isEqual(context.get("thumbSize"), size)) return;
          context.set("thumbSize", size);
        };
        const thumbEls = getThumbEls(scope);
        thumbEls.forEach(exec);
        const cleanups = thumbEls.map((el) => resizeObserverBorderBox.observe(el, () => exec(el)));
        return callAll(...cleanups);
      }
    },
    actions: {
      constrainValueToBounds({ context, prop }) {
        const value = context.get("value");
        const min = prop("min");
        const max = prop("max");
        if (value.every((v) => isValueWithinRange(v, min, max))) return;
        context.set("value", normalize(value, min, max, prop("step"), prop("minStepsBetweenThumbs")));
      },
      dispatchChangeEvent({ context, scope }) {
        dispatchChangeEvent(scope, context.get("value"));
      },
      syncInputElements({ context, scope }) {
        context.get("value").forEach((value, index) => {
          const inputEl = getHiddenInputEl(scope, index);
          setElementValue(inputEl, value.toString());
        });
      },
      invokeOnChangeEnd({ prop, context, refs, event }) {
        const startValue = refs.get("startValue");
        const reason = event.src;
        queueMicrotask(() => {
          const value = context.get("value");
          if (startValue && isEqual(startValue, value)) return;
          prop("onValueChangeEnd")?.({
            value,
            reason
          });
        });
      },
      setStartValue({ refs, context }) {
        refs.set("startValue", context.get("value").slice());
      },
      clearDragState({ refs }) {
        refs.set("thumbDragOffset", null);
        refs.set("pointerReason", void 0);
      },
      setClosestThumbIndex(params) {
        const { context, event } = params;
        const pointValue = getPointValue(params, event.point);
        if (pointValue == null) return;
        const focusedIndex = getClosestIndex(params, pointValue, getDisabledThumbIndices(params.scope));
        context.set("focusedIndex", focusedIndex);
      },
      setFocusedIndex(params) {
        const { context, event } = params;
        const movableIndex = selectMovableThumb(params, event.index, getDisabledThumbIndices(params.scope));
        context.set("focusedIndex", movableIndex);
      },
      clearFocusedIndex({ context }) {
        context.set("focusedIndex", -1);
      },
      setThumbDragOffset(params) {
        const { refs, event } = params;
        refs.set("thumbDragOffset", event.offset ?? null);
      },
      setPointerValue(params) {
        queueMicrotask(() => {
          const { context, event, prop, refs, scope } = params;
          const pointValue = getPointValue(params, event.point);
          if (pointValue == null) return;
          let focusedIndex = context.get("focusedIndex");
          if (focusedIndex < 0) return;
          const startValues = refs.get("startValue");
          const disabledIndices = getDisabledThumbIndices(scope);
          refs.set("pointerReason", event.src);
          let stackedIndex;
          const notMovedYet = startValues?.[focusedIndex] === context.get("value")[focusedIndex];
          if (prop("thumbCollisionBehavior") === "none" && notMovedYet) {
            const index = resolveStackedThumb(context.get("value"), focusedIndex, pointValue, disabledIndices);
            if (index !== focusedIndex) {
              focusedIndex = index;
              stackedIndex = index;
              context.set("focusedIndex", index);
            }
          }
          const result = resolveThumbCollision(prop("thumbCollisionBehavior"), focusedIndex, pointValue, context.get("value"), prop("min"), prop("max"), prop("step"), prop("minStepsBetweenThumbs"), startValues?.[focusedIndex], disabledIndices);
          if (result.swapped) context.set("focusedIndex", result.index);
          context.set("value", result.values);
          if (stackedIndex != null) getThumbEl(scope, stackedIndex)?.focus({
            preventScroll: true,
            focusVisible: false
          });
        });
      },
      focusActiveThumb({ scope, context, refs }) {
        refs.get("focusFrame").request(() => {
          getThumbEl(scope, context.get("focusedIndex"))?.focus({ preventScroll: true });
        });
      },
      focusThumbFromPointer({ scope, context, refs }) {
        refs.get("focusFrame").request(() => {
          getThumbEl(scope, context.get("focusedIndex"))?.focus({
            preventScroll: true,
            focusVisible: false
          });
        });
      },
      cancelFocusFrame({ refs }) {
        refs.get("focusFrame").cancel();
      },
      decrementThumbAtIndex(params) {
        const { context, event, prop } = params;
        context.set("value", stepThumb(params, -(event.step ?? prop("step")), event.index));
      },
      incrementThumbAtIndex(params) {
        const { context, event, prop } = params;
        context.set("value", stepThumb(params, event.step ?? prop("step"), event.index));
      },
      setFocusedThumbToMin(params) {
        const { context } = params;
        const index = context.get("focusedIndex");
        const { min } = getRangeAtIndex(params, index);
        context.set("value", (prev) => setValueAtIndex(prev, index, constrainValue(params, min, index)));
      },
      setFocusedThumbToMax(params) {
        const { context } = params;
        const index = context.get("focusedIndex");
        const { max } = getRangeAtIndex(params, index);
        context.set("value", (prev) => setValueAtIndex(prev, index, constrainValue(params, max, index)));
      },
      setValueAtIndex(params) {
        const { context, event } = params;
        const value = constrainValue(params, event.value, event.index);
        context.set("value", (prev) => setValueAtIndex(prev, event.index, value));
      },
      setValue(params) {
        const { context, event } = params;
        const value = normalizeValues(params, event.value);
        context.set("value", value);
      }
    }
  }
});

// components/slider.ts
var parts2 = anatomy.build();
function formatSliderNumber(n) {
  if (Number.isFinite(n) && n === Math.trunc(n)) return String(Math.trunc(n));
  return String(n);
}
function formatSliderValues(values) {
  return values.map(formatSliderNumber).join(" \u2013 ");
}
function thumbIndex(el) {
  const raw = el.dataset.index;
  const n = raw === void 0 ? 0 : Number(raw);
  return Number.isFinite(n) ? n : 0;
}
function cssThumbSize(el) {
  const sized = el.querySelector(partSelector(parts2.control)) ?? el.querySelector(partSelector(parts2.root)) ?? el;
  const raw = getComputedStyle(sized).getPropertyValue("--thumb-size").trim();
  const px = Number.parseFloat(raw);
  if (Number.isFinite(px) && px > 0) return { width: px, height: px };
  return void 0;
}
function readSliderThumbSize(el) {
  const thumb = el.querySelector(partSelector(parts2.thumb));
  if (!thumb) return cssThumbSize(el);
  const { width, height } = thumb.getBoundingClientRect();
  if (width > 0 && height > 0) return { width, height };
  const offsetWidth = thumb.offsetWidth;
  const offsetHeight = thumb.offsetHeight;
  if (offsetWidth > 0 && offsetHeight > 0) {
    return { width: offsetWidth, height: offsetHeight };
  }
  const style = getComputedStyle(thumb);
  const computedWidth = Number.parseFloat(style.width);
  const computedHeight = Number.parseFloat(style.height);
  if (computedWidth > 0 && computedHeight > 0) {
    return { width: computedWidth, height: computedHeight };
  }
  return cssThumbSize(el);
}
function withMeasuredThumbSize(props, el) {
  if (props.thumbSize || props.thumbAlignment === "center") return props;
  const thumbSize = readSliderThumbSize(el);
  return thumbSize ? { ...props, thumbSize } : props;
}
var Slider = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withMeasuredThumbSize(props, this.el));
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
    const trackEl = this.queryPart(parts2.track);
    if (trackEl) this.spreadProps(trackEl, this.api.getTrackProps());
    const rangeEl = this.queryPart(parts2.range);
    if (rangeEl) this.spreadProps(rangeEl, this.api.getRangeProps());
    const submitName = this.el.dataset.submitName;
    const gatedName = this.el.dataset.name;
    const gateHiddenName = Boolean(submitName && !gatedName);
    this.el.querySelectorAll("[data-slider-thumb]").forEach((thumbEl) => {
      const index = thumbIndex(thumbEl);
      this.spreadProps(thumbEl, this.api.getThumbProps({ index }));
    });
    this.el.querySelectorAll("[data-slider-hidden-input]").forEach((hiddenEl) => {
      if (!(hiddenEl instanceof HTMLInputElement)) return;
      const index = thumbIndex(hiddenEl);
      const value = this.api.value[index];
      syncHiddenInputValue(
        hiddenEl,
        this.el,
        value === void 0 ? "" : String(value),
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps({ index })
      );
      if (gateHiddenName) {
        hiddenEl.removeAttribute("name");
        hiddenEl.removeAttribute("form");
      } else if (submitName && !hiddenEl.getAttribute("name")) {
        hiddenEl.setAttribute("name", submitName);
      }
    });
    const valueTextEl = this.queryPart(parts2.valueText);
    if (valueTextEl) {
      this.spreadProps(valueTextEl, this.api.getValueTextProps());
      const valueSpan = this.queryPart(corexPart("slider", "value"), { root: valueTextEl });
      const nextValue = formatSliderValues(this.api.value);
      if (valueSpan && valueSpan.textContent !== nextValue) valueSpan.textContent = nextValue;
    }
    const markerGroupEl = this.queryPart(parts2.markerGroup);
    if (markerGroupEl) this.spreadProps(markerGroupEl, this.api.getMarkerGroupProps());
    this.el.querySelectorAll("[data-slider-marker]").forEach((markerEl) => {
      const valueStr = markerEl.dataset.value;
      if (valueStr == null) return;
      const value = Number(valueStr);
      if (Number.isNaN(value)) return;
      this.spreadProps(markerEl, this.api.getMarkerProps({ value }));
    });
  }
};

// hooks/slider.ts
var SLIDER_BINDINGS = {
  bindings: [
    {
      prop: "value",
      attr: "value",
      defaultAttr: "defaultValue",
      kind: "numberList",
      formFieldSync: true
    }
  ]
};
function valueChangePayload(el, details) {
  return {
    id: el.id,
    value: details.value
  };
}
function formSubmitName(el) {
  return getString(el, "submitName") ?? getString(el, "name");
}
function hiddenInputs(el) {
  return Array.from(
    el.querySelectorAll(partSelector(corexPart("slider", "hidden-input")))
  ).filter((node) => node instanceof HTMLInputElement);
}
function ensureHiddenInputNames(el) {
  const inputs = hiddenInputs(el);
  const name = formSubmitName(el);
  if (name) {
    for (const input of inputs) {
      if (!input.getAttribute("name")) {
        input.setAttribute("name", name);
      }
    }
  }
  return inputs;
}
function stripHiddenInputNames(el) {
  for (const input of hiddenInputs(el)) {
    input.removeAttribute("name");
    input.removeAttribute("form");
  }
}
function shouldGateHiddenName(el) {
  return Boolean(formSubmitName(el)) && getString(el, "name") === void 0;
}
function queueFormBubblingInputForPhoenix(el, getZag, opts = {}) {
  queueMicrotask(() => {
    const zag = getZag();
    const inputs = ensureHiddenInputNames(el);
    if (inputs.length === 0) return;
    const values = zag.api.value;
    inputs.forEach((input, i) => {
      notifyPhoenixFormChange(input, String(values[i] ?? ""), {
        force: true,
        markUsed: opts.markUsed
      });
    });
  });
}
function coerceSliderValues(value) {
  if (Array.isArray(value)) {
    const nums = value.map((item) => Number(item)).filter((n) => Number.isFinite(n));
    return nums.length > 0 ? nums : [0];
  }
  if (typeof value === "number" && Number.isFinite(value)) return [value];
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("[")) {
      try {
        return coerceSliderValues(JSON.parse(trimmed));
      } catch {
        return [0];
      }
    }
    const n = Number(trimmed);
    return Number.isFinite(n) ? [n] : [0];
  }
  return [0];
}
function readIndex(source) {
  if (!source || typeof source !== "object") return 0;
  const o = source;
  const raw = o.index ?? o["index"];
  const n = Number(raw ?? 0);
  return Number.isFinite(n) ? n : 0;
}
function readThumbValue(source) {
  if (!source || typeof source !== "object") return 0;
  const o = source;
  const n = Number(o.value ?? o["value"] ?? 0);
  return Number.isFinite(n) ? n : 0;
}
function sliderStaticProps(el) {
  const orientation = getString(el, "orientation", ["horizontal", "vertical"]);
  const origin = getString(el, "origin", ["start", "center", "end"]);
  const thumbAlignment = getString(el, "thumbAlignment", ["contain", "center"]);
  const thumbCollisionBehavior = getString(el, "thumbCollisionBehavior", [
    "none",
    "push",
    "swap"
  ]);
  return {
    min: getNumber(el, "min") ?? 0,
    max: getNumber(el, "max") ?? 100,
    step: getNumber(el, "step") ?? 1,
    ...getNumber(el, "largeStep") !== void 0 ? { largeStep: getNumber(el, "largeStep") } : {},
    ...orientation !== void 0 ? { orientation } : {},
    ...origin !== void 0 ? { origin } : {},
    ...thumbAlignment !== void 0 ? { thumbAlignment } : {},
    ...getNumber(el, "minStepsBetweenThumbs") !== void 0 ? { minStepsBetweenThumbs: getNumber(el, "minStepsBetweenThumbs") } : {},
    ...thumbCollisionBehavior !== void 0 ? { thumbCollisionBehavior } : {},
    disabled: getBoolean(el, "disabled"),
    readOnly: getBoolean(el, "readonly"),
    invalid: getBoolean(el, "invalid"),
    dir: getDir(el),
    form: shouldGateHiddenName(el) ? void 0 : getString(el, "form")
  };
}
var SliderHook = createZagLiveHook({
  key: "slider",
  controlledKeys: ["value", "defaultValue"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;
    const zag = new Slider(el, {
      id: el.id,
      ...bindProps(el, SLIDER_BINDINGS),
      ...sliderStaticProps(el),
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
        serverEventName: "slider_value_response",
        serverPayload: {
          id: el.id,
          value: zag.api.value,
          dragging: zag.api.dragging
        },
        el,
        domEventName: "slider-value",
        domDetail: {
          id: el.id,
          value: zag.api.value,
          dragging: zag.api.dragging
        }
      });
    };
    const applyValues = (values) => {
      hook.fieldTouched = true;
      zag.api.setValue(values);
      queueFormBubblingInputForPhoenix(el, () => zag);
    };
    dom.add("corex:slider:set-value", (event) => {
      applyValues(coerceSliderValues(event.detail?.value));
    });
    dom.add(
      "corex:slider:set-thumb-value",
      (event) => {
        hook.fieldTouched = true;
        zag.api.setThumbValue(readIndex(event.detail), readThumbValue(event.detail));
        queueFormBubblingInputForPhoenix(el, () => zag);
      }
    );
    dom.add("corex:slider:increment", (event) => {
      hook.fieldTouched = true;
      zag.api.increment(readIndex(event.detail));
      queueFormBubblingInputForPhoenix(el, () => zag);
    });
    dom.add("corex:slider:decrement", (event) => {
      hook.fieldTouched = true;
      zag.api.decrement(readIndex(event.detail));
      queueFormBubblingInputForPhoenix(el, () => zag);
    });
    dom.add("corex:slider:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    server.add("slider_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setValue(coerceSliderValues(payload.value));
      queueFormBubblingInputForPhoenix(el, () => zag, { markUsed: false });
    });
    server.add(
      "slider_set_thumb_value",
      (payload) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        zag.api.setThumbValue(readIndex(payload), readThumbValue(payload));
        queueFormBubblingInputForPhoenix(el, () => zag, { markUsed: false });
      }
    );
    server.add("slider_increment", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.increment(readIndex(payload));
      queueFormBubblingInputForPhoenix(el, () => zag, { markUsed: false });
    });
    server.add("slider_decrement", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.decrement(readIndex(payload));
      queueFormBubblingInputForPhoenix(el, () => zag, { markUsed: false });
    });
    server.add("slider_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    return zag;
  },
  afterInit(hook, zag) {
    if (!hook.fieldTouched && shouldGateHiddenName(hook.el)) {
      stripHiddenInputNames(hook.el);
      zag.render();
    }
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedProps(el, SLIDER_BINDINGS, hook.beforeAttrs);
    if (getBoolean(el, "fieldUsed")) {
      hook.fieldTouched = true;
    }
    zag.updateProps({
      id: el.id,
      ...sliderStaticProps(el),
      ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {}
    });
    zag.render();
    if (!hook.fieldTouched && shouldGateHiddenName(el)) {
      stripHiddenInputNames(el);
    }
  }
});
export {
  SliderHook as Slider,
  coerceSliderValues,
  valueChangePayload
};
