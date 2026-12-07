import {
  trackInteractOutside
} from "./chunks/chunk-JUMSO4NH.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-77CWTJH2.mjs";
import {
  bindArrayFieldSubmitIntent,
  isFormFieldUsed,
  setArrayValues
} from "./chunks/chunk-RUAALIUB.mjs";
import {
  isZagValueControlled,
  mountTagsBinding
} from "./chunks/chunk-ZGXHBDA3.mjs";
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
  dispatchInputValueEvent,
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
  indexOfId,
  isCaretAtStart,
  isComposingEvent,
  isEqual,
  isLeftClick,
  mergeWithDefault,
  nextById,
  parseJsonStringList,
  partSelector,
  prevById,
  removeAt,
  setElementValue,
  templatesContentRoot,
  trackFormControl,
  uniq,
  warn
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.anatomy.mjs
var anatomy = createAnatomy("tagsInput").parts("root", "label", "control", "input", "clearTrigger", "item", "itemPreview", "itemInput", "itemText", "itemDeleteTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.dom.mjs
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
var getPrevEl = (ctx, id) => prevById(getTagElements(ctx), id, false);
var getNextEl = (ctx, id) => nextById(getTagElements(ctx), id, false);
var getTagElAtIndex = (ctx, index) => getTagElements(ctx)[index];
var getIndexOfId = (ctx, id) => indexOfId(getTagElements(ctx), id);
var setHoverIntent = (el) => {
  const tagEl = el.closest("[data-tags-input-item-preview]");
  if (!tagEl) return;
  tagEl.dataset.deleteIntent = "";
};
var clearHoverIntent = (el) => {
  const tagEl = el.closest("[data-tags-input-item-preview]");
  if (!tagEl) return;
  delete tagEl.dataset.deleteIntent;
};
var dispatchInputEvent = (ctx, value) => {
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) return;
  dispatchInputValueEvent(inputEl, { value });
};

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.translations.mjs
var defaultTranslations = {
  clearTriggerLabel: "Clear all tags",
  deleteTagTriggerLabel: (value) => `Delete tag ${value}`,
  tagAdded: (value) => `Added tag ${value}`,
  tagsPasted: (values) => `Pasted ${values.length} tags`,
  tagEdited: (value) => `Editing tag ${value}. Press enter to save or escape to cancel.`,
  tagUpdated: (value) => `Tag update to ${value}`,
  tagDeleted: (value) => `Tag ${value} deleted`,
  tagSelected: (value) => `Tag ${value} selected. Press enter to edit, delete or backspace to remove.`,
  noTagsSelected: "No tags selected",
  inputLabel: (count) => count === 1 ? "1 tag" : `${count} tags`
};

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.utils.mjs
function trimTrailingDelimiter(value, delimiter) {
  if (!delimiter) return;
  if (typeof delimiter === "string") return value.endsWith(delimiter) ? value.slice(0, -delimiter.length) : void 0;
  const match = new RegExp(`(?:${delimiter.source})$`, delimiter.flags.replace(/[gy]/g, "")).exec(value);
  if (!match?.[0]) return;
  return value.slice(0, match.index);
}
function getPastedTags(tags, options) {
  const { max, allowOverflow, allowDuplicates, validate } = options;
  const value = Array.from(options.value);
  const added = [];
  const invalid = [];
  for (const tag of tags) {
    if (!tag) continue;
    if (!allowOverflow && value.length >= max) break;
    if (validate && !validate({
      inputValue: tag,
      value: Array.from(value)
    })) {
      invalid.push(tag);
      continue;
    }
    if (!allowDuplicates && value.includes(tag)) continue;
    value.push(tag);
    added.push(tag);
  }
  return {
    value,
    added,
    invalid
  };
}

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.connect.mjs
function connect(service, normalize) {
  const { state, send, computed, prop, scope, context } = service;
  const interactive = computed("isInteractive");
  const disabled = computed("isDisabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const invalid = prop("invalid") || computed("isOverflowing");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const focused = state.hasTag("focused");
  const editingTag = state.matches("editing:tag");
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
    atMax: computed("isAtMax"),
    highlightedValue: computed("highlightedValue"),
    setValue(value) {
      send({
        type: "SET_VALUE",
        value
      });
    },
    clearValue(id) {
      if (id) send({
        type: "CLEAR_TAG",
        id
      });
      else send({ type: "CLEAR_VALUE" });
    },
    addValue(value) {
      send({
        type: "ADD_TAG",
        value
      });
    },
    setValueAtIndex(index, value) {
      send({
        type: "SET_VALUE_AT_INDEX",
        index,
        value
      });
    },
    setInputValue(value) {
      send({
        type: "SET_INPUT_VALUE",
        value
      });
    },
    clearInputValue() {
      send({
        type: "SET_INPUT_VALUE",
        value: ""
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
          send({ type: "POINTER_DOWN" });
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
              type: "PASTE",
              value
            });
            return;
          }
          const valueBeforeDelimiter = trimTrailingDelimiter(value, prop("delimiter"));
          if (valueBeforeDelimiter != null) {
            send({
              type: "TYPE",
              value: valueBeforeDelimiter,
              key: evt.inputType
            });
            send({ type: "DELIMITER_KEY" });
            return;
          }
          send({
            type: "TYPE",
            value,
            key: evt.inputType
          });
        },
        onFocus() {
          queueMicrotask(() => {
            send({ type: "FOCUS" });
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
              send({ type: "ARROW_DOWN" });
            },
            ArrowLeft() {
              if (isCombobox && isExpanded) return;
              send({ type: "ARROW_LEFT" });
            },
            ArrowRight(event2) {
              if (context.get("highlightedTagId")) event2.preventDefault();
              if (isCombobox && isExpanded) return;
              send({ type: "ARROW_RIGHT" });
            },
            Escape(event2) {
              event2.preventDefault();
              send({ type: "ESCAPE" });
            },
            Backspace() {
              send({ type: "BACKSPACE" });
            },
            Delete() {
              send({ type: "DELETE" });
            },
            Enter(event2) {
              const hasHighlightedItem = target.getAttribute("aria-activedescendant");
              if (isCombobox && isExpanded && hasHighlightedItem) return;
              send({ type: "ENTER" });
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
    getHiddenInputProps() {
      return normalize.input({
        type: "text",
        hidden: true,
        name: prop("name"),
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
            type: "POINTER_DOWN_TAG",
            id: itemState.id
          });
        },
        onDoubleClick() {
          if (!interactive || itemState.disabled) return;
          send({
            type: "DOUBLE_CLICK_TAG",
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
            type: "TAG_INPUT_TYPE",
            value: event.currentTarget.value
          });
        },
        onBlur(event) {
          queueMicrotask(() => {
            send({
              type: "TAG_INPUT_BLUR",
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
              send({ type: "TAG_INPUT_ENTER" });
            },
            Escape() {
              send({ type: "TAG_INPUT_ESCAPE" });
            }
          }[event.key];
          if (exec) {
            event.preventDefault();
            exec(event);
          }
        }
      });
    },
    getItemDeleteTriggerProps(props) {
      const itemState = getItemState(props);
      return normalize.button({
        ...parts.itemDeleteTrigger.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "aria-disabled": itemState.disabled,
        "data-highlighted": dataAttr(itemState.highlighted),
        type: "button",
        disabled: itemState.disabled,
        "aria-label": translations.deleteTagTriggerLabel(props.value),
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
            type: "CLICK_DELETE_TAG",
            id: itemState.id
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
          send({ type: "CLEAR_VALUE" });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+auto-resize@2.0.0-next.4/node_modules/@zag-js/auto-resize/dist/visual-style.mjs
function getVisualStyles(node) {
  if (!node) return;
  const style = getComputedStyle(node);
  return "box-sizing:" + style.boxSizing + ";border-left:" + style.borderLeftWidth + " solid red;border-right:" + style.borderRightWidth + " solid red;font-family:" + style.fontFamily + ";font-feature-settings:" + style.fontFeatureSettings + ";font-kerning:" + style.fontKerning + ";font-size:" + style.fontSize + ";font-stretch:" + style.fontStretch + ";font-style:" + style.fontStyle + ";font-variant:" + style.fontVariant + ";font-variant-caps:" + style.fontVariantCaps + ";font-variant-ligatures:" + style.fontVariantLigatures + ";font-variant-numeric:" + style.fontVariantNumeric + ";font-weight:" + style.fontWeight + ";letter-spacing:" + style.letterSpacing + ";margin-left:" + style.marginLeft + ";margin-right:" + style.marginRight + ";padding-left:" + style.paddingLeft + ";padding-right:" + style.paddingRight + ";text-indent:" + style.textIndent + ";text-transform:" + style.textTransform;
}

// ../node_modules/.pnpm/@zag-js+auto-resize@2.0.0-next.4/node_modules/@zag-js/auto-resize/dist/autoresize-input.mjs
function createGhostElement(doc) {
  const el = doc.createElement("div");
  el.id = "ghost";
  el.style.cssText = "display:inline-block;height:0;overflow:hidden;position:absolute;top:0;visibility:hidden;white-space:nowrap;";
  doc.body.appendChild(el);
  return el;
}
function autoResizeInput(input) {
  if (!input) return;
  const doc = getDocument(input);
  const win = getWindow(input);
  const ghost = createGhostElement(doc);
  const cssText = getVisualStyles(input);
  if (cssText) ghost.style.cssText += cssText;
  function resize() {
    win.requestAnimationFrame(() => {
      ghost.textContent = input.value;
      const rect = win.getComputedStyle(ghost);
      input?.style.setProperty("width", rect.width);
    });
  }
  resize();
  input?.addEventListener("input", resize);
  input?.addEventListener("change", resize);
  return () => {
    doc.body.removeChild(ghost);
    input?.removeEventListener("input", resize);
    input?.removeEventListener("change", resize);
  };
}

// ../node_modules/.pnpm/@zag-js+tags-input@2.0.0-next.4/node_modules/@zag-js/tags-input/dist/tags-input.machine.mjs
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
      sanitizeValue: (value) => value.trim(),
      ...props
    };
  },
  initialState({ prop }) {
    return prop("autoFocus") ? "focused:input" : "idle";
  },
  refs() {
    return {
      liveRegion: null,
      log: {
        current: null,
        prev: null
      },
      highlightFrame: AnimationFrame.create(),
      focusInputFrame: AnimationFrame.create(),
      pasteFrame: AnimationFrame.create(),
      editInputFrame: AnimationFrame.create()
    };
  },
  context({ bindable, prop, scope, getContext }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual,
        hash(value) {
          return value.join(", ");
        },
        onChange(value) {
          prop("onValueChange")?.({ value });
        }
      })),
      inputValue: bindable(() => ({
        sync: true,
        defaultValue: prop("defaultInputValue"),
        value: prop("inputValue"),
        onChange(value) {
          prop("onInputValueChange")?.({ inputValue: value });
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
          prop("onHighlightChange")?.({ highlightedValue: getValueOfItemId(scope, getContext().get("value"), id) });
        }
      }))
    };
  },
  computed: {
    count: ({ context }) => context.get("value").length,
    valueAsString: ({ context }) => context.hash("value"),
    sanitizedInputValue: ({ context, prop }) => prop("sanitizeValue")(context.get("inputValue")),
    isDisabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    isInteractive: ({ prop, computed }) => !(prop("readOnly") || computed("isDisabled")),
    isAtMax: ({ context, prop }) => context.get("value").length === prop("max"),
    isOverflowing: ({ context, prop }) => context.get("value").length > prop("max"),
    highlightedValue: ({ context, scope }) => getValueOfItemId(scope, context.get("value"), context.get("highlightedTagId"))
  },
  watch({ track, context, action, computed, refs }) {
    track([() => computed("valueAsString")], () => {
      action(["dispatchChangeEvent"]);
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
      action(["invokeOnInvalid"]);
    });
    track([() => JSON.stringify(refs.get("log"))], () => {
      action(["announceLog"]);
    });
  },
  effects: ["trackLiveRegion", "trackFormControlState"],
  exit: ["clearLog", "cancelFrames"],
  on: {
    DOUBLE_CLICK_TAG: {
      guard: "isTagEditable",
      target: "editing:tag",
      actions: ["setEditedId"]
    },
    POINTER_DOWN_TAG: {
      target: "navigating:tag",
      actions: ["highlightTag", "focusInput"]
    },
    CLICK_DELETE_TAG: {
      target: "focused:input",
      actions: ["deleteTag"]
    },
    SET_INPUT_VALUE: { actions: ["setInputValue"] },
    SET_VALUE: { actions: ["setValue"] },
    CLEAR_TAG: { actions: ["deleteTag"] },
    SET_VALUE_AT_INDEX: { actions: ["setValueAtIndex"] },
    CLEAR_VALUE: { actions: [
      "clearTags",
      "clearInputValue",
      "focusInput"
    ] },
    ADD_TAG: { actions: ["addTag"] },
    INSERT_TAG: {
      guard: and(or(not("isAtMax"), "allowOverflow"), not("isInputValueEmpty")),
      actions: ["addTag", "clearInputValue"]
    },
    EXTERNAL_BLUR: [{
      guard: "addOnBlur",
      actions: ["raiseInsertTagEvent"]
    }, {
      guard: "clearOnBlur",
      actions: ["clearInputValue"]
    }]
  },
  states: {
    idle: { on: {
      FOCUS: { target: "focused:input" },
      POINTER_DOWN: {
        guard: not("hasHighlightedTag"),
        target: "focused:input"
      }
    } },
    "focused:input": {
      tags: ["focused"],
      entry: ["focusInput", "clearHighlightedId"],
      exit: ["cancelHighlight", "cancelFocusInput"],
      effects: ["trackInteractOutside"],
      on: {
        TYPE: { actions: ["setInputValue"] },
        BLUR: [
          {
            guard: "addOnBlur",
            target: "idle",
            actions: ["raiseInsertTagEvent"]
          },
          {
            guard: "clearOnBlur",
            target: "idle",
            actions: ["clearInputValue"]
          },
          { target: "idle" }
        ],
        ENTER: { actions: ["raiseInsertTagEvent"] },
        DELIMITER_KEY: { actions: ["raiseInsertTagEvent"] },
        ARROW_LEFT: {
          guard: and("hasTags", "isCaretAtStart"),
          target: "navigating:tag",
          actions: ["highlightLastTag"]
        },
        BACKSPACE: {
          target: "navigating:tag",
          guard: and("hasTags", "isCaretAtStart"),
          actions: ["highlightLastTag"]
        },
        DELETE: {
          guard: "hasHighlightedTag",
          actions: ["deleteHighlightedTag", "highlightTagAtIndex"]
        },
        PASTE: [{
          guard: "addOnPaste",
          actions: ["setInputValue", "addTagFromPaste"]
        }, { actions: ["setInputValue"] }]
      }
    },
    "navigating:tag": {
      tags: ["focused"],
      exit: ["cancelHighlight", "cancelFocusInput"],
      effects: ["trackInteractOutside"],
      on: {
        ARROW_RIGHT: [{
          guard: and("hasTags", "isCaretAtStart", not("isLastTagHighlighted")),
          actions: ["highlightNextTag"]
        }, { target: "focused:input" }],
        ARROW_LEFT: [{
          guard: not("isCaretAtStart"),
          target: "focused:input"
        }, { actions: ["highlightPrevTag"] }],
        BLUR: {
          target: "idle",
          actions: ["clearHighlightedId"]
        },
        ENTER: {
          guard: and("isTagEditable", "hasHighlightedTag"),
          target: "editing:tag",
          actions: ["setEditedId", "focusEditedTagInput"]
        },
        ARROW_DOWN: { target: "focused:input" },
        ESCAPE: { target: "focused:input" },
        TYPE: {
          target: "focused:input",
          actions: ["setInputValue"]
        },
        BACKSPACE: [
          {
            guard: not("isCaretAtStart"),
            target: "focused:input"
          },
          {
            guard: "isFirstTagHighlighted",
            actions: ["deleteHighlightedTag", "highlightFirstTag"]
          },
          {
            guard: "hasHighlightedTag",
            actions: ["deleteHighlightedTag", "highlightPrevTag"]
          },
          { actions: ["highlightLastTag"] }
        ],
        DELETE: [{
          guard: not("isCaretAtStart"),
          target: "focused:input"
        }, {
          target: "focused:input",
          actions: ["deleteHighlightedTag", "highlightTagAtIndex"]
        }],
        PASTE: [{
          guard: "addOnPaste",
          target: "focused:input",
          actions: ["setInputValue", "addTagFromPaste"]
        }, {
          target: "focused:input",
          actions: ["setInputValue"]
        }]
      }
    },
    "editing:tag": {
      tags: ["editing", "focused"],
      entry: ["focusEditedTagInput"],
      effects: ["autoResize"],
      on: {
        TAG_INPUT_TYPE: { actions: ["setEditedTagValue"] },
        TAG_INPUT_ESCAPE: {
          target: "navigating:tag",
          actions: [
            "clearEditedTagValue",
            "focusInput",
            "clearEditedId",
            "highlightTagAtIndex"
          ]
        },
        TAG_INPUT_BLUR: [{
          guard: "isInputRelatedTarget",
          target: "navigating:tag",
          actions: [
            "clearEditedTagValue",
            "clearHighlightedId",
            "clearEditedId"
          ]
        }, {
          target: "idle",
          actions: [
            "clearEditedTagValue",
            "clearHighlightedId",
            "clearEditedId",
            "raiseExternalBlurEvent"
          ]
        }],
        TAG_INPUT_ENTER: [{
          guard: "isEditedTagEmpty",
          target: "navigating:tag",
          actions: [
            "deleteHighlightedTag",
            "focusInput",
            "clearEditedId",
            "highlightTagAtIndex"
          ]
        }, {
          target: "navigating:tag",
          actions: [
            "submitEditedTagValue",
            "focusInput",
            "clearEditedId",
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
      isEditedTagEmpty: ({ context, prop }) => prop("sanitizeValue")(context.get("editedTagValue")) === "",
      isLastTagHighlighted: ({ context, scope }) => {
        const value = context.get("value");
        const lastIndex = value.length - 1;
        return getItemId(scope, {
          value: value[lastIndex],
          index: lastIndex
        }) === context.get("highlightedTagId");
      },
      isInputValueEmpty: ({ context, prop }) => prop("sanitizeValue")(context.get("inputValue")).length === 0,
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
          onFocusOutside: prop("onFocusOutside"),
          onPointerDownOutside: prop("onPointerDownOutside"),
          onInteractOutside(event) {
            prop("onInteractOutside")?.(event);
            if (event.defaultPrevented) return;
            send({
              type: "BLUR",
              src: "interact-outside"
            });
          }
        });
      },
      trackFormControlState({ context, send, scope }) {
        return trackFormControl(getHiddenInputEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({
              type: "SET_VALUE",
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
      raiseInsertTagEvent({ send }) {
        send({ type: "INSERT_TAG" });
      },
      raiseExternalBlurEvent({ send, event }) {
        send({
          type: "EXTERNAL_BLUR",
          id: event.id
        });
      },
      dispatchChangeEvent({ scope, computed }) {
        queueMicrotask(() => {
          dispatchInputEvent(scope, computed("valueAsString"));
        });
      },
      highlightNextTag({ context, scope }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const next = getNextEl(scope, highlightedTagId);
        context.set("highlightedTagId", next?.id ?? null);
      },
      highlightFirstTag({ context, scope, refs }) {
        refs.get("highlightFrame").request(() => {
          const first = getFirstEl(scope);
          context.set("highlightedTagId", first?.id ?? null);
        });
      },
      highlightLastTag({ context, scope }) {
        const last = getLastEl(scope);
        context.set("highlightedTagId", last?.id ?? null);
      },
      highlightPrevTag({ context, scope }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const prev = getPrevEl(scope, highlightedTagId);
        context.set("highlightedTagId", prev?.id ?? null);
      },
      highlightTag({ context, event }) {
        context.set("highlightedTagId", event.id);
      },
      highlightTagAtIndex({ context, scope, refs }) {
        refs.get("highlightFrame").request(() => {
          const idx = context.get("editedTagIndex");
          if (idx == null) return;
          const tagEl = getTagElAtIndex(scope, idx);
          if (tagEl == null) return;
          context.set("highlightedTagId", tagEl.id);
          context.set("editedTagIndex", null);
        });
      },
      deleteTag({ context, scope, event, refs }) {
        const index = getIndexOfId(scope, event.id);
        const value = context.get("value")[index];
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "delete",
            value
          }
        });
        context.set("value", (prev) => removeAt(prev, index));
      },
      deleteHighlightedTag({ context, scope, refs }) {
        const highlightedTagId = context.get("highlightedTagId");
        if (highlightedTagId == null) return;
        const index = getIndexOfId(scope, highlightedTagId);
        context.set("editedTagIndex", index);
        const value = context.get("value");
        const prevLog = refs.get("log");
        refs.set("log", {
          prev: prevLog.current,
          current: {
            type: "delete",
            value: value[index]
          }
        });
        context.set("value", (prev) => removeAt(prev, index));
      },
      setEditedId({ context, event, scope }) {
        const highlightedTagId = context.get("highlightedTagId");
        const editedTagId = event.id ?? highlightedTagId;
        context.set("editedTagId", editedTagId);
        const index = getIndexOfId(scope, editedTagId);
        const valueAtIndex = context.get("value")[index];
        context.set("editedTagIndex", index);
        context.set("editedTagValue", valueAtIndex);
      },
      clearEditedId({ context }) {
        context.set("editedTagId", null);
      },
      clearEditedTagValue({ context }) {
        context.set("editedTagValue", "");
      },
      setEditedTagValue({ context, event }) {
        context.set("editedTagValue", event.value);
      },
      submitEditedTagValue({ context, scope, refs, prop }) {
        const editedTagId = context.get("editedTagId");
        if (!editedTagId) return;
        const index = getIndexOfId(scope, editedTagId);
        const editedTagValue = context.get("editedTagValue");
        const value = context.get("value");
        const hasDuplicate = value.some((item, idx) => idx !== index && item === editedTagValue);
        if (!prop("allowDuplicates") && hasDuplicate) return;
        if (value[index] === editedTagValue) return;
        context.set("value", (prev) => {
          const nextValue = prev.slice();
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
      setValueAtIndex({ context, event, refs, prop }) {
        if (event.value) {
          const value = context.get("value");
          const hasDuplicate = value.some((item, idx) => idx !== event.index && item === event.value);
          if (!prop("allowDuplicates") && hasDuplicate) return;
          if (value[event.index] === event.value) return;
          context.set("value", (prev) => {
            const nextValue = prev.slice();
            nextValue[event.index] = event.value;
            return nextValue;
          });
          const prevLog = refs.get("log");
          refs.set("log", {
            prev: prevLog.current,
            current: {
              type: "update",
              value: event.value
            }
          });
        } else warn("You need to provide a value for the tag");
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
      clearHighlightedId({ context }) {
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
        const inputValue = event.value ?? computed("sanitizedInputValue");
        const value = context.get("value");
        if (prop("validate")?.({
          inputValue,
          value: Array.from(value)
        })) {
          const nextValue = prop("allowDuplicates") ? value.concat(inputValue) : uniq(value.concat(inputValue));
          context.set("value", nextValue);
          const prevLog = refs.get("log");
          refs.set("log", {
            prev: prevLog.current,
            current: {
              type: "add",
              value: inputValue
            }
          });
        } else prop("onValueInvalid")?.({
          reason: "invalidTag",
          values: [inputValue]
        });
      },
      addTagFromPaste({ context, computed, prop, refs }) {
        refs.get("pasteFrame").request(() => {
          const pasted = computed("sanitizedInputValue");
          const delimiter = prop("delimiter");
          const tags = delimiter ? pasted.split(delimiter).map(prop("sanitizeValue")) : [pasted];
          const { value, added, invalid } = getPastedTags(tags, {
            value: context.get("value"),
            max: prop("max"),
            allowOverflow: prop("allowOverflow"),
            allowDuplicates: prop("allowDuplicates"),
            validate: prop("validate")
          });
          if (added.length) {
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
          }
          if (invalid.length) prop("onValueInvalid")?.({
            reason: "invalidTag",
            values: invalid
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
      invokeOnInvalid({ prop, computed }) {
        if (computed("isOverflowing")) prop("onValueInvalid")?.({ reason: "rangeOverflow" });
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
        const { current, prev } = log;
        let msg;
        switch (current.type) {
          case "add":
            msg = translations.tagAdded(current.value);
            break;
          case "delete":
            msg = translations.tagDeleted(current.value);
            break;
          case "update":
            msg = translations.tagUpdated(current.value);
            break;
          case "paste":
            msg = translations.tagsPasted(current.values);
            break;
          case "select":
            msg = translations.tagSelected(current.value);
            if (prev?.type === "delete") msg = `${translations.tagDeleted(prev.value)}. ${msg}`;
            else if (prev?.type === "update") msg = `${translations.tagUpdated(prev.value)}. ${msg}`;
            break;
          case "clear":
            msg = translations.noTagsSelected;
        }
        if (msg) region.announce(msg);
      }
    }
  }
});

// components/tags-input.ts
var TAG_PLACEHOLDER = "%{tag}";
var DEFAULT_DELETE_TEMPLATE = "Delete tag %{tag}";
var DEFAULT_TAG_EDITED_TEMPLATE = "Editing tag %{tag}. Press enter to save or escape to cancel.";
function formatTagTemplate(template, tag) {
  return template.split(TAG_PLACEHOLDER).join(tag);
}
function buildZagTagsInputTranslations(m) {
  const deleteTemplate = m.deleteTagTriggerLabel ?? DEFAULT_DELETE_TEMPLATE;
  const editTemplate = m.tagEdited ?? DEFAULT_TAG_EDITED_TEMPLATE;
  return {
    deleteTagTriggerLabel: (value) => formatTagTemplate(deleteTemplate, value),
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
  return Array.from(
    controlEl.querySelectorAll(":scope > [data-tags-input-item]")
  );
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
    const delEl = this.queryPart(parts2.itemDeleteTrigger, { root: itemEl });
    if (delEl) {
      normalizeDeleteTriggerContent(delEl);
      const deleteProps = this.api.getItemDeleteTriggerProps({ index, value });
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
