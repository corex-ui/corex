import {
  stripZagSubmitNames
} from "./chunks/chunk-VGUWRO4T.mjs";
import {
  getPlacement,
  getPlacementDetails,
  getPlacementStyles
} from "./chunks/chunk-YC7JDNXY.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissable,
  trackDismissableElement
} from "./chunks/chunk-MS556G77.mjs";
import {
  recordCursor,
  restoreCursor,
  setCaretToEnd
} from "./chunks/chunk-744JC3ZM.mjs";
import "./chunks/chunk-QW53NIRO.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-AHOFB7YW.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-LOSW7PLQ.mjs";
import {
  firstSelectedValue,
  initCollectionItems,
  itemValue,
  itemsMembershipKey,
  parseItemsJson,
  redirectCollectionItem,
  refreshItemsIfChanged,
  zagListCollectionConfig
} from "./chunks/chunk-M3AV7ZSA.mjs";
import {
  createListCollection,
  createListNavigation,
  createSelectedItemMap,
  deriveSelectionState,
  exceedsMaxSelected,
  getSelectAllCoverage,
  resolveSelectedItems,
  selectAllValues,
  toggleSelectAll
} from "./chunks/chunk-A2K7H5C6.mjs";
import "./chunks/chunk-C6S26R7F.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
  mountStringListBinding,
  readUpdatedServerStringList
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  scrollIntoView,
  scrollToNearest
} from "./chunks/chunk-HPKGPDNM.mjs";
import "./chunks/chunk-LGQNYI4H.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import {
  getInteractionModality,
  setInteractionModality,
  trackFocusVisible
} from "./chunks/chunk-TQP7BMWF.mjs";
import {
  markUsed,
  setArrayValues,
  syncFormInput
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  dispatchInputValueEvent,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  trackRenderedParts
} from "./chunks/chunk-PQOQYG4U.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addOrRemove,
  ariaAttr,
  canPushEvent,
  clickIfLink,
  corexPart,
  createAnatomy,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  ensure,
  escapeSelectorValue,
  getBoolean,
  getBooleanValue,
  getDir,
  getEventKey,
  getModifierKeys,
  getString,
  getStringList,
  isAnchorElement,
  isAndroid,
  isApple,
  isBoolean,
  isComposingEvent,
  isContextMenuEvent,
  isEqual,
  isLeftClick,
  isPromiseLike,
  match,
  mergeWithDefault,
  nextTick,
  partSelector,
  query,
  queryAll,
  raf,
  setup,
  templatesContentRoot,
  visuallyHiddenStyle,
  warn
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.anatomy.mjs
var anatomy = createAnatomy("combobox").parts("empty", "root", "clearTrigger", "content", "control", "input", "item", "itemGroup", "itemGroupLabel", "itemIndicator", "itemText", "label", "list", "positioner", "separator", "trigger", "chipGroup", "chip", "chipRemoveTrigger", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.collection.mjs
var collection = (options) => {
  return createListCollection(options);
};
collection.empty = () => {
  return createListCollection({ items: [] });
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getListId = (ctx) => ctx.ids?.list ?? `${ctx.id}:list`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getItemGroupId = (ctx, id) => ctx.ids?.itemGroup?.(id) ?? `${ctx.id}:optgroup:${id}`;
var getItemGroupLabelId = (ctx, id) => ctx.ids?.itemGroupLabel?.(id) ?? `${ctx.id}:optgroup-label:${id}`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:hidden-input`;
var getItemId = (ctx, id) => ctx.ids?.item?.(id) ?? `${ctx.id}:option:${id}`;
var getChipId = (ctx, value) => ctx.ids?.chip?.(value) ?? `${ctx.id}:chip:${value}`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getChipGroupEl = (ctx) => ctx.query(ctx.selector(parts.chipGroup));
var getChipEls = (ctx) => ctx.queryAll(ctx.selector(parts.chip));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getListEl = (ctx) => ctx.query(ctx.selector(parts.list));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getClearTriggerEl = (ctx) => ctx.query(ctx.selector(parts.clearTrigger));
var getSelectAllEl = (ctx) => ctx.query(`${ctx.selector(parts.item)}[data-type="select-all"]`);
var isShown = (el) => !!el && !el.hidden;
var getItemContainerEl = (ctx) => getContentEl(ctx) ?? getListEl(ctx);
var getItemEl = (ctx, value) => {
  if (value == null) return null;
  const selector = `[role=option][data-value="${escapeSelectorValue(value)}"]`;
  return query(getItemContainerEl(ctx), selector);
};
var focusInputEl = (ctx) => {
  const inputEl = getInputEl(ctx);
  if (ctx.isActiveElement(inputEl)) return;
  inputEl?.focus({ preventScroll: true });
  setCaretToEnd(inputEl);
};
var focusTriggerEl = (ctx) => {
  const triggerEl = getTriggerEl(ctx);
  if (ctx.isActiveElement(triggerEl)) return;
  triggerEl?.focus({ preventScroll: true });
};
var syncInputValue = (ctx, value, typed) => {
  const inputEl = getInputEl(ctx);
  if (!inputEl) return;
  inputEl.value = value;
  restoreCursor(inputEl, typed);
};
var setHiddenInputValue = (ctx, value) => {
  dispatchInputValueEvent(getHiddenInputEl(ctx), { value });
};
var getLabelEl = (ctx) => ctx.getById(getLabelId(ctx));
var warnOnMissingHiddenInputs = (ctx, name, value, multiple) => {
  if (!name) return;
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) {
    warn("[zag-js/combobox] `name` is set but the hidden input isn't rendered. Render `getHiddenInputProps()`.");
    return;
  }
  if (!multiple || value.length === 0) return;
  const valueInputEls = queryAll(inputEl.form ?? ctx.getDoc(), `input[type="hidden"][name="${escapeSelectorValue(name)}"]`);
  warn(valueInputEls.length === 0, "[zag-js/combobox] No values are submitted. With `multiple`, render `getHiddenInputProps({ value })` for each value.");
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.translations.mjs
var defaultTranslations = {
  triggerLabel: "Toggle suggestions",
  clearTriggerLabel: "Clear value",
  removeChipTriggerLabel: (label) => `Remove ${label}`,
  chipRemoved: (label) => `${label} removed`,
  resultsCount: (count) => count === 1 ? "1 result" : `${count} results`,
  noResults: "No results",
  loading: "Loading results",
  highlightedItem: ({ label, selected }) => selected ? `${label}, selected` : label,
  creatingItem: (inputValue) => `Creating "${inputValue}"`,
  createItemFailed: ({ inputValue }) => `Couldn't create "${inputValue}"`,
  maxSelectedReached: (max) => max === 1 ? "Only 1 item can be selected" : `Only ${max} items can be selected`
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/utils/select-all.mjs
var SELECT_ALL_VALUE = "@@select-all";

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/utils/pinned.mjs
var CREATE_VALUE = "@@create";
var isPinnedValue = (value) => value === "@@select-all" || value === "@@create";
function isItemLabel(collection2, text) {
  const needle = text.toLocaleLowerCase();
  return collection2.items.some((item) => collection2.stringifyItem(item)?.toLocaleLowerCase() === needle);
}

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.connect.mjs
function connect(service, normalize) {
  const { context, prop, state, send, scope, computed } = service;
  const rendered = context.get("rendered");
  const field = prop("field");
  const labelId = field?.labelId ?? (rendered.label ? getLabelId(scope) : void 0);
  const layer = context.get("layer");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const isMaxSelected = computed("isMaxSelected");
  const collection2 = prop("collection");
  const disabled = !!prop("disabled") || context.get("fieldsetDisabled");
  const interactive = computed("isInteractive");
  const invalid = !!prop("invalid");
  const required = !!prop("required");
  const readOnly = !!prop("readOnly");
  const open = state.hasTag("open");
  const loading = !!prop("loading");
  const focused = state.hasTag("focused");
  const highlightedValue = context.get("highlightedValue");
  const popupType = prop("popupType");
  const isDialogPopup = popupType === "dialog";
  const currentPlacement = context.get("currentPlacement");
  const { side: currentPlacementSide, align: currentPlacementAlign } = getPlacementDetails(currentPlacement);
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getChipState(props) {
    return {
      value: collection2.getItemValue(props.item) ?? "",
      disabled: !interactive
    };
  }
  function focusChip(value) {
    (value != null ? scope.getById(getChipId(scope, value)) : getInputEl(scope))?.focus({ preventScroll: true });
  }
  function getChipValues() {
    return getChipEls(scope).map((el) => el.dataset.value);
  }
  function removeChip(value, focusValue) {
    send({
      type: "CHIP.REMOVE",
      value,
      focusValue,
      src: "chip-remove"
    });
  }
  const itemStates = /* @__PURE__ */ new Map();
  let selectedValues;
  function getItemState(props) {
    const cached = itemStates.get(props.item);
    if (cached) return cached;
    const itemDisabled = collection2.getItemDisabled(props.item);
    const value = collection2.getItemValue(props.item);
    ensure(value, () => `[zag-js] No value found for item ${JSON.stringify(props.item)}`);
    const selected = (selectedValues ?? (selectedValues = new Set(context.get("value")))).has(value);
    const state2 = {
      value,
      disabled: Boolean(disabled || itemDisabled || isMaxSelected && !selected),
      highlighted: highlightedValue === value,
      selected
    };
    itemStates.set(props.item, state2);
    return state2;
  }
  function getRootState() {
    return {
      open,
      disabled,
      invalid,
      readOnly,
      required,
      focused
    };
  }
  function getTriggerState(props = {}) {
    return {
      ...getRootState(),
      focusable: props.focusable ?? isDialogPopup
    };
  }
  function getContentState() {
    return {
      open,
      inline: !!prop("inline"),
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign,
      empty: collection2.size === 0,
      loading
    };
  }
  let selectAllState;
  function getSelectAllState() {
    if (selectAllState) return selectAllState;
    const value = context.get("value");
    const { enabled, checked, indeterminate } = getSelectAllCoverage(collection2, value);
    const overMax = !checked && exceedsMaxSelected(value, selectAllValues(collection2, value), prop("maxSelected"));
    selectAllState = {
      checked,
      indeterminate,
      highlighted: highlightedValue === SELECT_ALL_VALUE,
      disabled: disabled || enabled.length === 0 || overMax
    };
    return selectAllState;
  }
  function getCreateItemState() {
    return {
      visible: computed("createVisible"),
      highlighted: highlightedValue === CREATE_VALUE,
      inputValue: context.get("inputValue").trim(),
      pending: context.get("createPending"),
      error: context.get("createError")
    };
  }
  function getPinnedHandlers(value, optionDisabled, highlighted) {
    return {
      onPointerMove() {
        if (optionDisabled || highlighted) return;
        if (getInteractionModality() !== "pointer") return;
        send({
          type: "ITEM.POINTER_MOVE",
          value
        });
      },
      onPointerLeave() {
        if (optionDisabled) return;
        if (getInteractionModality() !== "pointer") return;
        send({
          type: "ITEM.POINTER_LEAVE",
          value
        });
      },
      onClick(event) {
        if (isContextMenuEvent(event) || optionDisabled) return;
        send({
          type: "ITEM.CLICK",
          src: value === "@@select-all" ? "select-all" : "item-select",
          value,
          modifiers: getModifierKeys(event)
        });
      }
    };
  }
  function focus() {
    getInputEl(scope)?.focus();
  }
  return {
    focused,
    open,
    inline: !!prop("inline"),
    loading,
    inputValue: context.get("inputValue"),
    highlightedValue,
    highlightedItem: context.get("highlightedItem"),
    value: context.get("value"),
    valueAsString: computed("valueAsString"),
    hasSelectedItems: computed("hasSelectedItems"),
    selectedItems: computed("selectedItems"),
    collection: prop("collection"),
    multiple: !!prop("multiple"),
    isMaxSelected,
    disabled: !!disabled,
    syncSelectedItems() {
      send({ type: "SELECTED_ITEMS.SYNC" });
    },
    reposition(options = {}) {
      send({
        type: "POSITIONING.SET",
        options
      });
    },
    setHighlightedValue(value) {
      send({
        type: "HIGHLIGHTED_VALUE.SET",
        value
      });
    },
    selectValue(value) {
      send({
        type: "ITEM.SELECT",
        value,
        src: "script"
      });
    },
    setValue(value) {
      send({
        type: "VALUE.SET",
        value,
        src: "script"
      });
    },
    setInputValue(value, reason = "script") {
      send({
        type: "INPUT_VALUE.SET",
        value,
        src: reason
      });
    },
    selectAll() {
      if (!prop("multiple")) return;
      const value = context.get("value");
      const next = selectAllValues(collection2, value);
      if (exceedsMaxSelected(value, next, prop("maxSelected"))) return;
      send({
        type: "VALUE.SET",
        value: next,
        src: "script"
      });
    },
    clearValue(value) {
      if (value != null) send({
        type: "ITEM.CLEAR",
        value,
        src: "script"
      });
      else send({
        type: "VALUE.CLEAR",
        src: "script"
      });
    },
    focus,
    setOpen(nextOpen, reason = "script") {
      if (prop("inline")) return;
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        htmlFor: getInputId(scope),
        id: getLabelId(scope),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-required": dataAttr(rootState.required),
        "data-focus": dataAttr(rootState.focused),
        onClick(event) {
          if (!isDialogPopup) return;
          event.preventDefault();
          getTriggerEl(scope)?.focus({ preventScroll: true });
        }
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        "data-state": rootState.open ? "open" : "closed",
        "data-focus": dataAttr(rootState.focused),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid)
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...prop("inline") ? void 0 : popperStyles.floating,
          ...getDismissableLayerStyle(layer)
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
        defaultValue: props.value
      });
      return normalize.input({
        type: "text",
        name: prop("multiple") ? void 0 : prop("name"),
        form: prop("form"),
        disabled,
        required: prop("required"),
        id: getHiddenInputId(scope),
        defaultValue: computed("hiddenInputValue"),
        "aria-hidden": true,
        tabIndex: -1,
        style: visuallyHiddenStyle,
        onFocus() {
          focus();
        }
      });
    },
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        "aria-labelledby": field?.labelId,
        "aria-describedby": field?.ariaDescribedby,
        "aria-invalid": ariaAttr(invalid),
        "data-invalid": dataAttr(invalid),
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        "data-autofocus": dataAttr(prop("autoFocus")),
        disabled,
        "aria-required": ariaAttr(prop("required")),
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        spellCheck: "false",
        readOnly,
        placeholder: prop("placeholder"),
        id: getInputId(scope),
        type: "text",
        role: "combobox",
        defaultValue: context.get("inputValue"),
        "aria-autocomplete": "list",
        "aria-controls": `${getListId(scope)} ${getContentId(scope)}`,
        "aria-expanded": open,
        "data-state": open ? "open" : "closed",
        "aria-activedescendant": highlightedValue ? getItemId(scope, highlightedValue) : void 0,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!prop("openOnClick")) return;
          if (!interactive) return;
          send({
            type: "INPUT.CLICK",
            src: "input-click"
          });
        },
        onFocus() {
          if (disabled) return;
          send({ type: "INPUT.FOCUS" });
        },
        onBlur() {
          if (disabled) return;
          send({ type: "INPUT.BLUR" });
        },
        onChange(event) {
          send({
            type: "INPUT.CHANGE",
            value: event.currentTarget.value,
            src: "input-change",
            selection: recordCursor(event.currentTarget),
            composing: isComposingEvent(event) && !isAndroid()
          });
        },
        onCompositionEnd(event) {
          if (isAndroid()) return;
          send({
            type: "INPUT.CHANGE",
            value: event.currentTarget.value,
            src: "input-change",
            selection: recordCursor(event.currentTarget)
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (isComposingEvent(event)) return;
          if ((event.ctrlKey || event.shiftKey) && event.key !== "Enter") return;
          const openOnKeyPress = prop("openOnKeyPress");
          const isModifierKey = event.ctrlKey || event.metaKey || event.shiftKey;
          const keypress = true;
          (0, {
            ArrowLeft(event2) {
              const inputEl = event2.currentTarget;
              if (inputEl.selectionStart !== 0 || inputEl.selectionEnd !== 0) return;
              const chipValues = getChipValues();
              if (!chipValues.length) return;
              event2.preventDefault();
              focusChip(chipValues[chipValues.length - 1]);
            },
            Backspace(event2) {
              if (event2.currentTarget.value) return;
              const lastValue = getChipValues().at(-1);
              if (lastValue == null) return;
              event2.preventDefault();
              focusChip(lastValue);
            },
            ArrowDown(event2) {
              if (!openOnKeyPress && !open) return;
              send({
                type: event2.altKey ? "OPEN" : "INPUT.ARROW_DOWN",
                keypress,
                src: "arrow-key"
              });
              event2.preventDefault();
            },
            ArrowUp() {
              if (!openOnKeyPress && !open) return;
              send({
                type: event.altKey ? "CLOSE" : "INPUT.ARROW_UP",
                keypress,
                src: "arrow-key"
              });
              event.preventDefault();
            },
            Home(event2) {
              if (isModifierKey) return;
              send({
                type: "INPUT.HOME",
                keypress
              });
              if (open) event2.preventDefault();
            },
            End(event2) {
              if (isModifierKey) return;
              send({
                type: "INPUT.END",
                keypress
              });
              if (open) event2.preventDefault();
            },
            PageDown(event2) {
              if (isModifierKey || !open) return;
              send({
                type: "INPUT.PAGE_DOWN",
                keypress
              });
              event2.preventDefault();
            },
            PageUp(event2) {
              if (isModifierKey || !open) return;
              send({
                type: "INPUT.PAGE_UP",
                keypress
              });
              event2.preventDefault();
            },
            Enter(event2) {
              const hasHighlight = highlightedValue != null;
              const willBeRejected = computed("isCustomValue") && !prop("allowCustomValue");
              send({
                type: "INPUT.ENTER",
                keypress,
                src: highlightedValue === "@@select-all" ? "select-all" : "item-select",
                modifiers: getModifierKeys(event2)
              });
              if (open && (hasHighlight || willBeRejected)) event2.preventDefault();
              if (highlightedValue == null) return;
              const itemEl = getItemEl(scope, highlightedValue);
              if (isAnchorElement(itemEl)) prop("navigate")?.({
                value: highlightedValue,
                node: itemEl,
                href: itemEl.href,
                modifiers: getModifierKeys(event2)
              });
            },
            Escape() {
              send({
                type: "INPUT.ESCAPE",
                keypress,
                src: "escape-key"
              });
              event.preventDefault();
            }
          }[getEventKey(event, { dir: prop("dir") })])?.(event);
        }
      });
    },
    getTriggerState,
    getTriggerProps(props = {}) {
      const triggerState = getTriggerState(props);
      const { focusable } = triggerState;
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        dir: prop("dir"),
        id: getTriggerId(scope),
        "aria-haspopup": popupType,
        type: "button",
        tabIndex: focusable ? void 0 : -1,
        "aria-label": translations.triggerLabel,
        "aria-expanded": triggerState.open,
        "data-state": triggerState.open ? "open" : "closed",
        "aria-controls": triggerState.open ? `${getListId(scope)} ${getContentId(scope)}` : void 0,
        disabled: triggerState.disabled,
        "data-invalid": dataAttr(triggerState.invalid),
        "data-focusable": dataAttr(focusable),
        "data-readonly": dataAttr(triggerState.readOnly),
        "data-disabled": dataAttr(triggerState.disabled),
        onFocus() {
          if (!focusable) return;
          send({
            type: "INPUT.FOCUS",
            src: "trigger"
          });
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          send({
            type: "TRIGGER.CLICK",
            src: "trigger-click"
          });
        },
        onPointerDown(event) {
          if (!interactive) return;
          if (event.pointerType === "touch") return;
          if (!isLeftClick(event)) return;
          event.preventDefault();
          queueMicrotask(() => {
            focusInputEl(scope);
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!focusable) return;
          const exec = {
            ArrowDown() {
              send({
                type: "INPUT.ARROW_DOWN",
                src: "arrow-key"
              });
            },
            ArrowUp() {
              send({
                type: "INPUT.ARROW_UP",
                src: "arrow-key"
              });
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
        }
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        id: getContentId(scope),
        tabIndex: -1,
        role: isDialogPopup ? "dialog" : "presentation",
        hidden: !contentState.open,
        "data-state": contentState.open ? "open" : "closed",
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-align": contentState.align,
        "aria-labelledby": isDialogPopup ? labelId : void 0,
        "data-empty": dataAttr(contentState.empty),
        "data-inline": dataAttr(contentState.inline),
        "data-loading": dataAttr(contentState.loading),
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true }),
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          event.preventDefault();
        }
      });
    },
    getEmptyProps() {
      return normalize.element({
        ...parts.empty.attrs(scope.id),
        dir: prop("dir"),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": true
      });
    },
    getListProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.list.attrs(scope.id),
        id: getListId(scope),
        role: "listbox",
        tabIndex: -1,
        "data-empty": dataAttr(contentState.empty),
        "aria-labelledby": labelId,
        "aria-multiselectable": prop("multiple") ? true : void 0,
        "aria-busy": ariaAttr(contentState.loading),
        "data-loading": dataAttr(contentState.loading)
      });
    },
    getClearTriggerProps() {
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        tabIndex: -1,
        disabled,
        "data-invalid": dataAttr(invalid),
        "aria-label": translations.clearTriggerLabel,
        "aria-controls": getInputId(scope),
        hidden: !context.get("value").length,
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          event.preventDefault();
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "VALUE.CLEAR",
            src: "clear-trigger"
          });
        }
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      const value = itemState.value;
      return normalize.element({
        ...parts.item.attrs(scope.id),
        "data-type": "item",
        dir: prop("dir"),
        id: getItemId(scope, value),
        role: "option",
        tabIndex: -1,
        "data-highlighted": dataAttr(itemState.highlighted),
        "data-state": itemState.selected ? "checked" : "unchecked",
        "aria-selected": itemState.selected,
        "aria-disabled": ariaAttr(itemState.disabled),
        "data-disabled": dataAttr(itemState.disabled),
        "data-value": itemState.value,
        onPointerMove() {
          if (itemState.disabled) return;
          if (getInteractionModality() !== "pointer") return;
          if (itemState.highlighted) return;
          send({
            type: "ITEM.POINTER_MOVE",
            value
          });
        },
        onPointerLeave() {
          if (props.persistFocus) return;
          if (itemState.disabled) return;
          if (getInteractionModality() !== "pointer") return;
          send({
            type: "ITEM.POINTER_LEAVE",
            value
          });
        },
        onClick(event) {
          if (isContextMenuEvent(event)) return;
          if (itemState.disabled) return;
          send({
            type: "ITEM.CLICK",
            src: "item-select",
            value,
            modifiers: getModifierKeys(event)
          });
        }
      });
    },
    getItemTextProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemText.attrs(scope.id),
        dir: prop("dir"),
        "data-state": itemState.selected ? "checked" : "unchecked",
        "data-disabled": dataAttr(itemState.disabled),
        "data-highlighted": dataAttr(itemState.highlighted)
      });
    },
    getItemIndicatorProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        "aria-hidden": true,
        ...parts.itemIndicator.attrs(scope.id),
        dir: prop("dir"),
        "data-state": itemState.selected ? "checked" : "unchecked",
        hidden: !itemState.selected
      });
    },
    getItemGroupProps(props) {
      const { id } = props;
      return normalize.element({
        ...parts.itemGroup.attrs(scope.id),
        dir: prop("dir"),
        id: getItemGroupId(scope, id),
        "aria-labelledby": getItemGroupLabelId(scope, id),
        "data-empty": dataAttr(collection2.size === 0),
        role: "group"
      });
    },
    getItemGroupLabelProps(props) {
      const { htmlFor } = props;
      return normalize.element({
        ...parts.itemGroupLabel.attrs(scope.id),
        dir: prop("dir"),
        id: getItemGroupLabelId(scope, htmlFor),
        role: "presentation"
      });
    },
    getSeparatorProps() {
      return normalize.element({
        ...parts.separator.attrs(scope.id),
        dir: prop("dir"),
        role: "separator",
        "aria-orientation": "horizontal"
      });
    },
    getSelectAllState,
    getSelectAllProps() {
      const selectAllState2 = getSelectAllState();
      const checkedState = selectAllState2.checked ? "checked" : selectAllState2.indeterminate ? "indeterminate" : "unchecked";
      return normalize.element({
        ...parts.item.attrs(scope.id),
        "data-type": "select-all",
        dir: prop("dir"),
        id: getItemId(scope, SELECT_ALL_VALUE),
        role: "option",
        tabIndex: -1,
        hidden: !prop("multiple"),
        "aria-selected": selectAllState2.checked,
        "aria-checked": selectAllState2.indeterminate ? "mixed" : selectAllState2.checked,
        "aria-disabled": ariaAttr(selectAllState2.disabled),
        "data-disabled": dataAttr(selectAllState2.disabled),
        "data-highlighted": dataAttr(selectAllState2.highlighted),
        "data-state": checkedState,
        "data-value": SELECT_ALL_VALUE,
        ...getPinnedHandlers(SELECT_ALL_VALUE, selectAllState2.disabled, selectAllState2.highlighted)
      });
    },
    getCreateItemState,
    getCreateItemProps() {
      const createState = getCreateItemState();
      return normalize.element({
        ...parts.item.attrs(scope.id),
        "data-type": "create",
        dir: prop("dir"),
        id: getItemId(scope, CREATE_VALUE),
        role: "option",
        tabIndex: -1,
        hidden: !createState.visible,
        "aria-selected": false,
        "aria-busy": ariaAttr(createState.pending),
        "data-highlighted": dataAttr(createState.highlighted),
        "data-loading": dataAttr(createState.pending),
        "data-invalid": dataAttr(!!createState.error),
        "data-value": CREATE_VALUE,
        ...getPinnedHandlers(CREATE_VALUE, disabled, createState.highlighted)
      });
    },
    getChipGroupProps() {
      return normalize.element({
        ...parts.chipGroup.attrs(scope.id),
        dir: prop("dir"),
        role: context.get("value").length ? "toolbar" : void 0,
        "aria-labelledby": labelId,
        "data-disabled": dataAttr(disabled),
        onMouseDown(event) {
          if (disabled || event.target !== event.currentTarget || !isLeftClick(event)) return;
          event.preventDefault();
          getInputEl(scope)?.focus({ preventScroll: true });
        }
      });
    },
    getChipState,
    getChipProps(props) {
      const chipState = getChipState(props);
      const { value } = chipState;
      return normalize.element({
        ...parts.chip.attrs(scope.id),
        dir: prop("dir"),
        id: getChipId(scope, value),
        tabIndex: -1,
        "data-value": value,
        "aria-disabled": ariaAttr(chipState.disabled),
        "data-disabled": dataAttr(chipState.disabled),
        onKeyDown(event) {
          if (event.defaultPrevented || event.currentTarget !== event.target) return;
          const chipValues = getChipValues();
          const index = chipValues.indexOf(value);
          const prev = chipValues[index - 1] ?? null;
          const next = chipValues[index + 1] ?? null;
          const exec = {
            ArrowLeft() {
              if (prev != null) focusChip(prev);
            },
            ArrowRight() {
              focusChip(next);
            },
            Home() {
              focusChip(chipValues[0]);
            },
            End() {
              focusChip(chipValues[chipValues.length - 1]);
            },
            Backspace() {
              if (!chipState.disabled) removeChip(value, prev ?? next);
            },
            Delete() {
              if (!chipState.disabled) removeChip(value, next ?? prev);
            },
            Enter() {
              focusChip(null);
            },
            Escape() {
              focusChip(null);
            },
            Space() {
              focusChip(null);
            },
            ArrowDown() {
              focusChip(null);
              send({
                type: "INPUT.ARROW_DOWN",
                keypress: true,
                src: "arrow-key"
              });
            },
            ArrowUp() {
              focusChip(null);
              send({
                type: "INPUT.ARROW_UP",
                keypress: true,
                src: "arrow-key"
              });
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.preventDefault();
            return;
          }
          if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) focusChip(null);
        }
      });
    },
    getChipRemoveTriggerProps(props) {
      const chipState = getChipState(props);
      const { value } = chipState;
      const label = collection2.stringifyItem(props.item) ?? value;
      return normalize.button({
        ...parts.chipRemoveTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        tabIndex: -1,
        disabled: chipState.disabled,
        "aria-label": translations.removeChipTriggerLabel(label),
        "data-value": value,
        "data-disabled": dataAttr(chipState.disabled),
        onPointerDown(event) {
          event.preventDefault();
        },
        onClick(event) {
          if (event.defaultPrevented || chipState.disabled) return;
          removeChip(value, null);
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/combobox/dist/combobox.machine.mjs
var { and, not, createMachine, choose } = setup();
function escapeWith(closeActions) {
  const revertsText = and("isCustomValue", not("allowCustomValue"));
  return [
    {
      guard: and("isOpenControlled", "hasClearedValue"),
      actions: ["restoreClearedValue", "invokeOnClose"]
    },
    {
      guard: and("isOpenControlled", revertsText),
      actions: ["revertInputValue", "invokeOnClose"]
    },
    {
      guard: "isOpenControlled",
      actions: ["invokeOnClose"]
    },
    {
      guard: "hasClearedValue",
      target: "closed.focused",
      actions: ["restoreClearedValue", ...closeActions]
    },
    {
      guard: revertsText,
      target: "closed.focused",
      actions: ["revertInputValue", ...closeActions]
    },
    {
      target: "closed.focused",
      actions: closeActions
    }
  ];
}
var RESULTS_ANNOUNCEMENT_DELAY = 1e3;
var activeDescendantObserver = /* @__PURE__ */ createSharedMutationObserver({
  subtree: true,
  attributeFilter: ["aria-activedescendant"]
});
var machine = createMachine({
  props({ props }) {
    return {
      loopFocus: true,
      pageSize: 10,
      openOnClick: false,
      defaultValue: [],
      defaultInputValue: "",
      closeOnSelect: !props.multiple,
      allowCustomValue: false,
      selectionBehavior: props.multiple ? "clear" : "replace",
      openOnKeyPress: true,
      openOnChange: true,
      popupType: "listbox",
      navigate(details) {
        clickIfLink(details.node, details.modifiers);
      },
      collection: collection.empty(),
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      positioning: {
        placement: "bottom",
        sameWidth: true,
        ...props.positioning
      }
    };
  },
  initialState({ prop }) {
    return prop("inline") || prop("open") || prop("defaultOpen") ? "open.suggesting" : "closed.idle";
  },
  refs() {
    return {
      highlightReason: void 0,
      liveRegion: null,
      resultsRegion: null,
      chipRegion: null,
      finalFocusFrame: AnimationFrame.create(),
      highlightFrame: AnimationFrame.create(),
      initialFocusFrame: AnimationFrame.create(),
      reconcileFrame: AnimationFrame.create(),
      chipFocusFrame: AnimationFrame.create(),
      warnFrame: AnimationFrame.create(),
      autoHighlightPending: false,
      createController: null,
      clearedValue: null
    };
  },
  exit: [
    "cancelFinalFocus",
    "cancelHighlightFrame",
    "cancelAutoHighlight",
    "cancelFrames",
    "cancelCreate"
  ],
  effects: [
    "trackChipRegion",
    "trackRenderedElements",
    "trackFormControlState",
    "warnOnMissingHiddenInputs"
  ],
  context({ prop, bindable, getContext, getEvent, getRefs }) {
    const initialValue = prop("value") ?? prop("defaultValue") ?? [];
    const initialSelectedItems = prop("collection").findMany(initialValue);
    return {
      rendered: bindable(() => ({ defaultValue: { label: true } })),
      layer: bindable(() => ({ defaultValue: null })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      currentPlacement: bindable(() => ({ defaultValue: void 0 })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual,
        hash(value) {
          return value.join(",");
        },
        onChange(value) {
          const context = getContext();
          const collection2 = prop("collection");
          const selectedItemMap = context.get("selectedItemMap");
          const proposed = deriveSelectionState({
            values: value,
            collection: collection2,
            selectedItemMap
          });
          const effectiveValue = prop("value") ?? value;
          const effective = effectiveValue === value ? proposed : deriveSelectionState({
            values: effectiveValue,
            collection: collection2,
            selectedItemMap: proposed.nextSelectedItemMap
          });
          context.set("selectedItemMap", effective.nextSelectedItemMap);
          const event = getEvent();
          const reason = (event.previousEvent || event).src;
          prop("onValueChange")?.({
            value,
            items: proposed.selectedItems,
            reason
          });
        }
      })),
      highlightedValue: bindable(() => ({
        defaultValue: prop("defaultHighlightedValue") || null,
        value: prop("highlightedValue"),
        onChange(value) {
          const item = prop("collection").find(value);
          prop("onHighlightChange")?.({
            highlightedValue: value,
            highlightedItem: item,
            reason: getRefs().get("highlightReason")
          });
        }
      })),
      inputValue: bindable(() => {
        let inputValue = prop("inputValue") || prop("defaultInputValue");
        const value = prop("value") || prop("defaultValue");
        if (!inputValue.trim() && !prop("multiple")) {
          const valueAsString = prop("collection").stringifyMany(value);
          inputValue = match(prop("selectionBehavior"), {
            replace: valueAsString,
            clear: "",
            preserve: inputValue || valueAsString
          });
        }
        return {
          defaultValue: inputValue,
          value: prop("inputValue"),
          onChange(value2) {
            const event = getEvent();
            const reason = (event.previousEvent || event).src;
            prop("onInputValueChange")?.({
              inputValue: value2,
              reason
            });
          }
        };
      }),
      highlightedItem: bindable(() => {
        const highlightedValue = prop("highlightedValue");
        return { defaultValue: prop("collection").find(highlightedValue) };
      }),
      createPending: bindable(() => ({ defaultValue: false })),
      createError: bindable(() => ({ defaultValue: void 0 })),
      selectedItemMap: bindable(() => {
        return { defaultValue: createSelectedItemMap({
          selectedItems: initialSelectedItems,
          collection: prop("collection")
        }) };
      })
    };
  },
  computed: {
    isInputValueEmpty: ({ context }) => context.get("inputValue").length === 0,
    isInteractive: ({ prop, context }) => !(prop("readOnly") || prop("disabled") || context.get("fieldsetDisabled")),
    hasSelectedItems: ({ context }) => context.get("value").length > 0,
    isMaxSelected: ({ context, prop }) => {
      const max = prop("maxSelected");
      return !!prop("multiple") && max != null && context.get("value").length >= max;
    },
    selectedItems: ({ context, prop }) => resolveSelectedItems({
      values: context.get("value"),
      collection: prop("collection"),
      selectedItemMap: context.get("selectedItemMap")
    }),
    valueAsString: ({ computed, prop }) => prop("collection").stringifyItems(computed("selectedItems")),
    isCustomValue: ({ context, computed }) => context.get("inputValue") !== computed("valueAsString"),
    hiddenInputValue: ({ context, computed, prop }) => {
      if (prop("multiple")) return context.get("value").join(",");
      return prop("allowCustomValue") && computed("isCustomValue") ? context.get("inputValue") : context.get("value")[0] ?? "";
    },
    createVisible: ({ context, computed, prop }) => {
      if (!prop("onCreate") || !computed("isInteractive")) return false;
      if (context.get("createPending")) return true;
      if (computed("isMaxSelected")) return false;
      const text = context.get("inputValue").trim();
      if (!text || text === computed("valueAsString")) return false;
      return !isItemLabel(prop("collection"), text);
    }
  },
  watch({ context, prop, track, action, send }) {
    track([() => context.hash("value")], () => {
      action([
        "syncSelectedItems",
        "syncHiddenInput",
        "checkHiddenInputs"
      ]);
    });
    track([() => context.get("inputValue")], () => {
      action([
        "syncInputValue",
        "syncHiddenInput",
        "announceResults",
        "cancelCreate"
      ]);
    });
    track([() => context.get("highlightedValue")], () => {
      action(["syncHighlightedItem", "announceHighlightedItem"]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
    track([() => prop("collection").toString()], () => {
      send({ type: "CHILDREN_CHANGE" });
      action(["resolveSelectedItems", "announceResults"]);
    });
    track([() => prop("loading")], () => {
      action(["announceResults"]);
    });
  },
  on: {
    "SELECTED_ITEMS.SYNC": { actions: ["syncSelectedItems"] },
    "HIGHLIGHTED_VALUE.SET": { actions: ["cancelAutoHighlight", "setHighlightedValue"] },
    "ITEM.SELECT": { actions: ["selectItem"] },
    "ITEM.CLEAR": { actions: ["clearItem"] },
    "CHIP.REMOVE": { actions: ["removeChip", "focusChip"] },
    "VALUE.SET": { actions: ["setValue"] },
    "INPUT_VALUE.SET": { actions: ["setInputValue"] },
    "INPUT.EMPTY": { actions: ["clearValueFromInput"] },
    "POSITIONING.SET": { actions: ["reposition"] }
  },
  entry: choose([{
    guard: "autoFocus",
    actions: ["setInitialFocus"]
  }]),
  states: {
    closed: {
      tags: ["closed"],
      initial: "idle",
      states: {
        idle: {
          tags: ["idle"],
          entry: ["clearHighlightedValue", "forgetClearedValue"],
          on: {
            "CONTROLLED.OPEN": {
              target: "open.interacting",
              actions: ["setInitialFocus"]
            },
            "TRIGGER.CLICK": [{
              guard: "isOpenControlled",
              actions: [
                "setInitialFocus",
                "highlightFirstSelectedItem",
                "invokeOnOpen"
              ]
            }, {
              target: "open.interacting",
              actions: [
                "setInitialFocus",
                "highlightFirstSelectedItem",
                "invokeOnOpen"
              ]
            }],
            "INPUT.CLICK": [{
              guard: "isOpenControlled",
              actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
            }],
            "INPUT.FOCUS": { target: "focused" },
            OPEN: [{
              guard: "isOpenControlled",
              actions: ["invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["setInitialFocus", "invokeOnOpen"]
            }],
            "VALUE.CLEAR": {
              target: "focused",
              actions: [
                "clearInputValue",
                "clearSelectedItems",
                "setInitialFocus"
              ]
            }
          }
        },
        focused: {
          tags: ["focused"],
          entry: ["clearHighlightedValue", "forgetClearedValue"],
          exit: ["cancelFinalFocus"],
          on: {
            "CONTROLLED.OPEN": [{
              guard: "isChangeEvent",
              target: "open.suggesting"
            }, { target: "open.interacting" }],
            "INPUT.CHANGE": [
              {
                guard: and("isOpenControlled", "openOnChange"),
                actions: [
                  "setInputValue",
                  "reconcileInputValue",
                  "checkEmptyInput",
                  "invokeOnOpen",
                  "highlightFirstItemIfNeeded"
                ]
              },
              {
                guard: "openOnChange",
                target: "open.suggesting",
                actions: [
                  "setInputValue",
                  "reconcileInputValue",
                  "checkEmptyInput",
                  "invokeOnOpen",
                  "highlightFirstItemIfNeeded"
                ]
              },
              { actions: [
                "setInputValue",
                "reconcileInputValue",
                "checkEmptyInput"
              ] }
            ],
            "LAYER.INTERACT_OUTSIDE": { target: "idle" },
            "INPUT.ESCAPE": {
              guard: and("isCustomValue", not("allowCustomValue")),
              actions: ["revertInputValue"]
            },
            "INPUT.BLUR": { target: "idle" },
            "INPUT.CLICK": [{
              guard: "isOpenControlled",
              actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
            }],
            "TRIGGER.CLICK": [{
              guard: "isOpenControlled",
              actions: [
                "setInitialFocus",
                "highlightFirstSelectedItem",
                "invokeOnOpen"
              ]
            }, {
              target: "open.interacting",
              actions: [
                "setInitialFocus",
                "highlightFirstSelectedItem",
                "invokeOnOpen"
              ]
            }],
            "INPUT.ARROW_DOWN": [{
              guard: "isOpenControlled",
              actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
            }],
            "INPUT.ARROW_UP": [{
              guard: "isOpenControlled",
              actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
            }],
            OPEN: [{
              guard: "isOpenControlled",
              actions: ["invokeOnOpen"]
            }, {
              target: "open.interacting",
              actions: ["invokeOnOpen"]
            }],
            "VALUE.CLEAR": { actions: ["clearInputValue", "clearSelectedItems"] }
          }
        }
      }
    },
    open: {
      tags: ["open", "focused"],
      exit: ["cancelHighlightFrame", "cancelCreate"],
      effects: [
        "trackFocusVisible",
        "scrollToHighlightedItem",
        "trackDismissableLayer",
        "trackPlacement",
        "trackLiveRegion"
      ],
      on: {
        "CONTROLLED.CLOSE": [{
          guard: "restoreFocus",
          target: "closed.focused",
          actions: ["setFinalFocus"]
        }, { target: "closed.idle" }],
        "INPUT.ENTER": [
          {
            guard: "isCreateHighlighted",
            actions: ["createItem"]
          },
          {
            guard: and("isOpenControlled", "isCustomValue", not("hasHighlightedItem"), not("allowCustomValue")),
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: and("isCustomValue", not("hasHighlightedItem"), not("allowCustomValue")),
            target: "closed.focused",
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: and("isOpenControlled", "closeOnSelect"),
            actions: ["selectHighlightedItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "closed.focused",
            actions: [
              "selectHighlightedItem",
              "invokeOnClose",
              "setFinalFocus"
            ]
          },
          { actions: ["selectHighlightedItem"] }
        ],
        "ITEM.CLICK": [
          {
            guard: "isCreateEvent",
            actions: ["createItem"]
          },
          {
            guard: and("isOpenControlled", "closeOnSelect"),
            actions: ["selectItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "closed.focused",
            actions: [
              "selectItem",
              "invokeOnClose",
              "setFinalFocus"
            ]
          },
          { actions: ["selectItem"] }
        ],
        "CREATE.SUCCESS": [
          { guard: not("isCurrentCreate") },
          {
            guard: not("hasCreatedValue"),
            actions: ["endCreate"]
          },
          {
            guard: and("isOpenControlled", "closeOnSelect"),
            actions: [
              "endCreate",
              "selectCreatedItem",
              "invokeOnClose"
            ]
          },
          {
            guard: "closeOnSelect",
            target: "closed.focused",
            actions: [
              "endCreate",
              "selectCreatedItem",
              "invokeOnClose",
              "setFinalFocus"
            ]
          },
          { actions: ["endCreate", "selectCreatedItem"] }
        ],
        "CREATE.ERROR": {
          guard: "isCurrentCreate",
          actions: ["failCreate"]
        },
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed.focused",
          actions: ["invokeOnClose"]
        }],
        "LAYER.INTERACT_OUTSIDE": [
          {
            guard: and("isOpenControlled", "isCustomValue", not("allowCustomValue")),
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: and("isCustomValue", not("allowCustomValue")),
            target: "closed.idle",
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed.idle",
            actions: ["invokeOnClose"]
          }
        ],
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed.focused",
          actions: ["invokeOnClose", "setFinalFocus"]
        }],
        "VALUE.CLEAR": [{
          guard: "isOpenControlled",
          actions: [
            "clearInputValue",
            "clearSelectedItems",
            "invokeOnClose",
            "scrollToTop"
          ]
        }, {
          target: "closed.focused",
          actions: [
            "clearInputValue",
            "clearSelectedItems",
            "invokeOnClose",
            "setFinalFocus"
          ]
        }]
      },
      initial: "interacting",
      states: {
        interacting: { on: {
          CHILDREN_CHANGE: [
            {
              guard: and("isHighlightedItemRemoved", "hasCollectionItems", "autoHighlight"),
              actions: ["clearHighlightedValue", "autoHighlightFirstItem"]
            },
            {
              guard: "isHighlightedItemRemoved",
              actions: ["clearHighlightedValue"]
            },
            { actions: ["scrollToHighlightedItem"] }
          ],
          "INPUT.HOME": { actions: ["highlightFirstItem"] },
          "INPUT.END": { actions: ["highlightLastItem"] },
          "INPUT.PAGE_DOWN": { actions: ["highlightNextPage"] },
          "INPUT.PAGE_UP": { actions: ["highlightPrevPage"] },
          "INPUT.ARROW_DOWN": { actions: ["highlightNextItem"] },
          "INPUT.ARROW_UP": { actions: ["highlightPrevItem"] },
          "INPUT.CHANGE": {
            target: "suggesting",
            actions: [
              "clearHighlightedValue",
              "setInputValue",
              "reconcileInputValue",
              "checkEmptyInput",
              "scrollToTop"
            ]
          },
          "ITEM.POINTER_MOVE": { actions: ["highlightItem"] },
          "ITEM.POINTER_LEAVE": { actions: ["unhighlightItem"] },
          "LAYER.ESCAPE": escapeWith(["invokeOnClose", "setFinalFocus"])
        } },
        suggesting: {
          exit: ["cancelResultsAnnouncement"],
          on: {
            CHILDREN_CHANGE: [
              {
                guard: and("isHighlightedItemRemoved", "hasCollectionItems", "autoHighlight"),
                actions: ["clearHighlightedValue", "autoHighlightFirstItem"]
              },
              {
                guard: "isHighlightedItemRemoved",
                actions: ["clearHighlightedValue"]
              },
              {
                guard: "autoHighlight",
                actions: ["autoHighlightFirstItem"]
              }
            ],
            "INPUT.ARROW_DOWN": {
              target: "interacting",
              actions: ["highlightNextItem"]
            },
            "INPUT.ARROW_UP": {
              target: "interacting",
              actions: ["highlightPrevItem"]
            },
            "INPUT.HOME": {
              target: "interacting",
              actions: ["highlightFirstItem"]
            },
            "INPUT.END": {
              target: "interacting",
              actions: ["highlightLastItem"]
            },
            "INPUT.PAGE_DOWN": {
              target: "interacting",
              actions: ["highlightNextPage"]
            },
            "INPUT.PAGE_UP": {
              target: "interacting",
              actions: ["highlightPrevPage"]
            },
            "INPUT.CHANGE": { actions: [
              "setInputValue",
              "reconcileInputValue",
              "checkEmptyInput",
              "scrollToTop"
            ] },
            "LAYER.ESCAPE": escapeWith(["invokeOnClose"]),
            "ITEM.POINTER_MOVE": {
              target: "interacting",
              actions: ["highlightItem"]
            },
            "ITEM.POINTER_LEAVE": { actions: ["unhighlightItem"] }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      isInputValueEmpty: ({ computed }) => computed("isInputValueEmpty"),
      autoHighlight: ({ prop }) => !!prop("autoHighlight"),
      isCustomValue: ({ computed }) => computed("isCustomValue"),
      hasClearedValue: ({ refs }) => refs.get("clearedValue") != null,
      allowCustomValue: ({ prop }) => !!prop("allowCustomValue"),
      hasHighlightedItem: ({ context }) => context.get("highlightedValue") != null,
      closeOnSelect: ({ prop }) => !!prop("closeOnSelect"),
      isOpenControlled: ({ prop }) => prop("open") != null || !!prop("inline"),
      openOnChange: ({ prop, context }) => {
        const openOnChange = prop("openOnChange");
        if (isBoolean(openOnChange)) return openOnChange;
        return !!openOnChange?.({ inputValue: context.get("inputValue") });
      },
      restoreFocus: ({ event }) => {
        const restoreFocus = event.restoreFocus ?? event.previousEvent?.restoreFocus;
        return restoreFocus == null ? true : !!restoreFocus;
      },
      isChangeEvent: ({ event }) => event.previousEvent?.type === "INPUT.CHANGE",
      autoFocus: ({ prop }) => !!prop("autoFocus"),
      isHighlightedItemRemoved: (params) => !navigate(params).has(params.context.get("highlightedValue")),
      hasCollectionItems: ({ prop }) => prop("collection").size > 0,
      isCreateHighlighted: ({ context }) => context.get("highlightedValue") === CREATE_VALUE,
      isCreateEvent: ({ event }) => event.value === CREATE_VALUE,
      isCurrentCreate: ({ refs, event }) => event.controller === refs.get("createController"),
      hasCreatedValue: ({ event }) => event.value != null
    },
    effects: {
      trackRenderedElements({ context, scope }) {
        return trackRenderedParts({
          getContainerEl: () => getRootEl(scope),
          getRootNode: () => scope.getRootNode(),
          parts: { label: () => getLabelEl(scope) },
          onChange: (rendered) => context.set("rendered", rendered)
        });
      },
      trackFocusVisible({ scope }) {
        return trackFocusVisible({ root: scope.getRootNode?.() });
      },
      trackDismissableLayer({ send, prop, scope, context }) {
        if (prop("inline")) return;
        const contentEl = () => getContentEl(scope);
        return trackDismissableElement(contentEl, {
          type: "listbox",
          onLayerChange(layer) {
            context.set("layer", layer);
          },
          defer: true,
          getRootNode: scope.getRootNode,
          exclude: () => [
            getInputEl(scope),
            getTriggerEl(scope),
            getClearTriggerEl(scope),
            getChipGroupEl(scope)
          ],
          dismissable: (details) => isDismissable(prop("dismissable"), details),
          onDismiss(details) {
            if (details.reason === "escape-key") {
              details.event?.stopPropagation();
              send({
                type: "LAYER.ESCAPE",
                src: "escape-key"
              });
              return;
            }
            send({
              type: "LAYER.INTERACT_OUTSIDE",
              src: "interact-outside",
              restoreFocus: false
            });
          }
        });
      },
      warnOnMissingHiddenInputs({ context, prop, scope }) {
        const frame = AnimationFrame.create();
        frame.request(() => {
          warnOnMissingHiddenInputs(scope, prop("name"), context.get("value"), !!prop("multiple"));
        });
        return () => frame.cancel();
      },
      trackFormControlState({ context, scope, send }) {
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
      trackChipRegion({ refs, scope }) {
        const chipRegion = createLiveRegion({
          level: "polite",
          document: scope.getDoc()
        });
        refs.set("chipRegion", chipRegion);
        return () => {
          chipRegion.destroy();
          refs.set("chipRegion", null);
        };
      },
      trackLiveRegion({ refs, scope }) {
        const root = () => getRootEl(scope);
        const liveRegion = createLiveRegion({
          level: "assertive",
          document: scope.getDoc(),
          root
        });
        const resultsRegion = createLiveRegion({
          level: "polite",
          document: scope.getDoc(),
          root
        });
        refs.set("liveRegion", liveRegion);
        refs.set("resultsRegion", resultsRegion);
        return () => {
          liveRegion.destroy();
          resultsRegion.destroy();
          refs.set("liveRegion", null);
          refs.set("resultsRegion", null);
        };
      },
      trackPlacement({ context, prop, scope }) {
        if (prop("inline")) return;
        const anchorEl = () => getControlEl(scope) || getTriggerEl(scope);
        const positionerEl = () => getPositionerEl(scope);
        context.set("currentPlacement", prop("positioning").placement);
        return getPlacement(anchorEl, positionerEl, {
          ...prop("positioning"),
          defer: true,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      scrollToHighlightedItem({ context, prop, scope }) {
        let cleanups = [];
        const exec = (immediate) => {
          if (getInteractionModality() === "pointer") return;
          const highlightedValue = context.get("highlightedValue");
          if (!highlightedValue) return;
          const listEl = getListEl(scope);
          const scrollToIndexFn = prop("scrollToIndexFn");
          if (scrollToIndexFn && !isPinnedValue(highlightedValue)) {
            scrollToIndexFn({
              index: prop("collection").indexOf(highlightedValue),
              immediate,
              getElement: () => getItemEl(scope, highlightedValue)
            });
            return;
          }
          const itemEl = getItemEl(scope, highlightedValue);
          const raf_cleanup = raf(() => {
            if (immediate) scrollIntoView(itemEl, {
              rootEl: listEl,
              block: "center"
            });
            else scrollToNearest(itemEl, { rootEl: listEl });
          });
          cleanups.push(raf_cleanup);
        };
        const rafCleanup = raf(() => {
          scrollListToTop({
            prop,
            scope
          });
          setInteractionModality("virtual");
          exec(true);
        });
        cleanups.push(rafCleanup);
        cleanups.push(activeDescendantObserver.observe(scope.getRootNode(), (records) => {
          const inputEl = getInputEl(scope);
          if (records.some((record) => record.target === inputEl)) exec(false);
        }));
        return () => {
          cleanups.forEach((cleanup) => cleanup());
        };
      }
    },
    actions: {
      reposition({ context, prop, scope, event }) {
        const controlEl = () => getControlEl(scope);
        const positionerEl = () => getPositionerEl(scope);
        getPlacement(controlEl, positionerEl, {
          ...prop("positioning"),
          ...event.options,
          defer: true,
          listeners: false,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      setHighlightedValue(params) {
        setHighlight(params, params.event.value ?? null, "script");
      },
      highlightItem(params) {
        setHighlight(params, params.event.value ?? null, "pointer");
      },
      unhighlightItem(params) {
        setHighlight(params, null, "pointer");
      },
      clearHighlightedValue({ context }) {
        context.set("highlightedValue", null);
      },
      selectHighlightedItem(params) {
        const { context, event, prop } = params;
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        if (isPinnedValue(highlightedValue)) {
          choosePinned(params, highlightedValue);
          return;
        }
        if (!highlightedValue || !collection2.has(highlightedValue)) return;
        const nextValue = prop("multiple") ? addOrRemove(context.get("value"), highlightedValue) : [highlightedValue];
        if (blockOverMax(params, nextValue)) return;
        prop("onSelect")?.({
          value: nextValue,
          itemValue: highlightedValue,
          modifiers: getModifierKeys(event.modifiers)
        });
        context.set("value", nextValue);
        const inputValue = match(prop("selectionBehavior"), {
          replace: collection2.stringifyMany(nextValue),
          clear: "",
          preserve: context.get("inputValue")
        });
        context.set("inputValue", inputValue);
      },
      scrollToHighlightedItem({ context, prop, scope }) {
        nextTick(() => {
          const highlightedValue = context.get("highlightedValue");
          if (highlightedValue == null) return;
          const itemEl = getItemEl(scope, highlightedValue);
          const listEl = getListEl(scope);
          const scrollToIndexFn = prop("scrollToIndexFn");
          if (scrollToIndexFn && !isPinnedValue(highlightedValue)) {
            scrollToIndexFn({
              index: prop("collection").indexOf(highlightedValue),
              immediate: true,
              getElement: () => getItemEl(scope, highlightedValue)
            });
            return;
          }
          scrollToNearest(itemEl, { rootEl: listEl });
        });
      },
      selectItem(params) {
        const { context, event, flush, prop } = params;
        if (event.value == null) return;
        if (isPinnedValue(event.value)) {
          flush(() => choosePinned(params, event.value));
          return;
        }
        flush(() => {
          const nextValue = prop("multiple") ? addOrRemove(context.get("value"), event.value) : [event.value];
          if (blockOverMax(params, nextValue)) return;
          prop("onSelect")?.({
            value: nextValue,
            itemValue: event.value,
            modifiers: getModifierKeys(event.modifiers)
          });
          context.set("value", nextValue);
          const inputValue = match(prop("selectionBehavior"), {
            replace: prop("collection").stringifyMany(nextValue),
            clear: "",
            preserve: context.get("inputValue")
          });
          context.set("inputValue", inputValue);
        });
      },
      removeChip({ context, prop, refs, event }) {
        const item = context.get("selectedItemMap").get(event.value);
        const label = item && prop("collection").stringifyItem(item) || event.value;
        context.set("value", context.get("value").filter((v) => v !== event.value));
        const translations = mergeWithDefault(defaultTranslations, prop("translations"));
        announce(refs.get("chipRegion"), translations.chipRemoved(label));
      },
      focusChip({ refs, scope, event }) {
        refs.get("chipFocusFrame").request(() => {
          ((event.focusValue != null ? scope.getById(getChipId(scope, event.focusValue)) : null) ?? getInputEl(scope))?.focus({ preventScroll: true });
        });
      },
      clearItem(params) {
        const { context, event, flush, prop } = params;
        if (event.value == null) return;
        flush(() => {
          const nextValue = context.get("value").filter((v) => v !== event.value);
          context.set("value", nextValue);
          const inputValue = match(prop("selectionBehavior"), {
            replace: prop("collection").stringifyMany(nextValue),
            clear: "",
            preserve: context.get("inputValue")
          });
          context.set("inputValue", inputValue);
        });
      },
      setInitialFocus({ scope, refs }) {
        refs.get("initialFocusFrame").request(() => {
          focusInputEl(scope);
        });
      },
      setFinalFocus({ scope, refs }) {
        refs.get("finalFocusFrame").request(() => {
          if (getTriggerEl(scope)?.dataset.focusable == null) focusInputEl(scope);
          else focusTriggerEl(scope);
        });
      },
      cancelFinalFocus({ refs }) {
        refs.get("finalFocusFrame").cancel();
      },
      checkHiddenInputs({ context, prop, scope, refs }) {
        refs.get("warnFrame").request(() => {
          warnOnMissingHiddenInputs(scope, prop("name"), context.get("value"), !!prop("multiple"));
        });
      },
      cancelFrames({ refs }) {
        refs.get("warnFrame").cancel();
        refs.get("initialFocusFrame").cancel();
        refs.get("reconcileFrame").cancel();
        refs.get("chipFocusFrame").cancel();
      },
      cancelHighlightFrame({ refs }) {
        refs.get("highlightFrame").cancel();
      },
      syncHiddenInput({ scope, computed }) {
        setHiddenInputValue(scope, computed("hiddenInputValue"));
      },
      syncInputValue({ context, scope, event }) {
        const inputEl = getInputEl(scope);
        if (!inputEl) return;
        inputEl.value = context.get("inputValue");
        queueMicrotask(() => {
          if (event.current().type === "INPUT.CHANGE") return;
          setCaretToEnd(inputEl);
        });
      },
      setInputValue({ context, event }) {
        if (event.composing) return;
        context.set("inputValue", event.value);
      },
      reconcileInputValue({ context, scope, refs, event }) {
        if (event.composing) return;
        refs.get("reconcileFrame").request(() => {
          const value = context.get("inputValue");
          if (value === event.value) return;
          const inputEl = getInputEl(scope);
          if (inputEl?.value === value && inputEl.selectionStart !== value.length) return;
          syncInputValue(scope, value, event.selection);
        });
      },
      clearInputValue({ context }) {
        context.set("inputValue", "");
      },
      checkEmptyInput({ context, prop, event, send }) {
        if (event.composing || event.value !== "") return;
        if (prop("multiple") || prop("selectionBehavior") !== "replace") return;
        if (!context.get("value").length) return;
        send({
          type: "INPUT.EMPTY",
          src: "input-clear"
        });
      },
      clearValueFromInput({ context, refs, computed }) {
        const value = context.get("value");
        const map = context.get("selectedItemMap");
        const items = value.flatMap((v) => map.has(v) ? [[v, map.get(v)]] : []);
        refs.set("clearedValue", {
          value,
          label: computed("valueAsString"),
          items
        });
        context.set("value", []);
      },
      restoreClearedValue({ context, refs }) {
        const cleared = refs.get("clearedValue");
        if (!cleared) return;
        refs.set("clearedValue", null);
        context.set("selectedItemMap", new Map([...context.get("selectedItemMap"), ...cleared.items]));
        context.set("value", cleared.value);
        context.set("inputValue", cleared.label);
      },
      forgetClearedValue({ refs }) {
        refs.set("clearedValue", null);
      },
      revertInputValue({ context, prop, computed }) {
        const inputValue = match(prop("selectionBehavior"), {
          replace: computed("hasSelectedItems") ? computed("valueAsString") : "",
          clear: "",
          preserve: context.get("inputValue")
        });
        context.set("inputValue", inputValue);
      },
      setValue(params) {
        const { context, flush, event, prop } = params;
        flush(() => {
          context.set("value", event.value);
          const inputValue = match(prop("selectionBehavior"), {
            replace: prop("collection").stringifyMany(event.value),
            clear: "",
            preserve: context.get("inputValue")
          });
          context.set("inputValue", inputValue);
        });
      },
      clearSelectedItems(params) {
        const { context, flush, prop } = params;
        flush(() => {
          context.set("value", []);
          const inputValue = match(prop("selectionBehavior"), {
            replace: prop("collection").stringifyMany([]),
            clear: "",
            preserve: context.get("inputValue")
          });
          context.set("inputValue", inputValue);
        });
      },
      scrollToTop({ prop, scope }) {
        scrollListToTop({
          prop,
          scope
        });
      },
      invokeOnOpen({ prop, event, context }) {
        if (prop("inline")) return;
        const reason = getOpenChangeReason(event);
        prop("onOpenChange")?.({
          open: true,
          reason,
          value: context.get("value")
        });
      },
      invokeOnClose({ prop, event, context }) {
        if (prop("inline")) return;
        const reason = getOpenChangeReason(event);
        prop("onOpenChange")?.({
          open: false,
          reason,
          value: context.get("value")
        });
      },
      highlightFirstItem(params) {
        const { scope, refs } = params;
        const fn = () => {
          const value = navigate(params).first;
          if (value) setHighlight(params, value, "keyboard");
        };
        if (getItemContainerEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      autoHighlightFirstItem(params) {
        const { context, scope, refs } = params;
        refs.set("autoHighlightPending", true);
        const fn = () => {
          if (!refs.get("autoHighlightPending")) return;
          refs.set("autoHighlightPending", false);
          const value = navigate(params, { selectAll: false }).first;
          if (value) context.set("highlightedValue", value);
        };
        if (getItemContainerEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      cancelAutoHighlight({ refs }) {
        refs.set("autoHighlightPending", false);
      },
      highlightFirstItemIfNeeded({ prop, action }) {
        if (!prop("autoHighlight")) return;
        action(["autoHighlightFirstItem"]);
      },
      highlightLastItem(params) {
        const { scope, refs } = params;
        const fn = () => {
          const value = navigate(params).last;
          if (value) setHighlight(params, value, "keyboard");
        };
        if (getItemContainerEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      highlightNextItem(params) {
        const { context, prop } = params;
        const value = navigate(params).next(context.get("highlightedValue"), !!prop("loopFocus"));
        if (value) setHighlight(params, value, "keyboard");
      },
      highlightPrevItem(params) {
        const { context, prop } = params;
        const value = navigate(params).prev(context.get("highlightedValue"), !!prop("loopFocus"));
        if (value) setHighlight(params, value, "keyboard");
      },
      highlightNextPage(params) {
        const { context, prop } = params;
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        const value = collection2.has(highlightedValue) ? collection2.getNextValue(highlightedValue, prop("pageSize"), true) ?? collection2.lastValue : collection2.firstValue;
        if (value) setHighlight(params, value, "keyboard");
      },
      highlightPrevPage(params) {
        const { context, prop } = params;
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        const value = collection2.has(highlightedValue) ? collection2.getPreviousValue(highlightedValue, prop("pageSize"), true) ?? collection2.firstValue : collection2.lastValue;
        if (value) setHighlight(params, value, "keyboard");
      },
      highlightFirstSelectedItem({ context, prop, refs }) {
        refs.get("highlightFrame").request(() => {
          const [value] = prop("collection").sort(context.get("value"));
          if (value) context.set("highlightedValue", value);
        });
      },
      highlightFirstOrSelectedItem(params) {
        const { context, prop, computed, refs } = params;
        refs.get("highlightFrame").request(() => {
          let value = null;
          if (computed("hasSelectedItems")) value = prop("collection").sort(context.get("value"))[0];
          else value = navigate(params).first;
          if (value) context.set("highlightedValue", value);
        });
      },
      highlightLastOrSelectedItem(params) {
        const { context, prop, computed, refs } = params;
        refs.get("highlightFrame").request(() => {
          let value = null;
          if (computed("hasSelectedItems")) value = prop("collection").sort(context.get("value"))[0];
          else value = navigate(params).last;
          if (value) context.set("highlightedValue", value);
        });
      },
      syncSelectedItems(params) {
        queueMicrotask(() => {
          const { context, prop } = params;
          const collection2 = prop("collection");
          const value = context.get("value");
          const selectedItemMap = context.get("selectedItemMap");
          const next = deriveSelectionState({
            values: value,
            collection: collection2,
            selectedItemMap
          });
          context.set("selectedItemMap", next.nextSelectedItemMap);
          const inputValue = match(prop("selectionBehavior"), {
            replace: collection2.stringifyMany(value),
            clear: "",
            preserve: context.get("inputValue")
          });
          context.set("inputValue", inputValue);
        });
      },
      createItem({ context, prop, refs, send, event }) {
        if (context.get("createPending")) return;
        const inputValue = context.get("inputValue").trim();
        const controller = new AbortController();
        refs.set("createController", controller);
        context.set("createError", void 0);
        const result = prop("onCreate")?.({
          inputValue,
          signal: controller.signal
        });
        const modifiers = getModifierKeys(event.modifiers);
        const resolve = (value) => send({
          type: "CREATE.SUCCESS",
          value,
          inputValue,
          controller,
          modifiers,
          src: "item-select"
        });
        if (!isPromiseLike(result)) return resolve(result);
        context.set("createPending", true);
        const translations = mergeWithDefault(defaultTranslations, prop("translations"));
        announce(refs.get("resultsRegion"), translations.creatingItem(inputValue));
        result.then(resolve, (reason) => {
          send({
            type: "CREATE.ERROR",
            error: reason instanceof Error ? reason : new Error(String(reason)),
            inputValue,
            controller
          });
        });
      },
      cancelCreate({ context, refs }) {
        refs.get("createController")?.abort();
        refs.set("createController", null);
        context.set("createPending", false);
        context.set("createError", void 0);
      },
      endCreate({ context, refs }) {
        refs.set("createController", null);
        context.set("createPending", false);
      },
      failCreate({ context, prop, refs, event }) {
        refs.set("createController", null);
        context.set("createPending", false);
        context.set("createError", event.error);
        const translations = mergeWithDefault(defaultTranslations, prop("translations"));
        announce(refs.get("liveRegion"), translations.createItemFailed({
          inputValue: event.inputValue,
          error: event.error
        }));
      },
      selectCreatedItem(params) {
        const { context, prop, event } = params;
        const created = event.value;
        if (created == null) return;
        const collection2 = prop("collection");
        const value = context.get("value");
        const multiple = prop("multiple");
        const nextValue = multiple ? value.includes(created) ? value : [...value, created] : [created];
        if (blockOverMax(params, nextValue)) return;
        prop("onSelect")?.({
          value: nextValue,
          itemValue: created,
          modifiers: event.modifiers
        });
        context.set("value", nextValue);
        const text = event.inputValue;
        const replace = multiple ? [collection2.stringifyMany(value), text].filter(Boolean).join(", ") : text;
        context.set("inputValue", match(prop("selectionBehavior"), {
          replace,
          clear: "",
          preserve: text
        }));
      },
      resolveSelectedItems({ context, prop, action }) {
        const collection2 = prop("collection");
        const selectedItemMap = context.get("selectedItemMap");
        if (context.get("value").some((value) => !selectedItemMap.has(value) && collection2.has(value))) action(["syncSelectedItems"]);
      },
      syncHighlightedItem({ context, prop }) {
        const item = prop("collection").find(context.get("highlightedValue"));
        context.set("highlightedItem", item);
      },
      announceHighlightedItem({ context, prop, refs, scope }) {
        if (!isApple()) return;
        const value = context.get("highlightedValue");
        const optionText = isPinnedValue(value) ? getItemEl(scope, value)?.textContent?.trim() : value ? prop("collection").stringifyItem(prop("collection").find(value)) : null;
        if (!optionText) {
          refs.get("liveRegion")?.clear();
          return;
        }
        const isSelected = value ? context.get("value").includes(value) : false;
        const message = mergeWithDefault(defaultTranslations, prop("translations")).highlightedItem({
          label: optionText,
          selected: isSelected
        });
        if (message) refs.get("liveRegion")?.announce(message);
      },
      announceResults({ refs, prop }) {
        refs.get("resultsRegion")?.announce(getResultsMessage(prop), RESULTS_ANNOUNCEMENT_DELAY);
      },
      cancelResultsAnnouncement({ refs }) {
        refs.get("resultsRegion")?.cancel();
      },
      toggleVisibility({ event, send, prop }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
function navigate({ prop, scope, computed }, { selectAll = true } = {}) {
  const hasSelectAll = selectAll && prop("multiple") && isShown(getSelectAllEl(scope));
  return createListNavigation(prop("collection"), {
    before: hasSelectAll ? [SELECT_ALL_VALUE] : [],
    after: computed("createVisible") ? [CREATE_VALUE] : []
  });
}
function choosePinned(params, pinned) {
  const { context, prop } = params;
  if (pinned !== "@@select-all") return;
  const collection2 = prop("collection");
  const nextValue = toggleSelectAll(collection2, context.get("value"));
  if (blockOverMax(params, nextValue)) return;
  context.set("value", nextValue);
  context.set("inputValue", match(prop("selectionBehavior"), {
    replace: collection2.stringifyMany(nextValue),
    clear: "",
    preserve: context.get("inputValue")
  }));
}
function getOpenChangeReason(event) {
  return (event.previousEvent || event).src;
}
function getResultsMessage(prop) {
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  if (prop("loading")) return translations.loading;
  const count = prop("collection").size;
  return count === 0 ? translations.noResults : translations.resultsCount(count);
}
function blockOverMax({ context, prop, refs }, next) {
  const max = prop("maxSelected");
  if (!prop("multiple") || !exceedsMaxSelected(context.get("value"), next, max)) return false;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  announce(refs.get("liveRegion"), translations.maxSelectedReached(max));
  return true;
}
function setHighlight({ context, refs }, value, reason) {
  refs.set("highlightReason", reason);
  context.set("highlightedValue", value);
  refs.set("highlightReason", void 0);
}
function announce(region, message) {
  if (message) region?.announce(message);
}
function scrollListToTop({ prop, scope }) {
  const scrollToIndexFn = prop("scrollToIndexFn");
  if (scrollToIndexFn) {
    const firstValue = prop("collection").firstValue;
    scrollToIndexFn({
      index: 0,
      immediate: true,
      getElement: () => getItemEl(scope, firstValue)
    });
  } else {
    const listEl = getListEl(scope);
    if (listEl) listEl.scrollTop = 0;
  }
}

// components/combobox.ts
function resolveZagComboboxTranslations(el) {
  const defaults = {
    triggerLabel: "Open options",
    clearTriggerLabel: "Clear selection"
  };
  const raw = el.dataset.translation;
  if (!raw) {
    return { translations: defaults };
  }
  try {
    const m = JSON.parse(raw);
    return {
      translations: {
        triggerLabel: m.triggerLabel ?? defaults.triggerLabel,
        clearTriggerLabel: m.clearTriggerLabel ?? defaults.clearTriggerLabel
      }
    };
  } catch {
    return { translations: defaults };
  }
}
var parts2 = anatomy.build();
var Combobox = class extends Component {
  options;
  allOptions;
  hasGroups;
  constructor(el, props, allItems, hasGroups) {
    super(el, props, (self) => {
      const c = self;
      c.allOptions = allItems;
      c.options = allItems;
      c.hasGroups = hasGroups;
    });
    this.allOptions = allItems;
    this.options = allItems;
    this.hasGroups = hasGroups;
  }
  setAllOptions(options) {
    this.allOptions = options;
    this.options = options;
  }
  restoreFilteredOptions() {
    this.options = this.allOptions;
  }
  activeItems() {
    return this.options.length > 0 ? this.options : this.allOptions;
  }
  getCollection() {
    const items = this.activeItems();
    return collection(zagListCollectionConfig(items, this.hasGroups));
  }
  initMachine(props) {
    const getCollection = () => this.getCollection();
    return new VanillaMachine(machine, {
      ...props,
      get collection() {
        return getCollection();
      },
      onOpenChange: (details) => {
        if (details.open && details.reason !== "input-change") {
          this.options = this.allOptions;
        }
        if (props.onOpenChange) {
          props.onOpenChange(details);
        }
      },
      onInputValueChange: (details) => {
        if (props.onInputValueChange) {
          props.onInputValueChange(details);
        }
        if (this.el.hasAttribute("data-filter")) {
          const q = String(details.inputValue ?? "").toLowerCase();
          const filtered = this.allOptions.filter((item) => {
            const label = String(item.label ?? "").toLowerCase();
            const value = String(itemValue(item)).toLowerCase();
            return label.includes(q) || value.includes(q);
          });
          this.options = filtered.length > 0 ? filtered : this.allOptions;
        } else {
          this.options = this.allOptions;
        }
      }
    });
  }
  initApi() {
    return this.zagConnect(connect);
  }
  getItemValue(item) {
    const v = this.api.collection.getItemValue?.(item);
    return v ?? itemValue(item);
  }
  buildOrderedBlocks(items) {
    const blocks = [];
    let current = null;
    for (const item of items) {
      const groupKey = item.group ?? "";
      if (groupKey === "") {
        if (current?.type !== "default") {
          current = { type: "default", items: [] };
          blocks.push(current);
        }
        current.items.push(item);
      } else {
        if (current?.type !== "group" || current.groupId !== groupKey) {
          current = { type: "group", groupId: groupKey, items: [] };
          blocks.push(current);
        }
        current.items.push(item);
      }
    }
    return blocks;
  }
  isOwnedByList(listEl, el) {
    return el.closest("[data-combobox-list]") === listEl;
  }
  listPartElements(listEl, part) {
    return Array.from(
      listEl.querySelectorAll(`[data-combobox-${part}]:not([data-template])`)
    ).filter((el) => this.isOwnedByList(listEl, el));
  }
  directListPartElements(listEl, part) {
    return Array.from(listEl.children).filter(
      (el) => el instanceof HTMLElement && el.hasAttribute(`data-combobox-${part}`) && !el.hasAttribute("data-template")
    );
  }
  removeListParts(listEl, parts4) {
    for (const part of parts4) {
      this.listPartElements(listEl, part).forEach((el) => el.remove());
    }
  }
  cloneItemFromTemplate(templatesRoot, value) {
    const template = templatesRoot.querySelector(
      `:scope > [data-combobox-item][data-value="${CSS.escape(value)}"][data-template]`
    );
    if (!template) return null;
    const itemEl = template.cloneNode(true);
    itemEl.removeAttribute("data-template");
    return itemEl;
  }
  cloneGroupFromTemplate(templatesRoot, groupId) {
    const groupTemplate = templatesRoot.querySelector(
      `[data-combobox-item-group][data-id="${CSS.escape(groupId)}"][data-template]`
    );
    if (!groupTemplate) return null;
    const groupEl = groupTemplate.cloneNode(true);
    groupEl.removeAttribute("data-template");
    groupEl.querySelectorAll("[data-template]").forEach((e) => e.removeAttribute("data-template"));
    return groupEl;
  }
  syncFlatItems(listEl, templatesRoot, items) {
    const desiredValues = items.map((item) => this.getItemValue(item));
    const desiredSet = new Set(desiredValues);
    this.listPartElements(listEl, "item").forEach((itemEl) => {
      const value = itemEl.dataset.value ?? "";
      if (!desiredSet.has(value)) itemEl.remove();
    });
    const byValue = /* @__PURE__ */ new Map();
    this.listPartElements(listEl, "item").forEach((itemEl) => {
      byValue.set(itemEl.dataset.value ?? "", itemEl);
    });
    for (let index = 0; index < desiredValues.length; index += 1) {
      const value = desiredValues[index];
      let itemEl = byValue.get(value);
      if (!itemEl) {
        itemEl = this.cloneItemFromTemplate(templatesRoot, value) ?? void 0;
        if (!itemEl) continue;
        listEl.appendChild(itemEl);
        byValue.set(value, itemEl);
      }
      const ref = listEl.children[index] ?? null;
      if (listEl.children[index] !== itemEl) {
        listEl.insertBefore(itemEl, ref);
      }
    }
    while (listEl.children.length > desiredValues.length) {
      listEl.lastElementChild?.remove();
    }
  }
  syncGroupItems(groupEl, blockItems, templatesRoot) {
    const ul = groupEl.querySelector("ul");
    if (!ul) return;
    const desiredValues = blockItems.map((item) => this.getItemValue(item));
    const desiredSet = new Set(desiredValues);
    const groupId = groupEl.dataset.id ?? "";
    Array.from(
      ul.querySelectorAll("[data-combobox-item]:not([data-template])")
    ).forEach((itemEl) => {
      const value = itemEl.dataset.value ?? "";
      if (!desiredSet.has(value)) itemEl.remove();
    });
    const byValue = /* @__PURE__ */ new Map();
    Array.from(ul.children).forEach((child) => {
      if (!(child instanceof HTMLElement)) return;
      if (!child.hasAttribute("data-combobox-item")) return;
      byValue.set(child.dataset.value ?? "", child);
    });
    for (let index = 0; index < desiredValues.length; index += 1) {
      const value = desiredValues[index];
      let itemEl = byValue.get(value);
      if (!itemEl) {
        const groupTemplate = templatesRoot.querySelector(
          `[data-combobox-item-group][data-id="${CSS.escape(groupId)}"][data-template]`
        );
        const itemTemplate = groupTemplate?.querySelector(
          `[data-combobox-item][data-value="${CSS.escape(value)}"]`
        );
        if (!itemTemplate) continue;
        itemEl = itemTemplate.cloneNode(true);
        itemEl.removeAttribute("data-template");
        ul.appendChild(itemEl);
        byValue.set(value, itemEl);
      }
      const ref = ul.children[index] ?? null;
      if (ul.children[index] !== itemEl) {
        ul.insertBefore(itemEl, ref);
      }
    }
    while (ul.children.length > desiredValues.length) {
      ul.lastElementChild?.remove();
    }
  }
  syncGroupedItems(listEl, templatesRoot, items) {
    const blocks = this.buildOrderedBlocks(items).filter(
      (block) => block.type === "group"
    );
    const desiredGroupIds = new Set(blocks.map((block) => block.groupId));
    this.listPartElements(listEl, "item-group").forEach((groupEl) => {
      const groupId = groupEl.dataset.id ?? "";
      if (!desiredGroupIds.has(groupId)) groupEl.remove();
    });
    const groupsById = /* @__PURE__ */ new Map();
    this.listPartElements(listEl, "item-group").forEach((groupEl) => {
      groupsById.set(groupEl.dataset.id ?? "", groupEl);
    });
    for (let index = 0; index < blocks.length; index += 1) {
      const block = blocks[index];
      let groupEl = groupsById.get(block.groupId);
      if (!groupEl) {
        groupEl = this.cloneGroupFromTemplate(templatesRoot, block.groupId) ?? void 0;
        if (!groupEl) continue;
        listEl.appendChild(groupEl);
        groupsById.set(block.groupId, groupEl);
      }
      const ref = listEl.children[index] ?? null;
      if (listEl.children[index] !== groupEl) {
        listEl.insertBefore(groupEl, ref);
      }
      this.syncGroupItems(groupEl, block.items, templatesRoot);
    }
    while (listEl.children.length > blocks.length) {
      listEl.lastElementChild?.remove();
    }
  }
  syncEmptyState(listEl, templatesRoot) {
    this.removeListParts(listEl, ["item", "item-group"]);
    if (this.listPartElements(listEl, "empty").length > 0) return;
    const emptyTemplate = templatesRoot.querySelector(
      "[data-combobox-empty][data-template]"
    );
    if (!emptyTemplate) return;
    const emptyEl = emptyTemplate.cloneNode(true);
    emptyEl.removeAttribute("data-template");
    listEl.appendChild(emptyEl);
  }
  renderItems() {
    const listEl = this.queryPart(parts2.list);
    if (!listEl) return;
    const templatesRoot = templatesContentRoot(this.el, "combobox");
    if (!templatesRoot) return;
    const items = this.activeItems();
    if (items.length === 0) {
      this.syncEmptyState(listEl, templatesRoot);
      return;
    }
    this.removeListParts(listEl, ["empty"]);
    if (this.hasGroups) {
      this.directListPartElements(listEl, "item").forEach((el) => el.remove());
      this.syncGroupedItems(listEl, templatesRoot, items);
    } else {
      this.removeListParts(listEl, ["item-group"]);
      this.syncFlatItems(listEl, templatesRoot, items);
    }
  }
  applyItemProps() {
    const listEl = this.queryPart(parts2.list);
    if (!listEl) return;
    const isOwnedByList = (el) => el.closest("[data-combobox-list]") === listEl;
    listEl.querySelectorAll("[data-combobox-item-group]").forEach((groupEl) => {
      if (!isOwnedByList(groupEl)) return;
      const groupId = groupEl.dataset.id ?? "";
      this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
      const labelEl = this.queryPart(parts2.itemGroupLabel, { root: groupEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
      }
    });
    const sourceItems = this.activeItems();
    const byValue = /* @__PURE__ */ new Map();
    for (const item of sourceItems) {
      byValue.set(this.getItemValue(item), item);
    }
    for (const item of this.allOptions) {
      const v = this.getItemValue(item);
      if (!byValue.has(v)) byValue.set(v, item);
    }
    listEl.querySelectorAll("[data-combobox-item]").forEach((itemEl) => {
      if (!isOwnedByList(itemEl)) return;
      const value = itemEl.dataset.value ?? "";
      const item = byValue.get(value);
      if (!item) return;
      this.spreadProps(itemEl, this.api.getItemProps({ item }));
      const textEl = this.queryPart(parts2.itemText, { root: itemEl });
      if (textEl) {
        this.spreadProps(textEl, this.api.getItemTextProps({ item }));
      }
      const indicatorEl = this.queryPart(parts2.itemIndicator, { root: itemEl });
      if (indicatorEl) {
        this.spreadProps(indicatorEl, this.api.getItemIndicatorProps({ item }));
      }
    });
  }
  hiddenInputValue() {
    let values = (this.api.value ?? []).map(String);
    if (values.length === 0) {
      values = getStringList(this.el, "defaultValue") ?? [];
    }
    const multiple = this.el.hasAttribute("data-multiple");
    return values.length === 0 ? "" : multiple ? values.join(",") : values[0] ?? "";
  }
  /**
   * Hide/show LiveView-owned item nodes for the active (filtered) option set.
   * Prefer this over remove/clone so custom :item slots survive filter + select.
   */
  applyFilterVisibility() {
    const listEl = this.queryPart(parts2.list);
    if (!listEl) return;
    const desired = new Set(this.activeItems().map((item) => this.getItemValue(item)));
    const allValues = new Set(this.allOptions.map((item) => this.getItemValue(item)));
    listEl.querySelectorAll("[data-combobox-item]:not([data-template])").forEach((itemEl) => {
      if (itemEl.closest("[data-combobox-list]") !== listEl) return;
      const value = itemEl.dataset.value ?? "";
      if (!allValues.has(value)) return;
      itemEl.hidden = !desired.has(value);
    });
  }
  render(options = {}) {
    const syncList = options.syncList === true;
    const root = this.queryPart(parts2.root);
    if (!root) return;
    this.spreadProps(root, this.api.getRootProps());
    const hiddenInput = this.queryPart(corexPart("combobox", "hidden-input"));
    if (hiddenInput) {
      const valueStr = this.hiddenInputValue();
      if (hiddenInput.value !== valueStr) hiddenInput.value = valueStr;
      if (getString(this.el, "submitName")) {
        hiddenInput.removeAttribute("name");
        hiddenInput.removeAttribute("form");
      }
    }
    stripZagSubmitNames(this.el, "combobox", ["hidden-input", "input"]);
    const staticParts = [
      [parts2.label, () => this.api.getLabelProps()],
      [parts2.control, () => this.api.getControlProps()],
      [parts2.input, () => this.api.getInputProps()],
      [parts2.trigger, () => this.api.getTriggerProps()],
      [parts2.clearTrigger, () => this.api.getClearTriggerProps()],
      [parts2.positioner, () => this.api.getPositionerProps()],
      [parts2.content, () => this.api.getContentProps()],
      [parts2.list, () => this.api.getListProps()]
    ];
    for (const [part, props] of staticParts) {
      const el = this.queryPart(part);
      if (el) this.spreadProps(el, props());
    }
    const positionerEl = this.queryPart(parts2.positioner);
    if (positionerEl) {
      positionerEl.style.display = this.api.open ? "" : "none";
    }
    if (syncList) {
      this.renderItems();
    }
    this.applyFilterVisibility();
    this.applyItemProps();
  }
};

// hooks/combobox.ts
var parts3 = anatomy.build();
function formatComboboxHiddenValue(el, values) {
  const list = values.map((v) => String(v));
  return list.length === 0 ? "" : getBoolean(el, "multiple") ? list.join(",") : list[0] ?? "";
}
function syncComboboxHiddenInputForPhoenix(el, values, onTouched) {
  const submitName = getString(el, "submitName");
  if (submitName && getBoolean(el, "multiple")) {
    setArrayValues(el, values, {
      onTouched,
      scope: "combobox",
      submitName,
      notifyLiveView: true
    });
    return;
  }
  const hidden = el.querySelector(
    partSelector(corexPart("combobox", "hidden-input"))
  );
  if (!hidden) return;
  syncFormInput(hidden, () => formatComboboxHiddenValue(el, values), onTouched);
}
function reapplyComboboxHiddenInputUsage(el) {
  const hidden = el.querySelector(
    partSelector(corexPart("combobox", "hidden-input"))
  );
  if (hidden) markUsed(hidden);
}
function selectedItemLabel(items) {
  const first = items?.[0];
  if (!first) return "";
  return first.label != null ? String(first.label) : "";
}
function syncVisibleInputAttribute(el, value) {
  const visible = el.querySelector(partSelector(parts3.input));
  if (visible) visible.setAttribute("value", value);
}
function zagName(el) {
  if (getString(el, "submitName")) return void 0;
  const hidden = el.querySelector(
    partSelector(corexPart("combobox", "hidden-input"))
  );
  if (hidden?.name) return void 0;
  return getString(el, "name");
}
function zagForm(el) {
  return getString(el, "form");
}
function optionalBooleanProp(el, key) {
  const value = getBooleanValue(el, key);
  if (value === void 0) return {};
  return { [key]: value };
}
function comboboxDomIds(id) {
  return {
    root: `combobox:${id}`,
    label: `combobox:${id}:label`,
    control: `combobox:${id}:control`,
    input: `combobox:${id}:input`,
    trigger: `combobox:${id}:toggle-btn`,
    clearTrigger: `combobox:${id}:clear-btn`,
    positioner: `combobox:${id}:popper`,
    content: `combobox:${id}:content`,
    list: `combobox:${id}:list`,
    hiddenInput: `${id}-hidden-value`,
    item: (value) => `combobox:${id}:option:${value}`,
    itemGroup: (groupId) => `combobox:${id}:optgroup:${groupId}`,
    itemGroupLabel: (groupId) => `combobox:${id}:optgroup-label:${groupId}`
  };
}
function buildComboboxProps(el, pushEvent, canPush, liveSocket, getCombobox, markFieldTouched) {
  const redirectOn = getBoolean(el, "redirect");
  const selectionBehavior = getString(el, "selectionBehavior") ?? "replace";
  return {
    id: el.id,
    ids: comboboxDomIds(el.id),
    disabled: getBoolean(el, "disabled"),
    placeholder: getString(el, "placeholder"),
    alwaysSubmitOnEnter: getBoolean(el, "alwaysSubmitOnEnter"),
    autoFocus: getBoolean(el, "autoFocus"),
    closeOnSelect: getBoolean(el, "closeOnSelect"),
    dir: getDir(el),
    inputBehavior: getString(el, "inputBehavior"),
    loopFocus: getBoolean(el, "loopFocus"),
    multiple: redirectOn ? false : getBoolean(el, "multiple"),
    invalid: getBoolean(el, "invalid"),
    allowCustomValue: getBoolean(el, "allowCustomValue"),
    selectionBehavior,
    readOnly: getBoolean(el, "readonly"),
    required: getBoolean(el, "required"),
    name: zagName(el),
    form: zagForm(el),
    positioning: readPositioningOptions(el),
    ...resolveZagComboboxTranslations(el),
    ...optionalBooleanProp(el, "openOnClick"),
    ...optionalBooleanProp(el, "openOnChange"),
    ...optionalBooleanProp(el, "openOnKeyPress"),
    ...optionalBooleanProp(el, "composite"),
    ...optionalBooleanProp(el, "disableLayer"),
    onOpenChange: (details) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          open: details.open,
          reason: details.reason,
          value: details.value
        },
        serverEventName: getString(el, "onOpenChange"),
        clientEventName: getString(el, "onOpenChangeClient")
      });
    },
    onInputValueChange: (details) => {
      syncVisibleInputAttribute(el, details.inputValue ?? "");
      if (getBoolean(el, "clearOnEmpty") && details.reason === "input-change" && !(details.inputValue ?? "")) {
        getCombobox()?.api.clearValue();
      }
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.inputValue,
          reason: details.reason
        },
        serverEventName: getString(el, "onInputValueChange"),
        clientEventName: getString(el, "onInputValueChangeClient")
      });
    },
    onValueChange: (details) => {
      if (redirectOn) {
        redirectCollectionItem(el, "combobox", firstSelectedValue(details.value), liveSocket);
      }
      syncComboboxHiddenInputForPhoenix(el, details.value, markFieldTouched);
      getCombobox()?.restoreFilteredOptions();
      syncVisibleInputAttribute(el, selectedItemLabel(details.items));
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value,
          items: details.items
        },
        serverEventName: getString(el, "onValueChange"),
        clientEventName: getString(el, "onValueChangeClient")
      });
    },
    onHighlightChange: (details) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          highlightedValue: details.highlightedValue
        },
        serverEventName: getString(el, "onHighlightChange"),
        clientEventName: getString(el, "onHighlightChangeClient")
      });
    },
    onSelect: (details) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value,
          itemValue: details.itemValue
        },
        serverEventName: getString(el, "onSelect"),
        clientEventName: getString(el, "onSelectClient")
      });
    }
  };
}
function comboboxMachineDomPropsForUpdate(el, pushEvent, canPush, liveSocket, getCombobox, markFieldTouched) {
  const rest = {
    ...buildComboboxProps(el, pushEvent, canPush, liveSocket, getCombobox, markFieldTouched)
  };
  delete rest.onOpenChange;
  delete rest.onInputValueChange;
  delete rest.onValueChange;
  delete rest.onHighlightChange;
  delete rest.onSelect;
  return rest;
}
var ComboboxHook = createZagLiveHook({
  key: "combobox",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    hook.fieldTouched = false;
    const markFieldTouched = () => {
      hook.fieldTouched = true;
    };
    const { items: allItems, hasGroups } = initCollectionItems(el, hook);
    const defaultValues = getStringList(el, "defaultValue") ?? [];
    if (defaultValues.length > 0) {
      hook.fieldTouched = true;
      reapplyComboboxHiddenInputUsage(el);
    }
    let comboboxRef;
    const props = {
      ...buildComboboxProps(
        el,
        pushEvent,
        canPush,
        hook.liveSocket,
        () => comboboxRef,
        markFieldTouched
      ),
      ...mountStringListBinding(el)
    };
    const combobox = new Combobox(el, props, allItems, hasGroups);
    comboboxRef = combobox;
    dom.add("corex:combobox:set-value", (event) => {
      combobox.api.setValue(event.detail.value);
    });
    dom.add("corex:combobox:set-open", (event) => {
      combobox.api.setOpen(event.detail.open);
    });
    server.add("combobox_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      combobox.api.setValue(payload.value);
    });
    server.add("combobox_set_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.open !== "boolean") return;
      combobox.api.setOpen(payload.open);
    });
    return combobox;
  },
  update(hook, combobox) {
    const prevMembership = itemsMembershipKey(
      parseItemsJson(hook.lastItemsJson ?? hook.el.getAttribute("data-items") ?? "[]")
    );
    const itemsChanged = refreshItemsIfChanged(hook.el, hook, combobox);
    const nextMembership = itemsMembershipKey(parseItemsJson(hook.lastItemsJson ?? "[]"));
    const membershipChanged = itemsChanged && prevMembership !== nextMembership;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const valuePatch = readUpdatedServerStringList(hook.el, hook.beforeAttrs);
    const propsApplied = combobox.updateProps(
      {
        ...comboboxMachineDomPropsForUpdate(
          hook.el,
          pushEvent,
          canPush,
          hook.liveSocket,
          () => combobox,
          () => {
            hook.fieldTouched = true;
          }
        ),
        ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {}
      },
      { force: itemsChanged }
    );
    if (combobox.api.open) {
      combobox.api.reposition();
    }
    if (!propsApplied || itemsChanged) {
      combobox.render({ syncList: membershipChanged });
    } else {
      combobox.applyFilterVisibility();
      combobox.applyItemProps();
    }
  }
});
export {
  ComboboxHook as Combobox,
  mountStringListBinding as comboboxValueBinding,
  formatComboboxHiddenValue,
  selectedItemLabel,
  syncComboboxHiddenInputForPhoenix,
  syncVisibleInputAttribute
};
