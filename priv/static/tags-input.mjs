import {
  isCaretAtStart
} from "./chunks/chunk-744JC3ZM.mjs";
import {
  trackInteractOutside
} from "./chunks/chunk-QW53NIRO.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-LOSW7PLQ.mjs";
import {
  isZagValueControlled,
  mountTagsBinding
} from "./chunks/chunk-PDUCMOD3.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import {
  bindArrayFieldSubmitIntent,
  isFormFieldUsed,
  setArrayValues
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  dispatchInputValueEvent,
  setElementValue,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId,
  readPayloadStringArray,
  readPayloadValue
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addDomEvent,
  ariaAttr,
  canPushEvent,
  contains,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  datasetKeyChanged,
  escapeSelectorValue,
  getBoolean,
  getBooleanValue,
  getComputedStyle,
  getDir,
  getDocument,
  getEventKey,
  getNativeEvent,
  getNumber,
  getString,
  getWindow,
  globalStore,
  isComposingEvent,
  isEqual,
  isLeftClick,
  mergeWithDefault,
  next,
  parseJsonStringList,
  partSelector,
  prev,
  queryAll,
  templatesContentRoot,
  warn
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.anatomy.mjs
var anatomy = createAnatomy("tagsInput").parts("root", "label", "control", "input", "clearTrigger", "item", "itemPreview", "itemInput", "itemText", "itemRemoveTrigger", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.dom.mjs
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:hidden-input`;
var getItemId = (ctx, opt) => ctx.ids?.item?.(opt) ?? `${ctx.id}:tag:${opt.value}:${opt.index}`;
var getItemInputId = (ctx, opt) => ctx.ids?.itemInput?.(opt) ?? `${getItemId(ctx, opt)}-input`;
var getValueOfItemId = (ctx, value, id) => {
  if (id == null) return null;
  return value.find((value2, index) => getItemId(ctx, {
    value: value2,
    index
  }) === id) ?? null;
};
var getEditInputId = (id) => `${id}-input`;
var getEditInputEl = (ctx, id) => ctx.getById(getEditInputId(id));
var getItemEls = (ctx) => ctx.queryAll(ctx.selector(parts.item));
var getTagInputEl = (ctx, opt) => ctx.getById(getItemInputId(ctx, opt));
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getTagElements = (ctx) => ctx.queryAll(`${ctx.selector(parts.itemPreview)}:not([data-disabled])`);
var getFirstEl = (ctx) => getTagElements(ctx)[0];
var getLastEl = (ctx) => getTagElements(ctx)[getTagElements(ctx).length - 1];
var getPrevEl = (ctx, id) => {
  const els = getTagElements(ctx);
  return prev(els, els.findIndex((el) => el.id === id), { loop: false });
};
var getNextEl = (ctx, id) => {
  const els = getTagElements(ctx);
  return next(els, els.findIndex((el) => el.id === id), { loop: false });
};
var getTagElAtIndex = (ctx, index) => getTagElements(ctx)[index];
var getIndexOfId = (ctx, id) => getTagElements(ctx).findIndex((el) => el.id === id);
var setHoverIntent = (el) => {
  const tagEl = el.closest("[data-tags-input-item-preview]");
  if (!tagEl) return;
  tagEl.dataset.removeIntent = "";
};
var clearHoverIntent = (el) => {
  const tagEl = el.closest("[data-tags-input-item-preview]");
  if (!tagEl) return;
  delete tagEl.dataset.removeIntent;
};
var dispatchInputEvent = (ctx, value) => {
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) return;
  dispatchInputValueEvent(inputEl, { value });
};
var warnOnMissingHiddenInputs = (ctx, name, value) => {
  if (!name) return;
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) {
    warn("[zag-js/tags-input] `name` is set but the hidden input isn't rendered. Render `getHiddenInputProps()`.");
    return;
  }
  if (value.length === 0) return;
  const valueInputEls = queryAll(inputEl.form ?? ctx.getDoc(), `input[type="hidden"][name="${escapeSelectorValue(name)}"]`);
  warn(valueInputEls.length === 0, "[zag-js/tags-input] No tags are submitted. Render `getHiddenInputProps({ value })` for each tag.");
};

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.translations.mjs
var defaultTranslations = {
  clearTriggerLabel: "Clear all tags",
  removeTagTriggerLabel: (value) => `Remove tag ${value}`,
  tagAdded: (value) => `Added tag ${value}`,
  tagsPasted: (values) => `Pasted ${values.length} tags`,
  tagEdited: (value) => `Editing tag ${value}. Press enter to save or escape to cancel.`,
  tagUpdated: (value) => `Tag update to ${value}`,
  tagRemoved: (value) => `Tag ${value} removed`,
  tagSelected: (value) => `Tag ${value} selected. Press enter to edit, delete or backspace to remove.`,
  noTagsSelected: "No tags selected",
  inputLabel: (count) => count === 1 ? "1 tag" : `${count} tags`
};

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.utils.mjs
function trimTrailingDelimiter(value, delimiter) {
  if (!delimiter) return;
  if (typeof delimiter === "string") return value.endsWith(delimiter) ? value.slice(0, -delimiter.length) : void 0;
  const match = new RegExp(`(?:${delimiter.source})$`, delimiter.flags.replace(/[gy]/g, "")).exec(value);
  if (!match?.[0]) return;
  return value.slice(0, match.index);
}
function getTagRejection(tag, value, options) {
  if (options.validate && !options.validate({
    inputValue: tag,
    value: Array.from(value)
  })) return "invalid-tag";
  if (!options.allowDuplicates && value.includes(tag)) return "duplicate";
  return null;
}
function getPastedTags(tags, options) {
  const { max, allowOverflow, allowDuplicates, validate } = options;
  const value = Array.from(options.value);
  const added = [];
  const invalid = [];
  const duplicates = [];
  for (const tag of tags) {
    if (!tag) continue;
    if (!allowOverflow && value.length >= max) break;
    const rejection = getTagRejection(tag, value, {
      allowDuplicates,
      validate
    });
    if (rejection === "invalid-tag") {
      invalid.push(tag);
      continue;
    }
    if (rejection === "duplicate") {
      duplicates.push(tag);
      continue;
    }
    value.push(tag);
    added.push(tag);
  }
  return {
    value,
    added,
    invalid,
    duplicates
  };
}

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.connect.mjs
function connect(service, normalize) {
  const { state, send, computed, prop, scope, context } = service;
  const interactive = computed("isInteractive");
  const disabled = computed("isDisabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const invalid = prop("invalid") || computed("isOverflowing");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const focused = state.hasTag("focused");
  const editingTag = state.matches("editing");
  const empty = computed("count") === 0;
  function getItemState(options) {
    const id = getItemId(scope, options);
    const editedTagId = context.get("editedTagId");
    const highlightedTagId = context.get("highlightedTagId");
    return {
      id,
      editing: editingTag && editedTagId === id,
      highlighted: id === highlightedTagId,
      disabled: Boolean(options.disabled || disabled)
    };
  }
  function getRootState() {
    return {
      invalid: !!invalid,
      readOnly,
      disabled,
      focused,
      empty
    };
  }
  return {
    empty,
    inputValue: context.get("inputValue"),
    value: context.get("value"),
    valueAsString: computed("valueAsString"),
    count: computed("count"),
    isAtMax: computed("isAtMax"),
    highlightedValue: computed("highlightedValue"),
    setValue(value) {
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
    removeValue(value) {
      send({
        type: "VALUE.REMOVE",
        value,
        src: "script"
      });
    },
    addValue(value) {
      send({
        type: "VALUE.ADD",
        value,
        src: "script"
      });
    },
    setInputValue(value) {
      send({
        type: "INPUT_VALUE.SET",
        value,
        src: "script"
      });
    },
    focus() {
      getInputEl(scope)?.focus();
    },
    getItemState,
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        dir: prop("dir"),
        ...parts.root.attrs(scope.id),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-disabled": dataAttr(rootState.disabled),
        "data-focus": dataAttr(rootState.focused),
        "data-empty": dataAttr(rootState.empty),
        onPointerDown() {
          if (!interactive) return;
          send({ type: "ROOT.POINTER_DOWN" });
        }
      });
    },
    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs(scope.id),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        "data-required": dataAttr(required),
        dir: prop("dir"),
        htmlFor: getInputId(scope)
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        tabIndex: readOnly ? 0 : void 0,
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        "data-invalid": dataAttr(invalid),
        "data-focus": dataAttr(focused)
      });
    },
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        "aria-labelledby": prop("field")?.labelId,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "data-invalid": dataAttr(invalid),
        "aria-invalid": ariaAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        "data-empty": dataAttr(empty),
        maxLength: prop("maxLength"),
        id: getInputId(scope),
        defaultValue: context.get("inputValue"),
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        enterKeyHint: "done",
        disabled: disabled || readOnly,
        placeholder: empty ? prop("placeholder") : void 0,
        onInput(event) {
          const evt = getNativeEvent(event);
          const value = event.currentTarget.value;
          if (evt.inputType === "insertFromPaste") {
            send({
              type: "INPUT.PASTE",
              value,
              src: "paste"
            });
            return;
          }
          const valueBeforeDelimiter = trimTrailingDelimiter(value, prop("delimiter"));
          if (valueBeforeDelimiter != null) {
            send({
              type: "INPUT.CHANGE",
              value: valueBeforeDelimiter,
              key: evt.inputType,
              src: "input-change"
            });
            send({
              type: "INPUT.DELIMITER",
              src: "delimiter"
            });
            return;
          }
          send({
            type: "INPUT.CHANGE",
            value,
            key: evt.inputType,
            src: "input-change"
          });
        },
        onFocus() {
          queueMicrotask(() => {
            send({ type: "INPUT.FOCUS" });
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const target = event.currentTarget;
          const isCombobox = target.getAttribute("role") === "combobox";
          const isExpanded = target.ariaExpanded === "true";
          const exec = {
            ArrowDown() {
              send({ type: "INPUT.ARROW_DOWN" });
            },
            ArrowLeft() {
              if (isCombobox && isExpanded) return;
              send({ type: "INPUT.ARROW_LEFT" });
            },
            ArrowRight(event2) {
              if (context.get("highlightedTagId")) event2.preventDefault();
              if (isCombobox && isExpanded) return;
              send({ type: "INPUT.ARROW_RIGHT" });
            },
            Escape(event2) {
              event2.preventDefault();
              send({ type: "INPUT.ESCAPE" });
            },
            Backspace() {
              send({
                type: "INPUT.BACKSPACE",
                src: "backspace-key"
              });
            },
            Delete() {
              send({
                type: "INPUT.DELETE",
                src: "delete-key"
              });
            },
            Enter(event2) {
              const hasHighlightedItem = target.getAttribute("aria-activedescendant");
              if (isCombobox && isExpanded && hasHighlightedItem) return;
              send({
                type: "INPUT.ENTER",
                src: "enter-key"
              });
              event2.preventDefault();
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            return;
          }
        }
      });
    },
    getHiddenInputProps(props = {}) {
      if (props.value !== void 0) return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        type: "hidden",
        name: prop("name"),
        form: prop("form"),
        disabled,
        value: props.value
      });
      return normalize.input({
        type: "text",
        hidden: true,
        form: prop("form"),
        disabled,
        readOnly,
        required: prop("required"),
        id: getHiddenInputId(scope),
        defaultValue: computed("valueAsString")
      });
    },
    getItemProps(props) {
      return normalize.element({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        "data-value": props.value,
        "data-disabled": dataAttr(disabled)
      });
    },
    getItemPreviewProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemPreview.attrs(scope.id),
        id: itemState.id,
        dir: prop("dir"),
        hidden: itemState.editing,
        "data-value": props.value,
        "data-disabled": dataAttr(disabled),
        "data-highlighted": dataAttr(itemState.highlighted),
        onPointerDown(event) {
          if (!interactive || itemState.disabled) return;
          if (!isLeftClick(event)) return;
          event.preventDefault();
          send({
            type: "ITEM.POINTER_DOWN",
            id: itemState.id
          });
        },
        onDoubleClick() {
          if (!interactive || itemState.disabled) return;
          send({
            type: "ITEM.DOUBLE_CLICK",
            id: itemState.id
          });
        }
      });
    },
    getItemTextProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-highlighted": dataAttr(itemState.highlighted)
      });
    },
    getItemInputProps(props) {
      const itemState = getItemState(props);
      return normalize.input({
        ...parts.itemInput.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.tagEdited(props.value),
        disabled,
        id: getItemInputId(scope, props),
        tabIndex: -1,
        hidden: !itemState.editing,
        maxLength: prop("maxLength"),
        defaultValue: itemState.editing ? context.get("editedTagValue") : "",
        onInput(event) {
          send({
            type: "ITEM_INPUT.CHANGE",
            value: event.currentTarget.value
          });
        },
        onBlur(event) {
          queueMicrotask(() => {
            send({
              type: "ITEM_INPUT.BLUR",
              target: event.relatedTarget,
              id: itemState.id
            });
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const exec = {
            Enter() {
              send({
                type: "ITEM_INPUT.ENTER",
                src: "edit-commit"
              });
            },
            Escape() {
              send({ type: "ITEM_INPUT.ESCAPE" });
            }
          }[event.key];
          if (exec) {
            event.preventDefault();
            exec(event);
          }
        }
      });
    },
    getItemRemoveTriggerProps(props) {
      const itemState = getItemState(props);
      return normalize.button({
        ...parts.itemRemoveTrigger.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "aria-disabled": itemState.disabled,
        "data-highlighted": dataAttr(itemState.highlighted),
        type: "button",
        disabled: itemState.disabled,
        "aria-label": translations.removeTagTriggerLabel(props.value),
        tabIndex: -1,
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          if (!interactive) event.preventDefault();
        },
        onPointerMove(event) {
          if (!interactive) return;
          setHoverIntent(event.currentTarget);
        },
        onPointerLeave(event) {
          if (!interactive) return;
          clearHoverIntent(event.currentTarget);
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "ITEM_REMOVE_TRIGGER.CLICK",
            id: itemState.id,
            src: "remove-trigger"
          });
        }
      });
    },
    getClearTriggerProps() {
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        "data-readonly": dataAttr(readOnly),
        disabled,
        "aria-label": translations.clearTriggerLabel,
        hidden: empty,
        onClick() {
          if (!interactive) return;
          send({
            type: "VALUE.CLEAR",
            src: "clear-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/auto-resize/autoresize-input.mjs
var GHOST_ATTR = "data-autoresize-ghost";
var BASE_RULE = `[${GHOST_ATTR}]{display:inline-block;height:0;overflow:hidden;position:absolute;top:0;left:0;visibility:hidden;white-space:pre;pointer-events:none}`;
var TEXT_PROPS = [
  "box-sizing",
  "border-left-width",
  "border-right-width",
  "font-family",
  "font-feature-settings",
  "font-kerning",
  "font-size",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "letter-spacing",
  "padding-left",
  "padding-right",
  "text-indent",
  "text-transform"
];
var shared = globalStore("autoresize-ghost@1", () => ({
  sheets: /* @__PURE__ */ new WeakMap(),
  id: 0
}));
function getSheet(doc) {
  let sheet = shared.sheets.get(doc);
  if (sheet) return sheet;
  const win = getWindow(doc);
  if ("adoptedStyleSheets" in doc && win.CSSStyleSheet && "replaceSync" in win.CSSStyleSheet.prototype) {
    sheet = new win.CSSStyleSheet();
    doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, sheet];
  } else {
    const style = doc.createElement("style");
    doc.head.append(style);
    sheet = style.sheet;
  }
  sheet.insertRule(BASE_RULE);
  shared.sheets.set(doc, sheet);
  return sheet;
}
function getTextStyles(el) {
  const style = getComputedStyle(el);
  return TEXT_PROPS.map((prop) => `${prop}:${style.getPropertyValue(prop)}`).join(";") + ";border-style:solid";
}
function autoResizeInput(input) {
  if (!input) return;
  const doc = getDocument(input);
  const sheet = getSheet(doc);
  const id = String(++shared.id);
  const ghost = doc.createElement("div");
  ghost.setAttribute(GHOST_ATTR, id);
  doc.body.appendChild(ghost);
  const index = sheet.insertRule(`[${GHOST_ATTR}="${id}"]{}`, sheet.cssRules.length);
  const rule = sheet.cssRules[index];
  const frame = AnimationFrame.create();
  let textStyles = "";
  const resize = () => {
    frame.request(() => {
      const next2 = getTextStyles(input);
      if (next2 !== textStyles) rule.style.cssText = textStyles = next2;
      ghost.textContent = input.value;
      input.style.setProperty("width", getComputedStyle(ghost).width);
    });
  };
  resize();
  const cleanups = [addDomEvent(input, "input", resize), addDomEvent(input, "change", resize)];
  return () => {
    frame.cancel();
    cleanups.forEach((fn) => fn());
    ghost.remove();
    const ruleIndex = Array.prototype.indexOf.call(sheet.cssRules, rule);
    if (ruleIndex !== -1) sheet.deleteRule(ruleIndex);
  };
}

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tags-input/dist/tags-input.machine.mjs
var { and, not, or } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      dir: "ltr",
      addOnPaste: false,
      editable: false,
      validate: () => true,
      allowDuplicates: false,
      delimiter: ",",
      defaultValue: [],
      defaultInputValue: "",
      max: Infinity,
      normalizeValue: (value) => value.trim(),
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  initialState({ prop }) {
    return prop("autoFocus") ? "focused.input" : "idle";
  },
  refs() {
    return {
      liveRegion: null,
      pasteReason: void 0,
      highlightReason: void 0,
      log: {
        current: null,
        prev: null
      },
      highlightFrame: AnimationFrame.create(),
      focusInputFrame: AnimationFrame.create(),
      pasteFrame: AnimationFrame.create(),
      warnFrame: AnimationFrame.create(),
      editInputFrame: AnimationFrame.create()
    };
  },
  context({ bindable, prop, scope, getContext, getEvent, getRefs }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual,
        hash(value) {
          return value.join(", ");
        },
        onChange(value) {
          const reason = getRefs().get("pasteReason") ?? getEvent().src;
          prop("onValueChange")?.({
            value,
            reason
          });
        }
      })),
      inputValue: bindable(() => ({
        sync: true,
        defaultValue: prop("defaultInputValue"),
        value: prop("inputValue"),
        onChange(value) {
          const reason = getRefs().get("pasteReason") ?? getEvent().src;
          prop("onInputValueChange")?.({
            inputValue: value,
            reason
          });
        }
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      editedTagValue: bindable(() => ({ defaultValue: "" })),
      editedTagId: bindable(() => ({ defaultValue: null })),
      editedTagIndex: bindable(() => ({
        defaultValue: null,
        sync: true
      })),
      highlightedTagId: bindable(() => ({
        defaultValue: null,
        sync: true,
        onChange(id) {
          prop("onHighlightChange")?.({
            highlightedValue: getValueOfItemId(scope, getContext().get("value"), id),
            reason: getRefs().get("highlightReason")
          });
        }
      }))
    };
  },
  computed: {
    count: ({ context }) => context.get("value").length,
    valueAsString: ({ context }) => context.hash("value"),
    normalizedInputValue: ({ context, prop }) => prop("normalizeValue")(context.get("inputValue")),
    isDisabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    isInteractive: ({ prop, computed }) => !(prop("readOnly") || computed("isDisabled")),
    isAtMax: ({ context, prop }) => context.get("value").length === prop("max"),
    isOverflowing: ({ context, prop }) => context.get("value").length > prop("max"),
    highlightedValue: ({ context, scope }) => getValueOfItemId(scope, context.get("value"), context.get("highlightedTagId"))
  },
  watch({ track, context, action, computed, refs }) {
    track([() => computed("valueAsString")], () => {
      action(["dispatchChangeEvent", "checkHiddenInputs"]);
    });
    track([() => context.get("editedTagValue")], () => {
      action(["syncEditedTagInputValue"]);
    });
    track([() => context.get("inputValue")], () => {
      action(["syncInputValue"]);
    });
    track([() => context.get("highlightedTagId")], () => {
      action(["logHighlightedTag"]);
    });
    track([() => computed("isOverflowing")], () => {
      action(["invokeOnOverflow"]);
    });
    track([() => JSON.stringify(refs.get("log"))], () => {
      action(["announceLog"]);
    });
  },
  effects: [
    "trackLiveRegion",
    "trackFormControlState",
    "warnOnMissingHiddenInputs"
  ],
  exit: ["clearLog", "cancelFrames"],
  on: {
    "ITEM.DOUBLE_CLICK": {
      guard: "isTagEditable",
      target: "editing",
      actions: ["setEditedTag"]
    },
    "ITEM.POINTER_DOWN": {
      target: "focused.navigating",
      actions: ["highlightTag", "focusInput"]
    },
    "ITEM_REMOVE_TRIGGER.CLICK": {
      target: "focused.input",
      actions: ["removeTag"]
    },
    "INPUT_VALUE.SET": { actions: ["setInputValue"] },
    "VALUE.SET": { actions: ["setValue"] },
    "VALUE.REMOVE": { actions: ["removeValue"] },
    "VALUE.CLEAR": { actions: [
      "clearTags",
      "clearInputValue",
      "focusInput"
    ] },
    "VALUE.ADD": { actions: ["addTag"] },
    "INPUT.COMMIT": [{
      guard: and(or(not("isAtMax"), "allowOverflow"), not("isInputValueEmpty"), "isInputValueAccepted"),
      actions: ["addTag", "clearInputValue"]
    }, {
      guard: and(or(not("isAtMax"), "allowOverflow"), not("isInputValueEmpty")),
      actions: ["addTag", "syncInputValue"]
    }],
    "INPUT.BLUR": [{
      guard: "addOnBlur",
      actions: ["raiseCommitEvent"]
    }, {
      guard: "clearOnBlur",
      actions: ["clearInputValue"]
    }]
  },
  states: {
    idle: { on: {
      "INPUT.FOCUS": { target: "focused.input" },
      "ROOT.POINTER_DOWN": {
        guard: not("hasHighlightedTag"),
        target: "focused.input"
      }
    } },
    focused: {
      tags: ["focused"],
      initial: "input",
      effects: ["trackInteractOutside"],
      states: {
        input: {
          entry: ["focusInput", "clearHighlightedTag"],
          exit: ["cancelHighlight", "cancelFocusInput"],
          on: {
            "INPUT.CHANGE": { actions: ["setInputValue"] },
            INTERACT_OUTSIDE: [
              {
                guard: "addOnBlur",
                target: "idle",
                actions: ["raiseCommitEvent"]
              },
              {
                guard: "clearOnBlur",
                target: "idle",
                actions: ["clearInputValue"]
              },
              { target: "idle" }
            ],
            "INPUT.ENTER": { actions: ["raiseCommitEvent"] },
            "INPUT.DELIMITER": { actions: ["raiseCommitEvent"] },
            "INPUT.ARROW_LEFT": {
              guard: and("hasTags", "isCaretAtStart"),
              target: "focused.navigating",
              actions: ["highlightLastTag"]
            },
            "INPUT.BACKSPACE": {
              target: "focused.navigating",
              guard: and("hasTags", "isCaretAtStart"),
              actions: ["highlightLastTag"]
            },
            "INPUT.DELETE": {
              guard: "hasHighlightedTag",
              actions: ["removeHighlightedTag", "highlightTagAtIndex"]
            },
            "INPUT.PASTE": [{
              guard: "addOnPaste",
              actions: ["setInputValue", "addTagFromPaste"]
            }, { actions: ["setInputValue"] }]
          }
        },
        navigating: {
          exit: ["cancelHighlight", "cancelFocusInput"],
          on: {
            "INPUT.ARROW_RIGHT": [{
              guard: and("hasTags", "isCaretAtStart", not("isLastTagHighlighted")),
              actions: ["highlightNextTag"]
            }, { target: "focused.input" }],
            "INPUT.ARROW_LEFT": [{
              guard: not("isCaretAtStart"),
              target: "focused.input"
            }, { actions: ["highlightPrevTag"] }],
            INTERACT_OUTSIDE: {
              target: "idle",
              actions: ["clearHighlightedTag"]
            },
            "INPUT.ENTER": {
              guard: and("isTagEditable", "hasHighlightedTag"),
              target: "editing",
              actions: ["setEditedTag", "focusEditedTagInput"]
            },
            "INPUT.ARROW_DOWN": { target: "focused.input" },
            "INPUT.ESCAPE": { target: "focused.input" },
            "INPUT.CHANGE": {
              target: "focused.input",
              actions: ["setInputValue"]
            },
            "INPUT.BACKSPACE": [
              {
                guard: not("isCaretAtStart"),
                target: "focused.input"
              },
              {
                guard: "isFirstTagHighlighted",
                actions: ["removeHighlightedTag", "highlightFirstTag"]
              },
              {
                guard: "hasHighlightedTag",
                actions: ["removeHighlightedTag", "highlightPrevTag"]
              },
              { actions: ["highlightLastTag"] }
            ],
            "INPUT.DELETE": [{
              guard: not("isCaretAtStart"),
              target: "focused.input"
            }, {
              target: "focused.input",
              actions: ["removeHighlightedTag", "highlightTagAtIndex"]
            }],
            "INPUT.PASTE": [{
              guard: "addOnPaste",
              target: "focused.input",
              actions: ["setInputValue", "addTagFromPaste"]
            }, {
              target: "focused.input",
              actions: ["setInputValue"]
            }]
          }
        }
      }
    },
    editing: {
      tags: ["editing", "focused"],
      entry: ["focusEditedTagInput"],
      effects: ["autoResize"],
      on: {
        "ITEM_INPUT.CHANGE": { actions: ["setEditedTagValue"] },
        "ITEM_INPUT.ESCAPE": {
          target: "focused.navigating",
          actions: [
            "clearEditedTagValue",
            "focusInput",
            "clearEditedTag",
            "highlightTagAtIndex"
          ]
        },
        "ITEM_INPUT.BLUR": [{
          guard: "isInputRelatedTarget",
          target: "focused.navigating",
          actions: [
            "clearEditedTagValue",
            "clearHighlightedTag",
            "clearEditedTag"
          ]
        }, {
          target: "idle",
          actions: [
            "clearEditedTagValue",
            "clearHighlightedTag",
            "clearEditedTag",
            "raiseInputBlurEvent"
          ]
        }],
        "ITEM_INPUT.ENTER": [{
          guard: "isEditedTagEmpty",
          target: "focused.navigating",
          actions: [
            "removeHighlightedTag",
            "focusInput",
            "clearEditedTag",
            "highlightTagAtIndex"
          ]
        }, {
          target: "focused.navigating",
          actions: [
            "commitEditedTag",
            "focusInput",
            "clearEditedTag",
            "highlightTagAtIndex"
          ]
        }]
      }
    }
  },
  implementations: {
    guards: {
      isInputRelatedTarget: ({ scope, event }) => event.relatedTarget === getInputEl(scope),
      isAtMax: ({ computed }) => computed("isAtMax"),
      hasHighlightedTag: ({ context }) => context.get("highlightedTagId") != null,
      isFirstTagHighlighted: ({ context, scope }) => {
        const value = context.get("value");
        return getItemId(scope, {
          value: value[0],
          index: 0
        }) === context.get("highlightedTagId");
      },
      isEditedTagEmpty: ({ context, prop }) => prop("normalizeValue")(context.get("editedTagValue")) === "",
      isLastTagHighlighted: ({ context, scope }) => {
        const value = context.get("value");
        const lastIndex = value.length - 1;
        return getItemId(scope, {
          value: value[lastIndex],
          index: lastIndex
        }) === context.get("highlightedTagId");
      },
      isInputValueEmpty: ({ context, prop }) => prop("normalizeValue")(context.get("inputValue")).length === 0,
      isInputValueAccepted: ({ context, computed, prop }) => {
        return getTagRejection(computed("normalizedInputValue"), context.get("value"), {
          allowDuplicates: prop("allowDuplicates"),
          validate: prop("validate")
        }) == null;
      },
      hasTags: ({ context }) => context.get("value").length > 0,
      allowOverflow: ({ prop }) => !!prop("allowOverflow"),
      autoFocus: ({ prop }) => !!prop("autoFocus"),
      addOnBlur: ({ prop }) => prop("blurBehavior") === "add",
      clearOnBlur: ({ prop }) => prop("blurBehavior") === "clear",
      addOnPaste: ({ prop }) => !!prop("addOnPaste"),
      isTagEditable: ({ prop }) => !!prop("editable"),
      isCaretAtStart: ({ scope }) => isCaretAtStart(getInputEl(scope))
    },
    effects: {
      trackInteractOutside({ scope, prop, send }) {
        return trackInteractOutside(getInputEl(scope), {
          exclude(target) {
            return getItemEls(scope).some((el) => contains(el, target));
          },
          onInteractOutside(details) {
            prop("onInteractOutside")?.(details);
            if (details.defaultPrevented) return;
            send({
              type: "INTERACT_OUTSIDE",
              src: "input-blur"
            });
          }
        });
      },
      warnOnMissingHiddenInputs({ context, prop, scope }) {
        const frame = AnimationFrame.create();
        frame.request(() => warnOnMissingHiddenInputs(scope, prop("name"), context.get("value")));
        return () => frame.cancel();
      },
      trackFormControlState({ context, send, scope }) {
        return trackFormControl(getHiddenInputEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({
              type: "VALUE.SET",
              value: context.initial("value"),
              src: "form-reset"
            });
          }
        });
      },
      autoResize({ context, prop, scope }) {
        let fn_cleanup;
        let cancelled = false;
        queueMicrotask(() => {
          if (cancelled) return;
          const editedTagValue = context.get("editedTagValue");
          const editedTagIndex = context.get("editedTagIndex");
          if (!editedTagValue || editedTagIndex == null || !prop("editable")) return;
          const inputEl = getTagInputEl(scope, {
            value: editedTagValue,
            index: editedTagIndex
          });
          fn_cleanup = autoResizeInput(inputEl);
        });
        return () => {
          cancelled = true;
          fn_cleanup?.();
        };
      },
      trackLiveRegion({ scope, refs }) {
        const liveRegion = createLiveRegion({
          level: "assertive",
          document: scope.getDoc()
        });
        refs.set("liveRegion", liveRegion);
        return () => liveRegion.destroy();
      }
    },
    actions: {
      checkHiddenInputs({ context, prop, scope, refs }) {
        refs.get("warnFrame").request(() => {
          warnOnMissingHiddenInputs(scope, prop("name"), context.get("value"));
        });
      },
      raiseCommitEvent({ send, event }) {
        send({
          type: "INPUT.COMMIT",
          src: event.src
        });
      },
      raiseInputBlurEvent({ send, event }) {
        send({
          type: "INPUT.BLUR",
          id: event.id,
          src: "input-blur"
        });
      },
      dispatchChangeEvent({ scope, computed }) {
        queueMicrotask(() => {
          dispatchInputEvent(scope, computed("valueAsString"));
        });
      },
      highlightNextTag({ context, scope, refs }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const next2 = getNextEl(scope, highlightedTagId);
        setHighlight({
          context,
          refs
        }, next2?.id ?? null, "keyboard");
      },
      highlightFirstTag({ context, scope, refs }) {
        refs.get("highlightFrame").request(() => {
          const first = getFirstEl(scope);
          setHighlight({
            context,
            refs
          }, first?.id ?? null, "keyboard");
        });
      },
      highlightLastTag({ context, scope, refs }) {
        const last = getLastEl(scope);
        setHighlight({
          context,
          refs
        }, last?.id ?? null, "keyboard");
      },
      highlightPrevTag({ context, scope, refs }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const prev2 = getPrevEl(scope, highlightedTagId);
        setHighlight({
          context,
          refs
        }, prev2?.id ?? null, "keyboard");
      },
      highlightTag({ context, event, refs }) {
        setHighlight({
          context,
          refs
        }, event.id, "pointer");
      },
      highlightTagAtIndex({ context, scope, refs }) {
        refs.get("highlightFrame").request(() => {
          const idx = context.get("editedTagIndex");
          if (idx == null) return;
          const tagEl = getTagElAtIndex(scope, idx);
          if (tagEl == null) return;
          setHighlight({
            context,
            refs
          }, tagEl.id, "keyboard");
          context.set("editedTagIndex", null);
        });
      },
      removeValue({ context, event, refs }) {
        if (!context.get("value").includes(event.value)) return;
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "remove",
            value: event.value
          }
        });
        context.set("value", (prev2) => prev2.filter((value) => value !== event.value));
      },
      removeTag({ context, scope, event, refs }) {
        const index = getIndexOfId(scope, event.id);
        const value = context.get("value")[index];
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "remove",
            value
          }
        });
        context.set("value", (prev2) => prev2.filter((_, i) => i !== index));
      },
      removeHighlightedTag({ context, scope, refs }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const index = getIndexOfId(scope, highlightedTagId);
        context.set("editedTagIndex", index);
        const value = context.get("value");
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "remove",
            value: value[index]
          }
        });
        context.set("value", (prev2) => prev2.filter((_, i) => i !== index));
      },
      setEditedTag({ context, event, scope }) {
        const highlightedTagId = context.get("highlightedTagId");
        const editedTagId = event.id ?? highlightedTagId;
        context.set("editedTagId", editedTagId);
        const index = getIndexOfId(scope, editedTagId);
        const valueAtIndex = context.get("value")[index];
        context.set("editedTagIndex", index);
        context.set("editedTagValue", valueAtIndex);
      },
      clearEditedTag({ context }) {
        context.set("editedTagId", null);
      },
      clearEditedTagValue({ context }) {
        context.set("editedTagValue", "");
      },
      setEditedTagValue({ context, event }) {
        context.set("editedTagValue", event.value);
      },
      commitEditedTag({ context, scope, refs, prop }) {
        const editedTagId = context.get("editedTagId");
        if (!editedTagId) return;
        const index = getIndexOfId(scope, editedTagId);
        const editedTagValue = context.get("editedTagValue");
        const value = context.get("value");
        const hasDuplicate = value.some((item, idx) => idx !== index && item === editedTagValue);
        if (!prop("allowDuplicates") && hasDuplicate) return;
        if (value[index] === editedTagValue) return;
        context.set("value", (prev2) => {
          const nextValue = prev2.slice();
          nextValue[index] = editedTagValue;
          return nextValue;
        });
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "update",
            value: editedTagValue
          }
        });
      },
      focusEditedTagInput({ context, scope, refs }) {
        refs.get("editInputFrame").request(() => {
          const editedTagId = context.get("editedTagId");
          if (!editedTagId) return;
          getEditInputEl(scope, editedTagId)?.select();
        });
      },
      setInputValue({ context, event }) {
        context.set("inputValue", event.value);
      },
      clearHighlightedTag({ context }) {
        context.set("highlightedTagId", null);
      },
      focusInput({ scope, refs }) {
        refs.get("focusInputFrame").request(() => {
          getInputEl(scope)?.focus();
        });
      },
      cancelHighlight({ refs }) {
        refs.get("highlightFrame").cancel();
      },
      cancelFocusInput({ refs }) {
        refs.get("focusInputFrame").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("highlightFrame").cancel();
        refs.get("focusInputFrame").cancel();
        refs.get("pasteFrame").cancel();
        refs.get("warnFrame").cancel();
        refs.get("editInputFrame").cancel();
      },
      clearInputValue({ context }) {
        context.set("inputValue", "");
      },
      syncInputValue({ context, scope }) {
        const inputEl = getInputEl(scope);
        if (!inputEl) return;
        setElementValue(inputEl, context.get("inputValue"));
      },
      syncEditedTagInputValue({ context, event, scope }) {
        const id = context.get("editedTagId") || context.get("highlightedTagId") || event.id;
        if (id == null) return;
        const editTagInputEl = getEditInputEl(scope, id);
        if (!editTagInputEl) return;
        setElementValue(editTagInputEl, context.get("editedTagValue"));
      },
      addTag({ context, event, computed, prop, refs }) {
        const inputValue = event.value ?? computed("normalizedInputValue");
        const value = context.get("value");
        const rejection = getTagRejection(inputValue, value, {
          allowDuplicates: prop("allowDuplicates"),
          validate: prop("validate")
        });
        if (rejection) {
          prop("onValueInvalid")?.({
            reason: rejection,
            values: [inputValue]
          });
          return;
        }
        context.set("value", value.concat(inputValue));
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "add",
            value: inputValue
          }
        });
      },
      addTagFromPaste({ context, computed, prop, refs }) {
        refs.get("pasteFrame").request(() => {
          const pasted = computed("normalizedInputValue");
          const delimiter = prop("delimiter");
          const tags = delimiter ? pasted.split(delimiter).map(prop("normalizeValue")) : [pasted];
          const { value, added, invalid, duplicates } = getPastedTags(tags, {
            value: context.get("value"),
            max: prop("max"),
            allowOverflow: prop("allowOverflow"),
            allowDuplicates: prop("allowDuplicates"),
            validate: prop("validate")
          });
          if (added.length) {
            refs.set("pasteReason", "paste");
            context.set("value", value);
            const prevLog = refs.get("log");
            refs.set("log", {
              prev: prevLog.current,
              current: {
                type: "paste",
                values: added
              }
            });
            context.set("inputValue", "");
            refs.set("pasteReason", void 0);
          }
          if (invalid.length) prop("onValueInvalid")?.({
            reason: "invalid-tag",
            values: invalid
          });
          if (duplicates.length) prop("onValueInvalid")?.({
            reason: "duplicate",
            values: duplicates
          });
        });
      },
      clearTags({ context, refs }) {
        context.set("value", []);
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: { type: "clear" }
        });
      },
      setValue({ context, event }) {
        context.set("value", event.value);
      },
      invokeOnOverflow({ prop, computed }) {
        if (computed("isOverflowing")) prop("onValueInvalid")?.({ reason: "range-overflow" });
      },
      clearLog({ refs }) {
        const log = refs.get("log");
        log.prev = log.current = null;
      },
      logHighlightedTag({ refs, context, scope }) {
        const highlightedTagId = context.get("highlightedTagId");
        const log = refs.get("log");
        if (highlightedTagId == null || !log.current) return;
        const index = getIndexOfId(scope, highlightedTagId);
        const value = context.get("value")[index];
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "select",
            value
          }
        });
      },
      announceLog({ refs, prop }) {
        const liveRegion = refs.get("liveRegion");
        const translations = mergeWithDefault(defaultTranslations, prop("translations"));
        const log = refs.get("log");
        if (!log.current || liveRegion == null) return;
        const region = liveRegion;
        const { current, prev: prev2 } = log;
        let msg;
        switch (current.type) {
          case "add":
            msg = translations.tagAdded(current.value);
            break;
          case "remove":
            msg = translations.tagRemoved(current.value);
            break;
          case "update":
            msg = translations.tagUpdated(current.value);
            break;
          case "paste":
            msg = translations.tagsPasted(current.values);
            break;
          case "select":
            msg = translations.tagSelected(current.value);
            if (prev2?.type === "remove") msg = `${translations.tagRemoved(prev2.value)}. ${msg}`;
            else if (prev2?.type === "update") msg = `${translations.tagUpdated(prev2.value)}. ${msg}`;
            break;
          case "clear":
            msg = translations.noTagsSelected;
        }
        if (msg) region.announce(msg);
      }
    }
  }
});
function setHighlight({ context, refs }, id, reason) {
  refs.set("highlightReason", reason);
  context.set("highlightedTagId", id);
  refs.set("highlightReason", void 0);
}

// components/tags-input.ts
var TAG_PLACEHOLDER = "%{tag}";
var DEFAULT_DELETE_TEMPLATE = "Delete tag %{tag}";
var DEFAULT_TAG_EDITED_TEMPLATE = "Editing tag %{tag}. Press enter to save or escape to cancel.";
function formatTagTemplate(template, tag) {
  return template.split(TAG_PLACEHOLDER).join(tag);
}
function buildZagTagsInputTranslations(m) {
  const deleteTemplate = m.removeTagTriggerLabel ?? DEFAULT_DELETE_TEMPLATE;
  const editTemplate = m.tagEdited ?? DEFAULT_TAG_EDITED_TEMPLATE;
  return {
    removeTagTriggerLabel: (value) => formatTagTemplate(deleteTemplate, value),
    tagEdited: (value) => formatTagTemplate(editTemplate, value)
  };
}
function resolveZagTagsInputTranslations(el) {
  const raw = el.dataset.translation;
  if (!raw) {
    return { translations: buildZagTagsInputTranslations({}) };
  }
  try {
    const m = JSON.parse(raw);
    return { translations: buildZagTagsInputTranslations(m) };
  } catch {
    return { translations: buildZagTagsInputTranslations({}) };
  }
}
function directItemElements(controlEl) {
  return Array.from(controlEl.querySelectorAll(":scope > [data-tags-input-item]"));
}
function itemInputIsEditing(input) {
  if (!input) return false;
  return !input.hidden;
}
function stripLiveViewDomAttrs(root) {
  const walk = (node) => {
    for (const attr of Array.from(node.attributes)) {
      if (attr.name.startsWith("data-phx-")) {
        node.removeAttribute(attr.name);
      }
    }
    for (const child of Array.from(node.children)) {
      walk(child);
    }
  };
  walk(root);
}
function normalizeDeleteTriggerContent(delEl) {
  const keep = delEl.querySelector(':scope > [class^="hero-"], :scope > .icon, :scope > svg') ?? delEl.firstElementChild;
  if (!keep) return;
  for (const child of Array.from(delEl.children)) {
    if (child !== keep) delEl.removeChild(child);
  }
}
var parts2 = anatomy.build();
var TagsInput = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  spreadItemParts(itemEl, index, value) {
    this.spreadProps(itemEl, this.api.getItemProps({ index, value }));
    const previewEl = this.queryPart(parts2.itemPreview, { root: itemEl });
    if (previewEl) this.spreadProps(previewEl, this.api.getItemPreviewProps({ index, value }));
    const textEl = this.queryPart(parts2.itemText, { root: itemEl });
    if (textEl) this.spreadProps(textEl, this.api.getItemTextProps({ index, value }));
    const delEl = this.queryPart(parts2.itemRemoveTrigger, { root: itemEl });
    if (delEl) {
      normalizeDeleteTriggerContent(delEl);
      const deleteProps = this.api.getItemRemoveTriggerProps({ index, value });
      const onPointerDown = deleteProps.onPointerDown;
      deleteProps.onPointerDown = (event) => {
        event.stopPropagation();
        if (typeof onPointerDown === "function") {
          onPointerDown(event);
        }
      };
      this.spreadProps(delEl, deleteProps);
    }
    const itemInputEl = this.queryPart(parts2.itemInput, { root: itemEl });
    if (itemInputEl) this.spreadProps(itemInputEl, this.api.getItemInputProps({ index, value }));
    if (textEl && !itemInputIsEditing(itemInputEl)) {
      textEl.textContent = value;
    }
  }
  renderItems() {
    const controlEl = this.queryPart(parts2.control);
    if (!controlEl) return;
    const mainInputEl = this.queryPart(parts2.input, { root: controlEl, direct: true });
    if (!mainInputEl) return;
    const templatesRoot = templatesContentRoot(this.el, "tags-input");
    if (!templatesRoot) return;
    const template = templatesRoot.querySelector(
      "[data-tags-input-item][data-template]"
    );
    if (!template) return;
    const values = this.api.value ?? [];
    let items = directItemElements(controlEl);
    while (items.length > values.length) {
      items[items.length - 1].remove();
      items = directItemElements(controlEl);
    }
    for (let index = 0; index < values.length; index++) {
      const value = values[index];
      items = directItemElements(controlEl);
      let itemEl = items[index];
      const isItem = itemEl?.hasAttribute("data-tags-input-item");
      if (!itemEl || !isItem) {
        const fresh = template.cloneNode(true);
        fresh.removeAttribute("data-template");
        stripLiveViewDomAttrs(fresh);
        const ref = items[index] ?? mainInputEl;
        controlEl.insertBefore(fresh, ref);
        items = directItemElements(controlEl);
        itemEl = items[index];
      }
      const itemInputEl = this.queryPart(parts2.itemInput, { root: itemEl });
      const editing = itemInputIsEditing(itemInputEl);
      if (!editing && itemEl.dataset.value !== value) {
        itemEl.dataset.value = value;
      }
      this.spreadItemParts(itemEl, index, value);
    }
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    this.renderItems();
    const inputEl = this.queryPart(parts2.input);
    if (inputEl) {
      this.spreadProps(inputEl, this.api.getInputProps());
      if (getString(this.el, "submitName")) {
        inputEl.removeAttribute("name");
        inputEl.removeAttribute("form");
      }
    }
    const hiddenEl = this.queryPart(corexPart("tags-input", "hidden-input"));
    if (hiddenEl) {
      this.spreadProps(hiddenEl, this.api.getHiddenInputProps());
      hiddenEl.removeAttribute("name");
      hiddenEl.removeAttribute("form");
    }
  }
};

// lib/tags-input-form.ts
function syncTagsArrayInputsForPhoenix(el, values, onTouched, opts = {}) {
  setArrayValues(el, values, {
    onTouched,
    scope: "tags-input",
    notifyLiveView: opts.notifyLiveView,
    fieldTouched: opts.fieldTouched === true
  });
}
function syncTagsInputFormForPhoenix(el, values, onTouched, opts = {}) {
  syncTagsArrayInputsForPhoenix(el, values, onTouched, opts);
}

// hooks/tags-input.ts
var parts3 = anatomy.build();
function readUpdatedServerTags(el, before) {
  if (!isZagValueControlled(el)) {
    return {};
  }
  if (!datasetKeyChanged(before, el, "tags")) {
    return {};
  }
  return { value: parseJsonTags(el, "tags") };
}
function sameStringList(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
function parseJsonTags(el, key) {
  return parseJsonStringList(el.dataset[key]);
}
function blurBehavior(el) {
  return getString(el, "blurBehavior", ["add", "clear"]);
}
function maxProp(el) {
  const n = getNumber(el, "max");
  if (n === void 0) return void 0;
  if (!Number.isFinite(n) || n <= 0) return void 0;
  return n;
}
function readPlaceholderFromMainInput(hookEl) {
  const input = hookEl.querySelector(partSelector(parts3.input));
  const v = input?.getAttribute("placeholder");
  return typeof v === "string" && v !== "" ? v : void 0;
}
function zagNameForForm(el) {
  if (getString(el, "submitName")) return void 0;
  return getString(el, "name");
}
var TagsInputHook = createZagLiveHook({
  key: "tagsInput",
  controlledKeys: ["tags"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    hook.fieldTouched = false;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const blur = blurBehavior(el);
    const max = maxProp(el);
    const delimiter = getString(el, "delimiter");
    const placeholder = readPlaceholderFromMainInput(el);
    const valueBinding = mountTagsBinding(el);
    const initialValues = "value" in valueBinding ? valueBinding.value : valueBinding.defaultValue;
    const zag = new TagsInput(el, {
      id: el.id,
      ...resolveZagTagsInputTranslations(el),
      ...valueBinding,
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      name: zagNameForForm(el),
      form: getString(el, "submitName") ? void 0 : getString(el, "form"),
      dir: getDir(el),
      addOnPaste: getBoolean(el, "addOnPaste"),
      allowDuplicates: getBoolean(el, "allowDuplicates"),
      allowOverflow: getBoolean(el, "allowOverflow"),
      ...getBooleanValue(el, "editable") === void 0 ? {} : { editable: getBooleanValue(el, "editable") === true },
      autoFocus: getBoolean(el, "autoFocus"),
      ...blur !== void 0 ? { blurBehavior: blur } : {},
      ...max !== void 0 ? { max } : {},
      ...delimiter !== void 0 && delimiter !== "" ? { delimiter } : {},
      ...placeholder !== void 0 ? { placeholder } : {},
      onValueChange: (details) => {
        const isMountEcho = hook.fieldTouched !== true && sameStringList(details.value, initialValues);
        if (!isMountEcho) {
          hook.fieldTouched = true;
        }
        syncTagsInputFormForPhoenix(el, details.value, void 0, {
          notifyLiveView: !isMountEcho,
          fieldTouched: !isMountEcho
        });
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, value: details.value },
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      },
      onInputValueChange: (details) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, inputValue: details.inputValue },
          serverEventName: getString(el, "onInputValueChange"),
          clientEventName: getString(el, "onInputValueChangeClient")
        });
      },
      onHighlightChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, highlightedValue: details.highlightedValue },
          serverEventName: getString(el, "onHighlightChange"),
          clientEventName: getString(el, "onHighlightChangeClient")
        });
      },
      onValueInvalid: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, reason: details.reason },
          serverEventName: getString(el, "onValueInvalid"),
          clientEventName: getString(el, "onValueInvalidClient")
        });
      }
    });
    const syncForm = (values, opts = {}) => {
      syncTagsInputFormForPhoenix(el, values, void 0, {
        notifyLiveView: opts.notifyLiveView,
        fieldTouched: isFormFieldUsed(el, Boolean(hook.fieldTouched))
      });
    };
    if (!isFormFieldUsed(el, Boolean(hook.fieldTouched))) {
      syncForm(zag.api.value, { notifyLiveView: false });
    }
    hook.unbindSubmitIntent = bindArrayFieldSubmitIntent(el, () => {
      hook.fieldTouched = true;
      syncForm(zag.api.value, { notifyLiveView: false });
    });
    dom.add("corex:tags-input:set-value", (event) => {
      const v = event.detail?.value;
      if (Array.isArray(v) && v.every((x) => typeof x === "string"))
        zag.api.setValue(v);
    });
    dom.add("corex:tags-input:clear-value", () => {
      zag.api.clearValue();
    });
    dom.add("corex:tags-input:add-value", (event) => {
      const tag = event.detail?.value;
      if (typeof tag === "string" && tag !== "") zag.api.addValue(tag);
    });
    dom.add("corex:tags-input:remove-value", (event) => {
      const tag = event.detail?.value;
      if (typeof tag !== "string" || tag === "") return;
      zag.api.setValue(zag.api.value.filter((t) => t !== tag));
    });
    server.add("tags_input_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const v = readPayloadStringArray(payload);
      if (v) zag.api.setValue(v);
    });
    server.add("tags_input_clear_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearValue();
    });
    server.add("tags_input_add_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const tag = readPayloadValue(payload);
      if (tag !== "") zag.api.addValue(tag);
    });
    server.add("tags_input_remove_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const tag = readPayloadValue(payload);
      if (tag === "") return;
      zag.api.setValue(zag.api.value.filter((t) => t !== tag));
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const blur = blurBehavior(el);
    const max = maxProp(el);
    const delimiter = getString(el, "delimiter");
    const placeholder = readPlaceholderFromMainInput(el);
    const valuePatch = readUpdatedServerTags(el, hook.beforeAttrs);
    zag.updateProps({
      id: el.id,
      ...resolveZagTagsInputTranslations(el),
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      invalid: getBoolean(el, "invalid"),
      required: getBoolean(el, "required"),
      name: zagNameForForm(el),
      form: getString(el, "submitName") ? void 0 : getString(el, "form"),
      dir: getDir(el),
      addOnPaste: getBoolean(el, "addOnPaste"),
      allowDuplicates: getBoolean(el, "allowDuplicates"),
      allowOverflow: getBoolean(el, "allowOverflow"),
      ...getBooleanValue(el, "editable") === void 0 ? {} : { editable: getBooleanValue(el, "editable") === true },
      autoFocus: getBoolean(el, "autoFocus"),
      ...blur !== void 0 ? { blurBehavior: blur } : {},
      ...max !== void 0 ? { max } : {},
      ...delimiter !== void 0 && delimiter !== "" ? { delimiter } : {},
      ...placeholder !== void 0 ? { placeholder } : {},
      ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {}
    });
  },
  destroy(hook) {
    hook.unbindSubmitIntent?.();
  }
});
export {
  TagsInputHook as TagsInput,
  blurBehavior,
  maxProp,
  parseJsonTags,
  readPlaceholderFromMainInput
};
