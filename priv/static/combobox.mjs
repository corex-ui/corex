import {
  stripZagSubmitNames
} from "./chunks/chunk-XTRKHET3.mjs";
import {
  getPlacement,
  getPlacementSide,
  getPlacementStyles
} from "./chunks/chunk-V4CLCILR.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  trackDismissableElement
} from "./chunks/chunk-QFEVWS4I.mjs";
import "./chunks/chunk-JUMSO4NH.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-77CWTJH2.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-G5VWPLJK.mjs";
import {
  firstSelectedValue,
  initCollectionItems,
  itemValue,
  itemsMembershipKey,
  parseItemsJson,
  redirectCollectionItem,
  refreshItemsIfChanged,
  zagListCollectionConfig
} from "./chunks/chunk-WOQDD4AZ.mjs";
import {
  ListCollection,
  createSelectedItemMap,
  deriveSelectionState,
  resolveSelectedItems
} from "./chunks/chunk-JJJQJQQR.mjs";
import "./chunks/chunk-2CIZCHZB.mjs";
import {
  getInteractionModality,
  setInteractionModality,
  trackFocusVisible
} from "./chunks/chunk-KM66DJG6.mjs";
import {
  markUsed,
  setArrayValues,
  syncFormInput
} from "./chunks/chunk-RUAALIUB.mjs";
import {
  mountStringListBinding,
  readUpdatedServerStringList
} from "./chunks/chunk-ZGXHBDA3.mjs";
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
  getBoolean,
  getBooleanValue,
  getDir,
  getEventKey,
  getModifierKeys,
  getString,
  getStringList,
  isAnchorElement,
  isApple,
  isBoolean,
  isComposingEvent,
  isContextMenuEvent,
  isEqual,
  isLeftClick,
  match,
  mergeWithDefault,
  nextTick,
  partSelector,
  query,
  raf,
  remove,
  scrollToNearest,
  setCaretToEnd,
  setup,
  templatesContentRoot
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.anatomy.mjs
var anatomy = createAnatomy("combobox").parts("empty", "root", "clearTrigger", "content", "control", "input", "item", "itemGroup", "itemGroupLabel", "itemIndicator", "itemText", "label", "list", "positioner", "trigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.collection.mjs
var collection = (options) => {
  return new ListCollection(options);
};
collection.empty = () => {
  return new ListCollection({ items: [] });
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getListId = (ctx) => ctx.ids?.list ?? `${ctx.id}:list`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getItemGroupId = (ctx, id) => ctx.ids?.itemGroup?.(id) ?? `${ctx.id}:optgroup:${id}`;
var getItemGroupLabelId = (ctx, id) => ctx.ids?.itemGroupLabel?.(id) ?? `${ctx.id}:optgroup-label:${id}`;
var getItemId = (ctx, id) => ctx.ids?.item?.(id) ?? `${ctx.id}:option:${id}`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getListEl = (ctx) => ctx.query(ctx.selector(parts.list));
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getClearTriggerEl = (ctx) => ctx.query(ctx.selector(parts.clearTrigger));
var getItemEl = (ctx, value) => {
  if (value == null) return null;
  const selector = `[role=option][data-value="${CSS.escape(value)}"]`;
  return query(getContentEl(ctx), selector);
};
var focusInputEl = (ctx) => {
  const inputEl = getInputEl(ctx);
  if (!ctx.isActiveElement(inputEl)) inputEl?.focus({ preventScroll: true });
  setCaretToEnd(inputEl);
};
var focusTriggerEl = (ctx) => {
  const triggerEl = getTriggerEl(ctx);
  if (ctx.isActiveElement(triggerEl)) return;
  triggerEl?.focus({ preventScroll: true });
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.translations.mjs
var defaultTranslations = {
  triggerLabel: "Toggle suggestions",
  clearTriggerLabel: "Clear value",
  resultsCount: (count) => count === 1 ? "1 result" : `${count} results`,
  noResults: "No results",
  loading: "Loading results"
};

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.connect.mjs
function connect(service, normalize) {
  const { context, prop, state, send, scope, computed } = service;
  const layer = context.get("layer");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const collection2 = prop("collection");
  const disabled = !!prop("disabled");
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
  const currentPlacementSide = currentPlacement ? getPlacementSide(currentPlacement) : void 0;
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getItemState(props) {
    const itemDisabled = collection2.getItemDisabled(props.item);
    const value = collection2.getItemValue(props.item);
    ensure(value, () => `[zag-js] No value found for item ${JSON.stringify(props.item)}`);
    return {
      value,
      disabled: Boolean(disabled || itemDisabled),
      highlighted: highlightedValue === value,
      selected: context.get("value").includes(value)
    };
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
      empty: collection2.size === 0,
      loading
    };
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
    focus() {
      getInputEl(scope)?.focus();
    },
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
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        "aria-invalid": ariaAttr(invalid),
        "data-invalid": dataAttr(invalid),
        "data-autofocus": dataAttr(prop("autoFocus")),
        name: prop("name"),
        form: prop("form"),
        disabled,
        required: prop("required"),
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
        "aria-autocomplete": computed("autoComplete") ? "both" : "list",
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
            src: "input-change"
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
          const exec = {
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
            Enter(event2) {
              send({
                type: "INPUT.ENTER",
                keypress,
                src: "item-select",
                modifiers: getModifierKeys(event2)
              });
              const hasHighlight = highlightedValue != null;
              const alwaysSubmit = prop("alwaysSubmitOnEnter");
              const willBeRejected = computed("isCustomValue") && !prop("allowCustomValue");
              if (open && !alwaysSubmit && (hasHighlight || willBeRejected)) event2.preventDefault();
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
          }[getEventKey(event, { dir: prop("dir") })];
          exec?.(event);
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
        role: isDialogPopup ? "dialog" : "presentation",
        hidden: !contentState.open,
        "data-state": contentState.open ? "open" : "closed",
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "aria-labelledby": isDialogPopup ? getLabelId(scope) : void 0,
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
        "data-empty": dataAttr(contentState.empty),
        "aria-labelledby": getLabelId(scope),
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
    }
  };
}

// ../node_modules/.pnpm/@zag-js+combobox@2.0.0-next.4/node_modules/@zag-js/combobox/dist/combobox.machine.mjs
var { guards, createMachine, choose } = setup();
var { and, not } = guards;
var RESULTS_ANNOUNCEMENT_DELAY = 1e3;
var activeDescendantObserver = /* @__PURE__ */ createSharedMutationObserver({
  subtree: true,
  attributeFilter: ["aria-activedescendant"]
});
var machine = createMachine({
  props({ props }) {
    return {
      loopFocus: true,
      openOnClick: false,
      defaultValue: [],
      defaultInputValue: "",
      closeOnSelect: !props.multiple,
      allowCustomValue: false,
      alwaysSubmitOnEnter: false,
      inputBehavior: "none",
      selectionBehavior: props.multiple ? "clear" : "replace",
      openOnKeyPress: true,
      openOnChange: true,
      popupType: "listbox",
      navigate(details) {
        clickIfLink(details.node, details.modifiers);
      },
      collection: collection.empty(),
      ...props,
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
      liveRegion: null,
      resultsRegion: null,
      finalFocusFrame: AnimationFrame.create(),
      highlightFrame: AnimationFrame.create(),
      initialFocusFrame: AnimationFrame.create(),
      autofillFrame: AnimationFrame.create(),
      autoHighlightPending: false
    };
  },
  exit: [
    "cancelFinalFocus",
    "cancelHighlightFrame",
    "cancelAutoHighlight",
    "cancelFrames"
  ],
  context({ prop, bindable, getContext, getEvent }) {
    const initialValue = prop("value") ?? prop("defaultValue") ?? [];
    const initialSelectedItems = prop("collection").findMany(initialValue);
    return {
      layer: bindable(() => ({ defaultValue: null })),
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
            highlightedItem: item
          });
        }
      })),
      inputValue: bindable(() => {
        let inputValue = prop("inputValue") || prop("defaultInputValue");
        const value = prop("value") || prop("defaultValue");
        if (!inputValue.trim() && !prop("multiple")) {
          const valueAsString = prop("collection").stringifyMany(value);
          inputValue = match(prop("selectionBehavior"), {
            preserve: inputValue || valueAsString,
            replace: valueAsString,
            clear: ""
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
    isInteractive: ({ prop }) => !(prop("readOnly") || prop("disabled")),
    autoComplete: ({ prop }) => prop("inputBehavior") === "autocomplete",
    autoHighlight: ({ prop }) => prop("inputBehavior") === "autohighlight",
    hasSelectedItems: ({ context }) => context.get("value").length > 0,
    selectedItems: ({ context, prop }) => resolveSelectedItems({
      values: context.get("value"),
      collection: prop("collection"),
      selectedItemMap: context.get("selectedItemMap")
    }),
    valueAsString: ({ computed, prop }) => prop("collection").stringifyItems(computed("selectedItems")),
    isCustomValue: ({ context, computed }) => context.get("inputValue") !== computed("valueAsString")
  },
  watch({ context, prop, track, action, send }) {
    track([() => context.hash("value")], () => {
      action(["syncSelectedItems"]);
    });
    track([() => context.get("inputValue")], () => {
      action(["syncInputValue", "announceResults"]);
    });
    track([() => context.get("highlightedValue")], () => {
      action([
        "syncHighlightedItem",
        "autofillInputValue",
        "announceHighlightedItem"
      ]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
    track([() => prop("collection").toString()], () => {
      send({ type: "CHILDREN_CHANGE" });
      action(["announceResults"]);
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
    "VALUE.SET": { actions: ["setValue"] },
    "INPUT_VALUE.SET": { actions: ["setInputValue"] },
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
          entry: ["scrollToTop", "clearHighlightedValue"],
          on: {
            "CONTROLLED.OPEN": { target: "open.interacting" },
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
              actions: ["invokeOnOpen"]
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
          entry: ["scrollToTop", "clearHighlightedValue"],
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
                  "invokeOnOpen",
                  "highlightFirstItemIfNeeded"
                ]
              },
              {
                guard: "openOnChange",
                target: "open.suggesting",
                actions: [
                  "setInputValue",
                  "invokeOnOpen",
                  "highlightFirstItemIfNeeded"
                ]
              },
              { actions: ["setInputValue"] }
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
            "INPUT.ARROW_DOWN": [
              {
                guard: and("isOpenControlled", "autoComplete"),
                actions: ["invokeOnOpen"]
              },
              {
                guard: "autoComplete",
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              },
              {
                guard: "isOpenControlled",
                actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
              }
            ],
            "INPUT.ARROW_UP": [
              {
                guard: and("isOpenControlled", "autoComplete"),
                actions: ["invokeOnOpen"]
              },
              {
                guard: "autoComplete",
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              },
              {
                guard: "isOpenControlled",
                actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
              }
            ],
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
      entry: ["setInitialFocus"],
      exit: ["cancelHighlightFrame"],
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
          "INPUT.ARROW_DOWN": [{
            guard: and("autoComplete", "isLastItemHighlighted"),
            actions: ["clearHighlightedValue", "scrollToTop"]
          }, { actions: ["highlightNextItem"] }],
          "INPUT.ARROW_UP": [{
            guard: and("autoComplete", "isFirstItemHighlighted"),
            actions: ["clearHighlightedValue"]
          }, { actions: ["highlightPrevItem"] }],
          "INPUT.CHANGE": [{
            guard: "autoComplete",
            target: "suggesting",
            actions: ["setInputValue", "scrollToTop"]
          }, {
            target: "suggesting",
            actions: [
              "clearHighlightedValue",
              "setInputValue",
              "scrollToTop"
            ]
          }],
          "ITEM.POINTER_MOVE": { actions: ["setHighlightedValue"] },
          "ITEM.POINTER_LEAVE": { actions: ["clearHighlightedValue"] },
          "LAYER.ESCAPE": [
            {
              guard: and("isOpenControlled", "autoComplete"),
              actions: ["syncInputValue", "invokeOnClose"]
            },
            {
              guard: "autoComplete",
              target: "closed.focused",
              actions: ["syncInputValue", "invokeOnClose"]
            },
            {
              guard: "isOpenControlled",
              actions: ["invokeOnClose"]
            },
            {
              target: "closed.focused",
              actions: ["invokeOnClose", "setFinalFocus"]
            }
          ]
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
            "INPUT.CHANGE": { actions: ["setInputValue", "scrollToTop"] },
            "LAYER.ESCAPE": [{
              guard: "isOpenControlled",
              actions: ["invokeOnClose"]
            }, {
              target: "closed.focused",
              actions: ["invokeOnClose"]
            }],
            "ITEM.POINTER_MOVE": {
              target: "interacting",
              actions: ["setHighlightedValue"]
            },
            "ITEM.POINTER_LEAVE": { actions: ["clearHighlightedValue"] }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      isInputValueEmpty: ({ computed }) => computed("isInputValueEmpty"),
      autoComplete: ({ computed, prop }) => computed("autoComplete") && !prop("multiple"),
      autoHighlight: ({ computed }) => computed("autoHighlight"),
      isFirstItemHighlighted: ({ prop, context }) => prop("collection").firstValue === context.get("highlightedValue"),
      isLastItemHighlighted: ({ prop, context }) => prop("collection").lastValue === context.get("highlightedValue"),
      isCustomValue: ({ computed }) => computed("isCustomValue"),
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
      isHighlightedItemRemoved: ({ prop, context }) => !prop("collection").has(context.get("highlightedValue")),
      hasCollectionItems: ({ prop }) => prop("collection").size > 0
    },
    effects: {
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
            getClearTriggerEl(scope)
          ],
          onFocusOutside: prop("onFocusOutside"),
          onPointerDownOutside: prop("onPointerDownOutside"),
          onInteractOutside: prop("onInteractOutside"),
          onEscapeKeyDown(event) {
            event.preventDefault();
            event.stopPropagation();
            send({
              type: "LAYER.ESCAPE",
              src: "escape-key"
            });
          },
          onDismiss() {
            send({
              type: "LAYER.INTERACT_OUTSIDE",
              src: "interact-outside",
              restoreFocus: false
            });
          }
        });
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
          if (scrollToIndexFn) {
            scrollToIndexFn({
              index: prop("collection").indexOf(highlightedValue),
              immediate,
              getElement: () => getItemEl(scope, highlightedValue)
            });
            return;
          }
          const itemEl = getItemEl(scope, highlightedValue);
          const raf_cleanup = raf(() => {
            scrollToNearest(itemEl, { rootEl: listEl });
          });
          cleanups.push(raf_cleanup);
        };
        const rafCleanup = raf(() => {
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
      setHighlightedValue({ context, event }) {
        context.set("highlightedValue", event.value ?? null);
      },
      clearHighlightedValue({ context }) {
        context.set("highlightedValue", null);
      },
      selectHighlightedItem(params) {
        const { context, event, prop } = params;
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        if (!highlightedValue || !collection2.has(highlightedValue)) return;
        const nextValue = prop("multiple") ? addOrRemove(context.get("value"), highlightedValue) : [highlightedValue];
        prop("onSelect")?.({
          value: nextValue,
          itemValue: highlightedValue,
          modifiers: getModifierKeys(event.modifiers)
        });
        context.set("value", nextValue);
        const inputValue = match(prop("selectionBehavior"), {
          preserve: context.get("inputValue"),
          replace: collection2.stringifyMany(nextValue),
          clear: ""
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
          if (scrollToIndexFn) {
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
        flush(() => {
          const nextValue = prop("multiple") ? addOrRemove(context.get("value"), event.value) : [event.value];
          prop("onSelect")?.({
            value: nextValue,
            itemValue: event.value,
            modifiers: getModifierKeys(event.modifiers)
          });
          context.set("value", nextValue);
          const inputValue = match(prop("selectionBehavior"), {
            preserve: context.get("inputValue"),
            replace: prop("collection").stringifyMany(nextValue),
            clear: ""
          });
          context.set("inputValue", inputValue);
        });
      },
      clearItem(params) {
        const { context, event, flush, prop } = params;
        if (event.value == null) return;
        flush(() => {
          const nextValue = remove(context.get("value"), event.value);
          context.set("value", nextValue);
          const inputValue = match(prop("selectionBehavior"), {
            preserve: context.get("inputValue"),
            replace: prop("collection").stringifyMany(nextValue),
            clear: ""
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
      cancelFrames({ refs }) {
        refs.get("initialFocusFrame").cancel();
        refs.get("autofillFrame").cancel();
      },
      cancelHighlightFrame({ refs }) {
        refs.get("highlightFrame").cancel();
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
        context.set("inputValue", event.value);
      },
      clearInputValue({ context }) {
        context.set("inputValue", "");
      },
      revertInputValue({ context, prop, computed }) {
        const selectionBehavior = prop("selectionBehavior");
        const inputValue = match(selectionBehavior, {
          replace: computed("hasSelectedItems") ? computed("valueAsString") : "",
          preserve: context.get("inputValue"),
          clear: ""
        });
        context.set("inputValue", inputValue);
      },
      setValue(params) {
        const { context, flush, event, prop } = params;
        flush(() => {
          context.set("value", event.value);
          const inputValue = match(prop("selectionBehavior"), {
            preserve: context.get("inputValue"),
            replace: prop("collection").stringifyMany(event.value),
            clear: ""
          });
          context.set("inputValue", inputValue);
        });
      },
      clearSelectedItems(params) {
        const { context, flush, prop } = params;
        flush(() => {
          context.set("value", []);
          const inputValue = match(prop("selectionBehavior"), {
            preserve: context.get("inputValue"),
            replace: prop("collection").stringifyMany([]),
            clear: ""
          });
          context.set("inputValue", inputValue);
        });
      },
      scrollToTop({ prop, scope }) {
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
          if (!listEl) return;
          listEl.scrollTop = 0;
        }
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
      highlightFirstItem({ context, prop, scope, refs }) {
        const fn = () => {
          const value = prop("collection").firstValue;
          if (value) context.set("highlightedValue", value);
        };
        if (getContentEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      autoHighlightFirstItem({ context, prop, scope, refs }) {
        refs.set("autoHighlightPending", true);
        const fn = () => {
          if (!refs.get("autoHighlightPending")) return;
          refs.set("autoHighlightPending", false);
          const value = prop("collection").firstValue;
          if (value) context.set("highlightedValue", value);
        };
        if (getContentEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      cancelAutoHighlight({ refs }) {
        refs.set("autoHighlightPending", false);
      },
      highlightFirstItemIfNeeded({ computed, action }) {
        if (!computed("autoHighlight")) return;
        action(["highlightFirstItem"]);
      },
      highlightLastItem({ context, prop, scope, refs }) {
        const fn = () => {
          const value = prop("collection").lastValue;
          if (value) context.set("highlightedValue", value);
        };
        if (getContentEl(scope)) queueMicrotask(fn);
        else refs.get("highlightFrame").request(fn);
      },
      highlightNextItem({ context, prop }) {
        let value = null;
        const highlightedValue = context.get("highlightedValue");
        const collection2 = prop("collection");
        if (highlightedValue) {
          value = collection2.getNextValue(highlightedValue);
          if (!value && prop("loopFocus")) value = collection2.firstValue;
        } else value = collection2.firstValue;
        if (value) context.set("highlightedValue", value);
      },
      highlightPrevItem({ context, prop }) {
        let value = null;
        const highlightedValue = context.get("highlightedValue");
        const collection2 = prop("collection");
        if (highlightedValue) {
          value = collection2.getPreviousValue(highlightedValue);
          if (!value && prop("loopFocus")) value = collection2.lastValue;
        } else value = collection2.lastValue;
        if (value) context.set("highlightedValue", value);
      },
      highlightFirstSelectedItem({ context, prop, refs }) {
        refs.get("highlightFrame").request(() => {
          const [value] = prop("collection").sort(context.get("value"));
          if (value) context.set("highlightedValue", value);
        });
      },
      highlightFirstOrSelectedItem({ context, prop, computed, refs }) {
        refs.get("highlightFrame").request(() => {
          let value = null;
          if (computed("hasSelectedItems")) value = prop("collection").sort(context.get("value"))[0];
          else value = prop("collection").firstValue;
          if (value) context.set("highlightedValue", value);
        });
      },
      highlightLastOrSelectedItem({ context, prop, computed, refs }) {
        refs.get("highlightFrame").request(() => {
          const collection2 = prop("collection");
          let value = null;
          if (computed("hasSelectedItems")) value = collection2.sort(context.get("value"))[0];
          else value = collection2.lastValue;
          if (value) context.set("highlightedValue", value);
        });
      },
      autofillInputValue({ context, computed, prop, event, scope, refs }) {
        const inputEl = getInputEl(scope);
        const collection2 = prop("collection");
        if (!computed("autoComplete") || !inputEl || !event.keypress) return;
        const valueText = collection2.stringify(context.get("highlightedValue"));
        refs.get("autofillFrame").request(() => {
          inputEl.value = valueText || context.get("inputValue");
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
            preserve: context.get("inputValue"),
            replace: collection2.stringifyMany(value),
            clear: ""
          });
          context.set("inputValue", inputValue);
        });
      },
      syncHighlightedItem({ context, prop }) {
        const item = prop("collection").find(context.get("highlightedValue"));
        context.set("highlightedItem", item);
      },
      announceHighlightedItem({ context, prop, refs }) {
        if (!isApple()) return;
        const value = context.get("highlightedValue");
        const optionText = value ? prop("collection").stringifyItem(prop("collection").find(value)) : null;
        if (!optionText) {
          refs.get("liveRegion")?.clear();
          return;
        }
        const isSelected = value ? context.get("value").includes(value) : false;
        refs.get("liveRegion")?.announce(isSelected ? `${optionText}, selected` : optionText);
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
function getOpenChangeReason(event) {
  return (event.previousEvent || event).src;
}
function getResultsMessage(prop) {
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  if (prop("loading")) return translations.loading;
  const count = prop("collection").size;
  return count === 0 ? translations.noResults : translations.resultsCount(count);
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
      listEl.querySelectorAll(
        `[data-combobox-${part}]:not([data-template])`
      )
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
      ul.querySelectorAll(
        "[data-combobox-item]:not([data-template])"
      )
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
    listEl.querySelectorAll(
      "[data-combobox-item]:not([data-template])"
    ).forEach((itemEl) => {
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
  const hidden = el.querySelector(partSelector(corexPart("combobox", "hidden-input")));
  if (!hidden) return;
  syncFormInput(hidden, () => formatComboboxHiddenValue(el, values), onTouched);
}
function reapplyComboboxHiddenInputUsage(el) {
  const hidden = el.querySelector(partSelector(corexPart("combobox", "hidden-input")));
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
  const hidden = el.querySelector(partSelector(corexPart("combobox", "hidden-input")));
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
function buildComboboxProps(el, pushEvent, canPush, liveSocket, getCombobox, markFieldTouched) {
  const redirectOn = getBoolean(el, "redirect");
  const selectionBehavior = getString(el, "selectionBehavior") ?? "replace";
  return {
    id: el.id,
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
