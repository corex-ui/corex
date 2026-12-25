import {
  stripZagSubmitNames
} from "./chunks/chunk-VGUWRO4T.mjs";
import {
  getBeforeInputValue
} from "./chunks/chunk-744JC3ZM.mjs";
import {
  getJsonStringList,
  mountStringListBinding,
  readUpdatedServerStringList
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  bindArrayFieldSubmitIntent,
  isFormFieldUsed,
  setArrayValues,
  setScalarValue,
  syncHiddenInputValue
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  dispatchInputValueEvent,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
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
  canPushEvent,
  corexPart,
  createAnatomy,
  createZagLiveHook,
  dataAttr,
  ensureProps,
  getBoolean,
  getDir,
  getEventKey,
  getNativeEvent,
  getNumber,
  getString,
  invariant,
  isAndroid,
  isComposingEvent,
  isEqual,
  isModifierKey,
  isOwnedBy,
  mergeWithDefault,
  partSelector,
  setValueAtIndex,
  setup,
  visuallyHiddenStyle,
  warn
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+pin-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pin-input/dist/pin-input.anatomy.mjs
var anatomy = createAnatomy("pinInput").parts("root", "label", "input", "control", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+pin-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pin-input/dist/pin-input.dom.mjs
var getRootId = (ctx) => ctx.ids?.root ?? `${ctx.id}`;
var getInputId = (ctx, id) => ctx.ids?.input?.(id) ?? `${ctx.id}:${id}`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:hidden`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getInputEls = (ctx) => {
  return ctx.queryAll(ctx.selector(parts.input));
};
var getInputElAtIndex = (ctx, index) => getInputEls(ctx)[index];
var getFirstInputEl = (ctx) => getInputEls(ctx)[0];
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var setInputValue = (inputEl, value) => {
  inputEl.value = value;
  inputEl.setAttribute("value", value);
};

// ../node_modules/.pnpm/@zag-js+pin-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pin-input/dist/pin-input.utils.mjs
var REGEX = {
  numeric: /^[0-9]+$/,
  alphabetic: /^[A-Za-z]+$/,
  alphanumeric: /^[a-zA-Z0-9]+$/i
};
var CHAR_PATTERN = {
  numeric: "[0-9]",
  alphabetic: "[A-Za-z]",
  alphanumeric: "[a-zA-Z0-9]"
};
function isValidType(type, value) {
  if (!type) return true;
  return !!REGEX[type]?.test(value);
}
function isValidValue(value, type, pattern) {
  if (!pattern) return isValidType(type, value);
  return new RegExp(pattern, "g").test(value);
}
function filterValue(value, type, pattern) {
  const regex = pattern ? new RegExp(pattern) : REGEX[type];
  const chars = Array.from(value.replace(/\s/g, ""));
  const valid = regex ? chars.filter((char) => regex.test(char)) : chars;
  return {
    value: valid.join(""),
    rejected: valid.length < chars.length
  };
}
function getPattern(length, type, pattern) {
  return `${pattern ? "." : CHAR_PATTERN[type] ?? "."}{${length}}`;
}

// ../node_modules/.pnpm/@zag-js+pin-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pin-input/dist/pin-input.connect.mjs
var defaultTranslations = { inputLabel: (index, length) => `pin code ${index + 1} of ${length}` };
function connect(service, normalize) {
  const { send, context, computed, prop, scope } = service;
  const complete = computed("isValueComplete");
  const disabled = !!prop("disabled") || context.get("fieldsetDisabled");
  const readOnly = !!prop("readOnly");
  const invalid = !!prop("invalid");
  const required = !!prop("required");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const focusedIndex = context.get("focusedIndex");
  const valueLength = computed("valueLength");
  const tabbableIndex = focusedIndex !== -1 ? focusedIndex : Math.min(computed("filledLength"), valueLength - 1);
  function focus() {
    getFirstInputEl(scope)?.focus();
  }
  function getRootState() {
    return {
      invalid,
      disabled,
      complete,
      readOnly,
      required,
      filled: computed("filledLength") > 0,
      focused: focusedIndex !== -1
    };
  }
  function getInputState(props) {
    const { index } = props;
    const valueLength2 = computed("valueLength");
    const tabbableIndex2 = focusedIndex !== -1 ? focusedIndex : Math.min(computed("filledLength"), valueLength2 - 1);
    return {
      ...getRootState(),
      filled: computed("slotValues")[index] !== "",
      focused: focusedIndex === index,
      tabbable: index === tabbableIndex2
    };
  }
  return {
    focus,
    count: prop("count"),
    items: Array.from({ length: prop("count") }).map((_, i) => i),
    value: context.get("value"),
    valueAsString: computed("valueAsString"),
    complete,
    setValue(value) {
      if (!Array.isArray(value)) invariant("[pin-input/setValue] value must be an array");
      send({
        type: "VALUE.SET",
        value,
        src: "script"
      });
    },
    clearValue() {
      send({
        type: "VALUE.CLEAR",
        src: "script"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        dir: prop("dir"),
        ...parts.root.attrs(scope.id),
        "data-invalid": dataAttr(rootState.invalid),
        "data-disabled": dataAttr(rootState.disabled),
        "data-complete": dataAttr(rootState.complete),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-filled": dataAttr(rootState.filled),
        "data-focus": dataAttr(rootState.focused)
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        htmlFor: getHiddenInputId(scope),
        id: getLabelId(scope),
        "data-invalid": dataAttr(rootState.invalid),
        "data-disabled": dataAttr(rootState.disabled),
        "data-complete": dataAttr(rootState.complete),
        "data-required": dataAttr(rootState.required),
        "data-readonly": dataAttr(rootState.readOnly),
        onClick(event) {
          event.preventDefault();
          focus();
        }
      });
    },
    getHiddenInputProps() {
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        "aria-hidden": true,
        type: "text",
        tabIndex: -1,
        id: getHiddenInputId(scope),
        readOnly,
        disabled,
        required,
        name: prop("name"),
        form: prop("form"),
        style: visuallyHiddenStyle,
        minLength: valueLength,
        maxLength: valueLength,
        pattern: getPattern(valueLength, prop("validationType"), prop("pattern")),
        defaultValue: computed("valueAsString"),
        onFocus() {
          getInputElAtIndex(scope, tabbableIndex)?.focus();
        }
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        role: "group",
        "aria-labelledby": prop("field")?.labelId ?? getLabelId(scope),
        "aria-describedby": prop("field")?.ariaDescribedby
      });
    },
    getInputState,
    getInputProps(props) {
      const { index } = props;
      const inputState = getInputState(props);
      const inputType = prop("validationType") === "numeric" ? "tel" : "text";
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        disabled: inputState.disabled,
        tabIndex: inputState.tabbable ? 0 : -1,
        "data-disabled": dataAttr(inputState.disabled),
        "data-complete": dataAttr(inputState.complete),
        "data-filled": dataAttr(inputState.filled),
        id: getInputId(scope, index.toString()),
        "data-index": index,
        "aria-label": translations?.inputLabel?.(index, computed("valueLength")),
        inputMode: prop("inputMode") ?? (prop("otp") || prop("validationType") === "numeric" ? "numeric" : "text"),
        "aria-invalid": ariaAttr(inputState.invalid),
        "data-invalid": dataAttr(inputState.invalid),
        enterKeyHint: index === valueLength - 1 ? "done" : "next",
        type: prop("mask") ? "password" : inputType,
        defaultValue: computed("slotValues")[index] || "",
        readOnly: inputState.readOnly,
        required: inputState.required,
        autoCapitalize: "none",
        autoComplete: prop("otp") && index === 0 ? "one-time-code" : "off",
        onPaste(event) {
          event.preventDefault();
          if (readOnly) return;
          const pastedValue = event.clipboardData?.getData("text/plain");
          if (pastedValue) pasteValue(service, pastedValue, "paste");
        },
        onBeforeInput(event) {
          try {
            const evt = getNativeEvent(event);
            if (evt.inputType?.startsWith("delete") || evt.isComposing && !isAndroid()) return;
            const rawValue = getBeforeInputValue(event);
            const value = normalizeText(service, rawValue);
            if (!isValidValue(value, prop("validationType"), prop("pattern"))) {
              send({
                type: "VALUE.INVALID",
                value: rawValue,
                src: "input-change"
              });
              event.preventDefault();
            }
            if (value.length > 1) event.currentTarget.setSelectionRange(0, 1, "forward");
          } catch {
          }
        },
        onChange(event) {
          const evt = getNativeEvent(event);
          const { value } = event.currentTarget;
          if (evt.isComposing && !isAndroid()) return;
          if (evt.inputType === "insertFromPaste") {
            event.currentTarget.value = value[0] || "";
            return;
          }
          const slotValue = computed("slotValues")[index] || "";
          if (isMultiCharInsert(value, slotValue)) {
            event.currentTarget.value = slotValue;
            pasteValue(service, value, "input-change");
            return;
          }
          if (evt.inputType === "deleteContentBackward") {
            send({
              type: "INPUT.BACKSPACE",
              src: "backspace-key"
            });
            return;
          }
          if (evt.inputType === "deleteByCut") {
            send({
              type: "INPUT.DELETE",
              src: "delete-key"
            });
            return;
          }
          const nextValue = normalizeText(service, value);
          if (nextValue === slotValue) return;
          send({
            type: "INPUT.CHANGE",
            value: nextValue,
            index,
            src: "input-change"
          });
        },
        onCompositionEnd(event) {
          const slotValue = computed("slotValues")[index] || "";
          const data = event.data && normalizeText(service, event.data);
          const value = normalizeText(service, event.currentTarget.value);
          if (!data || value === slotValue) return;
          if (!isValidValue(data, prop("validationType"), prop("pattern"))) {
            event.currentTarget.value = slotValue;
            send({
              type: "VALUE.INVALID",
              value: event.data,
              src: "input-change"
            });
            return;
          }
          send({
            type: "INPUT.CHANGE",
            value,
            index,
            src: "input-change"
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const key = getEventKey(event, {
            dir: prop("dir"),
            orientation: "horizontal"
          });
          if ((event.ctrlKey || event.metaKey) && !event.altKey && (key === "ArrowLeft" || key === "ArrowRight")) {
            event.preventDefault();
            send({ type: key === "ArrowLeft" ? "INPUT.FOCUS_FIRST" : "INPUT.FOCUS_LAST" });
            return;
          }
          if (key === "Backspace" && (event.metaKey || event.ctrlKey || event.altKey)) {
            event.preventDefault();
            if (!readOnly) send({
              type: "INPUT.DELETE_TO_START",
              src: "backspace-key"
            });
            return;
          }
          if (isModifierKey(event)) return;
          if (event.key.length === 1 && computed("focusedValue") === event.key) {
            event.preventDefault();
            send({ type: "INPUT.ADVANCE" });
            return;
          }
          const exec = {
            Backspace() {
              if (!readOnly) send({
                type: "INPUT.BACKSPACE",
                src: "backspace-key"
              });
            },
            Delete() {
              if (!readOnly) send({
                type: "INPUT.DELETE",
                src: "delete-key"
              });
            },
            ArrowLeft() {
              send({ type: "INPUT.FOCUS_PREVIOUS" });
            },
            ArrowRight() {
              send({ type: "INPUT.FOCUS_NEXT" });
            },
            Enter() {
              send({ type: "INPUT.ENTER" });
            },
            Home() {
              send({ type: "INPUT.FOCUS_FIRST" });
            },
            End() {
              send({ type: "INPUT.FOCUS_LAST" });
            },
            ArrowUp() {
              send({ type: "INPUT.FOCUS_FIRST" });
            },
            ArrowDown() {
              send({ type: "INPUT.FOCUS_LAST" });
            }
          }[key];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
        },
        onFocus() {
          send({
            type: "INPUT.FOCUS",
            index
          });
        },
        onBlur(event) {
          const target = event.relatedTarget;
          if (isOwnedBy(target, getRootId(scope))) return;
          send({
            type: "INPUT.BLUR",
            index
          });
        }
      });
    }
  };
}
function normalizeText(service, text) {
  const normalizeValue = service.prop("normalizeValue");
  return normalizeValue ? normalizeValue(text) : text;
}
function pasteValue(service, text, reason) {
  const { prop, send } = service;
  const { value, rejected } = filterValue(normalizeText(service, text), prop("validationType"), prop("pattern"));
  if (rejected) send({
    type: "VALUE.INVALID",
    value: text,
    src: reason
  });
  if (value) send({
    type: "INPUT.PASTE",
    value,
    src: reason
  });
}
function isMultiCharInsert(value, slotValue) {
  const chars = Array.from(value);
  if (chars.length < 2) return false;
  return chars.length > 2 || !slotValue || !chars.includes(slotValue);
}

// ../node_modules/.pnpm/@zag-js+pin-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pin-input/dist/pin-input.machine.mjs
var { choose, createMachine } = setup();
var machine = createMachine({
  props({ props }) {
    ensureProps(props, ["count"], "pin-input");
    return {
      otp: false,
      validationType: "numeric",
      defaultValue: fill([], props.count),
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, getEvent, getRefs }) {
    return {
      value: bindable(() => ({
        value: prop("value") ? fill(prop("value"), prop("count")) : void 0,
        defaultValue: fill(prop("defaultValue") ?? [], prop("count")),
        isEqual,
        onChange(value) {
          const reason = getRefs().get("frameReason") ?? getEvent().src;
          const details = {
            value,
            valueAsString: value.join(""),
            reason
          };
          prop("onValueChange")?.(details);
          if (isComplete(value, prop("count"))) prop("onValueComplete")?.(details);
        }
      })),
      focusedIndex: bindable(() => ({
        sync: true,
        defaultValue: -1
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false }))
    };
  },
  refs() {
    return {
      frameReason: null,
      pasteFrame: AnimationFrame.create(),
      pasteFocusFrame: AnimationFrame.create(),
      selectFrame: AnimationFrame.create()
    };
  },
  computed: {
    slotValues: ({ context, prop }) => fill(context.get("value"), prop("count")),
    valueLength: ({ computed }) => computed("slotValues").length,
    filledLength: ({ computed }) => computed("slotValues").filter((v) => v?.trim() !== "").length,
    isValueComplete: ({ computed }) => computed("valueLength") === computed("filledLength"),
    valueAsString: ({ computed }) => computed("slotValues").join(""),
    focusedValue: ({ computed, context }) => computed("slotValues")[context.get("focusedIndex")] || ""
  },
  entry: choose([{
    guard: "autoFocus",
    actions: ["warnOnCountMismatch", "setFocusedIndexToFirst"]
  }, { actions: ["warnOnCountMismatch"] }]),
  exit: ["cancelFrames"],
  effects: ["trackFormControl"],
  watch({ action, track, context, computed }) {
    track([() => context.get("focusedIndex")], () => {
      action(["focusInput", "selectInput"]);
    });
    track([() => context.get("value").join(",")], () => {
      action([
        "syncInputElements",
        "dispatchInputEvent",
        "clampFocusedIndex"
      ]);
    });
    track([() => computed("isValueComplete")], () => {
      action(["autoSubmitIfNeeded"]);
    });
  },
  on: {
    "VALUE.SET": { actions: ["setValue"] },
    "VALUE.RESET": { actions: ["resetValue"] },
    "VALUE.CLEAR": { actions: ["clearValue", "setFocusedIndexToFirst"] },
    "PASTE.COMPLETE": [{
      guard: "isSameCode",
      actions: ["invokeOnComplete", "autoSubmitIfNeeded"]
    }, { actions: ["autoSubmitIfNeeded"] }]
  },
  states: {
    idle: { on: { "INPUT.FOCUS": {
      target: "focused",
      actions: ["setFocusedIndex"]
    } } },
    focused: {
      exit: ["cancelPasteFocus"],
      on: {
        "INPUT.CHANGE": { actions: [
          "setFocusedValue",
          "syncInputAtIndex",
          "advanceFocusedIndex"
        ] },
        "INPUT.ADVANCE": { actions: ["advanceFocusedIndex"] },
        "INPUT.PASTE": { actions: ["setPastedValue", "setPastedFocusedIndex"] },
        "INPUT.FOCUS": { actions: ["setFocusedIndex", "focusInput"] },
        "INPUT.BLUR": {
          target: "idle",
          actions: ["clearFocusedIndex"]
        },
        "INPUT.DELETE": {
          guard: "hasFocusedValue",
          actions: ["clearFocusedValue"]
        },
        "INPUT.DELETE_TO_START": { actions: ["clearValueToStart", "setFocusedIndexToFirst"] },
        "INPUT.FOCUS_PREVIOUS": { actions: ["setPreviousFocusedIndex"] },
        "INPUT.FOCUS_NEXT": { actions: ["setNextFocusedIndex"] },
        "INPUT.FOCUS_FIRST": { actions: ["setFocusedIndexToFirst"] },
        "INPUT.FOCUS_LAST": { actions: ["setFocusedIndexToLast"] },
        "INPUT.BACKSPACE": [{
          guard: "hasFocusedValue",
          actions: ["clearFocusedValue", "setPreviousFocusedIndex"]
        }, { actions: ["setPreviousFocusedIndex", "clearFocusedValue"] }],
        "INPUT.ENTER": { actions: ["requestFormSubmit"] },
        "VALUE.INVALID": { actions: ["invokeOnInvalid"] }
      }
    }
  },
  implementations: {
    guards: {
      isSameCode: ({ event }) => !!event.sameCode,
      autoFocus: ({ prop }) => !!prop("autoFocus"),
      hasFocusedValue: ({ context, computed }) => computed("slotValues")[context.get("focusedIndex")] !== ""
    },
    effects: { trackFormControl({ context, scope, send }) {
      return trackFormControl(getHiddenInputEl(scope), {
        onFieldsetDisabledChange(disabled) {
          context.set("fieldsetDisabled", disabled);
        },
        onFormReset() {
          send({
            type: "VALUE.RESET",
            src: "form-reset"
          });
        }
      });
    } },
    actions: {
      dispatchInputEvent({ computed, scope }) {
        const inputEl = getHiddenInputEl(scope);
        dispatchInputValueEvent(inputEl, { value: computed("valueAsString") });
      },
      warnOnCountMismatch({ scope, prop }) {
        const inputEls = getInputEls(scope);
        const count = prop("count");
        warn(inputEls.length > 0 && inputEls.length !== count, `[zag-js/pin-input] \`count\` is ${count} but ${inputEls.length} inputs were rendered`);
      },
      focusInput({ context, scope }) {
        const focusedIndex = context.get("focusedIndex");
        if (focusedIndex === -1) return;
        queueMicrotask(() => {
          getInputElAtIndex(scope, focusedIndex)?.focus({ preventScroll: true });
        });
      },
      selectInput({ context, refs, scope }) {
        const focusedIndex = context.get("focusedIndex");
        if (focusedIndex === -1) return;
        refs.get("selectFrame").request(() => {
          const inputEl = getInputElAtIndex(scope, focusedIndex);
          if (scope.isActiveElement(inputEl)) inputEl?.select();
        });
      },
      invokeOnComplete({ computed, prop, event }) {
        if (!computed("isValueComplete")) return;
        prop("onValueComplete")?.({
          value: computed("slotValues"),
          valueAsString: computed("valueAsString"),
          reason: event.src
        });
      },
      invokeOnInvalid({ context, event, prop }) {
        prop("onValueInvalid")?.({
          value: event.value,
          index: context.get("focusedIndex"),
          reason: event.src
        });
      },
      clearFocusedIndex({ context }) {
        context.set("focusedIndex", -1);
      },
      setFocusedIndex({ context, event, computed }) {
        const maxIndex = Math.min(computed("filledLength"), computed("valueLength") - 1);
        context.set("focusedIndex", Math.min(event.index, maxIndex));
      },
      setValue({ context, event, prop }) {
        const value = fill(event.value, prop("count"));
        context.set("value", value);
      },
      setFocusedValue({ context, event, computed, flush }) {
        const focusedValue = computed("focusedValue");
        const focusedIndex = context.get("focusedIndex");
        const value = getNextValue(focusedValue, event.value);
        flush(() => {
          context.set("value", setValueAtIndex(computed("slotValues"), focusedIndex, value));
        });
      },
      syncInputAtIndex({ context, event, scope }) {
        const value = context.get("value");
        const inputEl = getInputElAtIndex(scope, event.index);
        setInputValue(inputEl, value[event.index]);
      },
      syncInputElements({ context, scope }) {
        const inputEls = getInputEls(scope);
        const value = context.get("value");
        inputEls.forEach((inputEl, index) => {
          setInputValue(inputEl, value[index]);
        });
      },
      setPastedValue({ context, event, computed, flush, refs, send }) {
        const startIndex = getPasteStartIndex(event.value, context.get("focusedIndex"), computed("filledLength"), computed("valueLength"));
        refs.get("pasteFrame").request(() => {
          const value = [...computed("slotValues")];
          const chars = Array.from(event.value).slice(0, value.length - startIndex);
          value.splice(startIndex, chars.length, ...chars);
          const wasComplete = computed("isValueComplete");
          const sameCode = isEqual(value, computed("slotValues"));
          refs.set("frameReason", event.src);
          flush(() => {
            context.set("value", value);
          });
          refs.set("frameReason", null);
          if (wasComplete) send({
            type: "PASTE.COMPLETE",
            src: event.src,
            sameCode
          });
        });
      },
      resetValue({ context }) {
        context.set("value", context.initial("value"));
      },
      clearValue({ context, prop }) {
        const nextValue = Array.from({ length: prop("count") }).fill("");
        context.set("value", nextValue);
      },
      clearFocusedValue({ context, computed }) {
        const focusedIndex = context.get("focusedIndex");
        if (focusedIndex === -1) return;
        const value = [...computed("slotValues")];
        value.splice(focusedIndex, 1);
        value.push("");
        context.set("value", value);
      },
      setFocusedIndexToFirst({ context }) {
        context.set("focusedIndex", 0);
      },
      setFocusedIndexToLast({ context, computed }) {
        context.set("focusedIndex", Math.max(computed("filledLength") - 1, 0));
      },
      advanceFocusedIndex({ context, computed }) {
        context.set("focusedIndex", Math.min(context.get("focusedIndex") + 1, computed("valueLength") - 1));
      },
      setNextFocusedIndex({ context, computed }) {
        const nextIndex = context.get("focusedIndex") + 1;
        const maxIndex = Math.min(computed("filledLength"), computed("valueLength") - 1);
        context.set("focusedIndex", Math.min(nextIndex, maxIndex));
      },
      clearValueToStart({ context, computed }) {
        const value = computed("slotValues");
        const focusedIndex = context.get("focusedIndex");
        const end = value[focusedIndex] ? focusedIndex + 1 : focusedIndex;
        context.set("value", fill(value.slice(end), value.length));
      },
      clampFocusedIndex({ context, computed }) {
        const maxIndex = Math.min(computed("filledLength"), computed("valueLength") - 1);
        if (context.get("focusedIndex") > maxIndex) context.set("focusedIndex", maxIndex);
      },
      setPreviousFocusedIndex({ context }) {
        context.set("focusedIndex", Math.max(context.get("focusedIndex") - 1, 0));
      },
      setPastedFocusedIndex({ context, computed, event, refs }) {
        const startIndex = getPasteStartIndex(event.value, context.get("focusedIndex"), computed("filledLength"), computed("valueLength"));
        const nextIndex = Math.min(startIndex + Array.from(event.value).length, computed("valueLength") - 1);
        refs.get("pasteFocusFrame").request(() => {
          context.set("focusedIndex", nextIndex);
        });
      },
      cancelPasteFocus({ refs }) {
        refs.get("pasteFocusFrame").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("pasteFrame").cancel();
        refs.get("pasteFocusFrame").cancel();
        refs.get("selectFrame").cancel();
      },
      requestFormSubmit({ scope }) {
        (getHiddenInputEl(scope)?.form ?? getFirstInputEl(scope)?.form)?.requestSubmit();
      },
      autoSubmitIfNeeded({ computed, prop, scope }) {
        if (!prop("autoSubmit") || !computed("isValueComplete")) return;
        getHiddenInputEl(scope)?.form?.requestSubmit();
      }
    }
  }
});
function getNextValue(current, next) {
  let nextValue = next;
  if (current[0] === next[0]) nextValue = next[1];
  else if (current[0] === next[1]) nextValue = next[0];
  const chars = nextValue.split("");
  nextValue = chars[chars.length - 1];
  return nextValue ?? "";
}
function getPasteStartIndex(value, focusedIndex, filledLength, length) {
  if (Array.from(value).length >= length) return 0;
  return Math.min(focusedIndex, filledLength);
}
function fill(value, count) {
  const length = count || value.length;
  return Array.from({ length }).fill("").map((v, i) => value[i] || v);
}
var isComplete = (value, count) => value.length >= count && value.slice(0, count).every((char) => char?.trim() !== "");

