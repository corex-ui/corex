import {
  GridCollection,
  ListCollection,
  Selection,
  createSelectedItemMap,
  deriveSelectionState,
  isGridCollection,
  resolveSelectedItems
} from "./chunk-JJJQJQQR.mjs";
import {
  performRedirect,
  readDomItemRedirect
} from "./chunk-2CIZCHZB.mjs";
import {
  getInteractionModality,
  setInteractionModality,
  trackFocusVisible
} from "./chunk-KM66DJG6.mjs";
import {
  ariaAttr,
  contains,
  createAnatomy,
  dataAttr,
  ensure,
  getByTypeahead,
  getEventKey,
  getEventTarget,
  getNativeEvent,
  isComposingEvent,
  isContextMenuEvent,
  isCtrlOrMetaKey,
  isDownloadingEvent,
  isEditableElement,
  isEqual,
  isOpeningInNewTab,
  observeAttributes,
  raf,
  safeParseJson,
  scrollToNearest,
  setup
} from "./chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+listbox@2.0.0-next.4/node_modules/@zag-js/listbox/dist/listbox.anatomy.mjs
var anatomy = createAnatomy("listbox").parts("empty", "label", "input", "item", "itemText", "itemIndicator", "itemGroup", "itemGroupLabel", "content", "list", "root", "valueText");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+listbox@2.0.0-next.4/node_modules/@zag-js/listbox/dist/listbox.collection.mjs
var collection = (options) => {
  return new ListCollection(options);
};
collection.empty = () => {
  return new ListCollection({ items: [] });
};
var gridCollection = (options) => {
  return new GridCollection(options);
};
gridCollection.empty = () => {
  return new GridCollection({
    items: [],
    columnCount: 0
  });
};

// ../node_modules/.pnpm/@zag-js+listbox@2.0.0-next.4/node_modules/@zag-js/listbox/dist/listbox.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getListId = (ctx) => ctx.ids?.list ?? `${ctx.id}:list`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getItemId = (ctx, id) => ctx.ids?.item?.(id) ?? `${ctx.id}:item:${id}`;
var getItemGroupId = (ctx, id) => ctx.ids?.itemGroup?.(id) ?? `${ctx.id}:item-group:${id}`;
var getItemGroupLabelId = (ctx, id) => ctx.ids?.itemGroupLabel?.(id) ?? `${ctx.id}:item-group-label:${id}`;
var getListEl = (ctx) => ctx.query(ctx.selector(parts.list));
var getItemEl = (ctx, id) => ctx.query(`${ctx.selector(parts.item)}[data-value="${id}"]`);

