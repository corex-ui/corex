import "./chunks/chunk-EC2CDZ7M.mjs";
import {
  getInitialFocus,
  isValidTabEvent
} from "./chunks/chunk-CGXNHQNC.mjs";
import {
  getPlacement,
  getPlacementDetails,
  getPlacementStyles
} from "./chunks/chunk-YC7JDNXY.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissable,
  isDismissedFromOutside,
  trackDismissableElement
} from "./chunks/chunk-MS556G77.mjs";
import "./chunks/chunk-QW53NIRO.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-AHOFB7YW.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-LOSW7PLQ.mjs";
import {
  applyItems,
  firstSelectedValue,
  initCollectionItems,
  itemValue,
  redirectCollectionItem,
  refreshItemsIfChanged,
  zagListCollectionConfig
} from "./chunks/chunk-M3AV7ZSA.mjs";
import {
  createListCollection,
  createListNavigation,
  createSelectedItemMap,
  createTypeahead,
  deriveSelectionState,
  exceedsMaxSelected,
  getSelectAllCoverage,
  isTypeaheadKey,
  resolveSelectedItems,
  selectAllValues,
  toggleSelectAll
} from "./chunks/chunk-A2K7H5C6.mjs";
import "./chunks/chunk-C6S26R7F.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
  readStringListControlledZagProps,
  readUpdatedServerStringList
} from "./chunks/chunk-PDUCMOD3.mjs";
import {
  scrollIntoView,
  scrollToNearest
} from "./chunks/chunk-HPKGPDNM.mjs";
import "./chunks/chunk-LGQNYI4H.mjs";
import {
  isOverflowElement
} from "./chunks/chunk-IAMLXHUD.mjs";
import {
  getInteractionModality,
  setInteractionModality,
  trackFocusVisible
} from "./chunks/chunk-TQP7BMWF.mjs";
import {
  notifyPhoenixFormChange
} from "./chunks/chunk-Z7OL3SC3.mjs";
import {
  isInternalChangeEvent,
  markAsInternalChangeEvent,
  trackFormControl
} from "./chunks/chunk-GH2BSGY6.mjs";
import {
  getAdjacentTabbable
} from "./chunks/chunk-WRY7JOVA.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  resizeObserverContentBox,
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
  addDomEvent,
  addOrRemove,
  ariaAttr,
  canPushEvent,
  clampValue,
  contains,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  ensure,
  escapeSelectorValue,
  getBoolean,
  getComputedStyle,
  getDir,
  getDocument,
  getEventKey,
  getEventTarget,
  getNativeEvent,
  getScale,
  getString,
  getWindow,
  isApple,
  isComposingEvent,
  isEditableElement,
  isEqual,
  isWebKit,
  mergeWithDefault,
  noop,
  partSelector,
  raf,
  syncInputFormAssociation,
  toPx,
  visuallyHiddenStyle,
  whenNode
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/select.anatomy.mjs
var anatomy = createAnatomy("select").parts("label", "positioner", "trigger", "indicator", "clearTrigger", "input", "empty", "item", "itemText", "itemIndicator", "itemGroup", "itemGroupLabel", "list", "content", "root", "control", "valueText", "scrollArrow");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/select.collection.mjs
var collection = (options) => {
  return createListCollection(options);
};
collection.empty = () => {
  return createListCollection({ items: [] });
};

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/utils/select-all.mjs
var SELECT_ALL_VALUE = "@@select-all";

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/select.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getListId = (ctx) => ctx.ids?.list ?? `${ctx.id}:list`;
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getItemId = (ctx, id) => ctx.ids?.item?.(id) ?? `${ctx.id}:option:${id}`;
var getHiddenSelectId = (ctx) => ctx.ids?.hiddenSelect ?? `${ctx.id}:select`;
var getItemGroupId = (ctx, id) => ctx.ids?.itemGroup?.(id) ?? `${ctx.id}:optgroup:${id}`;
var getItemGroupLabelId = (ctx, id) => ctx.ids?.itemGroupLabel?.(id) ?? `${ctx.id}:optgroup-label:${id}`;
var getHiddenSelectEl = (ctx) => ctx.getById(getHiddenSelectId(ctx));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getListEl = (ctx) => ctx.query(ctx.selector(parts.list));
var getOptionSelector = (ctx) => `${ctx.selector(parts.item)}[data-type="item"]`;
var getScrollEl = (ctx) => {
  const listEl = getListEl(ctx);
  let el = listEl?.querySelector(getOptionSelector(ctx))?.parentElement;
  while (el && el !== listEl) {
    if (isOverflowElement(el)) return el;
    el = el.parentElement;
  }
  return listEl;
};
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getClearTriggerEl = (ctx) => ctx.query(ctx.selector(parts.clearTrigger));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getValueTextEl = (ctx) => ctx.query(ctx.selector(parts.valueText));
var getSelectedItemTextEl = (ctx) => {
  return ctx.query(`${ctx.selector(parts.itemText)}[data-state="checked"]`);
};
var SCROLL_EDGE_TOLERANCE_PX = 1;
var AUTO_SCROLL_INTERVAL_MS = 40;
var SCROLL_ARROW_HEIGHT_PX = 24;
function clampScroll(value, max) {
  return Math.max(0, Math.min(max, value));
}
function getItemBoundaryScrollTop(items, isTop, scrollTop, clientHeight, arrowHeight, maxScrollTop) {
  if (isTop) {
    let firstVisibleIndex = 0;
    const visibleTop = scrollTop + arrowHeight - SCROLL_EDGE_TOLERANCE_PX;
    for (let i = 0; i < items.length; i++) if (items[i].offsetTop >= visibleTop) {
      firstVisibleIndex = i;
      break;
    }
    const targetIndex2 = Math.max(0, firstVisibleIndex - 1);
    const target2 = items[targetIndex2];
    return targetIndex2 < firstVisibleIndex && target2 ? clampScroll(target2.offsetTop - arrowHeight, maxScrollTop) : 0;
  }
  let lastVisibleIndex = items.length - 1;
  const visibleBottom = scrollTop + clientHeight - arrowHeight + SCROLL_EDGE_TOLERANCE_PX;
  for (let i = 0; i < items.length; i++) if (items[i].offsetTop + items[i].offsetHeight > visibleBottom) {
    lastVisibleIndex = Math.max(0, i - 1);
    break;
  }
  const targetIndex = Math.min(items.length - 1, lastVisibleIndex + 1);
  const target = items[targetIndex];
  return targetIndex > lastVisibleIndex && target ? clampScroll(target.offsetTop + target.offsetHeight - clientHeight + arrowHeight, maxScrollTop) : maxScrollTop;
}
function createAutoScroll(options) {
  const { placement, getScroller, getItems, getWin } = options;
  const arrowHeight = options.scrollArrowHeight ?? SCROLL_ARROW_HEIGHT_PX;
  const interval = options.interval ?? AUTO_SCROLL_INTERVAL_MS;
  const isTop = placement === "top";
  let timerId = null;
  const stop = () => {
    if (timerId != null) {
      getWin().clearTimeout(timerId);
      timerId = null;
    }
  };
  const tick = () => {
    const scroller = getScroller();
    if (!scroller) return stop();
    const { scrollTop, scrollHeight, clientHeight } = scroller;
    const maxScrollTop = scrollHeight - clientHeight;
    if (isTop ? scrollTop <= 0 : scrollTop >= maxScrollTop) return stop();
    const items = getItems();
    if (items.length > 0) scroller.scrollTop = getItemBoundaryScrollTop(items, isTop, scrollTop, clientHeight, arrowHeight, maxScrollTop);
    else {
      const fallbackItems = Array.from(scroller.querySelectorAll("[data-select-item]"));
      const avgHeight = fallbackItems.length > 0 ? Math.round(fallbackItems.reduce((sum, el) => sum + el.offsetHeight, 0) / fallbackItems.length) : 32;
      scroller.scrollTop = isTop ? Math.max(0, scrollTop - avgHeight) : Math.min(maxScrollTop, scrollTop + avgHeight);
    }
    options.onStep?.();
    timerId = getWin().setTimeout(tick, interval);
  };
  const start = () => {
    if (timerId != null) return;
    tick();
  };
  return {
    start,
    stop
  };
}
function computeScrollArrowVisibility(scroller) {
  if (!scroller) return "none";
  const { scrollTop, scrollHeight, clientHeight } = scroller;
  const maxScrollTop = scrollHeight - clientHeight;
  if (maxScrollTop <= SCROLL_EDGE_TOLERANCE_PX) return "none";
  const style = getComputedStyle(scroller);
  const topTolerance = Math.max(SCROLL_EDGE_TOLERANCE_PX, parseFloat(style.paddingTop) || 0);
  const bottomTolerance = Math.max(SCROLL_EDGE_TOLERANCE_PX, parseFloat(style.paddingBottom) || 0);
  const top = scrollTop > topTolerance;
  const bottom = scrollTop < maxScrollTop - bottomTolerance;
  if (top && bottom) return "both";
  if (top) return "top";
  if (bottom) return "bottom";
  return "none";
}
var getItemEls = (ctx) => {
  return Array.from(ctx.queryAll(getOptionSelector(ctx)));
};
var getEnabledItemElFromTarget = (ctx, target) => {
  const el = target?.closest?.(ctx.selector(parts.item));
  if (!el || el.hasAttribute("data-disabled") || !contains(getContentEl(ctx), el)) return null;
  return el;
};
var getSelectAllEl = (ctx) => ctx.query(`${ctx.selector(parts.item)}[data-type="select-all"]`);
var getItemEl = (ctx, id) => {
  if (id == null) return null;
  if (id === "@@select-all") return getSelectAllEl(ctx);
  return ctx.query(`${ctx.selector(parts.item)}[data-value="${escapeSelectorValue(id)}"]`);
};
var isShown = (el) => !!el && !el.hidden;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getLabelEl = (ctx) => ctx.getById(getLabelId(ctx));

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/select.connect.mjs
var TOOLBAR_KEYS = {
  horizontal: /* @__PURE__ */ new Set([
    "ArrowLeft",
    "ArrowRight",
    "Home",
    "End"
  ]),
  vertical: /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End"
  ])
};
var defaultTranslations = {
  clearTriggerLabel: "Clear value",
  itemAnnouncement: ({ label, selected }) => selected ? `${label}, selected` : label
};
function connect(service, normalize) {
  const { context, prop, scope, state, computed, send, refs } = service;
  const rendered = context.get("rendered");
  const field = prop("field");
  const labelId = field?.labelId ?? (rendered.label ? getLabelId(scope) : void 0);
  const layer = context.get("layer");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const disabled = prop("disabled") || context.get("fieldsetDisabled");
  const invalid = !!prop("invalid");
  const required = !!prop("required");
  const readOnly = !!prop("readOnly");
  const isMaxSelected = computed("isMaxSelected");
  const collection2 = prop("collection");
  const popupType = prop("popupType");
  const isDialogPopup = popupType === "dialog";
  const open = state.hasTag("open");
  const focused = state.matches("focused");
  const scrollArrowVisibility = context.get("scrollArrowVisibility");
  const scrollTopArrowVisible = scrollArrowVisibility === "top" || scrollArrowVisibility === "both";
  const scrollBottomArrowVisible = scrollArrowVisibility === "bottom" || scrollArrowVisibility === "both";
  const scrollArrowsEnabled = refs.get("openMethod") !== "touch";
  const highlightedValue = context.get("highlightedValue");
  const highlightedItem = context.get("highlightedItem");
  const selectedItems = computed("selectedItems");
  const currentPlacement = context.get("currentPlacement");
  const aligned = context.get("aligned");
  const alignStyles = context.get("alignStyles");
  const { side: currentPlacementSide, align: currentPlacementAlign } = getPlacementDetails(currentPlacement);
  const isTypingAhead = computed("isTypingAhead");
  const interactive = computed("isInteractive");
  const ariaActiveDescendant = highlightedValue ? getItemId(scope, highlightedValue) : void 0;
  const inputFocused = context.get("inputFocused");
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
      disabled: !!disabled || enabled.length === 0 || overMax
    };
    return selectAllState;
  }
  function getRootState() {
    return {
      open,
      disabled: !!disabled,
      invalid,
      readOnly,
      required,
      focused
    };
  }
  function getTriggerState() {
    return {
      ...getRootState(),
      placeholderShown: !computed("hasSelectedItems")
    };
  }
  function getContentState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign
    };
  }
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  return {
    open,
    focused,
    scrollArrowVisibility: scrollArrowsEnabled ? scrollArrowVisibility : "none",
    empty: context.get("value").length === 0,
    highlightedItem,
    highlightedValue,
    selectedItems,
    hasSelectedItems: computed("hasSelectedItems"),
    value: context.get("value"),
    valueAsString: computed("valueAsString"),
    collection: collection2,
    multiple: !!prop("multiple"),
    isMaxSelected,
    disabled: !!disabled,
    reposition(options = {}) {
      send({
        type: "POSITIONING.SET",
        options
      });
    },
    focus() {
      getTriggerEl(scope)?.focus({ preventScroll: true });
    },
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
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
    selectAll() {
      const value = context.get("value");
      const next = selectAllValues(collection2, value);
      if (exceedsMaxSelected(value, next, prop("maxSelected"))) return;
      send({
        type: "VALUE.SET",
        value: next,
        src: "script"
      });
    },
    setHighlightedValue(value) {
      send({
        type: "HIGHLIGHTED_VALUE.SET",
        value
      });
    },
    clearValue(value) {
      if (value) send({
        type: "ITEM.CLEAR",
        value,
        src: "script"
      });
      else send({
        type: "VALUE.CLEAR",
        src: "script"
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
        dir: prop("dir"),
        id: getLabelId(scope),
        ...parts.label.attrs(scope.id),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-required": dataAttr(rootState.required),
        htmlFor: getHiddenSelectId(scope),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (rootState.disabled) return;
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
    getValueTextProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-focus": dataAttr(rootState.focused)
      });
    },
    getTriggerState,
    getTriggerProps() {
      const triggerState = getTriggerState();
      return normalize.button({
        id: getTriggerId(scope),
        disabled: triggerState.disabled,
        dir: prop("dir"),
        type: "button",
        role: "combobox",
        "aria-controls": `${getListId(scope)} ${getContentId(scope)}`,
        "aria-expanded": triggerState.open,
        "aria-haspopup": popupType,
        "data-state": triggerState.open ? "open" : "closed",
        "aria-invalid": triggerState.invalid,
        "aria-required": triggerState.required,
        "aria-labelledby": labelId,
        "aria-describedby": field?.ariaDescribedby,
        ...parts.trigger.attrs(scope.id),
        "data-disabled": dataAttr(triggerState.disabled),
        "data-invalid": dataAttr(triggerState.invalid),
        "data-readonly": dataAttr(triggerState.readOnly),
        "data-placement": currentPlacement,
        "data-align-with-trigger": dataAttr(aligned),
        "data-side": currentPlacementSide,
        "data-align": currentPlacementAlign,
        "data-placeholder-shown": dataAttr(triggerState.placeholderShown),
        onPointerDown(event) {
          refs.set("triggerPointerType", event.pointerType);
          if (!interactive || event.defaultPrevented) return;
          if (event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey) return;
          refs.set("openMethod", "mouse");
          send({
            type: "TRIGGER.POINTER_DOWN",
            point: {
              x: event.clientX,
              y: event.clientY
            },
            time: getNativeEvent(event).timeStamp,
            src: "trigger-click"
          });
        },
        onClick(event) {
          const pressed = refs.get("triggerPointerType") === "mouse";
          refs.set("triggerPointerType", null);
          if (pressed) return;
          if (!interactive) return;
          if (event.defaultPrevented) return;
          const pointerType = getNativeEvent(event)?.pointerType;
          refs.set("openMethod", pointerType === "mouse" ? "mouse" : pointerType ? "touch" : "keyboard");
          send({
            type: "TRIGGER.CLICK",
            src: "trigger-click"
          });
        },
        onFocus() {
          send({ type: "TRIGGER.FOCUS" });
        },
        onBlur() {
          send({ type: "TRIGGER.BLUR" });
        },
        onKeyDown(event) {
          refs.set("triggerPointerType", null);
          if (event.defaultPrevented) return;
          if (!interactive) return;
          const toolbar = !open && !event.altKey ? event.currentTarget.closest("[role=toolbar]") : null;
          if (toolbar) {
            const orientation = toolbar.getAttribute("aria-orientation") === "vertical" ? "vertical" : "horizontal";
            if (TOOLBAR_KEYS[orientation].has(event.key)) return;
          }
          refs.set("openMethod", "keyboard");
          const triggerEnterSrc = open ? getItemClickSrc(highlightedValue) : "trigger-click";
          const exec = {
            ArrowUp() {
              send({
                type: "TRIGGER.ARROW_UP",
                src: "arrow-key"
              });
            },
            ArrowDown(event2) {
              send({
                type: event2.altKey ? "OPEN" : "TRIGGER.ARROW_DOWN",
                src: "arrow-key"
              });
            },
            ArrowLeft() {
              send({
                type: "TRIGGER.ARROW_LEFT",
                src: "keyboard"
              });
            },
            ArrowRight() {
              send({
                type: "TRIGGER.ARROW_RIGHT",
                src: "keyboard"
              });
            },
            Home() {
              send({
                type: "TRIGGER.HOME",
                src: "keyboard"
              });
            },
            End() {
              send({
                type: "TRIGGER.END",
                src: "keyboard"
              });
            },
            Enter() {
              send({
                type: "TRIGGER.ENTER",
                src: triggerEnterSrc
              });
            },
            Space(event2) {
              if (isTypingAhead) send({
                type: "TRIGGER.TYPEAHEAD",
                key: event2.key,
                src: "typeahead"
              });
              else send({
                type: "TRIGGER.ENTER",
                src: triggerEnterSrc
              });
            }
          }[getEventKey(event, {
            dir: prop("dir"),
            orientation: "vertical"
          })];
          if (exec) {
            exec(event);
            event.preventDefault();
            return;
          }
          if (isTypeaheadKey(event)) {
            send({
              type: "TRIGGER.TYPEAHEAD",
              key: event.key,
              src: "typeahead"
            });
            event.preventDefault();
          }
        }
      });
    },
    getIndicatorProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        "aria-hidden": true,
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-readonly": dataAttr(rootState.readOnly)
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        id: getItemId(scope, itemState.value),
        role: "option",
        ...parts.item.attrs(scope.id),
        "data-type": "item",
        dir: prop("dir"),
        "data-value": itemState.value,
        "aria-selected": itemState.selected,
        "data-state": itemState.selected ? "checked" : "unchecked",
        "data-highlighted": dataAttr(itemState.highlighted),
        "data-disabled": dataAttr(itemState.disabled),
        "aria-disabled": ariaAttr(itemState.disabled),
        onPointerMove(event) {
          if (itemState.disabled || event.pointerType !== "mouse") return;
          if (getInteractionModality() !== "pointer") return;
          if (itemState.value === highlightedValue) return;
          send({
            type: "ITEM.POINTER_MOVE",
            value: itemState.value
          });
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (itemState.disabled) return;
          send({
            type: "ITEM.CLICK",
            src: "item-select",
            value: itemState.value
          });
        },
        onPointerLeave(event) {
          if (itemState.disabled) return;
          if (props.persistFocus) return;
          if (event.pointerType !== "mouse") return;
          if (getInteractionModality() !== "pointer") return;
          send({ type: "ITEM.POINTER_LEAVE" });
        }
      });
    },
    getSelectAllState,
    getSelectAllProps() {
      const selectAllState2 = getSelectAllState();
      const checkedState = selectAllState2.checked ? "checked" : selectAllState2.indeterminate ? "indeterminate" : "unchecked";
      return normalize.element({
        ...parts.item.attrs(scope.id),
        "data-type": "select-all",
        id: getItemId(scope, SELECT_ALL_VALUE),
        role: "option",
        dir: prop("dir"),
        hidden: !prop("multiple"),
        "data-value": SELECT_ALL_VALUE,
        "aria-selected": selectAllState2.checked,
        "aria-checked": selectAllState2.indeterminate ? "mixed" : selectAllState2.checked,
        "data-state": checkedState,
        "data-highlighted": dataAttr(selectAllState2.highlighted),
        "data-disabled": dataAttr(selectAllState2.disabled),
        "aria-disabled": ariaAttr(selectAllState2.disabled),
        onPointerMove(event) {
          if (selectAllState2.disabled || event.pointerType !== "mouse") return;
          if (getInteractionModality() !== "pointer") return;
          if (selectAllState2.highlighted) return;
          send({
            type: "ITEM.POINTER_MOVE",
            value: SELECT_ALL_VALUE
          });
        },
        onClick(event) {
          if (event.defaultPrevented || selectAllState2.disabled) return;
          send({
            type: "ITEM.CLICK",
            src: "select-all",
            value: SELECT_ALL_VALUE
          });
        },
        onPointerLeave(event) {
          if (selectAllState2.disabled || event.pointerType !== "mouse") return;
          if (getInteractionModality() !== "pointer") return;
          send({ type: "ITEM.POINTER_LEAVE" });
        }
      });
    },
    getItemTextProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemText.attrs(scope.id),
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
        "data-state": itemState.selected ? "checked" : "unchecked",
        hidden: !itemState.selected
      });
    },
    getItemGroupLabelProps(props) {
      const { htmlFor } = props;
      return normalize.element({
        ...parts.itemGroupLabel.attrs(scope.id),
        id: getItemGroupLabelId(scope, htmlFor),
        dir: prop("dir"),
        role: "presentation"
      });
    },
    getItemGroupProps(props) {
      const { id } = props;
      return normalize.element({
        ...parts.itemGroup.attrs(scope.id),
        "data-disabled": dataAttr(disabled),
        id: getItemGroupId(scope, id),
        "aria-labelledby": getItemGroupLabelId(scope, id),
        role: "group",
        dir: prop("dir")
      });
    },
    getClearTriggerProps() {
      const rootState = getRootState();
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        type: "button",
        "aria-label": translations.clearTriggerLabel,
        "data-invalid": dataAttr(rootState.invalid),
        disabled: rootState.disabled,
        hidden: !computed("hasSelectedItems"),
        dir: prop("dir"),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "CLEAR.CLICK",
            src: "clear-trigger"
          });
        }
      });
    },
    getScrollArrowProps(props) {
      const { placement } = props;
      const enabled = (placement === "top" ? scrollTopArrowVisible : scrollBottomArrowVisible) && scrollArrowsEnabled;
      return normalize.element({
        ...parts.scrollArrow.attrs(scope.id),
        dir: prop("dir"),
        "data-placement": placement,
        "data-state": enabled ? "visible" : "hidden",
        "aria-hidden": true,
        hidden: !enabled,
        onMouseMove(event) {
          if (!enabled) return;
          if (event.movementX === 0 && event.movementY === 0) return;
          send({
            type: "SCROLL_ARROW.POINTER_MOVE",
            placement
          });
        },
        onMouseLeave() {
          send({
            type: "SCROLL_ARROW.POINTER_LEAVE",
            placement
          });
        }
      });
    },
    getHiddenSelectProps() {
      const value = context.get("value");
      const defaultValue = prop("multiple") ? value : value?.[0];
      const handleChange = (e) => {
        const evt = getNativeEvent(e);
        if (isInternalChangeEvent(evt)) return;
        send({
          type: "VALUE.SET",
          value: getSelectedValues(e.currentTarget),
          src: "autofill"
        });
      };
      const rootState = getRootState();
      return normalize.select({
        name: prop("name"),
        form: prop("form"),
        disabled: rootState.disabled,
        multiple: prop("multiple"),
        required: rootState.required,
        "aria-hidden": true,
        id: getHiddenSelectId(scope),
        defaultValue,
        style: visuallyHiddenStyle,
        tabIndex: -1,
        autoComplete: prop("autoComplete"),
        onChange: handleChange,
        onInput: handleChange,
        onClick(event) {
          event.preventDefault();
        },
        onFocus() {
          getTriggerEl(scope)?.focus({ preventScroll: true });
        },
        "aria-labelledby": labelId
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...popperStyles.floating,
          transform: aligned ? "none" : popperStyles.floating.transform,
          ...alignStyles ?? {},
          ...getDismissableLayerStyle(layer)
        }
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        hidden: !contentState.open,
        dir: prop("dir"),
        id: getContentId(scope),
        role: isDialogPopup ? "dialog" : "presentation",
        ...parts.content.attrs(scope.id),
        "data-state": contentState.open ? "open" : "closed",
        "data-placement": contentState.placement,
        "data-align-with-trigger": dataAttr(aligned),
        "data-side": contentState.side,
        "data-align": contentState.align,
        "aria-labelledby": isDialogPopup ? labelId : void 0,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true }),
        onKeyDown(event) {
          if (!interactive) return;
          if (event.defaultPrevented) return;
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          if (event.key === "Tab") {
            if (isValidTabEvent(event)) return;
            event.preventDefault();
            send({
              type: "CONTENT.TAB",
              shiftKey: event.shiftKey,
              restoreFocus: false,
              src: "tab-key"
            });
            return;
          }
          const target = getEventTarget(event);
          const exec = {
            ArrowUp(event2) {
              event2.preventDefault();
              send({ type: "CONTENT.ARROW_UP" });
            },
            ArrowDown(event2) {
              event2.preventDefault();
              send({ type: "CONTENT.ARROW_DOWN" });
            },
            Home(event2) {
              if (isEditableElement(target)) return;
              event2.preventDefault();
              send({ type: "CONTENT.HOME" });
            },
            End(event2) {
              if (isEditableElement(target)) return;
              event2.preventDefault();
              send({ type: "CONTENT.END" });
            },
            PageDown(event2) {
              event2.preventDefault();
              send({ type: "CONTENT.PAGE_DOWN" });
            },
            PageUp(event2) {
              event2.preventDefault();
              send({ type: "CONTENT.PAGE_UP" });
            },
            Enter(event2) {
              event2.preventDefault();
              send({
                type: "ITEM.CLICK",
                src: getItemClickSrc(highlightedValue)
              });
            },
            Space(event2) {
              if (isEditableElement(target)) return;
              event2.preventDefault();
              if (isTypingAhead) send({
                type: "CONTENT.TYPEAHEAD",
                key: event2.key
              });
              else send({
                type: "ITEM.CLICK",
                src: getItemClickSrc(highlightedValue)
              });
            }
          }[getEventKey(event)];
          if (exec) {
            exec(event);
            return;
          }
          if (isEditableElement(target)) return;
          if (isTypeaheadKey(event)) {
            send({
              type: "CONTENT.TYPEAHEAD",
              key: event.key
            });
            event.preventDefault();
          }
        }
      });
    },
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        id: getInputId(scope),
        type: "text",
        role: "searchbox",
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        dir: prop("dir"),
        disabled,
        "aria-autocomplete": "list",
        "aria-controls": getListId(scope),
        "aria-activedescendant": ariaActiveDescendant,
        onFocus() {
          send({ type: "INPUT.FOCUS" });
        },
        onKeyDown(event) {
          if (event.defaultPrevented || isComposingEvent(event)) return;
          const hasValue = event.currentTarget.value !== "";
          const modified = event.shiftKey || event.ctrlKey || event.altKey || event.metaKey;
          if ((0, {
            Home() {
              if (modified || hasValue) return false;
              send({ type: "CONTENT.HOME" });
              return true;
            },
            End() {
              if (modified || hasValue) return false;
              send({ type: "CONTENT.END" });
              return true;
            },
            Tab() {
              if (!event.shiftKey) return false;
              send({
                type: "CLOSE",
                src: "tab-key"
              });
              return true;
            }
          }[getEventKey(event, { dir: prop("dir") })])?.()) {
            event.preventDefault();
            event.stopPropagation();
          }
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
      return normalize.element({
        ...parts.list.attrs(scope.id),
        id: getListId(scope),
        role: "listbox",
        tabIndex: inputFocused ? -1 : 0,
        dir: prop("dir"),
        "aria-labelledby": labelId,
        "aria-activedescendant": inputFocused ? void 0 : ariaActiveDescendant,
        "aria-multiselectable": prop("multiple") ? true : void 0,
        "data-activedescendant": ariaActiveDescendant
      });
    }
  };
}
var getSelectedValues = (el) => {
  return el.multiple ? Array.from(el.selectedOptions, (o) => o.value) : el.value ? [el.value] : [];
};
function getItemClickSrc(highlightedValue) {
  return highlightedValue === "@@select-all" ? "select-all" : "item-select";
}

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/align-with-trigger.mjs
var SCROLL_EDGE_TOLERANCE_PX2 = 1;
var SCROLL_GROWTH_TOLERANCE_PX = 1;
var TRANSFORM_ORIGIN_VAR = "--transform-origin";
var POSITIONER_STYLE_KEYS = [
  "position",
  "left",
  "top",
  "bottom",
  "height",
  "maxHeight",
  "marginTop",
  "marginBottom"
];
var CONTENT_STYLE_KEYS = ["height", "maxHeight"];
var EMPTY_RESULT = {
  cleanup: noop,
  transformOrigin: "50% 50%",
  styles: {}
};
function captureStyles(el, keys) {
  const prev = {};
  for (const key of keys) prev[key] = el.style[key];
  return () => {
    for (const key of keys) el.style[key] = prev[key];
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function getScaledRect(el, scale) {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.x / scale.x,
    y: rect.y / scale.y,
    width: rect.width / scale.x,
    height: rect.height / scale.y,
    top: rect.top / scale.y,
    left: rect.left / scale.x,
    right: rect.right / scale.x,
    bottom: rect.bottom / scale.y
  };
}
function getOffsetInScroller(el, scroller, scale) {
  return getScaledRect(el, scale).top - getScaledRect(scroller, scale).top + scroller.scrollTop;
}
function alignItemWithTrigger(options) {
  const { triggerEl, positionerEl, contentEl, scrollerEl: providedScrollerEl, valueTextEl, selectedItemTextEl, padding, minHeight = 100, triggerCollisionThreshold = 20, dir = "ltr", onFallback } = options;
  if (!triggerEl || !positionerEl || !contentEl || !triggerEl.isConnected || !positionerEl.isConnected) {
    onFallback?.("missing-element");
    return EMPTY_RESULT;
  }
  const scroller = providedScrollerEl ?? contentEl;
  const doc = getDocument(triggerEl);
  const win = getWindow(triggerEl);
  const restoreContent = captureStyles(contentEl, CONTENT_STYLE_KEYS);
  contentEl.style.maxHeight = "none";
  if ((win.visualViewport?.scale ?? 1) !== 1 && isWebKit()) {
    restoreContent();
    onFallback?.("pinch-zoom");
    return EMPTY_RESULT;
  }
  const scale = getScale(triggerEl);
  const triggerRect = getScaledRect(triggerEl, scale);
  const positionerRect = getScaledRect(positionerEl, scale);
  const scrollerRect = scroller === positionerEl ? positionerRect : getScaledRect(scroller, scale);
  const contentOffsetTop = scrollerRect.top - positionerRect.top;
  const scrollHeight = scroller.scrollHeight;
  const marginTop = padding?.top ?? 10;
  const marginBottom = padding?.bottom ?? 10;
  const paddingLeft = padding?.left ?? 5;
  const paddingRight = padding?.right ?? 5;
  const viewportHeight = doc.documentElement.clientHeight - marginTop - marginBottom;
  const viewportWidth = doc.documentElement.clientWidth;
  const availableSpaceBeneathTrigger = viewportHeight - triggerRect.bottom + triggerRect.height;
  let valueRect;
  let selectedTextRect;
  let selectedOffset = 0;
  if (valueTextEl && selectedItemTextEl && valueTextEl.isConnected && selectedItemTextEl.isConnected) {
    valueRect = getScaledRect(valueTextEl, scale);
    selectedTextRect = getScaledRect(selectedItemTextEl, scale);
    selectedOffset = getOffsetInScroller(selectedItemTextEl, scroller, scale);
  }
  let alignedLeft = dir === "rtl" ? triggerRect.right - positionerRect.width : triggerRect.left;
  let verticalOffset = 0;
  if (valueRect && selectedTextRect) {
    alignedLeft = positionerRect.left + (dir === "rtl" ? valueRect.right - selectedTextRect.right : valueRect.left - selectedTextRect.left);
    const valueCenterFromTriggerTop = valueRect.top - triggerRect.top + valueRect.height / 2;
    verticalOffset = contentOffsetTop + selectedOffset + selectedTextRect.height / 2 - valueCenterFromTriggerTop;
  }
  const idealHeight = availableSpaceBeneathTrigger + verticalOffset + marginBottom;
  let height = Math.min(viewportHeight, idealHeight);
  const maxHeight = viewportHeight - marginTop - marginBottom;
  const scrollTopTarget = idealHeight - height;
  const maxRight = viewportWidth - paddingRight;
  if (triggerRect.top < triggerCollisionThreshold || triggerRect.bottom > viewportHeight - triggerCollisionThreshold) {
    restoreContent();
    onFallback?.("viewport-edge");
    return EMPTY_RESULT;
  }
  const clampedLeft = clampValue(alignedLeft, paddingLeft, maxRight - positionerRect.width);
  let transformOrigin = "50% 50%";
  if (selectedTextRect) {
    const textCenterY = selectedTextRect.top + selectedTextRect.height / 2;
    const originY = positionerRect.height > 0 ? (textCenterY - positionerRect.top) / positionerRect.height * 100 : 50;
    transformOrigin = `50% ${clampValue(originY, 0, 100)}%`;
  }
  const restorePositioner = captureStyles(positionerEl, POSITIONER_STYLE_KEYS);
  positionerEl.style.setProperty("--reference-width", toPx(triggerRect.width));
  positionerEl.style.position = "fixed";
  positionerEl.style.left = toPx(clampedLeft);
  positionerEl.style.height = toPx(height);
  positionerEl.style.maxHeight = "none";
  positionerEl.style.marginTop = toPx(marginTop);
  positionerEl.style.marginBottom = toPx(marginBottom);
  contentEl.style.height = "100%";
  const actualMaxScrollTop = Math.max(0, scrollHeight - scroller.clientHeight);
  const isTopPositioned = scrollTopTarget >= actualMaxScrollTop - SCROLL_EDGE_TOLERANCE_PX2;
  if (isTopPositioned) height = Math.min(viewportHeight, positionerRect.height) - (scrollTopTarget - actualMaxScrollTop);
  if (Math.ceil(height) + SCROLL_EDGE_TOLERANCE_PX2 < Math.min(scrollHeight, minHeight)) {
    restoreContent();
    restorePositioner();
    onFallback?.("min-height");
    return EMPTY_RESULT;
  }
  if (isTopPositioned) {
    const topOffset = Math.max(0, viewportHeight - idealHeight);
    positionerEl.style.top = positionerRect.height >= maxHeight ? "0px" : toPx(topOffset);
    positionerEl.style.bottom = "auto";
    const adjustedHeight = Math.max(0, height - contentOffsetTop);
    positionerEl.style.height = toPx(adjustedHeight);
    scroller.scrollTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  } else {
    positionerEl.style.top = "auto";
    const naturalHeight = positionerRect.height - scrollerRect.height + scrollHeight;
    if (naturalHeight < height) {
      positionerEl.style.bottom = toPx(height - naturalHeight);
      positionerEl.style.height = toPx(naturalHeight);
    } else positionerEl.style.bottom = "0px";
    scroller.scrollTop = scrollTopTarget;
    if (selectedTextRect && selectedItemTextEl?.isConnected) {
      const drift = getOffsetInScroller(selectedItemTextEl, scroller, scale) - selectedOffset;
      if (Math.abs(drift) >= 1) scroller.scrollTop += drift;
    }
  }
  const styles = {};
  const resolved = [
    ["--reference-width", toPx(triggerRect.width)],
    ["position", positionerEl.style.position],
    ["left", positionerEl.style.left],
    ["top", positionerEl.style.top],
    ["bottom", positionerEl.style.bottom],
    ["height", positionerEl.style.height],
    ["maxHeight", positionerEl.style.maxHeight],
    ["marginTop", positionerEl.style.marginTop],
    ["marginBottom", positionerEl.style.marginBottom]
  ];
  for (const [key, value] of resolved) if (value !== "" && value != null) styles[key] = value;
  return {
    transformOrigin,
    styles,
    cleanup() {
      restoreContent();
      restorePositioner();
    }
  };
}
function trackAlignItemWithTrigger(scope, options) {
  const { defer = true, listeners = true, onFallback, onPlacementChange, onAligned } = options;
  let currentCleanup;
  let fallbackCleanup;
  let disposed = false;
  let fellBack = false;
  let reachedMaxHeight = false;
  let pendingFrame = null;
  let scheduleHandle = null;
  const win = scope.getWin();
  const clearTransformOrigin = () => {
    getContentEl(scope)?.style.removeProperty(TRANSFORM_ORIGIN_VAR);
  };
  const autoGrow = () => {
    if (disposed || fellBack || reachedMaxHeight) return;
    const positionerEl = getPositionerEl(scope);
    const contentEl = getContentEl(scope);
    const listEl = getScrollEl(scope);
    if (!positionerEl || !contentEl || !listEl) return;
    const isTopPositioned = positionerEl.style.top === "0px";
    const isBottomPositioned = positionerEl.style.bottom === "0px";
    if (!isTopPositioned && !isBottomPositioned) return;
    const scroller = listEl;
    const scale = getScale(positionerEl);
    const currentHeight = positionerEl.getBoundingClientRect().height / scale.y;
    const positionerStyles = getComputedStyle(positionerEl);
    const marginTop = parseFloat(positionerStyles.marginTop) || 0;
    const marginBottom = parseFloat(positionerStyles.marginBottom) || 0;
    const viewportMax = win.document.documentElement.clientHeight - marginTop - marginBottom;
    const readMaxHeight = (el) => {
      const value = parseFloat(getComputedStyle(el).maxHeight);
      return Number.isFinite(value) && value > 0 ? value : Number.POSITIVE_INFINITY;
    };
    const maxAvailableHeight = Math.min(viewportMax, readMaxHeight(scroller), readMaxHeight(contentEl));
    const scrollTop = scroller.scrollTop;
    const maxScrollTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    const diff = isTopPositioned ? maxScrollTop - scrollTop : scrollTop;
    if (diff <= SCROLL_GROWTH_TOLERANCE_PX) return;
    const nextHeight = Math.min(currentHeight + diff, maxAvailableHeight);
    if (nextHeight - currentHeight <= SCROLL_GROWTH_TOLERANCE_PX) return;
    positionerEl.style.height = toPx(nextHeight);
    if (isBottomPositioned) scroller.scrollTop = 0;
    else scroller.scrollTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    if (nextHeight >= maxAvailableHeight - SCROLL_GROWTH_TOLERANCE_PX) reachedMaxHeight = true;
  };
  const runFallbackPlacement = () => {
    fallbackCleanup?.();
    fallbackCleanup = getPlacement(() => getTriggerEl(scope), () => getPositionerEl(scope), {
      defer: true,
      ...options.positioning,
      onComplete(data) {
        onPlacementChange?.(data.placement);
      }
    });
  };
  const runAlign = () => {
    if (disposed || fellBack) return;
    currentCleanup?.();
    currentCleanup = void 0;
    reachedMaxHeight = false;
    const result = alignItemWithTrigger({
      triggerEl: getTriggerEl(scope),
      positionerEl: getPositionerEl(scope),
      contentEl: getContentEl(scope),
      scrollerEl: getScrollEl(scope),
      valueTextEl: getValueTextEl(scope),
      selectedItemTextEl: getSelectedItemTextEl(scope),
      dir: options.dir,
      minHeight: options.minHeight,
      triggerCollisionThreshold: options.triggerCollisionThreshold,
      padding: options.padding,
      onFallback(reason) {
        fellBack = true;
        clearTransformOrigin();
        detachListeners();
        onFallback?.(reason);
        if (!disposed) runFallbackPlacement();
      }
    });
    if (disposed) {
      result.cleanup();
      return;
    }
    if (fellBack) return;
    currentCleanup = result.cleanup;
    getContentEl(scope)?.style.setProperty(TRANSFORM_ORIGIN_VAR, result.transformOrigin);
    onAligned?.(result.styles);
  };
  const scheduleAlign = () => {
    if (disposed || fellBack || pendingFrame != null) return;
    pendingFrame = win.requestAnimationFrame(() => {
      pendingFrame = null;
      runAlign();
    });
  };
  const onScroll = (event) => {
    if (contains(getContentEl(scope), event.target)) return;
    scheduleAlign();
  };
  let removeListeners = [];
  const attachListeners = () => {
    if (!listeners || removeListeners.length) return;
    removeListeners = [addDomEvent(win, "scroll", onScroll, {
      capture: true,
      passive: true
    }), addDomEvent(win, "resize", scheduleAlign)];
  };
  const detachListeners = () => {
    removeListeners.forEach((fn) => fn());
    removeListeners = [];
  };
  const boot = () => {
    if (disposed) return;
    runAlign();
    if (!fellBack) attachListeners();
  };
  if (defer) scheduleHandle = win.requestAnimationFrame(() => {
    scheduleHandle = null;
    boot();
  });
  else boot();
  return {
    realign: scheduleAlign,
    autoGrow,
    cleanup() {
      disposed = true;
      if (scheduleHandle != null) win.cancelAnimationFrame(scheduleHandle);
      if (pendingFrame != null) win.cancelAnimationFrame(pendingFrame);
      detachListeners();
      currentCleanup?.();
      fallbackCleanup?.();
      clearTransformOrigin();
    }
  };
}

// ../node_modules/.pnpm/@zag-js+select@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/select/dist/select.machine.mjs
var { and, not, or } = createGuards();
var RELEASE_DELAY = 400;
var RELEASE_DISTANCE = 8;
var activeDescendantObserver = /* @__PURE__ */ createSharedMutationObserver({ attributeFilter: ["data-activedescendant"] });
var machine = createMachine({
  props({ props }) {
    return {
      loopFocus: false,
      pageSize: 10,
      closeOnSelect: !props.multiple,
      popupType: "listbox",
      defaultValue: [],
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      collection: props.collection ?? collection.empty(),
      positioning: {
        placement: "bottom-start",
        gutter: 8,
        ...props.positioning
      }
    };
  },
  context({ prop, bindable, getContext, getEvent, getRefs }) {
    const initialValue = prop("value") ?? prop("defaultValue") ?? [];
    const initialSelectedItems = prop("collection").findMany(initialValue);
    return {
      rendered: bindable(() => ({ defaultValue: { label: true } })),
      layer: bindable(() => ({ defaultValue: null })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual,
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
          return prop("onValueChange")?.({
            value,
            items: proposed.selectedItems,
            reason: getValueChangeReason(getEvent())
          });
        }
      })),
      highlightedValue: bindable(() => ({
        defaultValue: prop("defaultHighlightedValue") || null,
        value: prop("highlightedValue"),
        onChange(value) {
          prop("onHighlightChange")?.({
            highlightedValue: value,
            highlightedItem: prop("collection").find(value),
            highlightedIndex: prop("collection").indexOf(value),
            reason: getRefs().get("highlightReason")
          });
        }
      })),
      currentPlacement: bindable(() => ({ defaultValue: void 0 })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      highlightedItem: bindable(() => ({ defaultValue: null })),
      selectedItemMap: bindable(() => {
        return { defaultValue: createSelectedItemMap({
          selectedItems: initialSelectedItems,
          collection: prop("collection")
        }) };
      }),
      scrollArrowVisibility: bindable(() => ({ defaultValue: "none" })),
      aligned: bindable(() => ({ defaultValue: false })),
      inputFocused: bindable(() => ({ defaultValue: false })),
      alignStyles: bindable(() => ({ defaultValue: null }))
    };
  },
  refs() {
    return {
      typeahead: createTypeahead(),
      highlightReason: void 0,
      openMethod: null,
      autoScrollTop: null,
      autoScrollBottom: null,
      realignWithTrigger: null,
      autoGrow: null,
      liveRegion: null,
      initialFocusFrame: AnimationFrame.create(),
      triggerFocusFrame: AnimationFrame.create(),
      pressOrigin: null,
      triggerPointerType: null
    };
  },
  computed: {
    hasSelectedItems: ({ context }) => context.get("value").length > 0,
    isMaxSelected: ({ context, prop }) => {
      const max = prop("maxSelected");
      return !!prop("multiple") && max != null && context.get("value").length >= max;
    },
    isTypingAhead: ({ refs }) => refs.get("typeahead").typing(),
    isDisabled: ({ prop, context }) => !!prop("disabled") || !!context.get("fieldsetDisabled"),
    isInteractive: ({ prop }) => !(prop("disabled") || prop("readOnly")),
    selectedItems: ({ context, prop }) => resolveSelectedItems({
      values: context.get("value"),
      collection: prop("collection"),
      selectedItemMap: context.get("selectedItemMap")
    }),
    valueAsString: ({ computed, prop }) => prop("collection").stringifyItems(computed("selectedItems"))
  },
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") ? "open" : "idle";
  },
  entry: ["syncSelectElement"],
  exit: ["cancelFrames", "resetTypeahead"],
  watch({ context, prop, track, action }) {
    track([() => context.get("value").toString()], () => {
      action([
        "syncSelectedItems",
        "syncSelectElement",
        "dispatchChangeEvent"
      ]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
    track([() => context.get("highlightedValue")], () => {
      action(["syncHighlightedItem", "announceHighlightedItem"]);
    });
    track([() => prop("collection").toString()], () => {
      action(["syncCollection", "realignWithTrigger"]);
    });
  },
  on: {
    "HIGHLIGHTED_VALUE.SET": { actions: ["setHighlightedItem"] },
    "INPUT.FOCUS": { actions: ["setInputFocused"] },
    "ITEM.SELECT": { actions: ["selectItem"] },
    "ITEM.CLEAR": { actions: ["clearItem"] },
    "VALUE.SET": { actions: ["setSelectedItems"] },
    "VALUE.CLEAR": { actions: ["clearSelectedItems"] },
    "CLEAR.CLICK": { actions: ["clearSelectedItems", "focusTriggerEl"] }
  },
  effects: ["trackFormControlState", "trackRenderedElements"],
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": [{
          guard: "isTriggerClickEvent",
          target: "open",
          actions: ["setInitialFocus", "highlightFirstSelectedItem"]
        }, {
          target: "open",
          actions: ["setInitialFocus"]
        }],
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "invokeOnOpen",
            "setInitialFocus",
            "highlightFirstSelectedItem"
          ]
        }],
        "TRIGGER.POINTER_DOWN": [{
          guard: "isOpenControlled",
          actions: ["setPressOrigin", "invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setPressOrigin",
            "invokeOnOpen",
            "setInitialFocus",
            "highlightFirstSelectedItem"
          ]
        }],
        "TRIGGER.FOCUS": { target: "focused" },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["setInitialFocus", "invokeOnOpen"]
        }]
      }
    },
    focused: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": [
          {
            guard: "isTriggerClickEvent",
            target: "open",
            actions: ["setInitialFocus", "highlightFirstSelectedItem"]
          },
          {
            guard: "isTriggerArrowUpEvent",
            target: "open",
            actions: ["setInitialFocus", "highlightComputedLastItem"]
          },
          {
            guard: or("isTriggerArrowDownEvent", "isTriggerEnterEvent"),
            target: "open",
            actions: ["setInitialFocus", "highlightComputedFirstItem"]
          },
          {
            target: "open",
            actions: ["setInitialFocus"]
          }
        ],
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["setInitialFocus", "invokeOnOpen"]
        }],
        "TRIGGER.BLUR": { target: "idle" },
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setInitialFocus",
            "invokeOnOpen",
            "highlightFirstSelectedItem"
          ]
        }],
        "TRIGGER.POINTER_DOWN": [{
          guard: "isOpenControlled",
          actions: ["setPressOrigin", "invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setPressOrigin",
            "setInitialFocus",
            "invokeOnOpen",
            "highlightFirstSelectedItem"
          ]
        }],
        "TRIGGER.ENTER": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setInitialFocus",
            "invokeOnOpen",
            "highlightComputedFirstItem"
          ]
        }],
        "TRIGGER.ARROW_UP": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setInitialFocus",
            "invokeOnOpen",
            "highlightComputedLastItem"
          ]
        }],
        "TRIGGER.ARROW_DOWN": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setInitialFocus",
            "invokeOnOpen",
            "highlightComputedFirstItem"
          ]
        }],
        "TRIGGER.ARROW_LEFT": [{
          guard: and(not("multiple"), "hasSelectedItems"),
          actions: ["selectPreviousItem"]
        }, {
          guard: not("multiple"),
          actions: ["selectLastItem"]
        }],
        "TRIGGER.ARROW_RIGHT": [{
          guard: and(not("multiple"), "hasSelectedItems"),
          actions: ["selectNextItem"]
        }, {
          guard: not("multiple"),
          actions: ["selectFirstItem"]
        }],
        "TRIGGER.HOME": {
          guard: not("multiple"),
          actions: ["selectFirstItem"]
        },
        "TRIGGER.END": {
          guard: not("multiple"),
          actions: ["selectLastItem"]
        },
        "TRIGGER.TYPEAHEAD": {
          guard: not("multiple"),
          actions: ["selectMatchingItem"]
        }
      }
    },
    open: {
      tags: ["open"],
      exit: [
        "cleanupScrollArrows",
        "clearPlacementState",
        "clearInputFocused",
        "cancelInitialFocus",
        "clearPressOrigin"
      ],
      effects: [
        "trackDismissableElement",
        "trackFocusVisible",
        "computePlacement",
        "scrollToHighlightedItem",
        "trackScrollArrowVisibility",
        "trackLiveRegion",
        "trackPressRelease"
      ],
      on: {
        "CONTROLLED.CLOSE": [{
          guard: "restoreFocus",
          target: "focused",
          actions: ["focusTriggerEl", "clearHighlightedItem"]
        }, {
          target: "idle",
          actions: ["clearHighlightedItem"]
        }],
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            guard: "restoreFocus",
            target: "focused",
            actions: [
              "invokeOnClose",
              "focusTriggerEl",
              "clearHighlightedItem"
            ]
          },
          {
            target: "idle",
            actions: ["invokeOnClose", "clearHighlightedItem"]
          }
        ],
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "focused",
          actions: ["invokeOnClose", "clearHighlightedItem"]
        }],
        "TRIGGER.POINTER_DOWN": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "focused",
          actions: [
            "invokeOnClose",
            "focusTriggerEl",
            "clearHighlightedItem"
          ]
        }],
        "PRESS.RELEASE": [{
          guard: and("hasReleasedItem", "isDeliberateRelease"),
          actions: ["clearPressOrigin", "clickReleasedItem"]
        }, { actions: ["clearPressOrigin"] }],
        "CONTENT.TAB": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose", "focusAdjacentTabbable"]
        }, {
          target: "idle",
          actions: [
            "invokeOnClose",
            "clearHighlightedItem",
            "focusAdjacentTabbable"
          ]
        }],
        "ITEM.CLICK": [
          {
            guard: and("closeOnSelect", "isOpenControlled"),
            actions: ["selectHighlightedItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: [
              "selectHighlightedItem",
              "invokeOnClose",
              "focusTriggerEl",
              "clearHighlightedItem"
            ]
          },
          { actions: ["selectHighlightedItem"] }
        ],
        "CONTENT.HOME": { actions: ["highlightFirstItem"] },
        "CONTENT.END": { actions: ["highlightLastItem"] },
        "CONTENT.PAGE_DOWN": { actions: ["highlightNextPage"] },
        "CONTENT.PAGE_UP": { actions: ["highlightPrevPage"] },
        "CONTENT.ARROW_DOWN": [
          {
            guard: and("hasHighlightedItem", "loop", "isLastItemHighlighted"),
            actions: ["highlightFirstItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightNextItem"]
          },
          { actions: ["highlightFirstItem"] }
        ],
        "CONTENT.ARROW_UP": [
          {
            guard: and("hasHighlightedItem", "loop", "isFirstItemHighlighted"),
            actions: ["highlightLastItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightPreviousItem"]
          },
          { actions: ["highlightLastItem"] }
        ],
        "CONTENT.TYPEAHEAD": { actions: ["highlightMatchingItem"] },
        "TRIGGER.ENTER": [
          {
            guard: and("closeOnSelect", "isOpenControlled"),
            actions: ["selectHighlightedItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: [
              "selectHighlightedItem",
              "invokeOnClose",
              "focusTriggerEl",
              "clearHighlightedItem"
            ]
          },
          { actions: ["selectHighlightedItem"] }
        ],
        "TRIGGER.HOME": { actions: ["highlightFirstItem"] },
        "TRIGGER.END": { actions: ["highlightLastItem"] },
        "TRIGGER.ARROW_DOWN": [
          {
            guard: and("hasHighlightedItem", "loop", "isLastItemHighlighted"),
            actions: ["highlightFirstItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightNextItem"]
          },
          { actions: ["highlightFirstItem"] }
        ],
        "TRIGGER.ARROW_UP": [
          {
            guard: and("hasHighlightedItem", "loop", "isFirstItemHighlighted"),
            actions: ["highlightLastItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightPreviousItem"]
          },
          { actions: ["highlightLastItem"] }
        ],
        "TRIGGER.TYPEAHEAD": { actions: ["highlightMatchingItem"] },
        "ITEM.POINTER_MOVE": { actions: ["highlightItem"] },
        "ITEM.POINTER_LEAVE": { actions: ["unhighlightItem"] },
        "POSITIONING.SET": { actions: ["reposition"] },
        "SCROLL_ARROW.POINTER_MOVE": { actions: ["startAutoScroll"] },
        "SCROLL_ARROW.POINTER_LEAVE": { actions: ["stopAutoScroll"] }
      }
    }
  },
  implementations: {
    guards: {
      loop: ({ prop }) => !!prop("loopFocus"),
      multiple: ({ prop }) => !!prop("multiple"),
      hasSelectedItems: ({ computed }) => !!computed("hasSelectedItems"),
      hasHighlightedItem: ({ context }) => context.get("highlightedValue") != null,
      isFirstItemHighlighted: (params) => params.context.get("highlightedValue") === navigate(params).first,
      isLastItemHighlighted: (params) => params.context.get("highlightedValue") === navigate(params).last,
      closeOnSelect: ({ prop, event }) => !!(event.closeOnSelect ?? prop("closeOnSelect")),
      restoreFocus: ({ event }) => restoreFocusFn(event),
      isOpenControlled: ({ prop }) => prop("open") !== void 0,
      isTriggerClickEvent: ({ event }) => event.previousEvent?.type === "TRIGGER.CLICK" || event.previousEvent?.type === "TRIGGER.POINTER_DOWN",
      hasReleasedItem: ({ event }) => event.value != null,
      isDeliberateRelease: ({ refs, event, context }) => {
        const origin = refs.get("pressOrigin");
        if (!origin) return false;
        if (event.time - origin.time >= RELEASE_DELAY) return true;
        if (context.get("value").includes(event.value)) return false;
        return Math.hypot(event.point.x - origin.x, event.point.y - origin.y) >= RELEASE_DISTANCE;
      },
      isTriggerEnterEvent: ({ event }) => event.previousEvent?.type === "TRIGGER.ENTER",
      isTriggerArrowUpEvent: ({ event }) => event.previousEvent?.type === "TRIGGER.ARROW_UP",
      isTriggerArrowDownEvent: ({ event }) => event.previousEvent?.type === "TRIGGER.ARROW_DOWN"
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
      trackFormControlState({ context, scope, send }) {
        return trackFormControl(getHiddenSelectEl(scope), {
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
      trackDismissableElement({ scope, send, prop, context }) {
        const contentEl = () => getContentEl(scope);
        return trackDismissableElement(contentEl, {
          type: "listbox",
          onLayerChange(layer) {
            context.set("layer", layer);
          },
          defer: true,
          getRootNode: scope.getRootNode,
          exclude: [getTriggerEl(scope), getClearTriggerEl(scope)],
          dismissable: (details) => isDismissable(prop("dismissable"), details),
          onDismiss(details) {
            const { reason } = details;
            send({
              type: "CLOSE",
              src: reason,
              restoreFocus: isDismissedFromOutside(details) ? !(details.focusable || details.contextmenu) : true,
              focusVisible: reason === "escape-key"
            });
          }
        });
      },
      computePlacement(params) {
        const { context, prop, scope, refs } = params;
        const positioning = prop("positioning");
        context.set("currentPlacement", positioning.placement);
        let scrolled = false;
        const onPlacementChange = (placement) => {
          context.set("currentPlacement", placement);
          if (scrolled) return;
          scrolled = true;
          scrollToTop(params);
          setInteractionModality("virtual");
          scrollToHighlighted(params, true);
        };
        if (!prop("alignItemWithTrigger") || prop("popupType") === "dialog" || refs.get("openMethod") === "touch") return getPlacement(() => getTriggerEl(scope), () => getPositionerEl(scope), {
          defer: true,
          ...positioning,
          onComplete: (data) => onPlacementChange(data.placement)
        });
        const tracker = trackAlignItemWithTrigger(scope, {
          dir: prop("dir"),
          positioning,
          onPlacementChange,
          onAligned(styles) {
            context.set("alignStyles", styles);
            context.set("aligned", true);
          }
        });
        refs.set("realignWithTrigger", tracker.realign);
        refs.set("autoGrow", tracker.autoGrow);
        return tracker.cleanup;
      },
      trackScrollArrowVisibility({ context, scope }) {
        const exec = () => {
          const next = computeScrollArrowVisibility(getScrollEl(scope));
          context.set("scrollArrowVisibility", next);
        };
        const win = scope.getWin();
        const cleanups = [];
        const cancelFrame = raf(() => {
          exec();
          const listEl = getScrollEl(scope);
          if (!listEl) return;
          cleanups.push(resizeObserverContentBox.observe(listEl, exec), addDomEvent(listEl, "scroll", exec, { passive: true }), addDomEvent(win, "resize", exec));
        });
        return () => {
          cancelFrame();
          cleanups.forEach((fn) => fn());
        };
      },
      trackPressRelease({ refs, scope, send }) {
        if (!refs.get("pressOrigin")) return;
        const doc = scope.getDoc();
        const onPointerUp = (event) => {
          cleanup();
          send({
            type: "PRESS.RELEASE",
            value: getEnabledItemElFromTarget(scope, getEventTarget(event))?.dataset.value ?? null,
            point: {
              x: event.clientX,
              y: event.clientY
            },
            time: event.timeStamp
          });
        };
        const onPressEnd = () => {
          cleanup();
          refs.set("pressOrigin", null);
        };
        const cleanups = [
          addDomEvent(doc, "pointerup", onPointerUp, true),
          addDomEvent(doc, "pointerdown", onPressEnd, true),
          addDomEvent(doc, "pointercancel", onPressEnd, true)
        ];
        const cleanup = () => cleanups.forEach((fn) => fn());
        return cleanup;
      },
      trackLiveRegion({ refs, scope }) {
        const liveRegion = createLiveRegion({
          level: "assertive",
          document: scope.getDoc()
        });
        refs.set("liveRegion", liveRegion);
        return () => liveRegion.destroy();
      },
      scrollToHighlightedItem(params) {
        const { scope } = params;
        const listEl = () => getListEl(scope);
        return whenNode(listEl, (el) => activeDescendantObserver.observe(el, () => scrollToHighlighted(params, false)), { defer: true });
      }
    },
    actions: {
      resetTypeahead({ refs }) {
        refs.get("typeahead").reset();
      },
      reposition({ context, prop, scope, event }) {
        const positionerEl = () => getPositionerEl(scope);
        getPlacement(getTriggerEl(scope), positionerEl, {
          ...prop("positioning"),
          ...event.options,
          defer: true,
          listeners: false,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      toggleVisibility({ send, prop, event }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      },
      highlightPreviousItem(params) {
        const { context, prop } = params;
        const highlightedValue = context.get("highlightedValue");
        if (highlightedValue == null) return;
        const value = navigate(params).prev(highlightedValue, !!prop("loopFocus"));
        if (value == null) return;
        setHighlight(params, value, "keyboard");
      },
      highlightNextItem(params) {
        const { context, prop } = params;
        const highlightedValue = context.get("highlightedValue");
        if (highlightedValue == null) return;
        const value = navigate(params).next(highlightedValue, !!prop("loopFocus"));
        if (value == null) return;
        setHighlight(params, value, "keyboard");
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
      highlightFirstItem(params) {
        setHighlight(params, navigate(params).first, "keyboard");
      },
      highlightLastItem(params) {
        setHighlight(params, navigate(params).last, "keyboard");
      },
      setInitialFocus({ prop, scope, refs }) {
        refs.get("initialFocusFrame").request(() => {
          const element = getInitialFocus({
            root: getContentEl(scope),
            getInitialEl: prop("initialFocusEl")
          });
          if (!element) return;
          element.focus({ preventScroll: true });
        });
      },
      focusTriggerEl({ event, scope, refs, prop }) {
        const finalFocusEl = prop("finalFocusEl");
        if (!restoreFocusFn(event) || finalFocusEl === false) return;
        const focusOptions = getReturnFocusOptions(event);
        refs.get("triggerFocusFrame").request(() => {
          (finalFocusEl?.() ?? getTriggerEl(scope))?.focus(focusOptions);
        });
      },
      setPressOrigin({ refs, event }) {
        refs.set("pressOrigin", event.point ? {
          ...event.point,
          time: event.time
        } : null);
      },
      clearPressOrigin({ refs }) {
        refs.set("pressOrigin", null);
      },
      clickReleasedItem({ send, event }) {
        send({
          type: "ITEM.CLICK",
          src: "item-select",
          value: event.value
        });
      },
      focusAdjacentTabbable({ scope, event }) {
        const triggerEl = getTriggerEl(scope);
        const exclude = getPositionerEl(scope);
        (getAdjacentTabbable(triggerEl, {
          exclude,
          backward: event.shiftKey
        }) ?? triggerEl)?.focus({ preventScroll: true });
      },
      cancelInitialFocus({ refs }) {
        refs.get("initialFocusFrame").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("initialFocusFrame").cancel();
        refs.get("triggerFocusFrame").cancel();
      },
      selectHighlightedItem({ context, prop, event }) {
        let value = event.value ?? context.get("highlightedValue");
        if (value === "@@select-all") {
          const prev = context.get("value");
          const next = toggleSelectAll(prop("collection"), prev);
          if (exceedsMaxSelected(prev, next, prop("maxSelected"))) return;
          context.set("value", next);
          return;
        }
        if (value == null || !prop("collection").has(value)) return;
        if (isOverMax(context.get("value"), value, prop)) return;
        prop("onSelect")?.({ value });
        value = prop("deselectable") && !prop("multiple") && context.get("value").includes(value) ? null : value;
        context.set("value", (prev) => {
          if (value == null) return [];
          if (prop("multiple")) return addOrRemove(prev, value);
          return [value];
        });
      },
      highlightComputedFirstItem(params) {
        const { context, prop, computed } = params;
        const value = computed("hasSelectedItems") ? prop("collection").sort(context.get("value"))[0] : navigate(params).first;
        context.set("highlightedValue", value);
      },
      highlightComputedLastItem(params) {
        const { context, prop, computed } = params;
        const value = computed("hasSelectedItems") ? prop("collection").sort(context.get("value"))[0] : navigate(params).last;
        context.set("highlightedValue", value);
      },
      highlightFirstSelectedItem({ context, prop, computed }) {
        if (!computed("hasSelectedItems")) return;
        const value = prop("collection").sort(context.get("value"))[0];
        context.set("highlightedValue", value);
      },
      highlightItem(params) {
        setHighlight(params, params.event.value, "pointer");
      },
      unhighlightItem(params) {
        setHighlight(params, null, "pointer");
      },
      highlightMatchingItem(params) {
        const { context, prop, event, refs } = params;
        const value = prop("collection").findByText(refs.get("typeahead").type(event.key), { activeValue: context.get("highlightedValue") });
        if (value == null) return;
        setHighlight(params, value, "typeahead");
      },
      setHighlightedItem(params) {
        setHighlight(params, params.event.value, "script");
      },
      clearHighlightedItem({ context }) {
        context.set("highlightedValue", null);
      },
      setInputFocused({ context }) {
        context.set("inputFocused", true);
      },
      clearInputFocused({ context }) {
        context.set("inputFocused", false);
      },
      selectItem({ context, prop, event }) {
        if (isOverMax(context.get("value"), event.value, prop)) return;
        prop("onSelect")?.({ value: event.value });
        const value = prop("deselectable") && !prop("multiple") && context.get("value").includes(event.value) ? null : event.value;
        context.set("value", (prev) => {
          if (value == null) return [];
          if (prop("multiple")) return addOrRemove(prev, value);
          return [value];
        });
      },
      clearItem({ context, event }) {
        context.set("value", (prev) => prev.filter((v) => v !== event.value));
      },
      setSelectedItems({ context, event }) {
        context.set("value", event.value);
      },
      clearSelectedItems({ context }) {
        context.set("value", []);
      },
      selectPreviousItem({ context, prop }) {
        const [firstItem] = context.get("value");
        const value = prop("collection").getPreviousValue(firstItem);
        if (value) context.set("value", [value]);
      },
      selectNextItem({ context, prop }) {
        const [firstItem] = context.get("value");
        const value = prop("collection").getNextValue(firstItem);
        if (value) context.set("value", [value]);
      },
      selectFirstItem({ context, prop }) {
        const value = prop("collection").firstValue;
        if (value) context.set("value", [value]);
      },
      selectLastItem({ context, prop }) {
        const value = prop("collection").lastValue;
        if (value) context.set("value", [value]);
      },
      selectMatchingItem({ context, prop, event, refs }) {
        const value = prop("collection").findByText(refs.get("typeahead").type(event.key), { activeValue: context.get("value")[0] });
        if (value == null) return;
        context.set("value", [value]);
      },
      cleanupScrollArrows({ context, refs }) {
        context.set("scrollArrowVisibility", "none");
        refs.get("autoScrollTop")?.stop();
        refs.get("autoScrollBottom")?.stop();
      },
      clearPlacementState({ context }) {
        context.set("currentPlacement", void 0);
        context.set("aligned", false);
        context.set("alignStyles", null);
      },
      startAutoScroll({ refs, scope, prop, event }) {
        const placement = event.placement;
        const key = placement === "top" ? "autoScrollTop" : "autoScrollBottom";
        let handlers = refs.get(key);
        if (!handlers) {
          handlers = createAutoScroll({
            placement,
            getScroller: () => getScrollEl(scope),
            getItems: () => prop("scrollToIndexFn") ? [] : getItemEls(scope),
            getWin: () => scope.getWin(),
            onStep: () => refs.get("autoGrow")?.()
          });
          refs.set(key, handlers);
        }
        handlers.start();
      },
      stopAutoScroll({ refs, event }) {
        const key = event.placement === "top" ? "autoScrollTop" : "autoScrollBottom";
        refs.get(key)?.stop();
      },
      realignWithTrigger({ refs }) {
        refs.get("realignWithTrigger")?.();
      },
      invokeOnOpen({ prop, context, event }) {
        prop("onOpenChange")?.({
          open: true,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose({ prop, context, event }) {
        prop("onOpenChange")?.({
          open: false,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      syncSelectElement({ context, prop, scope }) {
        const selectEl = getHiddenSelectEl(scope);
        if (!selectEl) return;
        if (context.get("value").length === 0 && !prop("multiple")) {
          selectEl.selectedIndex = -1;
          return;
        }
        for (const option of selectEl.options) option.selected = context.get("value").includes(option.value);
      },
      syncCollection({ context, prop }) {
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        if (highlightedValue != null && !collection2.has(highlightedValue)) {
          context.set("highlightedValue", null);
          context.set("highlightedItem", null);
        } else {
          const highlightedItem = collection2.find(highlightedValue);
          if (highlightedItem) context.set("highlightedItem", highlightedItem);
        }
        const next = deriveSelectionState({
          values: context.get("value"),
          collection: collection2,
          selectedItemMap: context.get("selectedItemMap")
        });
        context.set("selectedItemMap", next.nextSelectedItemMap);
      },
      syncSelectedItems({ context, prop }) {
        const next = deriveSelectionState({
          values: context.get("value"),
          collection: prop("collection"),
          selectedItemMap: context.get("selectedItemMap")
        });
        context.set("selectedItemMap", next.nextSelectedItemMap);
      },
      syncHighlightedItem({ context, prop }) {
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        const highlightedItem = highlightedValue ? collection2.find(highlightedValue) : null;
        context.set("highlightedItem", highlightedItem);
      },
      announceHighlightedItem({ context, prop, refs, scope }) {
        const value = context.get("highlightedValue");
        if (value == null) {
          refs.get("liveRegion")?.clear();
          return;
        }
        if (scope.isActiveElement(getListEl(scope)) && !isApple()) return;
        const collection2 = prop("collection");
        const label = collection2.stringifyItem(collection2.find(value));
        if (!label) return;
        const selected = context.get("value").includes(value);
        const formatter = prop("translations")?.itemAnnouncement;
        const message = formatter ? formatter({
          value,
          label,
          selected
        }) : selected ? `${label}, selected` : label;
        refs.get("liveRegion")?.announce(message);
      },
      dispatchChangeEvent({ scope }) {
        queueMicrotask(() => {
          const node = getHiddenSelectEl(scope);
          if (!node) return;
          const evt = new (scope.getWin()).Event("change", {
            bubbles: true,
            composed: true
          });
          node.dispatchEvent(markAsInternalChangeEvent(evt));
        });
      }
    }
  }
});
function getOpenChangeReason(event) {
  return event.src;
}
function scrollToTop({ prop, scope }) {
  const scrollToIndexFn = prop("scrollToIndexFn");
  if (scrollToIndexFn) {
    const firstValue = prop("collection").firstValue;
    scrollToIndexFn({
      index: 0,
      immediate: true,
      getElement: () => getItemEl(scope, firstValue)
    });
  } else getScrollEl(scope)?.scrollTo(0, 0);
}
function scrollToHighlighted({ context, prop, scope }, immediate) {
  const highlightedValue = context.get("highlightedValue");
  if (highlightedValue == null) return;
  if (getInteractionModality() === "pointer") return;
  const scrollEl = getScrollEl(scope);
  const scrollToIndexFn = prop("scrollToIndexFn");
  if (scrollToIndexFn && highlightedValue !== "@@select-all") {
    const highlightedIndex = prop("collection").indexOf(highlightedValue);
    scrollToIndexFn?.({
      index: highlightedIndex,
      immediate,
      getElement: () => getItemEl(scope, highlightedValue)
    });
    return;
  }
  const itemEl = getItemEl(scope, highlightedValue);
  if (!itemEl || !scrollEl?.contains(itemEl)) return;
  if (immediate) scrollIntoView(itemEl, {
    rootEl: scrollEl,
    block: "center"
  });
  else scrollToNearest(itemEl, { rootEl: scrollEl });
}
function setHighlight({ context, refs }, value, reason) {
  refs.set("highlightReason", reason);
  context.set("highlightedValue", value);
  refs.set("highlightReason", void 0);
}
function getValueChangeReason(event) {
  return (event.previousEvent ?? event).src;
}
function restoreFocusFn(event) {
  const v = event.restoreFocus ?? event.previousEvent?.restoreFocus;
  return v == null || !!v;
}
function getReturnFocusOptions(event) {
  const focusVisible = event.focusVisible ?? event.previousEvent?.focusVisible;
  return focusVisible == null ? { preventScroll: true } : {
    preventScroll: true,
    focusVisible
  };
}
function navigate({ prop, scope }) {
  const hasSelectAll = prop("multiple") && isShown(getSelectAllEl(scope));
  return createListNavigation(prop("collection"), { before: hasSelectAll ? [SELECT_ALL_VALUE] : [] });
}
function isOverMax(prev, value, prop) {
  if (!prop("multiple")) return false;
  return exceedsMaxSelected(prev, addOrRemove(prev, value), prop("maxSelected"));
}

// components/select.ts
var parts2 = anatomy.build();
var Select = class extends Component {
  _options = [];
  hasGroups = false;
  placeholder = "";
  constructor(el, props) {
    super(el, props);
    const collectionFromProps = props.collection;
    this._options = collectionFromProps?.items ?? [];
    this.placeholder = getString(this.el, "placeholder") || "";
  }
  get options() {
    return Array.isArray(this._options) ? this._options : [];
  }
  setOptions(options) {
    this._options = Array.isArray(options) ? options : [];
  }
  /** Refresh placeholder from host dataset (may change across LiveView morphs). */
  refreshPlaceholder() {
    this.placeholder = getString(this.el, "placeholder") || "";
  }
  getCollection() {
    return collection(zagListCollectionConfig(this.options, this.hasGroups));
  }
  initMachine(props) {
    const getCollection = this.getCollection.bind(this);
    return new VanillaMachine(machine, {
      ...props,
      get collection() {
        return getCollection();
      }
    });
  }
  initApi() {
    return this.zagConnect(connect);
  }
  applyItemProps() {
    const contentEl = this.queryPart(parts2.content);
    if (!contentEl) return;
    const isOwnedByContent = (el) => el.closest("[data-select-content]") === contentEl;
    contentEl.querySelectorAll("[data-select-item-group]").forEach((groupEl) => {
      if (!isOwnedByContent(groupEl)) return;
      const groupId = groupEl.dataset.id ?? "";
      this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
      const labelEl = this.queryPart(parts2.itemGroupLabel, { root: groupEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
      }
    });
    contentEl.querySelectorAll("[data-select-item]").forEach((itemEl) => {
      if (!isOwnedByContent(itemEl)) return;
      const value = itemEl.dataset.value ?? "";
      if (!value) return;
      const item = this.options.find((i) => String(itemValue(i)) === String(value));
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
  render() {
    const root = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(root, this.api.getRootProps());
    const valueInput = this.queryPart(corexPart("select", "value-input"));
    const formArrayName = getString(this.el, "hiddenSelectName");
    if (valueInput) {
      syncInputFormAssociation(valueInput, this.el);
      if (valueInput.name && !formArrayName && !getBoolean(this.el, "controlled")) {
        const valueStr = this.api.value?.length ? this.api.value.map(String).join(",") : "";
        valueInput.value = valueStr;
      }
    }
    const hiddenSelect = this.queryPart(corexPart("select", "hidden-select"));
    if (hiddenSelect) {
      this.spreadProps(hiddenSelect, this.api.getHiddenSelectProps());
      if (formArrayName) {
        hiddenSelect.name = formArrayName;
        hiddenSelect.disabled = false;
        const valueSet = new Set((this.api.value ?? []).map(String));
        Array.from(hiddenSelect.options).forEach((option) => {
          if (option.value === "") {
            option.selected = false;
            return;
          }
          option.selected = valueSet.has(option.value);
        });
        if (valueInput) valueInput.removeAttribute("name");
      } else if (valueInput?.name) {
        hiddenSelect.disabled = true;
        hiddenSelect.removeAttribute("name");
      } else if (hiddenSelect.name) {
        const valueSet = new Set((this.api.value ?? []).map(String));
        Array.from(hiddenSelect.options).forEach((option) => {
          if (option.value === "") {
            option.selected = false;
            return;
          }
          option.selected = valueSet.has(option.value);
        });
      } else {
        hiddenSelect.disabled = true;
        hiddenSelect.removeAttribute("name");
      }
      syncInputFormAssociation(hiddenSelect, this.el);
    }
    const staticParts = [
      [parts2.label, () => this.api.getLabelProps()],
      [parts2.control, () => this.api.getControlProps()],
      [parts2.trigger, () => this.api.getTriggerProps()],
      [parts2.indicator, () => this.api.getIndicatorProps()],
      [parts2.clearTrigger, () => this.api.getClearTriggerProps()],
      [parts2.positioner, () => this.api.getPositionerProps()],
      [parts2.list, () => this.api.getListProps()]
    ];
    for (const [part, props] of staticParts) {
      const el = this.queryPart(part);
      if (el) this.spreadProps(el, props());
    }
    const valueText = this.el.querySelector(
      "[data-select-trigger] [data-select-item-text]"
    );
    if (valueText && this.el.dataset.updateTrigger !== "false") {
      this.refreshPlaceholder();
      const valueAsString = this.api.valueAsString;
      if (this.api.value && this.api.value.length > 0 && !valueAsString) {
        const selectedValue = this.api.value[0];
        const selectedItem = this.options.find((item) => {
          return String(itemValue(item)) === String(selectedValue);
        });
        valueText.textContent = selectedItem?.label || this.placeholder;
      } else {
        valueText.textContent = valueAsString || this.placeholder;
      }
    }
    const contentEl = this.queryPart(parts2.content);
    if (contentEl) {
      this.spreadProps(contentEl, this.api.getContentProps());
      this.applyItemProps();
    }
  }
};

// hooks/select.ts
var parts3 = anatomy.build();
function selectHiddenSelectForForm(el) {
  const hiddenSelect = el.querySelector(
    partSelector(corexPart("select", "hidden-select"))
  );
  if (!hiddenSelect) return null;
  const formArrayName = getString(el, "hiddenSelectName");
  if (formArrayName) {
    hiddenSelect.name = formArrayName;
    hiddenSelect.disabled = false;
    return hiddenSelect;
  }
  if (!hiddenSelect.name) return null;
  return hiddenSelect;
}
function formatSelectHiddenValue(el, values) {
  const list = values.map((v) => String(v));
  if (list.length === 0) return "";
  if (getBoolean(el, "multiple") && selectHiddenSelectForForm(el)) return "";
  return getBoolean(el, "multiple") ? list.join(",") : list[0] ?? "";
}
function syncSelectHiddenSelectForPhoenix(hiddenSelect, values) {
  const valueSet = new Set(values.map(String));
  Array.from(hiddenSelect.options).forEach((option) => {
    if (option.value === "") {
      option.selected = false;
      return;
    }
    option.selected = valueSet.has(option.value);
  });
  hiddenSelect.dispatchEvent(new Event("input", { bubbles: true }));
  hiddenSelect.dispatchEvent(new Event("change", { bubbles: true }));
}
function syncSelectHiddenInputForPhoenix(el, values) {
  const hiddenSelect = selectHiddenSelectForForm(el);
  if (hiddenSelect && getBoolean(el, "multiple")) {
    syncSelectHiddenSelectForPhoenix(hiddenSelect, values);
    return;
  }
  const valueInput = el.querySelector(
    partSelector(corexPart("select", "value-input"))
  );
  if (!valueInput) return;
  notifyPhoenixFormChange(valueInput, formatSelectHiddenValue(el, values));
}
function syncControlledValueInputFromServer(el, values) {
  if (!getBoolean(el, "controlled")) return;
  const valueInput = el.querySelector(
    partSelector(corexPart("select", "value-input"))
  );
  if (!valueInput?.name) return;
  const next = formatSelectHiddenValue(el, values);
  if (valueInput.value !== next) {
    valueInput.value = next;
  }
}
function buildCollection(items, hasGroups) {
  return collection(zagListCollectionConfig(items, hasGroups));
}
function controlledValueMatchesServer(el, values) {
  return formatSelectHiddenValue(el, values) === (getString(el, "value") ?? "");
}
function selectDomIds(id) {
  return {
    root: `select:${id}`,
    label: `select:${id}:label`,
    control: `select:${id}:control`,
    trigger: `select:${id}:trigger`,
    positioner: `select:${id}:positioner`,
    content: `select:${id}:content`,
    list: `select:${id}:list`,
    hiddenSelect: `select:${id}:hidden-select`,
    item: (value) => `select:${id}:item:${value}`,
    itemGroup: (value) => `select:${id}:item-group:${value}`,
    itemGroupLabel: (value) => `select:${id}:item-group-label:${value}`
  };
}
function selectLayoutProps(el) {
  const redirectOn = getBoolean(el, "redirect");
  return {
    id: el.id,
    ids: selectDomIds(el.id),
    disabled: getBoolean(el, "disabled"),
    closeOnSelect: getBoolean(el, "closeOnSelect"),
    dir: getDir(el),
    loopFocus: getBoolean(el, "loopFocus"),
    multiple: redirectOn ? false : getBoolean(el, "multiple"),
    invalid: getBoolean(el, "invalid"),
    name: getString(el, "name"),
    form: getString(el, "form"),
    readOnly: getBoolean(el, "readonly"),
    required: getBoolean(el, "required"),
    deselectable: getBoolean(el, "deselectable"),
    positioning: readPositioningOptions(el)
  };
}
function createSelectOnValueChange(getEl, liveSocket, pushEvent, canPush) {
  return (details) => {
    const el = getEl();
    if (getBoolean(el, "controlled") && controlledValueMatchesServer(el, details.value)) {
      return;
    }
    if (getBoolean(el, "redirect")) {
      redirectCollectionItem(el, "select", firstSelectedValue(details.value), liveSocket);
    }
    syncSelectHiddenInputForPhoenix(el, details.value);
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
  };
}
function selectZagPropsBase(el, onValueChange) {
  return {
    ...selectLayoutProps(el),
    onValueChange
  };
}
function reapplySelectInteractiveState(el) {
  el.removeAttribute("data-loading");
  if (getBoolean(el, "disabled") || getBoolean(el, "readonly")) return;
  const trigger = el.querySelector(partSelector(parts3.trigger));
  if (!trigger || getBoolean(trigger, "disabled")) return;
  if (trigger instanceof HTMLButtonElement) trigger.disabled = false;
  trigger.removeAttribute("disabled");
}
var SelectHook = createZagLiveHook({
  key: "select",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const onValueChange = createSelectOnValueChange(
      () => hook.el,
      hook.liveSocket,
      pushEvent,
      canPush
    );
    hook.onValueChange = onValueChange;
    const { items: allItems, hasGroups } = initCollectionItems(el, hook);
    const selectComponent = new Select(el, {
      ...selectZagPropsBase(el, onValueChange),
      collection: buildCollection(allItems, hasGroups),
      ...readStringListControlledZagProps(el, "value", "defaultValue")
    });
    applyItems(selectComponent, allItems, hasGroups);
    dom.add("corex:select:set-value", (event) => {
      selectComponent.api.setValue(event.detail.value);
    });
    dom.add("corex:select:set-open", (event) => {
      selectComponent.api.setOpen(event.detail.open);
    });
    server.add("select_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      selectComponent.api.setValue(payload.value);
    });
    server.add("select_set_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.open !== "boolean") return;
      selectComponent.api.setOpen(payload.open);
    });
    return selectComponent;
  },
  update(hook, select) {
    const itemsChanged = refreshItemsIfChanged(hook.el, hook, select);
    const valuePatch = readUpdatedServerStringList(hook.el, hook.beforeAttrs);
    if (valuePatch.value !== void 0) {
      syncControlledValueInputFromServer(hook.el, valuePatch.value);
    }
    if (itemsChanged && valuePatch.value === void 0) {
      const available = new Set(select.options.map((i) => String(itemValue(i))));
      const current = (select.api.value ?? []).map(String);
      const next = current.filter((v) => available.has(v));
      if (next.length !== current.length) {
        select.api.setValue(next);
      }
    }
    const propsApplied = select.updateProps(
      {
        ...selectLayoutProps(hook.el),
        collection: select.getCollection(),
        ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {}
      },
      { force: itemsChanged }
    );
    if (!propsApplied || itemsChanged) {
      select.render();
    }
    reapplySelectInteractiveState(hook.el);
  }
});
export {
  SelectHook as Select,
  buildCollection,
  controlledValueMatchesServer,
  formatSelectHiddenValue,
  reapplySelectInteractiveState,
  syncControlledValueInputFromServer,
  syncSelectHiddenInputForPhoenix,
  syncSelectHiddenSelectForPhoenix
};