// components/pin-input.ts
var parts2 = anatomy.build();
var PinInput = class extends Component {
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
    const hiddenInputEl = this.queryPart(corexPart("pin-input", "hidden-input"));
    if (hiddenInputEl instanceof HTMLInputElement) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        this.api.valueAsString ?? "",
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps()
      );
      if (getString(this.el, "submitName")) {
        hiddenInputEl.removeAttribute("name");
        hiddenInputEl.removeAttribute("form");
      }
    }
    stripZagSubmitNames(this.el, "pin-input", ["hidden-input", "input"]);
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const inputEls = Array.from(this.el.querySelectorAll(partSelector(parts2.input)));
    const count = Math.max(this.api.items?.length ?? 0, inputEls.length);
    for (let i = 0; i < count; i += 1) {
      const inputEl = inputEls[i] ?? this.el.querySelector(`[data-pin-input-input][data-index="${i}"]`);
      if (!inputEl) continue;
      this.spreadProps(inputEl, this.api.getInputProps({ index: i }));
      inputEl.removeAttribute("name");
      inputEl.setAttribute("form", "");
    }
  }
};

// hooks/pin-input.ts
function pinValueCommitKind(values) {
  if (values.length === 0 || values.every((v) => String(v).trim() === "")) return "empty";
  if (values.every((v) => String(v).trim() !== "")) return "complete";
  return "partial";
}
function parseValueWithEmpties(raw) {
  return raw.split(",").map((v) => v.trim());
}
function padToCount(arr, count) {
  const copy = [...arr];
  while (copy.length < count) copy.push("");
  return copy.slice(0, count);
}
function readPinValueList(el, datasetKey, count) {
  const json = getJsonStringList(el, datasetKey);
  if (json !== void 0) return padToCount(json, count);
  const raw = el.dataset[datasetKey];
  if (raw === void 0 || raw === "") {
    return padToCount([], count);
  }
  return padToCount(parseValueWithEmpties(raw), count);
}
function readDefaultValueList(el, count) {
  return readPinValueList(el, "defaultValue", count);
}
function padStringListBinding(el, count) {
  const binding = mountStringListBinding(el);
  if ("value" in binding) {
    return { value: padToCount(binding.value, count) };
  }
  return { defaultValue: padToCount(binding.defaultValue, count) };
}
function syncPinInputFormForPhoenix(el, values, onTouched, opts = {}) {
  const submitName = getString(el, "submitName");
  const count = getNumber(el, "count") ?? 0;
  const fieldTouched = isFormFieldUsed(el, opts.fieldTouched === true);
  if (submitName) {
    setArrayValues(el, values, {
      onTouched,
      scope: "pin-input",
      submitName,
      fixedLength: count,
      notifyLiveView: opts.notifyLiveView,
      fieldTouched
    });
    return;
  }
  const hiddenInput = el.querySelector(
    partSelector(corexPart("pin-input", "hidden-input"))
  );
  if (!hiddenInput) return;
  if (opts.notifyLiveView === false) {
    setScalarValue(hiddenInput, values.join(""), {
      onTouched,
      markUsed: false,
      dispatch: false
    });
    return;
  }
  setScalarValue(hiddenInput, values.join(""), { onTouched });
}
function zagNameForForm(el) {
  if (getString(el, "submitName")) return void 0;
  return getString(el, "name");
}
function sameStringList(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
function buildMachineProps(el, pushEvent, canPush, initialValues, markFieldTouched, isEdited, markEdited) {
  const count = getNumber(el, "count") ?? 0;
  return {
    id: el.id,
    count,
    ...padStringListBinding(el, count),
    disabled: getBoolean(el, "disabled"),
    invalid: getBoolean(el, "invalid"),
    required: getBoolean(el, "required"),
    readOnly: getBoolean(el, "readonly"),
    mask: getBoolean(el, "mask"),
    otp: getBoolean(el, "otp"),
    name: zagNameForForm(el),
    form: getString(el, "submitName") ? void 0 : getString(el, "form"),
    dir: getDir(el),
    validationType: getString(el, "type"),
    onValueChange: (details) => {
      if (!sameStringList(details.value, initialValues)) {
        markEdited();
      }
      const kind = pinValueCommitKind(details.value);
      syncPinInputFormForPhoenix(el, details.value, void 0, {
        notifyLiveView: false,
        fieldTouched: false
      });
      if (kind === "empty" && isEdited()) {
        markFieldTouched();
        syncPinInputFormForPhoenix(el, details.value, void 0, {
          notifyLiveView: true,
          fieldTouched: true
        });
      }
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value,
          valueAsString: details.valueAsString
        },
        serverEventName: getString(el, "onValueChange"),
        clientEventName: getString(el, "onValueChangeClient")
      });
    },
    onValueComplete: (details) => {
      markEdited();
      markFieldTouched();
      syncPinInputFormForPhoenix(el, details.value, void 0, {
        notifyLiveView: true,
        fieldTouched: true
      });
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value,
          valueAsString: details.valueAsString
        },
        serverEventName: getString(el, "onValueComplete"),
        clientEventName: getString(el, "onValueCompleteClient")
      });
    }
  };
}
var PinInputHook = createZagLiveHook({
  key: "pinInput",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;
    hook.hasEdited = hook.fieldTouched === true;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const count = getNumber(el, "count") ?? 0;
    const binding = padStringListBinding(el, count);
    const initialValues = "value" in binding ? binding.value : binding.defaultValue;
    const zag = new PinInput(
      el,
      buildMachineProps(
        el,
        pushEvent,
        canPush,
        initialValues,
        () => {
          hook.fieldTouched = true;
        },
        () => hook.hasEdited === true,
        () => {
          hook.hasEdited = true;
        }
      )
    );
    const emitValue = (respondTo) => {
      const api = zag.api;
      const value = api.value;
      const valueAsString = api.valueAsString;
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "pin_input_value_response",
        serverPayload: { id: el.id, value, valueAsString },
        el,
        domEventName: "pin-input-value",
        domDetail: { id: el.id, value, valueAsString }
      });
    };
    const clearAndSync = () => {
      hook.fieldTouched = true;
      hook.hasEdited = true;
      zag.api.clearValue();
      syncPinInputFormForPhoenix(el, zag.api.value, void 0, {
        notifyLiveView: true,
        fieldTouched: true
      });
    };
    hook.unbindSubmitIntent = bindArrayFieldSubmitIntent(el, () => {
      hook.fieldTouched = true;
      hook.hasEdited = true;
      syncPinInputFormForPhoenix(el, zag.api.value, void 0, {
        notifyLiveView: false,
        fieldTouched: true
      });
    });
    dom.add("corex:pin-input:set-value", (event) => {
      const v = event.detail?.value;
      if (Array.isArray(v)) zag.api.setValue(v);
    });
    dom.add("corex:pin-input:clear", () => {
      clearAndSync();
    });
    dom.add("corex:pin-input:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    server.add("pin_input_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (Array.isArray(payload.value)) zag.api.setValue(payload.value);
    });
    server.add("pin_input_clear", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      clearAndSync();
    });
    server.add("pin_input_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    return zag;
  },
  afterInit(hook, zag) {
    syncPinInputFormForPhoenix(hook.el, zag.api.value, void 0, {
      notifyLiveView: false,
      fieldTouched: hook.fieldTouched === true
    });
  },
  update(hook, zag) {
    const el = hook.el;
    if (getBoolean(el, "fieldUsed")) {
      hook.fieldTouched = true;
      hook.hasEdited = true;
    }
    const count = getNumber(el, "count") ?? 0;
    const valuePatch = readUpdatedServerStringList(el, hook.beforeAttrs);
    const pinFocused = el.contains(document.activeElement);
    zag.updateProps({
      id: el.id,
      count,
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      readOnly: getBoolean(el, "readonly"),
      mask: getBoolean(el, "mask"),
      otp: getBoolean(el, "otp"),
      name: zagNameForForm(el),
      form: getString(el, "submitName") ? void 0 : getString(el, "form"),
      dir: getDir(el),
      validationType: getString(el, "type"),
      // Don't clobber in-progress entry when a sibling field re-renders the form.
      ...valuePatch.value !== void 0 && !pinFocused ? { value: padToCount(valuePatch.value, count) } : {}
    });
    syncPinInputFormForPhoenix(el, zag.api.value, void 0, {
      notifyLiveView: false,
      fieldTouched: hook.fieldTouched === true
    });
    zag.render();
  },
  destroy(hook) {
    hook.unbindSubmitIntent?.();
    hook.unbindSubmitIntent = void 0;
  }
});
export {
  PinInputHook as PinInput,
  padToCount,
  parseValueWithEmpties,
  pinValueCommitKind,
  readDefaultValueList,
  readPinValueList,
  syncPinInputFormForPhoenix
};