// ../node_modules/.pnpm/@zag-js+listbox@2.0.0-next.4/node_modules/@zag-js/listbox/dist/listbox.connect.mjs
function connect(service, normalize) {
  const { context, prop, scope, computed, send, refs } = service;
  const disabled = prop("disabled");
  const collection2 = prop("collection");
  const layout = isGridCollection(collection2) ? "grid" : "list";
  const focused = context.get("focused");
  const focusVisible = refs.get("focusVisible") && focused;
  const inputState = refs.get("inputState");
  const value = context.get("value");
  const selectedItems = computed("selectedItems");
  const highlightedValue = context.get("highlightedValue");
  const highlightedItem = context.get("highlightedItem");
  const isTypingAhead = computed("isTypingAhead");
  const interactive = computed("isInteractive");
  const ariaActiveDescendant = highlightedValue ? getItemId(scope, highlightedValue) : void 0;
  function getItemState(props) {
    const itemDisabled = collection2.getItemDisabled(props.item);
    const value2 = collection2.getItemValue(props.item);
    ensure(value2, () => `[zag-js] No value found for item ${JSON.stringify(props.item)}`);
    const highlighted = highlightedValue === value2;
    return {
      value: value2,
      disabled: Boolean(disabled || itemDisabled),
      focused: highlighted && focused,
      focusVisible: highlighted && focusVisible,
      highlighted: highlighted && (inputState.focused ? focused : focusVisible),
      selected: context.get("value").includes(value2)
    };
  }
  function getContentState() {
    return {
      orientation: prop("orientation") ?? "vertical",
      layout,
      empty: collection2.size === 0
    };
  }
  function getListState() {
    return {
      orientation: prop("orientation") ?? "vertical",
      layout,
      empty: collection2.size === 0,
      multiple: computed("multiple")
    };
  }
  return {
    empty: value.length === 0,
    highlightedItem,
    highlightedValue,
    selectedItems,
    hasSelectedItems: computed("hasSelectedItems"),
    value,
    valueAsString: computed("valueAsString"),
    collection: collection2,
    disabled: !!disabled,
    selectValue(value2) {
      send({
        type: "ITEM.SELECT",
        value: value2
      });
    },
    setValue(value2) {
      send({
        type: "VALUE.SET",
        value: value2
      });
    },
    selectAll() {
      if (!computed("multiple")) throw new Error("[zag-js] Cannot select all items in a single-select listbox");
      send({
        type: "VALUE.SET",
        value: collection2.getValues()
      });
    },
    setHighlightedValue(value2) {
      send({
        type: "HIGHLIGHTED_VALUE.SET",
        value: value2
      });
    },
    highlightFirst() {
      send({ type: "HIGHLIGHT.FIRST" });
    },
    highlightLast() {
      send({ type: "HIGHLIGHT.LAST" });
    },
    highlightNext() {
      send({ type: "HIGHLIGHT.NEXT" });
    },
    highlightPrevious() {
      send({ type: "HIGHLIGHT.PREV" });
    },
    clearValue(value2) {
      if (value2) send({
        type: "ITEM.CLEAR",
        value: value2
      });
      else send({ type: "VALUE.CLEAR" });
    },
    getItemState,
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-orientation": prop("orientation"),
        "data-disabled": dataAttr(disabled)
      });
    },
    getInputProps(props = {}) {
      const keyboardPriority = props.keyboardPriority ?? "caret";
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        disabled,
        "data-disabled": dataAttr(disabled),
        autoComplete: "off",
        autoCorrect: "off",
        "aria-haspopup": "listbox",
        "aria-controls": getListId(scope),
        "aria-autocomplete": "list",
        "aria-activedescendant": ariaActiveDescendant,
        spellCheck: false,
        enterKeyHint: "go",
        onFocus() {
          queueMicrotask(() => {
            send({
              type: "INPUT.FOCUS",
              autoHighlight: !!props?.autoHighlight
            });
          });
        },
        onBlur() {
          send({
            type: "CONTENT.BLUR",
            src: "input"
          });
        },
        onInput(event) {
          if (!props?.autoHighlight) return;
          if (event.currentTarget.value.trim()) return;
          queueMicrotask(() => {
            send({
              type: "HIGHLIGHTED_VALUE.SET",
              value: null
            });
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const nativeEvent = getNativeEvent(event);
          const forwardEvent = () => {
            event.preventDefault();
            const keyboardEvent = new (scope.getWin()).KeyboardEvent(nativeEvent.type, nativeEvent);
            getListEl(scope)?.dispatchEvent(keyboardEvent);
          };
          switch (nativeEvent.key) {
            case "ArrowLeft":
            case "ArrowRight":
              if (!isGridCollection(collection2)) return;
              if (event.ctrlKey) return;
              if (keyboardPriority !== "navigate") return;
              forwardEvent();
              break;
            case "Home":
            case "End":
              if (keyboardPriority !== "navigate") return;
              if (highlightedValue == null && event.shiftKey) return;
              forwardEvent();
              break;
            case "ArrowDown":
            case "ArrowUp":
              forwardEvent();
              break;
            case "Enter":
              if (highlightedValue != null) {
                event.preventDefault();
                send({
                  type: "ITEM.CLICK",
                  value: highlightedValue
                });
              }
          }
        }
      });
    },
    getLabelProps() {
      return normalize.element({
        dir: prop("dir"),
        id: getLabelId(scope),
        ...parts.label.attrs(scope.id),
        "data-disabled": dataAttr(disabled)
      });
    },
    getValueTextProps() {
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled)
      });
    },
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        id: getItemId(scope, itemState.value),
        role: "option",
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        "data-value": itemState.value,
        "aria-selected": itemState.selected,
        "data-selected": dataAttr(itemState.selected),
        "data-layout": layout,
        "data-state": itemState.selected ? "checked" : "unchecked",
        "data-orientation": prop("orientation"),
        "data-highlighted": dataAttr(itemState.highlighted),
        "data-disabled": dataAttr(itemState.disabled),
        "aria-disabled": ariaAttr(itemState.disabled),
        onPointerMove(event) {
          if (!props.highlightOnHover) return;
          if (itemState.disabled || event.pointerType !== "mouse") return;
          if (getInteractionModality() !== "pointer") return;
          if (itemState.highlighted) return;
          send({
            type: "ITEM.POINTER_MOVE",
            value: itemState.value
          });
        },
        onMouseDown(event) {
          event.preventDefault();
          getListEl(scope)?.focus();
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (isDownloadingEvent(event)) return;
          if (isOpeningInNewTab(event)) return;
          if (isContextMenuEvent(event)) return;
          if (itemState.disabled) return;
          send({
            type: "ITEM.CLICK",
            value: itemState.value,
            shiftKey: event.shiftKey,
            metaKey: isCtrlOrMetaKey(event)
          });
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
        ...parts.itemIndicator.attrs(scope.id),
        "aria-hidden": true,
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
        "data-orientation": prop("orientation"),
        "data-empty": dataAttr(collection2.size === 0),
        id: getItemGroupId(scope, id),
        "aria-labelledby": getItemGroupLabelId(scope, id),
        role: "group",
        dir: prop("dir")
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        dir: prop("dir"),
        id: getContentId(scope),
        ...parts.content.attrs(scope.id),
        "data-orientation": contentState.orientation,
        "data-layout": contentState.layout,
        "data-empty": dataAttr(contentState.empty),
        onKeyDown(event) {
          if (!interactive) return;
          if (event.defaultPrevented) return;
          const target = getEventTarget(event);
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          const shiftKey = event.shiftKey;
          const keyMap = {
            ArrowUp(event2) {
              if (!isGridCollection(collection2) && prop("orientation") === "horizontal") return;
              let nextValue = null;
              if (isGridCollection(collection2) && highlightedValue) nextValue = collection2.getPreviousRowValue(highlightedValue);
              else if (highlightedValue) nextValue = collection2.getPreviousValue(highlightedValue);
              if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.lastValue;
              if (!nextValue) return;
              event2.preventDefault();
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            ArrowDown(event2) {
              if (!isGridCollection(collection2) && prop("orientation") === "horizontal") return;
              let nextValue = null;
              if (isGridCollection(collection2) && highlightedValue) nextValue = collection2.getNextRowValue(highlightedValue);
              else if (highlightedValue) nextValue = collection2.getNextValue(highlightedValue);
              if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.firstValue;
              if (!nextValue) return;
              event2.preventDefault();
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            ArrowLeft() {
              if (!isGridCollection(collection2) && prop("orientation") === "vertical") return;
              let nextValue = highlightedValue ? collection2.getPreviousValue(highlightedValue) : null;
              if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.lastValue;
              if (!nextValue) return;
              event.preventDefault();
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            ArrowRight() {
              if (!isGridCollection(collection2) && prop("orientation") === "vertical") return;
              let nextValue = highlightedValue ? collection2.getNextValue(highlightedValue) : null;
              if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.firstValue;
              if (!nextValue) return;
              event.preventDefault();
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            Home(event2) {
              if (isEditableElement(target)) return;
              event2.preventDefault();
              let nextValue = collection2.firstValue;
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            End(event2) {
              if (isEditableElement(target)) return;
              event2.preventDefault();
              let nextValue = collection2.lastValue;
              send({
                type: "NAVIGATE",
                value: nextValue,
                shiftKey
              });
            },
            Enter() {
              send({
                type: "ITEM.CLICK",
                value: highlightedValue
              });
            },
            a(event2) {
              if (isCtrlOrMetaKey(event2) && computed("multiple") && !prop("disallowSelectAll")) {
                event2.preventDefault();
                send({
                  type: "VALUE.SET",
                  value: collection2.getValues()
                });
              }
            },
            Space(event2) {
              if (isTypingAhead && prop("typeahead")) send({
                type: "CONTENT.TYPEAHEAD",
                key: event2.key
              });
              else keyMap.Enter?.(event2);
            },
            Escape(event2) {
              if (prop("deselectable") && value.length > 0) {
                event2.preventDefault();
                event2.stopPropagation();
                send({ type: "VALUE.CLEAR" });
              }
            }
          };
          const key = getEventKey(event, { dir: prop("dir") });
          const exec = key === "a" && !isCtrlOrMetaKey(event) ? void 0 : keyMap[key];
          if (exec) {
            exec(event);
            return;
          }
          if (isEditableElement(target)) return;
          if (getByTypeahead.isValidEvent(event) && prop("typeahead")) {
            send({
              type: "CONTENT.TYPEAHEAD",
              key: event.key
            });
            event.preventDefault();
          }
        }
      });
    },
    getListState,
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
      const listState = getListState();
      return normalize.element({
        dir: prop("dir"),
        id: getListId(scope),
        role: "listbox",
        ...parts.list.attrs(scope.id),
        "data-activedescendant": ariaActiveDescendant,
        "aria-activedescendant": ariaActiveDescendant,
        "data-orientation": listState.orientation,
        "aria-multiselectable": listState.multiple ? true : void 0,
        "aria-labelledby": getLabelId(scope),
        tabIndex: 0,
        "data-layout": listState.layout,
        "data-empty": dataAttr(listState.empty),
        style: { "--column-count": isGridCollection(collection2) ? collection2.columnCount : 1 },
        onFocus() {
          send({ type: "CONTENT.FOCUS" });
        },
        onBlur() {
          send({ type: "CONTENT.BLUR" });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+listbox@2.0.0-next.4/node_modules/@zag-js/listbox/dist/listbox.machine.mjs
var { createMachine } = setup();
var machine = createMachine({
  props({ props }) {
    return {
      loopFocus: false,
      defaultValue: [],
      multiple: false,
      typeahead: true,
      collection: collection.empty(),
      orientation: "vertical",
      selectionMode: "single",
      ...props
    };
  },
  context({ prop, bindable, getContext }) {
    const initialValue = prop("value") ?? prop("defaultValue") ?? [];
    const initialSelectedItems = prop("collection").findMany(initialValue);
    return {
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
            items: proposed.selectedItems
          });
        }
      })),
      highlightedValue: bindable(() => ({
        defaultValue: prop("defaultHighlightedValue") || null,
        value: prop("highlightedValue"),
        sync: true,
        onChange(value) {
          prop("onHighlightChange")?.({
            highlightedValue: value,
            highlightedItem: prop("collection").find(value),
            highlightedIndex: prop("collection").indexOf(value)
          });
        }
      })),
      highlightedItem: bindable(() => ({ defaultValue: null })),
      selectedItemMap: bindable(() => {
        return { defaultValue: createSelectedItemMap({
          selectedItems: initialSelectedItems,
          collection: prop("collection")
        }) };
      }),
      focused: bindable(() => ({
        sync: true,
        defaultValue: false
      }))
    };
  },
  refs() {
    return {
      typeahead: { ...getByTypeahead.defaultOptions },
      focusVisible: false,
      inputState: {
        autoHighlight: false,
        focused: false
      },
      anchorValue: null,
      currentValue: null
    };
  },
  computed: {
    hasSelectedItems: ({ context }) => context.get("value").length > 0,
    isTypingAhead: ({ refs }) => refs.get("typeahead").keysSoFar !== "",
    isInteractive: ({ prop }) => !prop("disabled"),
    selection: ({ context, prop }) => {
      const selection = new Selection(context.get("value"));
      selection.selectionMode = prop("selectionMode");
      selection.deselectable = !!prop("deselectable");
      return selection;
    },
    multiple: ({ prop }) => prop("selectionMode") === "multiple" || prop("selectionMode") === "extended",
    selectedItems: ({ context, prop }) => resolveSelectedItems({
      values: context.get("value"),
      collection: prop("collection"),
      selectedItemMap: context.get("selectedItemMap")
    }),
    valueAsString: ({ computed, prop }) => prop("collection").stringifyItems(computed("selectedItems"))
  },
  initialState() {
    return "idle";
  },
  watch({ context, prop, track, action }) {
    track([() => context.get("value").toString()], () => {
      action(["syncSelectedItems"]);
    });
    track([() => context.get("highlightedValue")], () => {
      action(["syncHighlightedItem"]);
    });
    track([() => prop("collection").toString()], () => {
      action(["syncHighlightedValue"]);
    });
  },
  effects: ["trackFocusVisible"],
  on: {
    "HIGHLIGHTED_VALUE.SET": { actions: ["setHighlightedItem"] },
    "ITEM.SELECT": { actions: ["selectItem"] },
    "ITEM.CLEAR": { actions: ["clearItem"] },
    "VALUE.SET": { actions: ["setSelectedItems", "clearRangeEnd"] },
    "VALUE.CLEAR": { actions: ["clearSelectedItems", "clearRangeEnd"] },
    "HIGHLIGHT.FIRST": { actions: ["highlightFirstValue"] },
    "HIGHLIGHT.LAST": { actions: ["highlightLastValue"] },
    "HIGHLIGHT.NEXT": { actions: ["highlightNextValue"] },
    "HIGHLIGHT.PREV": { actions: ["highlightPreviousValue"] }
  },
  states: { idle: {
    effects: ["scrollToHighlightedItem"],
    on: {
      "INPUT.FOCUS": { actions: ["setFocused", "setInputState"] },
      "CONTENT.FOCUS": [{
        guard: "hasHighlightedValue",
        actions: ["setFocused"]
      }, { actions: ["setFocused", "setDefaultHighlightedValue"] }],
      "CONTENT.BLUR": { actions: ["clearFocused", "clearInputState"] },
      "ITEM.CLICK": { actions: ["setHighlightedItem", "selectHighlightedItem"] },
      "CONTENT.TYPEAHEAD": { actions: ["setFocused", "highlightMatchingItem"] },
      "ITEM.POINTER_MOVE": { actions: ["highlightItem"] },
      "ITEM.POINTER_LEAVE": { actions: ["clearHighlightedItem"] },
      NAVIGATE: { actions: [
        "setFocused",
        "setHighlightedItem",
        "selectWithKeyboard"
      ] }
    }
  } },
  implementations: {
    guards: { hasHighlightedValue: ({ context }) => context.get("highlightedValue") != null },
    effects: {
      trackFocusVisible: ({ scope, refs }) => {
        return trackFocusVisible({
          root: scope.getRootNode?.(),
          onChange(details) {
            refs.set("focusVisible", details.isFocusVisible);
          }
        });
      },
      scrollToHighlightedItem({ context, prop, scope }) {
        const exec = (immediate) => {
          const highlightedValue = context.get("highlightedValue");
          if (highlightedValue == null) return;
          if (getInteractionModality() === "pointer") return;
          const listEl2 = getListEl(scope);
          const scrollToIndexFn = prop("scrollToIndexFn");
          if (scrollToIndexFn) {
            const highlightedIndex = prop("collection").indexOf(highlightedValue);
            scrollToIndexFn?.({
              index: highlightedIndex,
              immediate,
              getElement() {
                return getItemEl(scope, highlightedValue);
              }
            });
            return;
          }
          const itemEl = getItemEl(scope, highlightedValue);
          scrollToNearest(itemEl, { rootEl: listEl2 });
        };
        const rafCleanup = raf(() => {
          setInteractionModality("virtual");
          exec(true);
        });
        const listEl = () => getListEl(scope);
        const observerCleanup = observeAttributes(listEl, {
          defer: true,
          attributes: ["data-activedescendant"],
          callback() {
            exec(false);
          }
        });
        return () => {
          rafCleanup();
          observerCleanup();
        };
      }
    },
    actions: {
      selectHighlightedItem({ context, prop, event, computed, refs }) {
        const value = event.value ?? context.get("highlightedValue");
        const collection2 = prop("collection");
        if (value == null || !collection2.has(value)) return;
        const selection = computed("selection");
        const anchorValue = refs.get("anchorValue");
        if (event.shiftKey && computed("multiple") && anchorValue != null) {
          const next = selection.extendSelection(collection2, anchorValue, value, refs.get("currentValue"));
          invokeOnSelect(selection, next, prop("onSelect"));
          context.set("value", Array.from(next));
          refs.set("currentValue", value);
        } else {
          const next = selection.select(collection2, value, event.metaKey);
          invokeOnSelect(selection, next, prop("onSelect"));
          context.set("value", Array.from(next));
          refs.set("anchorValue", value);
          refs.set("currentValue", value);
        }
      },
      selectWithKeyboard({ context, prop, event, computed, refs }) {
        const selection = computed("selection");
        const collection2 = prop("collection");
        const anchorValue = refs.get("anchorValue");
        if (event.shiftKey && computed("multiple") && anchorValue != null) {
          const next = selection.extendSelection(collection2, anchorValue, event.value, refs.get("currentValue"));
          invokeOnSelect(selection, next, prop("onSelect"));
          context.set("value", Array.from(next));
          refs.set("currentValue", event.value);
          return;
        }
        refs.set("anchorValue", event.value);
        refs.set("currentValue", event.value);
        if (prop("selectOnHighlight")) {
          const next = selection.replaceSelection(collection2, event.value);
          invokeOnSelect(selection, next, prop("onSelect"));
          context.set("value", Array.from(next));
        }
      },
      highlightItem({ context, event }) {
        context.set("highlightedValue", event.value);
      },
      highlightMatchingItem({ context, prop, event, refs }) {
        const value = prop("collection").search(event.key, {
          state: refs.get("typeahead"),
          currentValue: context.get("highlightedValue")
        });
        if (value == null) return;
        context.set("highlightedValue", value);
      },
      setHighlightedItem({ context, event }) {
        context.set("highlightedValue", event.value);
      },
      highlightFirstValue({ context, prop }) {
        context.set("highlightedValue", prop("collection").firstValue ?? null);
      },
      highlightLastValue({ context, prop }) {
        context.set("highlightedValue", prop("collection").lastValue ?? null);
      },
      highlightNextValue({ context, prop }) {
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        let nextValue = null;
        if (isGridCollection(collection2) && highlightedValue) nextValue = collection2.getNextRowValue(highlightedValue);
        else if (highlightedValue) nextValue = collection2.getNextValue(highlightedValue);
        if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.firstValue;
        if (!nextValue) return;
        context.set("highlightedValue", nextValue);
      },
      highlightPreviousValue({ context, prop }) {
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        let nextValue = null;
        if (isGridCollection(collection2) && highlightedValue) nextValue = collection2.getPreviousRowValue(highlightedValue);
        else if (highlightedValue) nextValue = collection2.getPreviousValue(highlightedValue);
        if (!nextValue && (prop("loopFocus") || !highlightedValue)) nextValue = collection2.lastValue;
        if (!nextValue) return;
        context.set("highlightedValue", nextValue);
      },
      clearHighlightedItem({ context }) {
        context.set("highlightedValue", null);
      },
      clearRangeEnd({ refs }) {
        refs.set("currentValue", null);
      },
      selectItem({ context, prop, event, computed }) {
        const collection2 = prop("collection");
        const selection = computed("selection");
        const next = selection.select(collection2, event.value);
        invokeOnSelect(selection, next, prop("onSelect"));
        context.set("value", Array.from(next));
      },
      clearItem({ context, event, computed }) {
        const value = computed("selection").deselect(event.value);
        context.set("value", Array.from(value));
      },
      setSelectedItems({ context, event }) {
        context.set("value", event.value);
      },
      clearSelectedItems({ context }) {
        context.set("value", []);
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
      syncHighlightedValue({ context, prop, refs }) {
        const collection2 = prop("collection");
        const highlightedValue = context.get("highlightedValue");
        const { autoHighlight } = refs.get("inputState");
        const anchorValue = refs.get("anchorValue");
        if (anchorValue != null && !collection2.has(anchorValue)) {
          refs.set("anchorValue", null);
          refs.set("currentValue", null);
        }
        if (autoHighlight) {
          queueMicrotask(() => {
            context.set("highlightedValue", prop("collection").firstValue ?? null);
          });
          return;
        }
        if (highlightedValue != null && !collection2.has(highlightedValue)) queueMicrotask(() => {
          context.set("highlightedValue", null);
        });
      },
      setFocused({ context }) {
        context.set("focused", true);
      },
      setDefaultHighlightedValue({ context, prop }) {
        const collection2 = prop("collection");
        const [firstSelected] = collection2.sort(context.get("value"));
        const firstValue = firstSelected ?? collection2.firstValue;
        if (firstValue != null) context.set("highlightedValue", firstValue);
      },
      clearFocused({ context }) {
        context.set("focused", false);
      },
      setInputState({ refs, event }) {
        refs.set("inputState", {
          autoHighlight: !!event.autoHighlight,
          focused: true
        });
      },
      clearInputState({ refs }) {
        refs.set("inputState", {
          autoHighlight: false,
          focused: false
        });
      }
    }
  }
});
var diff = (a, b) => {
  const result = new Set(a);
  for (const item of b) result.delete(item);
  return result;
};
function invokeOnSelect(current, next, onSelect) {
  const added = diff(next, current);
  for (const item of added) onSelect?.({ value: item });
}

// lib/list-collection.ts
function itemValue(item) {
  return item.value ?? "";
}
function itemsMembershipKey(items) {
  return items.map((item) => itemValue(item)).join("\0");
}
function zagListCollectionConfig(items, hasGroups) {
  if (hasGroups) {
    return {
      items,
      itemToValue: (item) => itemValue(item),
      itemToString: (item) => item.label,
      isItemDisabled: (item) => !!item.disabled,
      groupBy: (item) => item.group ?? ""
    };
  }
  return {
    items,
    itemToValue: (item) => itemValue(item),
    itemToString: (item) => item.label,
    isItemDisabled: (item) => !!item.disabled
  };
}
function buildCollection(items, hasGroups) {
  return collection(zagListCollectionConfig(items, hasGroups));
}
function readItemsJson(el) {
  return el.getAttribute("data-items") ?? "[]";
}
function parseItemsJson(raw) {
  return safeParseJson(raw, []);
}
function itemsHaveGroups(items) {
  return items.some((item) => Boolean(item.group));
}
function readItems(el) {
  const json = readItemsJson(el);
  const items = parseItemsJson(json);
  return { json, items, hasGroups: itemsHaveGroups(items) };
}
function applyItems(host, items, hasGroups = itemsHaveGroups(items)) {
  host.hasGroups = hasGroups;
  if (host.setAllOptions) {
    host.setAllOptions(items);
  } else if (host.setOptions) {
    host.setOptions(items);
  }
}
function refreshItemsIfChanged(el, state, host) {
  const json = readItemsJson(el);
  if (json === state.lastItemsJson) return false;
  state.lastItemsJson = json;
  const items = parseItemsJson(json);
  applyItems(host, items);
  return true;
}

// lib/collection-hook.ts
function firstSelectedValue(values) {
  return values.length > 0 ? String(values[0]) : null;
}
function redirectCollectionItem(el, scope, value, liveSocket) {
  if (!value) return false;
  const itemEl = el.querySelector(
    `[data-${scope}-item][data-value="${CSS.escape(value)}"]`
  );
  return performRedirect(readDomItemRedirect(itemEl, value), { liveSocket });
}
function initCollectionItems(el, state) {
  const result = readItems(el);
  state.lastItemsJson = result.json;
  return result;
}

export {
  anatomy,
  collection,
  connect,
  machine,
  itemValue,
  itemsMembershipKey,
  zagListCollectionConfig,
  buildCollection,
  parseItemsJson,
  applyItems,
  refreshItemsIfChanged,
  firstSelectedValue,
  redirectCollectionItem,
  initCollectionItems
};
