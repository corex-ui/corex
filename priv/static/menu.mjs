import {
  trackPopup
} from "./chunks/chunk-OTWAXN65.mjs";
import "./chunks/chunk-XWSQJ2K6.mjs";
import {
  LONG_PRESS_STYLE,
  trackLongPress
} from "./chunks/chunk-MMEKNY5T.mjs";
import "./chunks/chunk-OVJO4I7W.mjs";
import "./chunks/chunk-EC2CDZ7M.mjs";
import {
  getInitialFocus,
  isValidTabEvent
} from "./chunks/chunk-CGXNHQNC.mjs";
import {
  getPlacement,
  getPlacementDetails,
  getPlacementSide,
  getPlacementStyles
} from "./chunks/chunk-YC7JDNXY.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissable
} from "./chunks/chunk-MS556G77.mjs";
import "./chunks/chunk-QW53NIRO.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-AHOFB7YW.mjs";
import {
  redirectCollectionItem
} from "./chunks/chunk-M3AV7ZSA.mjs";
import {
  createTypeahead,
  findByText
} from "./chunks/chunk-A2K7H5C6.mjs";
import "./chunks/chunk-C6S26R7F.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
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
  getAdjacentTabbable
} from "./chunks/chunk-WRY7JOVA.mjs";
import {
  resizeObserverBorderBox
} from "./chunks/chunk-PQOQYG4U.mjs";
import {
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addGlobalEvent,
  ariaAttr,
  canPushEvent,
  cast,
  clickIfLink,
  contains,
  createAnatomy,
  createGuards,
  createMachine,
  createSharedMutationObserver,
  createZagLiveHook,
  dataAttr,
  escapeSelectorValue,
  getBoolean,
  getDir,
  getElementPolygon,
  getElementText,
  getEventKey,
  getEventPoint,
  getEventTarget,
  getModifierKeys,
  getPopupActivationDirection,
  getString,
  getWindow,
  hasProp,
  isAnchorElement,
  isComposingEvent,
  isContextMenuEvent,
  isDownloadingEvent,
  isEditableElement,
  isEqual,
  isFunction,
  isHTMLElement,
  isModifierKey,
  isOpeningInNewTab,
  isPointInPolygon,
  isPrintableKey,
  isWebKit,
  mergeProps,
  partSelector,
  raf,
  waitForAnimationEnd,
  whenNode
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.anatomy.mjs
var anatomy = createAnatomy("menu").parts("arrow", "arrowTip", "content", "contextTrigger", "empty", "indicator", "input", "item", "itemGroup", "itemGroupLabel", "itemIndicator", "itemText", "list", "positioner", "separator", "trigger", "triggerItem", "viewport");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.dom.mjs
var getTriggerId = (ctx, value) => {
  const customId = ctx.ids?.trigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `${ctx.id}:trigger:${value}` : `${ctx.id}:trigger`;
};
var getContextTriggerId = (ctx, value) => {
  const customId = ctx.ids?.contextTrigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `${ctx.id}:ctx-trigger:${value}` : `${ctx.id}:ctx-trigger`;
};
var getContentId = (ctx, value) => {
  const id = ctx.ids?.content ?? `${ctx.id}:content`;
  return value != null ? `${id}:${value}` : id;
};
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getListId = (ctx, value) => {
  const id = ctx.ids?.list ?? `${ctx.id}:list`;
  return value != null ? `${id}:${value}` : id;
};
var getGroupId = (ctx, id) => ctx.ids?.group?.(id) ?? `${ctx.id}:group:${id}`;
var getItemId = (ctx, id) => `${ctx.id}:${id}`;
var getItemValue = (el) => el?.dataset.value ?? null;
var getGroupLabelId = (ctx, id) => ctx.ids?.groupLabel?.(id) ?? `${ctx.id}:group-label:${id}`;
var getContentEl = (ctx, value) => {
  const selector = ctx.selector(parts.content);
  if (value == null) return ctx.query(selector);
  return ctx.query(`${selector}[data-value="${escapeSelectorValue(value)}"]`) ?? ctx.query(`${selector}:not([data-value])`);
};
var getViewportEl = (ctx) => ctx.query(ctx.selector(parts.viewport));
var getLayerEl = (ctx, value) => getViewportEl(ctx) ?? getContentEl(ctx, value);
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getListEl = (ctx, contentEl) => contentEl?.querySelector(ctx.selector(parts.list)) ?? null;
var getMenubarEl = (ctx, rootId) => rootId ? ctx.getById(rootId) : null;
var dispatchMenubarEvent = (menubarEl, type, detail) => {
  const win = getWindow(menubarEl);
  menubarEl.dispatchEvent(new win.CustomEvent(type, { detail }));
};
var getItemEl = (ctx, value, triggerValue) => {
  if (!value) return null;
  const selector = `${ctx.selector(parts.item)}[data-value="${escapeSelectorValue(value)}"]`;
  return getListEl(ctx, getContentEl(ctx, triggerValue))?.querySelector(selector) ?? ctx.query(selector);
};
var getArrowEl = (ctx) => ctx.query(ctx.selector(parts.arrow));
var getContextTriggerEl = (ctx) => ctx.query(ctx.selector(parts.contextTrigger));
var getTriggerEls = (ctx) => ctx.queryAll(ctx.selector(parts.trigger));
var getContextTriggerEls = (ctx) => ctx.queryAll(ctx.selector(parts.contextTrigger));
var getTriggerItemEl = (ctx) => ctx.query(ctx.selector(parts.triggerItem));
var getActiveTriggerEl = (ctx, value) => {
  if (value == null) return getTriggerEl(ctx) ?? getTriggerItemEl(ctx) ?? getTriggerEls(ctx)[0];
  return ctx.query(`${ctx.selector(parts.trigger)}[data-value="${escapeSelectorValue(value)}"]`) ?? ctx.query(`${ctx.selector(parts.triggerItem)}[data-value="${escapeSelectorValue(value)}"]`);
};
var getElements = (ctx, triggerValue) => {
  const selector = `[data-menu-item="${escapeSelectorValue(ctx.id)}"]:not([data-disabled])`;
  const listEl = getListEl(ctx, getContentEl(ctx, triggerValue));
  return listEl ? Array.from(listEl.querySelectorAll(selector)) : [];
};
var isMatch = (el, value) => {
  if (!value) return false;
  return el.id === value || el.dataset.value === value;
};
var getElemByKey = (ctx, opts) => {
  const items = getElements(ctx, opts.triggerValue);
  return findByText(items, opts.typeahead.type(opts.key), {
    activeIndex: items.findIndex((el) => isMatch(el, opts.value)),
    itemToString: getElementText
  });
};
var isTargetDisabled = (v) => {
  return isHTMLElement(v) && (v.dataset.disabled === "" || v.hasAttribute("disabled"));
};
var isTriggerItem = (el) => {
  return !!el?.getAttribute("role")?.startsWith("menuitem") && !!el?.hasAttribute("data-controls");
};
var itemSelectEvent = "menu:select";
function dispatchSelectionEvent(el, value) {
  if (!el) return;
  const event = new (getWindow(el)).CustomEvent(itemSelectEvent, { detail: { value } });
  el.dispatchEvent(event);
}
function getPortaledContentEl(service) {
  const { scope, context } = service;
  const triggerValue = context.get("triggerValue");
  return getLayerEl(scope, triggerValue) ?? scope.getDoc().getElementById(getContentId(scope, triggerValue));
}
function isTargetWithinMenuTree(target, children) {
  if (!isHTMLElement(target)) return false;
  for (const id in children) {
    const child = children[id];
    const childContent = getPortaledContentEl(child);
    if (childContent && contains(childContent, target)) return true;
    const nested = child.refs.get("children");
    if (Object.keys(nested).length > 0 && isTargetWithinMenuTree(target, nested)) return true;
  }
  return false;
}
function isFocusHeldBySubmenuOf(target, children) {
  if (!isHTMLElement(target)) return false;
  for (const id in children) {
    const child = children[id];
    if (target.id !== getTriggerId(child.scope)) continue;
    if (!child.state.hasTag("open")) return false;
    return isTargetWithinMenuTree(child.scope.getActiveElement(), { [id]: child });
  }
  return false;
}
function dispatchClickWithModifiers(el, event) {
  const win = getWindow(el);
  const { ctrlKey, metaKey, shiftKey, altKey } = event;
  el.dispatchEvent(new win.MouseEvent("click", {
    bubbles: true,
    cancelable: true,
    ctrlKey,
    metaKey,
    shiftKey,
    altKey
  }));
}
var getItemCloseOnSelect = (el) => {
  const value = el.dataset.closeOnSelect;
  return value == null ? void 0 : value === "true";
};

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.utils.mjs
function isTreeDismissable(parent, details) {
  for (let menu = parent; menu; menu = menu.refs.get("parent")) if (!isDismissable(menu.prop("dismissable"), details)) return false;
  return true;
}
function closeRootMenu(ctx) {
  let parent = ctx.parent;
  while (parent && parent.context.get("isSubmenu")) parent = parent.refs.get("parent");
  parent?.send({
    type: "CLOSE",
    src: ctx.src,
    pointer: ctx.pointer
  });
}
function getTreeMenubar(service) {
  let root = service;
  while (root.context.get("isSubmenu")) {
    const parent = root.refs.get("parent");
    if (!parent) break;
    root = parent;
  }
  const menubar = root.prop("menubar");
  return {
    rootEl: getMenubarEl(root.scope, menubar?.rootId),
    orientation: menubar?.orientation ?? "horizontal"
  };
}
function isWithinPolygon(polygon, point) {
  if (!polygon) return false;
  return isPointInPolygon(polygon, point);
}
function resolveItemId(children, value, scope) {
  const hasChildren = Object.keys(children).length > 0;
  if (!value) return null;
  if (!hasChildren) return getItemId(scope, value);
  for (const id in children) {
    const childMenu = children[id];
    const childTriggerId = getTriggerId(childMenu.scope);
    if (childTriggerId === value) return childTriggerId;
  }
  return getItemId(scope, value);
}
function setParentRoutingLock(parent, locked) {
  if (!parent) return;
  parent.refs.set("pointerRoutingLocked", locked);
  parent.context.set("pointerRoutingMode", locked ? "locked" : "interactive");
}
function isHighlightedItemSubmenuOpen(parent) {
  const highlighted = parent.context.get("highlightedValue");
  if (!highlighted) return false;
  const children = parent.refs.get("children");
  for (const id in children) {
    const child = children[id];
    if (!child.state.hasTag("open")) continue;
    if (getTriggerId(child.scope) === highlighted) return true;
  }
  return false;
}
function unlockParentAfterChildClose(parent, childIsSubmenu) {
  if (!parent) return;
  if (parent.refs.get("pointerRoutingLocked")) return;
  if (childIsSubmenu && isHighlightedItemSubmenuOpen(parent)) return;
  setParentRoutingLock(parent, false);
}
function unlockParentOnSubmenuClose(parent) {
  if (!parent) return;
  if (!isHighlightedItemSubmenuOpen(parent)) setParentRoutingLock(parent, false);
}
function getEdgeValue(scope, triggerValue, collection, edge) {
  if (collection) return edge === "first" ? collection.firstValue : collection.lastValue;
  const items = getElements(scope, triggerValue);
  return getItemValue(edge === "first" ? items[0] : items[items.length - 1]);
}
function getAdjacentValue(scope, triggerValue, collection, value, step) {
  const edge = step > 0 ? "first" : "last";
  if (collection) {
    if (!collection.has(value)) return getEdgeValue(scope, triggerValue, collection, edge);
    return step > 0 ? collection.getNextValue(value) : collection.getPreviousValue(value);
  }
  const items = getElements(scope, triggerValue);
  const index = items.findIndex((el) => getItemValue(el) === value);
  if (index === -1) return getEdgeValue(scope, triggerValue, collection, edge);
  return getItemValue(items[index + step]);
}
function getPageValue(scope, triggerValue, collection, value, step) {
  const edge = step > 0 ? "first" : "last";
  if (collection) {
    if (!collection.has(value)) return getEdgeValue(scope, triggerValue, collection, edge);
    return step > 0 ? collection.getNextValue(value, step, true) ?? collection.lastValue : collection.getPreviousValue(value, -step, true) ?? collection.firstValue;
  }
  const items = getElements(scope, triggerValue);
  const index = items.findIndex((el) => getItemValue(el) === value);
  if (index === -1) return getEdgeValue(scope, triggerValue, collection, edge);
  return getItemValue(items[Math.min(Math.max(index + step, 0), items.length - 1)]);
}
function hasItemValue(scope, triggerValue, collection, value) {
  if (value == null) return false;
  if (collection) return collection.has(value);
  return getElements(scope, triggerValue).some((el) => getItemValue(el) === value);
}

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.style.mjs
function getViewportSizeStyle(size) {
  if (!size) return {};
  return {
    "--viewport-width": `${size.width}px`,
    "--viewport-height": `${size.height}px`,
    width: "var(--viewport-width)",
    height: "var(--viewport-height)"
  };
}
function getViewportStyle(side) {
  return {
    position: "absolute",
    width: "var(--viewport-width)",
    height: "var(--viewport-height)",
    top: side === "top" ? void 0 : "0px",
    bottom: side === "top" ? "0px" : void 0,
    left: side === "left" ? void 0 : "0px",
    right: side === "left" ? "0px" : void 0
  };
}

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.connect.mjs
function connect(service, normalize) {
  const { context, send, state, computed, prop, scope, refs } = service;
  const layer = context.get("layer");
  const open = state.hasTag("open");
  const isSubmenu = context.get("isSubmenu");
  const isInMenubar = computed("isInMenubar");
  const instant = context.get("instant");
  const menubarDisabled = computed("menubarDisabled");
  const menubarActiveId = prop("menubar")?.activeId;
  const menubarRootId = prop("menubar")?.rootId;
  const isVerticalMenubar = isInMenubar && prop("menubar")?.orientation === "vertical";
  const isTypingAhead = computed("isTypingAhead");
  const isDialog = prop("popupType") === "dialog";
  const currentPlacement = context.get("currentPlacement");
  const { side: currentPlacementSide, align: currentPlacementAlign } = getPlacementDetails(currentPlacement);
  const anchorPoint = context.get("anchorPoint");
  const highlightedValue = context.get("highlightedValue");
  const triggerValue = context.get("triggerValue");
  const activationDirection = context.get("activationDirection");
  const transitioning = context.get("transitioning");
  const viewportRendered = context.get("viewportRendered");
  const labelledBy = anchorPoint ? getContextTriggerId(scope, triggerValue ?? void 0) : getTriggerId(scope, triggerValue ?? void 0);
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getItemState(props) {
    return {
      id: getItemId(scope, props.value),
      disabled: !!props.disabled,
      highlighted: highlightedValue === props.value
    };
  }
  function getTriggerState(props = {}) {
    const { value } = props;
    const current = value == null ? false : triggerValue === value;
    return {
      value,
      current,
      open: value == null ? open : open && current,
      disabled: !!menubarDisabled
    };
  }
  function getPositionerState() {
    return {
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      transitioning,
      instant
    };
  }
  function getContentState(props = {}) {
    const { value } = props;
    return {
      open: value == null ? open : triggerValue === value,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign,
      instant,
      activationDirection
    };
  }
  function getViewportState() {
    return {
      open,
      instant,
      side: currentPlacementSide,
      align: currentPlacementAlign,
      activationDirection,
      transitioning
    };
  }
  function getOptionItemProps(props) {
    const valueText = props.valueText ?? props.value;
    return {
      ...props,
      id: props.value,
      valueText
    };
  }
  function getOptionItemState(props) {
    return {
      ...getItemState(getOptionItemProps(props)),
      checked: !!props.checked
    };
  }
  function getItemProps(props) {
    const { closeOnSelect, valueText, value } = props;
    const itemState = getItemState(props);
    const id = getItemId(scope, value);
    return normalize.element({
      ...parts.item.attrs(scope.id),
      id,
      role: "menuitem",
      "aria-disabled": ariaAttr(itemState.disabled),
      "data-disabled": dataAttr(itemState.disabled),
      "data-highlighted": dataAttr(itemState.highlighted),
      "aria-selected": isDialog && itemState.highlighted && context.get("isWebKit") ? true : void 0,
      "data-value": value,
      "data-valuetext": valueText,
      "data-close-on-select": closeOnSelect == null ? void 0 : String(closeOnSelect),
      onDragStart(event) {
        if (event.currentTarget.matches("a[href]")) event.preventDefault();
      },
      onPointerMove(event) {
        if (itemState.disabled) return;
        if (event.pointerType !== "mouse") return;
        if (getInteractionModality() !== "pointer") return;
        const target = event.currentTarget;
        if (itemState.highlighted) return;
        const point = getEventPoint(event);
        send({
          type: "ITEM_POINTERMOVE",
          id,
          target,
          closeOnSelect,
          point
        });
      },
      onPointerLeave(event) {
        if (itemState.disabled) return;
        if (event.pointerType !== "mouse") return;
        if (getInteractionModality() !== "pointer") return;
        const target = event.currentTarget;
        send({
          type: "ITEM_POINTERLEAVE",
          id,
          target,
          closeOnSelect
        });
      },
      onPointerDown(event) {
        if (itemState.disabled) return;
        const target = event.currentTarget;
        send({
          type: "ITEM_POINTERDOWN",
          target,
          id,
          closeOnSelect
        });
      },
      onClick(event) {
        if (isDownloadingEvent(event)) return;
        if (isOpeningInNewTab(event)) return;
        if (itemState.disabled) return;
        const target = event.currentTarget;
        send({
          type: "ITEM_CLICK",
          target,
          id,
          value,
          closeOnSelect,
          modifiers: getModifierKeys(event),
          src: "item-select",
          pointer: getInteractionModality() === "pointer"
        });
      }
    });
  }
  return {
    highlightedValue,
    open,
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open",
        ...reason === "trigger-hover" && (nextOpen ? { focus: false } : { restoreFocus: false })
      });
    },
    triggerValue,
    activationDirection,
    getContentValues() {
      const previousValue = context.get("previousTriggerValue");
      const values = [];
      if (previousValue != null && previousValue !== triggerValue) values.push(previousValue);
      if (triggerValue != null) values.push(triggerValue);
      return values;
    },
    setTriggerValue(value) {
      send({
        type: "TRIGGER_VALUE.SET",
        value
      });
    },
    setHighlightedValue(value) {
      send({
        type: "HIGHLIGHTED.SET",
        value
      });
    },
    setParent(parent) {
      send({
        type: "PARENT.SET",
        value: parent,
        id: parent.prop("id")
      });
    },
    setChild(child) {
      send({
        type: "CHILD.SET",
        value: child,
        id: child.prop("id")
      });
    },
    removeChild(child) {
      send({
        type: "CHILD.REMOVE",
        value: child,
        id: child.prop("id")
      });
    },
    reposition(options = {}) {
      send({
        type: "POSITIONING.SET",
        options
      });
    },
    addItemListener(props) {
      const node = scope.getById(props.id);
      if (!node) return;
      const listener = () => props.onSelect?.();
      node.addEventListener(itemSelectEvent, listener);
      return () => node.removeEventListener(itemSelectEvent, listener);
    },
    getContextTriggerProps(props = {}) {
      const { value } = props;
      const current = value == null ? false : triggerValue === value;
      const contextTriggerId = getContextTriggerId(scope, value);
      return normalize.element({
        ...parts.contextTrigger.attrs(scope.id),
        dir: prop("dir"),
        id: contextTriggerId,
        "data-value": value,
        "data-current": dataAttr(current),
        "data-state": open ? "open" : "closed",
        onPointerDown(event) {
          if (event.pointerType === "mouse") return;
          const point = getEventPoint(event);
          send({
            type: "CONTEXT_MENU_START",
            point,
            value,
            pointerId: event.pointerId,
            src: "context-menu"
          });
        },
        onContextMenu(event) {
          const keyboard = isKeyboardContextMenu(event);
          const point = keyboard ? getElementRect(event.currentTarget) : getEventPoint(event);
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "CONTEXT_MENU",
            point,
            value,
            keyboard,
            src: "context-menu"
          });
          event.preventDefault();
        },
        style: LONG_PRESS_STYLE
      });
    },
    getTriggerItemProps(childApi) {
      const triggerProps = childApi.getTriggerProps();
      return mergeProps(getItemProps({ value: triggerProps.id }), triggerProps);
    },
    getTriggerState,
    getTriggerProps(props = {}) {
      const { value } = props;
      const triggerState = getTriggerState(props);
      const { current } = triggerState;
      const triggerId = getTriggerId(scope, value);
      return normalize.button({
        ...isSubmenu ? parts.triggerItem.attrs(scope.id) : parts.trigger.attrs(scope.id),
        role: isInMenubar ? "menuitem" : void 0,
        tabIndex: isInMenubar ? menubarActiveId === triggerId ? 0 : -1 : void 0,
        disabled: triggerState.disabled || void 0,
        "aria-disabled": triggerState.disabled || void 0,
        "data-disabled": triggerState.disabled ? "" : void 0,
        "data-placement": currentPlacement,
        "data-side": currentPlacementSide,
        "data-align": currentPlacementAlign,
        type: "button",
        dir: prop("dir"),
        id: triggerId,
        ...value != null && {
          "data-value": value,
          "data-current": dataAttr(current)
        },
        "aria-haspopup": isDialog ? "dialog" : "menu",
        "aria-controls": getContentId(scope, viewportRendered ? value : null),
        "data-controls": getContentId(scope, viewportRendered ? value : null),
        "aria-expanded": triggerState.open,
        "data-state": triggerState.open ? "open" : "closed",
        onPointerMove(event) {
          if (event.pointerType !== "mouse") return;
          if (isTargetDisabled(event.currentTarget) || !isSubmenu) return;
          const point = getEventPoint(event);
          send({
            type: "TRIGGER_POINTERMOVE",
            target: event.currentTarget,
            point
          });
        },
        onPointerLeave(event) {
          if (isTargetDisabled(event.currentTarget)) return;
          if (event.pointerType !== "mouse") return;
          if (!isSubmenu) return;
          setParentRoutingLock(service.refs.get("parent"), true);
          const point = getEventPoint(event);
          send({
            type: "TRIGGER_POINTERLEAVE",
            target: event.currentTarget,
            point,
            src: "trigger-hover"
          });
        },
        onPointerDown(event) {
          refs.set("pointerType", event.pointerType);
          if (isTargetDisabled(event.currentTarget)) return;
          if (isContextMenuEvent(event)) return;
          if (isSubmenu) event.preventDefault();
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (isTargetDisabled(event.currentTarget)) return;
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "TRIGGER_CLICK",
            target: event.currentTarget,
            value,
            pointerType: getPointerType(event),
            src: "trigger-click"
          });
        },
        onPointerEnter(event) {
          if (event.pointerType !== "mouse") return;
          if (!isInMenubar || open) return;
          if (isTargetDisabled(event.currentTarget)) return;
          if (getMenubarEl(scope, menubarRootId)?.dataset.hasOpenMenu === "true") send({
            type: "OPEN",
            instant: true,
            src: "trigger-hover"
          });
        },
        onBlur() {
          send({ type: "TRIGGER_BLUR" });
        },
        onFocus() {
          send({ type: "TRIGGER_FOCUS" });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isTargetDisabled(event.currentTarget)) return;
          if (open && !isSubmenu && isPrintableKey(event) && event.key !== " " && !isModifierKey(event)) {
            getInputEl(scope)?.focus({ preventScroll: true });
            return;
          }
          const toolbar = event.currentTarget.closest("[role=toolbar]");
          const opensSideways = isVerticalMenubar || toolbar?.getAttribute("aria-orientation") === "vertical";
          const keyMap = {
            Enter() {
              send({
                type: "ARROW_DOWN",
                src: "trigger-click",
                value
              });
            },
            Space() {
              send({
                type: "ARROW_DOWN",
                src: "trigger-click",
                value
              });
            }
          };
          if (opensSideways) keyMap.ArrowRight = () => send({
            type: "ARROW_DOWN",
            value,
            src: "arrow-key"
          });
          else {
            keyMap.ArrowDown = () => send({
              type: "ARROW_DOWN",
              value,
              src: "arrow-key"
            });
            keyMap.ArrowUp = () => send({
              type: "ARROW_UP",
              value,
              src: "arrow-key"
            });
          }
          const exec = keyMap[getEventKey(event, {
            orientation: opensSideways ? "horizontal" : "vertical",
            dir: prop("dir")
          })];
          if (exec) {
            event.preventDefault();
            exec(event);
          }
        }
      });
    },
    getIndicatorProps() {
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        dir: prop("dir"),
        "data-state": open ? "open" : "closed"
      });
    },
    getPositionerState,
    getPositionerProps() {
      const positionerState = getPositionerState();
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        "data-instant": dataAttr(positionerState.instant),
        "data-transitioning": dataAttr(positionerState.transitioning),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...popperStyles.floating,
          ...getDismissableLayerStyle(layer),
          ...getViewportSizeStyle(viewportRendered ? context.get("viewportSize") : null)
        }
      });
    },
    getArrowProps() {
      return normalize.element({
        ...parts.arrow.attrs(scope.id),
        dir: prop("dir"),
        hidden: viewportRendered ? !open : void 0,
        "data-state": open ? "open" : "closed",
        style: popperStyles.arrow
      });
    },
    getViewportState,
    getViewportProps() {
      const viewportState = getViewportState();
      const viewportLayer = viewportRendered ? layer : null;
      return normalize.element({
        ...parts.viewport.attrs(scope.id),
        dir: prop("dir"),
        hidden: !viewportState.open,
        "data-state": viewportState.open ? "open" : "closed",
        "data-instant": dataAttr(viewportState.instant),
        "data-side": viewportState.side,
        "data-align": viewportState.align,
        "data-activation-direction": viewportState.activationDirection ?? void 0,
        "data-transitioning": dataAttr(viewportState.transitioning),
        ...getDismissableLayerAttrs(viewportLayer),
        style: {
          ...getDismissableLayerStyle(viewportLayer, { pointerEvents: true }),
          ...getViewportStyle(viewportState.side)
        }
      });
    },
    getArrowTipProps() {
      return normalize.element({
        ...parts.arrowTip.attrs(scope.id),
        dir: prop("dir"),
        style: popperStyles.arrowTip
      });
    },
    getContentState,
    getContentProps(props = {}) {
      const { value } = props;
      const contentState = getContentState(props);
      const contentLayer = viewportRendered ? null : layer;
      return normalize.element({
        ...parts.content.attrs(scope.id),
        id: getContentId(scope, value),
        "aria-label": prop("aria-label"),
        hidden: !contentState.open,
        "data-value": value,
        "data-state": contentState.open ? "open" : "closed",
        "data-instant": dataAttr(contentState.instant),
        role: isDialog ? "dialog" : "menu",
        tabIndex: isDialog ? -1 : 0,
        dir: prop("dir"),
        "aria-activedescendant": !isDialog && contentState.open && computed("highlightedId") || void 0,
        "aria-labelledby": prop("aria-label") ? void 0 : labelledBy,
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-align": contentState.align,
        "data-activation-direction": contentState.activationDirection ?? void 0,
        ...getDismissableLayerAttrs(contentLayer),
        style: { ...getDismissableLayerStyle(contentLayer, { pointerEvents: true }) },
        onPointerEnter(event) {
          if (event.pointerType !== "mouse") return;
          send({ type: "MENU_POINTERENTER" });
        },
        onPointerDown(event) {
          refs.set("pointerType", event.pointerType);
        },
        onMouseDown(event) {
          const inputEl = getInputEl(scope);
          const target = getEventTarget(event);
          if (!inputEl || target === inputEl || scope.getActiveElement() !== inputEl) return;
          if (!contains(event.currentTarget, target)) return;
          event.preventDefault();
        },
        onFocus(event) {
          const inputEl = getInputEl(scope);
          const target = getEventTarget(event);
          if (!inputEl || target === inputEl || !open) return;
          if (!contains(event.currentTarget, target)) return;
          const pointerType = refs.get("pointerType");
          if (pointerType === "touch" || pointerType === "pen") return;
          inputEl.focus({ preventScroll: true });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!contains(event.currentTarget, getEventTarget(event))) return;
          const target = getEventTarget(event);
          if (!(target?.closest("[role=menu]") === event.currentTarget || target === event.currentTarget)) return;
          if (event.key === "Tab") {
            if (isValidTabEvent(event)) return;
            event.preventDefault();
            send({
              type: "TAB",
              shiftKey: event.shiftKey,
              src: "tab-key"
            });
            return;
          }
          const keyMap = {
            ArrowDown() {
              send({ type: "ARROW_DOWN" });
            },
            ArrowUp() {
              send({ type: "ARROW_UP" });
            },
            ArrowLeft() {
              const menubar = getTreeMenubar(service);
              if (menubar.orientation === "vertical") {
                send({
                  type: isSubmenu ? "ARROW_LEFT" : "CLOSE",
                  src: "arrow-key"
                });
                return;
              }
              if (isInMenubar && menubar.rootEl) {
                service.refs.set("menubarCloseReason", "sibling-open");
                dispatchMenubarEvent(menubar.rootEl, "menu:focus-prev");
                return;
              }
              send({
                type: "ARROW_LEFT",
                src: "arrow-key"
              });
            },
            ArrowRight() {
              const hv = context.get("highlightedValue");
              if ((hv != null ? getItemEl(scope, hv, triggerValue) : null)?.getAttribute("aria-haspopup") === "menu") {
                send({
                  type: "ARROW_RIGHT",
                  src: "arrow-key"
                });
                return;
              }
              const menubar = getTreeMenubar(service);
              if (menubar.orientation === "horizontal" && menubar.rootEl) {
                service.refs.set("menubarCloseReason", "sibling-open");
                dispatchMenubarEvent(menubar.rootEl, "menu:focus-next");
                return;
              }
              send({
                type: "ARROW_RIGHT",
                src: "arrow-key"
              });
            },
            Enter(event2) {
              send({
                type: "ENTER",
                modifiers: getModifierKeys(event2),
                src: "trigger-click"
              });
            },
            Space(event2) {
              if (isTypingAhead) send({
                type: "TYPEAHEAD",
                key: event2.key
              });
              else keyMap.Enter?.(event2);
            },
            Home() {
              send({ type: "HOME" });
            },
            End() {
              send({ type: "END" });
            },
            PageDown() {
              send({ type: "PAGE_DOWN" });
            },
            PageUp() {
              send({ type: "PAGE_UP" });
            }
          };
          const exec = keyMap[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.stopPropagation();
            event.preventDefault();
            return;
          }
          if (!prop("typeahead")) return;
          if (!isPrintableKey(event)) return;
          if (isModifierKey(event)) return;
          if (isEditableElement(target)) return;
          send({
            type: "TYPEAHEAD",
            key: event.key
          });
          event.preventDefault();
        }
      });
    },
    getInputProps() {
      const highlightedId = computed("highlightedId");
      return normalize.input({
        ...parts.input.attrs(scope.id),
        id: getInputId(scope),
        type: "text",
        role: "searchbox",
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        dir: prop("dir"),
        "aria-autocomplete": "list",
        "aria-controls": getListId(scope, viewportRendered ? triggerValue : void 0),
        "aria-activedescendant": highlightedId || void 0,
        "data-highlighted": dataAttr(!highlightedId),
        onChange() {
          send({ type: "INPUT.CHANGE" });
        },
        onKeyDown(event) {
          if (event.defaultPrevented || isComposingEvent(event)) return;
          if (event.key === "Escape") return;
          event.stopPropagation();
          const hasValue = event.currentTarget.value !== "";
          const highlightedEl = highlightedId ? scope.getById(highlightedId) : null;
          const opensSubmenu = !!highlightedEl?.hasAttribute("aria-haspopup");
          const modified = event.shiftKey || event.ctrlKey || event.altKey || event.metaKey;
          if ((0, {
            ArrowDown() {
              if (modified) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "next"
              });
              return true;
            },
            ArrowUp() {
              if (modified) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "prev"
              });
              return true;
            },
            Home() {
              if (modified || !highlightedEl || hasValue) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "first"
              });
              return true;
            },
            End() {
              if (modified || !highlightedEl || hasValue) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "last"
              });
              return true;
            },
            PageDown() {
              if (modified) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "page-next"
              });
              return true;
            },
            PageUp() {
              if (modified) return false;
              send({
                type: "INPUT.NAVIGATE",
                key: "page-prev"
              });
              return true;
            },
            ArrowRight() {
              if (modified || !opensSubmenu) return false;
              send({
                type: "ARROW_RIGHT",
                src: "arrow-key"
              });
              return true;
            },
            ArrowLeft() {
              if (modified || !isSubmenu || hasValue) return false;
              send({
                type: "ARROW_LEFT",
                src: "arrow-key"
              });
              return true;
            },
            Enter() {
              if (!highlightedEl) return true;
              if (opensSubmenu || !modified) {
                send({
                  type: "ENTER",
                  src: "trigger-click"
                });
                return true;
              }
              dispatchClickWithModifiers(highlightedEl, event);
              return true;
            },
            Tab() {
              if (event.shiftKey) send({
                type: isSubmenu ? "ARROW_LEFT" : "CLOSE",
                src: "tab-key"
              });
              else send({
                type: "TAB",
                src: "tab-key"
              });
              return true;
            }
          }[getEventKey(event, { dir: prop("dir") })])?.()) event.preventDefault();
        }
      });
    },
    getListProps(props = {}) {
      return normalize.element({
        ...parts.list.attrs(scope.id),
        id: getListId(scope, props.value),
        dir: prop("dir"),
        role: isDialog ? "menu" : "presentation",
        "aria-labelledby": isDialog ? labelledBy : void 0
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
    getSeparatorProps() {
      return normalize.element({
        ...parts.separator.attrs(scope.id),
        role: "separator",
        dir: prop("dir"),
        "aria-orientation": "horizontal"
      });
    },
    getItemState,
    getItemProps,
    getOptionItemState,
    getOptionItemProps(props) {
      const { type, disabled, closeOnSelect } = props;
      const option = getOptionItemProps(props);
      const itemState = getOptionItemState(props);
      return {
        ...getItemProps(option),
        ...normalize.element({
          "data-type": type,
          ...parts.item.attrs(scope.id),
          dir: prop("dir"),
          "data-value": option.value,
          role: `menuitem${type}`,
          "aria-checked": !!itemState.checked,
          "data-state": itemState.checked ? "checked" : "unchecked",
          onClick(event) {
            if (disabled) return;
            if (isDownloadingEvent(event)) return;
            if (isOpeningInNewTab(event)) return;
            const target = event.currentTarget;
            send({
              type: "ITEM_CLICK",
              target,
              option,
              value: option.value,
              closeOnSelect,
              modifiers: getModifierKeys(event),
              src: "item-select",
              pointer: getInteractionModality() === "pointer"
            });
          }
        })
      };
    },
    getItemIndicatorProps(props) {
      const itemState = getOptionItemState(cast(props));
      const dataState = itemState.checked ? "checked" : "unchecked";
      return normalize.element({
        ...parts.itemIndicator.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-highlighted": dataAttr(itemState.highlighted),
        "data-state": hasProp(props, "checked") ? dataState : void 0,
        hidden: hasProp(props, "checked") ? !itemState.checked : void 0
      });
    },
    getItemTextProps(props) {
      const itemState = getOptionItemState(cast(props));
      const dataState = itemState.checked ? "checked" : "unchecked";
      return normalize.element({
        ...parts.itemText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-highlighted": dataAttr(itemState.highlighted),
        "data-state": hasProp(props, "checked") ? dataState : void 0
      });
    },
    getItemGroupLabelProps(props) {
      return normalize.element({
        ...parts.itemGroupLabel.attrs(scope.id),
        id: getGroupLabelId(scope, props.htmlFor),
        dir: prop("dir")
      });
    },
    getItemGroupProps(props) {
      return normalize.element({
        id: getGroupId(scope, props.id),
        ...parts.itemGroup.attrs(scope.id),
        dir: prop("dir"),
        "aria-labelledby": getGroupLabelId(scope, props.id),
        role: "group"
      });
    }
  };
}
var getPointerType = (event) => {
  const nativeEvent = "nativeEvent" in event && event.nativeEvent ? event.nativeEvent : event;
  return "pointerType" in nativeEvent ? nativeEvent.pointerType : void 0;
};
function isKeyboardContextMenu(event) {
  const pointerType = getPointerType(event);
  return event.button !== 2 && !event.ctrlKey && pointerType !== "touch" && pointerType !== "pen";
}
function getElementRect(el) {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height
  };
}

// ../node_modules/.pnpm/@zag-js+menu@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/menu/dist/menu.machine.mjs
var { not, and, or } = createGuards();
var keyboardEvents = /* @__PURE__ */ new Set([
  "ARROW_UP",
  "ARROW_DOWN",
  "ARROW_LEFT",
  "ARROW_RIGHT",
  "HOME",
  "END",
  "PAGE_UP",
  "PAGE_DOWN",
  "TYPEAHEAD",
  "ENTER",
  "INPUT.NAVIGATE"
]);
var pointerEvents = /* @__PURE__ */ new Set([
  "ITEM_POINTERMOVE",
  "ITEM_POINTERLEAVE",
  "ITEM_POINTERDOWN",
  "ITEM_CLICK"
]);
function getOpenChangeReason(event) {
  return event.src;
}
function getHighlightReason(event) {
  const type = event?.type === "CONTROLLED.OPEN" ? event.previousEvent?.type : event?.type;
  if (keyboardEvents.has(type)) return "keyboard";
  if (pointerEvents.has(type)) return "pointer";
  return "script";
}
function getFocusSource(event) {
  const evt = event.type === "CONTROLLED.OPEN" && event.previousEvent ? event.previousEvent : event;
  if (evt.type === "DELAY.OPEN") return "hover";
  if (evt.pointerType === "touch" || evt.pointerType === "pen") return "touch";
  if (evt.type === "ITEM_POINTERMOVE") return "pointer";
  return "other";
}
var openTransitions = [{
  guard: "isOpenControlled",
  actions: ["setTriggerValue", "invokeOnOpen"]
}, {
  target: "open",
  actions: ["setTriggerValue", "invokeOnOpen"]
}];
var closeTransitions = [{
  guard: "isOpenControlled",
  actions: ["invokeOnClose", "releaseParentRoutingLock"]
}, {
  target: "closed",
  actions: [
    "invokeOnClose",
    "releaseParentRoutingLock",
    "focusTrigger"
  ]
}];
var cancelOpenTransition = {
  target: "closed",
  actions: [
    "invokeOnClose",
    "releaseParentRoutingLock",
    "focusTrigger"
  ]
};
var activeDescendantObserver = /* @__PURE__ */ createSharedMutationObserver({ attributeFilter: ["aria-activedescendant"] });
var listObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
var machine = createMachine({
  props({ props }) {
    return {
      closeOnSelect: true,
      typeahead: true,
      popupType: "menu",
      loopFocus: false,
      pageSize: 10,
      navigate(details) {
        clickIfLink(details.node, details.modifiers);
      },
      ...props,
      positioning: {
        placement: "bottom-start",
        gutter: 8,
        ...props.positioning
      }
    };
  },
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") ? "open" : "idle";
  },
  context({ bindable, prop, scope, getEvent }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      highlightedValue: bindable(() => ({
        defaultValue: prop("defaultHighlightedValue") || null,
        value: prop("highlightedValue"),
        onChange(value) {
          prop("onHighlightChange")?.({
            highlightedValue: value,
            reason: getHighlightReason(getEvent())
          });
        }
      })),
      lastHighlightedValue: bindable(() => ({ defaultValue: null })),
      isWebKit: bindable(() => ({ defaultValue: false })),
      currentPlacement: bindable(() => ({ defaultValue: void 0 })),
      intentPolygon: bindable(() => ({ defaultValue: null })),
      anchorPoint: bindable(() => ({
        defaultValue: null,
        hash(value) {
          return `x: ${value?.x}, y: ${value?.y}`;
        }
      })),
      isSubmenu: bindable(() => ({ defaultValue: false })),
      triggerValue: bindable(() => ({
        defaultValue: prop("defaultTriggerValue") ?? null,
        value: prop("triggerValue"),
        onChange(value) {
          const onTriggerValueChange = prop("onTriggerValueChange");
          if (!onTriggerValueChange) return;
          onTriggerValueChange({
            value,
            triggerElement: getActiveTriggerEl(scope, value)
          });
        }
      })),
      pointerRoutingMode: bindable(() => ({ defaultValue: "interactive" })),
      instant: bindable(() => ({ defaultValue: false })),
      activationDirection: bindable(() => ({ defaultValue: null })),
      previousTriggerValue: bindable(() => ({ defaultValue: null })),
      transitioning: bindable(() => ({ defaultValue: false })),
      viewportRendered: bindable(() => ({ defaultValue: false })),
      viewportSize: bindable(() => ({ defaultValue: null }))
    };
  },
  refs() {
    return {
      parent: null,
      children: {},
      pointerRoutingLocked: false,
      typeaheadState: createTypeahead(),
      positioningOverride: {},
      menubarCloseReason: null,
      pointerType: null,
      focusMenuFrame: AnimationFrame.create(),
      returnFocusFrame: AnimationFrame.create(),
      returnFocusEl: null,
      autoHighlightFrame: AnimationFrame.create(),
      syncHighlightFrame: AnimationFrame.create(),
      cancelEdgeHighlight: null,
      cancelTriggerSwitch: null,
      awaitingViewportSize: false,
      longPress: null
    };
  },
  computed: {
    isRtl: ({ prop }) => prop("dir") === "rtl",
    isTypingAhead: ({ refs }) => refs.get("typeaheadState").typing(),
    highlightedId: ({ context, scope, refs }) => resolveItemId(refs.get("children"), context.get("highlightedValue"), scope),
    isInMenubar: ({ prop }) => prop("menubar") != null,
    menubarDisabled: ({ prop }) => prop("menubar")?.disabled ?? false
  },
  entry: ["setIsWebKit"],
  exit: [
    "cancelFocusMenu",
    "cancelHighlightFrames",
    "cancelReturnFocus",
    "focusParentIfOrphaned",
    "endTriggerSwitch",
    "resetTypeahead"
  ],
  effects: ["trackMenubarOpenRequest"],
  watch({ track, action, context, prop }) {
    track([() => context.get("isSubmenu")], () => {
      action(["setSubmenuPlacement"]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  on: {
    "TRIGGER_VALUE.SET": { actions: [
      "setTriggerValue",
      "setAnchorPoint",
      "reposition",
      "focusMenu"
    ] },
    "PARENT.SET": { actions: ["setParentMenu"] },
    "CHILD.SET": { actions: ["setChildMenu"] },
    "CHILD.REMOVE": { actions: ["removeChildMenu"] },
    OPEN_AUTOFOCUS: [{
      guard: "isOpenControlled",
      actions: ["setTriggerValue", "invokeOnOpen"]
    }, {
      target: "open",
      actions: [
        "setTriggerValue",
        "highlightFirstItem",
        "invokeOnOpen"
      ]
    }],
    "HIGHLIGHTED.RESTORE": { actions: ["restoreHighlightedItem"] },
    "HIGHLIGHTED.SET": { actions: ["setHighlightedItem"] },
    "HIGHLIGHTED.SUGGEST": { actions: ["suggestHighlightedItem"] }
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": { target: "closed" },
        OPEN: openTransitions,
        CONTEXT_MENU_START: {
          target: "opening:contextmenu",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "setLongPress"
          ]
        },
        CONTEXT_MENU: [{
          guard: "isOpenControlled",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "invokeOnOpen"
          ]
        }, {
          target: "open",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "highlightFirstItemFromKeyboard",
            "invokeOnOpen"
          ]
        }],
        TRIGGER_CLICK: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen", "setTriggerValue"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setTriggerValue"]
        }],
        TRIGGER_FOCUS: {
          guard: not("isSubmenu"),
          target: "closed"
        },
        TRIGGER_POINTERMOVE: {
          guard: "isSubmenu",
          target: "opening"
        }
      }
    },
    "opening:contextmenu": {
      tags: ["closed"],
      effects: ["trackLongPress"],
      on: {
        OPEN: openTransitions,
        CLOSE: cancelOpenTransition,
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusTrigger"]
        },
        CONTEXT_MENU_CANCEL: cancelOpenTransition,
        "LONG_PRESS.OPEN": [{
          guard: "isOpenControlled",
          target: "opening:requested",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen"]
        }]
      }
    },
    opening: {
      tags: ["closed"],
      effects: ["waitForOpenDelay"],
      on: {
        OPEN: openTransitions,
        CLOSE: cancelOpenTransition,
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusTrigger"]
        },
        TRIGGER_POINTERLEAVE: cancelOpenTransition,
        "DELAY.OPEN": [{
          guard: "isOpenControlled",
          target: "opening:requested",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen"]
        }]
      }
    },
    "opening:requested": {
      tags: ["closed"],
      on: {
        CLOSE: cancelOpenTransition,
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["reposition"]
        },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusTrigger"]
        }
      }
    },
    closing: {
      tags: ["open"],
      effects: [
        "trackPointerMove",
        "trackInteractOutside",
        "waitForCloseDelay"
      ],
      on: {
        OPEN: openTransitions,
        CLOSE: closeTransitions,
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusParentMenu", "restoreParentHighlightedItem"]
        },
        MENU_POINTERENTER: {
          target: "open",
          actions: ["clearIntentPolygon"]
        },
        POINTER_MOVED_AWAY_FROM_SUBMENU: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose", "releaseParentRoutingLock"]
        }, {
          target: "closed",
          actions: [
            "focusParentMenu",
            "restoreParentHighlightedItem",
            "invokeOnClose",
            "releaseParentRoutingLock"
          ]
        }],
        "DELAY.CLOSE": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose", "releaseParentRoutingLock"]
        }, {
          target: "closed",
          actions: [
            "focusParentMenu",
            "restoreParentHighlightedItem",
            "invokeOnClose",
            "releaseParentRoutingLock"
          ]
        }]
      }
    },
    closed: {
      tags: ["closed"],
      entry: [
        "setInstant",
        "clearHighlightedItem",
        "unlockParentOnClose",
        "clearAnchorPoint",
        "clearReturnFocusEl",
        "dispatchMenubarClose",
        "endTriggerSwitch",
        "clearActivationDirection"
      ],
      exit: ["cancelReturnFocus"],
      on: {
        OPEN: openTransitions,
        "CONTROLLED.OPEN": [
          {
            guard: or("isOpenAutoFocusEvent", "isArrowDownEvent"),
            target: "open",
            actions: ["highlightFirstItem"]
          },
          {
            guard: "isArrowUpEvent",
            target: "open",
            actions: ["highlightLastItem"]
          },
          { target: "open" }
        ],
        CONTEXT_MENU_START: {
          target: "opening:contextmenu",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "setLongPress"
          ]
        },
        CONTEXT_MENU: [{
          guard: "isOpenControlled",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "invokeOnOpen"
          ]
        }, {
          target: "open",
          actions: [
            "clearPosition",
            "setAnchorPoint",
            "setReturnFocusEl",
            "setTriggerValue",
            "highlightFirstItemFromKeyboard",
            "invokeOnOpen"
          ]
        }],
        TRIGGER_CLICK: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen", "setTriggerValue"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setTriggerValue"]
        }],
        TRIGGER_POINTERMOVE: {
          guard: "isTriggerItem",
          target: "opening"
        },
        TRIGGER_BLUR: { target: "idle" },
        ARROW_DOWN: [{
          guard: "isOpenControlled",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setTriggerValue",
            "highlightFirstItem",
            "invokeOnOpen"
          ]
        }],
        ARROW_UP: [{
          guard: "isOpenControlled",
          actions: ["setTriggerValue", "invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "setTriggerValue",
            "highlightLastItem",
            "invokeOnOpen"
          ]
        }]
      }
    },
    open: {
      tags: ["open"],
      effects: [
        "trackInteractOutside",
        "trackFocusVisible",
        "trackPositioning",
        "trackViewportSize",
        "scrollToHighlightedItem",
        "trackMenubarSiblings",
        "trackItemsChange"
      ],
      entry: [
        "setInstant",
        "focusMenu",
        "unlockParentOnOpen",
        "dispatchMenubarOpen",
        "highlightFirstIfAlways",
        "warnIfFilterInputNotDialog",
        "warnIfListMissing"
      ],
      exit: ["cancelFocusMenu", "cancelHighlightFrames"],
      on: {
        CLOSE: closeTransitions,
        "CONTROLLED.CLOSE": [{
          target: "closed",
          guard: "isArrowLeftEvent",
          actions: ["focusParentMenu"]
        }, {
          target: "closed",
          actions: ["focusTrigger"]
        }],
        TRIGGER_CLICK: [{
          guard: and(not("isTriggerItem"), "isOpenControlled"),
          actions: ["invokeOnClose", "releaseParentRoutingLock"]
        }, {
          guard: not("isTriggerItem"),
          target: "closed",
          actions: [
            "invokeOnClose",
            "releaseParentRoutingLock",
            "focusTrigger"
          ]
        }],
        CONTEXT_MENU: { actions: [
          "setAnchorPoint",
          "setTriggerValue",
          "reposition",
          "highlightFirstItemFromKeyboard",
          "focusMenu"
        ] },
        ARROW_UP: { actions: ["highlightPrevItem", "focusMenu"] },
        ARROW_DOWN: { actions: ["highlightNextItem", "focusMenu"] },
        ARROW_LEFT: [{
          guard: and("isSubmenu", "isOpenControlled"),
          actions: ["invokeOnClose", "releaseParentRoutingLock"]
        }, {
          guard: "isSubmenu",
          target: "closed",
          actions: [
            "focusParentMenu",
            "invokeOnClose",
            "releaseParentRoutingLock"
          ]
        }],
        HOME: { actions: ["highlightFirstItem", "focusMenu"] },
        END: { actions: ["highlightLastItem", "focusMenu"] },
        PAGE_DOWN: { actions: ["highlightNextPage", "focusMenu"] },
        PAGE_UP: { actions: ["highlightPrevPage", "focusMenu"] },
        ARROW_RIGHT: {
          guard: "isTriggerItemHighlighted",
          actions: ["openSubmenu"]
        },
        ENTER: [{
          guard: "isTriggerItemHighlighted",
          actions: ["openSubmenu"]
        }, { actions: ["clickHighlightedItem"] }],
        ITEM_POINTERMOVE: [{
          guard: not("isPointerRoutingLocked"),
          actions: [
            "setHighlightedItem",
            "focusMenu",
            "closeSiblingMenus"
          ]
        }, { actions: ["setLastHighlightedItem", "closeSiblingMenus"] }],
        ITEM_POINTERLEAVE: {
          guard: and(not("isPointerRoutingLocked"), not("isTriggerItem"), not("isAutoHighlightAlways")),
          actions: ["clearHighlightedItem"]
        },
        "INPUT.NAVIGATE": { actions: ["navigateFromInput"] },
        "INPUT.CHANGE": { actions: ["syncInputHighlight"] },
        "ITEMS.CHANGE": { actions: ["syncInputHighlight"] },
        TAB: { actions: ["closeTreeAndTab"] },
        ITEM_CLICK: [
          {
            guard: and(not("isTriggerItemHighlighted"), not("isHighlightedItemEditable"), "closeOnSelect", "isOpenControlled"),
            actions: [
              "invokeOnSelect",
              "setOptionState",
              "closeRootMenu",
              "invokeOnClose",
              "releaseParentRoutingLock"
            ]
          },
          {
            guard: and(not("isTriggerItemHighlighted"), not("isHighlightedItemEditable"), "closeOnSelect"),
            target: "closed",
            actions: [
              "invokeOnSelect",
              "setOptionState",
              "closeRootMenu",
              "invokeOnClose",
              "releaseParentRoutingLock",
              "focusTrigger"
            ]
          },
          {
            guard: and(not("isTriggerItemHighlighted"), not("isHighlightedItemEditable")),
            actions: ["invokeOnSelect", "setOptionState"]
          },
          { actions: ["setHighlightedItem"] }
        ],
        TRIGGER_POINTERMOVE: {
          guard: "isTriggerItem",
          actions: ["setIntentPolygon"]
        },
        TRIGGER_POINTERLEAVE: {
          target: "closing",
          actions: ["setIntentPolygon"]
        },
        ITEM_POINTERDOWN: { actions: ["setHighlightedItem"] },
        TYPEAHEAD: { actions: ["highlightMatchedItem"] },
        FOCUS_MENU: { actions: ["focusMenu"] },
        "POSITIONING.SET": { actions: ["reposition"] },
        "TRIGGER_VALUE.SET": {
          guard: "isNewTriggerValue",
          actions: [
            "setActivationDirection",
            "setPreviousTriggerValue",
            "setTriggerValue",
            "clearHighlightForNewContent",
            "startTriggerSwitch",
            "setAnchorPoint",
            "reposition",
            "focusMenu"
          ]
        },
        "TRIGGER_SWITCH.END": { actions: ["endTriggerSwitch"] }
      }
    }
  },
  implementations: {
    guards: {
      isNewTriggerValue: ({ context, event }) => event.value != null && event.value !== context.get("triggerValue"),
      closeOnSelect: ({ prop, event }) => !!(event?.closeOnSelect ?? prop("closeOnSelect")),
      isTriggerItem: ({ event, computed }) => !computed("isInMenubar") && isTriggerItem(event.target),
      isTriggerItemHighlighted: ({ event, scope, computed }) => {
        return !!(event.target ?? scope.getById(computed("highlightedId")))?.hasAttribute("data-controls");
      },
      isSubmenu: ({ context }) => context.get("isSubmenu"),
      isAutoHighlightAlways: ({ prop }) => prop("autoHighlight") === "always",
      isPointerRoutingLocked: ({ refs }) => refs.get("pointerRoutingLocked"),
      isHighlightedItemEditable: ({ scope, computed }) => isEditableElement(scope.getById(computed("highlightedId"))),
      isOpenControlled: ({ prop }) => prop("open") !== void 0,
      isArrowLeftEvent: ({ event }) => event.previousEvent?.type === "ARROW_LEFT",
      isArrowUpEvent: ({ event }) => event.previousEvent?.type === "ARROW_UP",
      isArrowDownEvent: ({ event }) => event.previousEvent?.type === "ARROW_DOWN",
      isOpenAutoFocusEvent: ({ event }) => event.previousEvent?.type === "OPEN_AUTOFOCUS"
    },
    effects: {
      trackMenubarOpenRequest({ scope, prop, send }) {
        const menubarEl = getMenubarEl(scope, prop("menubar")?.rootId);
        if (!menubarEl) return;
        const triggerId = getTriggerId(scope);
        return addGlobalEvent(menubarEl, "menubar:open-request", (event) => {
          if (event.detail?.triggerId === triggerId) send({
            type: "OPEN",
            instant: true,
            src: "arrow-key"
          });
        });
      },
      trackItemsChange({ scope, send, context }) {
        let stopObserving;
        const frame = raf(() => {
          const listEl = getListEl(scope, getContentEl(scope, context.get("triggerValue")));
          if (!listEl || !getInputEl(scope)) return;
          stopObserving = listObserver.observe(listEl, () => send({ type: "ITEMS.CHANGE" }));
        });
        return () => {
          frame();
          stopObserving?.();
        };
      },
      trackMenubarSiblings({ scope, prop, send, refs }) {
        const menubarEl = getMenubarEl(scope, prop("menubar")?.rootId);
        if (!menubarEl) return;
        return addGlobalEvent(menubarEl, "menu:open", (event) => {
          if (event.detail?.menuId === scope.id) return;
          refs.set("menubarCloseReason", "sibling-open");
          send({
            type: "CLOSE",
            src: "sibling-open",
            restoreFocus: false,
            instant: true
          });
        });
      },
      waitForOpenDelay({ send }) {
        const timer = setTimeout(() => {
          send({
            type: "DELAY.OPEN",
            src: "trigger-hover"
          });
        }, 200);
        return () => clearTimeout(timer);
      },
      waitForCloseDelay({ send }) {
        const timer = setTimeout(() => {
          send({
            type: "DELAY.CLOSE",
            src: "trigger-hover"
          });
        }, 100);
        return () => clearTimeout(timer);
      },
      trackLongPress({ scope, context, refs, send }) {
        const press = refs.get("longPress");
        const startPoint = context.get("anchorPoint");
        if (!press || !startPoint) return;
        return trackLongPress(scope.getDoc(), {
          startPoint,
          pointerId: press.pointerId,
          target: press.target,
          delay: 700,
          onHold() {
            send({
              type: "LONG_PRESS.OPEN",
              src: "context-menu"
            });
          },
          onEnd() {
            send({
              type: "CONTEXT_MENU_CANCEL",
              src: "context-menu"
            });
          }
        });
      },
      trackFocusVisible({ scope }) {
        return trackFocusVisible({ root: scope.getRootNode?.() });
      },
      trackPositioning({ context, prop, scope, refs, action }) {
        if (getContextTriggerEl(scope) || getContextTriggerEls(scope).length > 0) {
          action(["reposition"]);
          return;
        }
        const positioning = {
          ...prop("positioning"),
          ...refs.get("positioningOverride")
        };
        context.set("currentPlacement", positioning.placement);
        const getPositionerEl$2 = () => getPositionerEl(scope);
        const getTriggerEl2 = () => getActiveTriggerEl(scope, context.get("triggerValue"));
        return getPlacement(getTriggerEl2, getPositionerEl$2, {
          getArrowElement: () => getArrowEl(scope),
          ...positioning,
          updatePosition(data) {
            if (refs.get("awaitingViewportSize")) return;
            return positioning.updatePosition ? positioning.updatePosition(data) : data.updatePosition();
          },
          defer: true,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      trackViewportSize(params) {
        const { context, scope, watchEffect } = params;
        return watchEffect([() => context.get("triggerValue")], () => {
          const frame = AnimationFrame.create();
          const stopObserving = raf(() => {
            const contentEl = getContentEl(scope, context.get("triggerValue"));
            const viewportRendered = !!getViewportEl(scope);
            context.set("viewportRendered", viewportRendered);
            if (!viewportRendered || !contentEl) return;
            return resizeObserverBorderBox.observe(contentEl, (entry) => {
              const [{ inlineSize, blockSize }] = entry.borderBoxSize;
              frame.request(() => setViewportSize(params, {
                width: inlineSize,
                height: blockSize
              }));
            });
          });
          return () => {
            stopObserving();
            frame.cancel();
          };
        });
      },
      trackInteractOutside({ refs, scope, prop, context, send, watchEffect }) {
        const getLayerEl$1 = () => getLayerEl(scope, context.get("triggerValue"));
        const isWithinAnyContextTrigger = (target) => {
          return getContextTriggerEls(scope).some((el) => contains(el, target));
        };
        return watchEffect([() => prop("modal")], () => {
          const modal = prop("modal") && !refs.get("parent") && !prop("menubar") ? "pointer" : false;
          return trackPopup(() => getContentEl(scope, context.get("triggerValue")), () => ({
            type: "menu",
            modal,
            id: scope.id,
            parentId: prop("parentId"),
            manageFocus: false,
            group: prop("menubar")?.rootId,
            onLayerChange(layer) {
              context.set("layer", layer);
            },
            getRootNode: scope.getRootNode,
            getLayerEl: getLayerEl$1,
            getOpeningElement: () => {
              const triggerValue = context.get("triggerValue");
              return getActiveTriggerEl(scope, triggerValue) ?? scope.getById(getContextTriggerId(scope, triggerValue ?? void 0));
            },
            getTriggerEls: () => [getTriggerEl(scope), ...getTriggerEls(scope)],
            persistentElements: prop("persistentElements"),
            dismissable(details) {
              if (!isDismissable(prop("dismissable"), details)) return false;
              const { reason, target } = details;
              if (reason === "focus-outside") return !isWithinAnyContextTrigger(target) && !isTargetWithinMenuTree(target, refs.get("children"));
              if (reason === "interact-outside") return !(details.contextmenu && isWithinAnyContextTrigger(target));
              return true;
            },
            onDismiss(details) {
              const { reason, target } = details;
              if (reason === "escape-key" && context.get("isSubmenu")) {
                if (isEditableElement(target)) send({
                  type: "ARROW_LEFT",
                  src: "escape-key"
                });
                else if (isTreeDismissable(refs.get("parent"), details)) closeRootMenu({
                  parent: refs.get("parent"),
                  src: "escape-key"
                });
                return;
              }
              if (reason === "escape-key") closeRootMenu({
                parent: refs.get("parent"),
                src: "escape-key"
              });
              send({
                type: "CLOSE",
                src: reason,
                restoreFocus: reason === "interact-outside" ? !details.focusable : true,
                pointer: reason === "interact-outside"
              });
            }
          }));
        });
      },
      trackPointerMove({ context, scope, send, refs }) {
        const parent = refs.get("parent");
        if (!parent) return;
        setParentRoutingLock(parent, true);
        const doc = scope.getDoc();
        return addGlobalEvent(doc, "pointermove", (e) => {
          if (!isWithinPolygon(context.get("intentPolygon"), {
            x: e.clientX,
            y: e.clientY
          })) {
            send({
              type: "POINTER_MOVED_AWAY_FROM_SUBMENU",
              src: "trigger-hover"
            });
            setParentRoutingLock(parent, false);
          }
        });
      },
      scrollToHighlightedItem({ scope, computed, prop, context }) {
        const exec = () => {
          if (getInteractionModality() === "pointer") return;
          const collection = prop("collection");
          const scrollToIndexFn = prop("scrollToIndexFn");
          if (collection && scrollToIndexFn) {
            const value = context.get("highlightedValue");
            scrollToIndexFn({
              index: collection.indexOf(value),
              getElement: () => getItemEl(scope, value, context.get("triggerValue"))
            });
            return;
          }
          const itemEl = scope.getById(computed("highlightedId"));
          const listEl = getListEl(scope, getContentEl(scope, context.get("triggerValue")));
          scrollToNearest(itemEl, { rootEl: listEl });
        };
        const rafCleanup = raf(() => {
          setInteractionModality("virtual");
          exec();
        });
        const contentEl = () => getContentEl(scope, context.get("triggerValue"));
        const observe = (el) => activeDescendantObserver.observe(el, exec);
        const cleanups = [whenNode(contentEl, observe, { defer: true }), whenNode(() => getInputEl(scope), observe, { defer: true })];
        return () => {
          rafCleanup();
          cleanups.forEach((cleanup) => cleanup());
        };
      }
    },
    actions: {
      resetTypeahead({ refs }) {
        refs.get("typeaheadState").reset();
      },
      dispatchMenubarOpen({ scope, prop }) {
        const menubarEl = getMenubarEl(scope, prop("menubar")?.rootId);
        if (!menubarEl) return;
        const detail = {
          menuId: scope.id,
          triggerId: getTriggerEl(scope)?.id
        };
        dispatchMenubarEvent(menubarEl, "menu:open", detail);
      },
      dispatchMenubarClose({ scope, prop, refs, event }) {
        const menubarEl = getMenubarEl(scope, prop("menubar")?.rootId);
        if (!menubarEl) return;
        const reason = refs.get("menubarCloseReason") ?? getOpenChangeReason(event) ?? "script";
        refs.set("menubarCloseReason", null);
        dispatchMenubarEvent(menubarEl, "menu:close", {
          menuId: scope.id,
          reason
        });
      },
      clearPosition({ scope }) {
        const positionerEl = getPositionerEl(scope);
        positionerEl?.style.removeProperty("--x");
        positionerEl?.style.removeProperty("--y");
      },
      setAnchorPoint({ context, event }) {
        context.set("anchorPoint", (prev) => isEqual(prev, event.point) ? prev : event.point);
      },
      setLongPress({ scope, refs, event }) {
        const target = scope.getById(getContextTriggerId(scope, event.value));
        refs.set("longPress", {
          pointerId: event.pointerId,
          target
        });
      },
      setReturnFocusEl({ scope, refs }) {
        refs.set("returnFocusEl", scope.getActiveElement());
      },
      clearReturnFocusEl({ refs }) {
        refs.set("returnFocusEl", null);
      },
      setSubmenuPlacement({ context, computed, refs }) {
        if (!context.get("isSubmenu")) return;
        const placement = computed("isRtl") ? "left-start" : "right-start";
        refs.set("positioningOverride", {
          placement,
          gutter: 0
        });
      },
      reposition({ context, scope, prop, event, refs }) {
        if (refs.get("awaitingViewportSize")) return;
        const getPositionerEl$1 = () => getPositionerEl(scope);
        const anchorPoint = event.point ?? context.get("anchorPoint");
        const getAnchorRect = anchorPoint ? () => ({
          width: 0,
          height: 0,
          ...anchorPoint
        }) : void 0;
        const positioning = {
          ...prop("positioning"),
          ...refs.get("positioningOverride")
        };
        const triggerValue = event.value ?? context.get("triggerValue");
        const getTriggerEl2 = () => getActiveTriggerEl(scope, triggerValue);
        getPlacement(getTriggerEl2, getPositionerEl$1, {
          getArrowElement: () => getArrowEl(scope),
          ...positioning,
          defer: true,
          getAnchorRect,
          ...event.options ?? {},
          listeners: false,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      setOptionState({ event }) {
        if (!event.option) return;
        const { checked, onCheckedChange, type } = event.option;
        if (type === "radio") onCheckedChange?.(true);
        else if (type === "checkbox") onCheckedChange?.(!checked);
      },
      clickHighlightedItem({ scope, computed, prop, context, event, send }) {
        const itemEl = scope.getById(computed("highlightedId"));
        if (!itemEl || itemEl.dataset.disabled) return;
        const highlightedValue = context.get("highlightedValue");
        if (isAnchorElement(itemEl)) {
          const modifiers = getModifierKeys(event.modifiers);
          prop("navigate")?.({
            value: highlightedValue,
            node: itemEl,
            href: itemEl.href,
            modifiers
          });
          const linkEvent = {
            currentTarget: itemEl,
            button: 0,
            ...modifiers
          };
          if (isOpeningInNewTab(linkEvent) || isDownloadingEvent(linkEvent)) return;
          send({
            type: "ITEM_CLICK",
            target: itemEl,
            id: itemEl.id,
            value: highlightedValue,
            closeOnSelect: getItemCloseOnSelect(itemEl),
            modifiers,
            src: "item-select"
          });
        } else {
          const win = getWindow(itemEl);
          const init = {
            bubbles: true,
            cancelable: true,
            composed: true,
            ...getModifierKeys(event.modifiers)
          };
          queueMicrotask(() => itemEl.dispatchEvent(new win.MouseEvent("click", init)));
        }
      },
      setIntentPolygon({ context, scope, event }) {
        const menu = getContentEl(scope, context.get("triggerValue"));
        const placement = context.get("currentPlacement");
        if (!menu || !placement) return;
        const rect = menu.getBoundingClientRect();
        const polygon = getElementPolygon(rect, placement);
        if (!polygon) return;
        const bleed = getPlacementSide(placement) === "right" ? -5 : 5;
        context.set("intentPolygon", [{
          ...event.point,
          x: event.point.x + bleed
        }, ...polygon]);
      },
      clearIntentPolygon({ context }) {
        context.set("intentPolygon", null);
      },
      clearAnchorPoint({ context }) {
        context.set("anchorPoint", null);
      },
      unlockParentOnOpen({ refs, context, scope }) {
        const parent = refs.get("parent");
        if (context.get("isSubmenu")) {
          const value = getTriggerId(scope);
          parent?.send({
            type: "HIGHLIGHTED.SUGGEST",
            value
          });
        }
        setParentRoutingLock(parent, false);
      },
      unlockParentOnClose({ refs, context }) {
        unlockParentAfterChildClose(refs.get("parent"), context.get("isSubmenu"));
      },
      setHighlightedItem({ context, event }) {
        const value = event.value || getItemValue(event.target);
        context.set("highlightedValue", value);
      },
      clearHighlightedItem({ context }) {
        context.set("highlightedValue", null);
      },
      clearHighlightForNewContent({ context, scope, refs }) {
        if (!getViewportEl(scope)) return;
        context.set("highlightedValue", null);
        refs.get("typeaheadState").reset();
      },
      setActivationDirection({ context, event, scope }) {
        const fromEl = getActiveTriggerEl(scope, context.get("triggerValue"));
        const toEl = getActiveTriggerEl(scope, event.value);
        context.set("activationDirection", getPopupActivationDirection(fromEl, toEl));
      },
      clearActivationDirection({ context }) {
        context.set("activationDirection", null);
      },
      setPreviousTriggerValue({ context }) {
        context.set("previousTriggerValue", context.get("triggerValue"));
      },
      startTriggerSwitch({ context, refs, scope, send }) {
        refs.get("cancelTriggerSwitch")?.();
        context.set("transitioning", true);
        const positionerEl = getPositionerEl(scope);
        if (!positionerEl) return;
        positionerEl.setAttribute("data-transitioning", "");
        refs.set("awaitingViewportSize", !!getViewportEl(scope));
        const cancel = waitForAnimationEnd(positionerEl, () => send({ type: "TRIGGER_SWITCH.END" }));
        refs.set("cancelTriggerSwitch", cancel);
      },
      endTriggerSwitch({ context, refs }) {
        context.set("previousTriggerValue", null);
        refs.get("cancelTriggerSwitch")?.();
        refs.set("cancelTriggerSwitch", null);
        refs.set("awaitingViewportSize", false);
        context.set("transitioning", false);
      },
      setIsWebKit({ context }) {
        context.set("isWebKit", isWebKit());
      },
      highlightFirstIfAlways({ prop, scope, context, refs }) {
        if (prop("autoHighlight") !== "always") return;
        refs.get("autoHighlightFrame").request(() => {
          if (!getInputEl(scope) || context.get("highlightedValue") != null) return;
          const first = getEdgeValue(scope, context.get("triggerValue"), prop("collection"), "first");
          if (first != null) context.set("highlightedValue", first);
        });
      },
      warnIfFilterInputNotDialog({ prop, scope }) {
        if (prop("popupType") === "dialog") return;
        raf(() => {
          if (!getInputEl(scope)) return;
          console.warn("[@zag-js/menu] A menu with a filter input needs `popupType` set to `dialog`.");
        });
      },
      warnIfListMissing({ scope, context }) {
        if (false) return;
        raf(() => {
          const contentEl = getContentEl(scope, context.get("triggerValue"));
          if (!contentEl || getListEl(scope, contentEl)) return;
          console.warn("[@zag-js/menu] Render the items inside `getListProps()`; the list holds and scrolls them.");
        });
      },
      focusParentIfOrphaned({ refs, scope }) {
        const parent = refs.get("parent");
        if (!parent) return;
        queueMicrotask(() => {
          const activeEl = scope.getActiveElement();
          if (activeEl && activeEl !== scope.getDoc().body) return;
          parent.send({ type: "FOCUS_MENU" });
        });
      },
      navigateFromInput({ context, scope, event, prop }) {
        const collection = prop("collection");
        const current = context.get("highlightedValue");
        const wrap = !!prop("autoHighlight");
        let value = null;
        if (event.key === "first" || event.key === "last") value = getEdgeValue(scope, context.get("triggerValue"), collection, event.key);
        else if (event.key === "next") value = getAdjacentValue(scope, context.get("triggerValue"), collection, current, 1) ?? (wrap ? getEdgeValue(scope, context.get("triggerValue"), collection, "first") : null);
        else if (event.key === "prev") value = getAdjacentValue(scope, context.get("triggerValue"), collection, current, -1) ?? (wrap ? getEdgeValue(scope, context.get("triggerValue"), collection, "last") : null);
        else if (event.key === "page-next" || event.key === "page-prev") {
          const step = event.key === "page-next" ? prop("pageSize") : -prop("pageSize");
          value = getPageValue(scope, context.get("triggerValue"), collection, current, step);
        }
        context.set("highlightedValue", value);
      },
      syncInputHighlight({ context, scope, event, prop, refs }) {
        const queryChanged = event.type === "INPUT.CHANGE";
        refs.get("syncHighlightFrame").request(() => {
          const inputEl = getInputEl(scope);
          if (!inputEl) return;
          const collection = prop("collection");
          const autoHighlight = prop("autoHighlight");
          const hasQuery = inputEl.value.trim() !== "";
          const current = context.get("highlightedValue");
          const isRendered = hasItemValue(scope, context.get("triggerValue"), collection, current);
          if (autoHighlight === "always" || autoHighlight && hasQuery) {
            if (queryChanged || !isRendered) context.set("highlightedValue", getEdgeValue(scope, context.get("triggerValue"), collection, "first"));
            return;
          }
          if (autoHighlight && queryChanged) {
            context.set("highlightedValue", null);
            return;
          }
          if (current != null && !isRendered) context.set("highlightedValue", null);
        });
      },
      closeTreeAndTab({ refs, send, scope, context, event }) {
        const positioners = [getPositionerEl(scope)];
        let root = refs.get("parent");
        while (root) {
          positioners.push(getPositionerEl(root.scope));
          const parent = root.refs.get("parent");
          if (!parent) break;
          root = parent;
        }
        const rootScope = root?.scope ?? scope;
        const triggerValue = (root?.context ?? context).get("triggerValue");
        const triggerEl = getActiveTriggerEl(rootScope, triggerValue);
        const nextEl = getAdjacentTabbable(triggerEl, {
          exclude: positioners,
          backward: event.shiftKey
        });
        const closeEvent = {
          type: "CLOSE",
          src: "tab-key",
          restoreFocus: nextEl ? false : void 0
        };
        if (root) root.send(closeEvent);
        else send(closeEvent);
        nextEl?.focus({ preventScroll: true });
      },
      focusMenu({ scope, event, refs, context, prop }) {
        if ((event.type === "CONTROLLED.OPEN" && event.previousEvent ? event.previousEvent : event).focus === false) return;
        const source = getFocusSource(event);
        const target = event.target;
        refs.get("focusMenuFrame").request(() => {
          const contentEl = getContentEl(scope, context.get("triggerValue"));
          const children = refs.get("children");
          const activeEl = scope.getActiveElement();
          const ownsFocus = contains(contentEl, activeEl) && !isTargetWithinMenuTree(activeEl, children);
          const initialFocusEl = getInitialFocus({
            root: contentEl,
            getInitialEl: prop("initialFocusEl"),
            enabled: !ownsFocus,
            filter(node) {
              return !node.role?.startsWith("menuitem") && !isTargetWithinMenuTree(node, children);
            }
          });
          if (!initialFocusEl) return;
          if (isEditableElement(initialFocusEl)) {
            if (source === "hover") return;
            if (source === "touch") {
              contentEl?.focus({ preventScroll: true });
              return;
            }
            if (source === "pointer" && isFocusHeldBySubmenuOf(target, children)) return;
          }
          initialFocusEl.focus({ preventScroll: true });
        });
      },
      cancelFocusMenu({ refs }) {
        refs.get("focusMenuFrame").cancel();
      },
      cancelHighlightFrames({ refs }) {
        refs.get("autoHighlightFrame").cancel();
        refs.get("syncHighlightFrame").cancel();
        refs.get("cancelEdgeHighlight")?.();
        refs.set("cancelEdgeHighlight", null);
      },
      highlightFirstItem(params) {
        highlightEdgeItem(params, "first");
      },
      highlightFirstItemFromKeyboard(params) {
        if (!params.event.keyboard) return;
        highlightEdgeItem(params, "first");
      },
      highlightLastItem(params) {
        highlightEdgeItem(params, "last");
      },
      highlightNextItem({ context, scope, event, prop }) {
        const collection = prop("collection");
        const current = context.get("highlightedValue");
        const loop = event.loop ?? prop("loopFocus");
        const next = getAdjacentValue(scope, context.get("triggerValue"), collection, current, 1) ?? (loop ? getEdgeValue(scope, context.get("triggerValue"), collection, "first") : current);
        context.set("highlightedValue", next);
      },
      highlightPrevItem({ context, scope, event, prop }) {
        const collection = prop("collection");
        const current = context.get("highlightedValue");
        const loop = event.loop ?? prop("loopFocus");
        const prev = getAdjacentValue(scope, context.get("triggerValue"), collection, current, -1) ?? (loop ? getEdgeValue(scope, context.get("triggerValue"), collection, "last") : current);
        context.set("highlightedValue", prev);
      },
      highlightNextPage({ context, scope, prop }) {
        const triggerValue = context.get("triggerValue");
        const next = getPageValue(scope, triggerValue, prop("collection"), context.get("highlightedValue"), prop("pageSize"));
        if (next != null) context.set("highlightedValue", next);
      },
      highlightPrevPage({ context, scope, prop }) {
        const triggerValue = context.get("triggerValue");
        const prev = getPageValue(scope, triggerValue, prop("collection"), context.get("highlightedValue"), -prop("pageSize"));
        if (prev != null) context.set("highlightedValue", prev);
      },
      invokeOnSelect({ context, prop, scope, event }) {
        const value = event.value || getItemValue(event.target) || context.get("highlightedValue");
        if (value == null) return;
        const node = getItemEl(scope, value, context.get("triggerValue"));
        dispatchSelectionEvent(node, value);
        prop("onSelect")?.({
          value,
          modifiers: getModifierKeys(event.modifiers)
        });
      },
      focusTrigger({ scope, context, event, refs, prop }) {
        const restoreFocus = event.restoreFocus ?? event.previousEvent?.restoreFocus;
        const finalFocusEl = prop("finalFocusEl");
        if (context.get("isSubmenu") || restoreFocus === false || finalFocusEl === false) return;
        const getFinalFocusEl = () => finalFocusEl?.();
        if (context.get("anchorPoint")) {
          const returnFocusEl = refs.get("returnFocusEl");
          refs.get("returnFocusFrame").request(() => {
            (getFinalFocusEl() || returnFocusEl)?.focus({ preventScroll: true });
          });
          return;
        }
        const pointer = !!(event.pointer ?? event.previousEvent?.pointer);
        queueMicrotask(() => {
          (getFinalFocusEl() || getActiveTriggerEl(scope, context.get("triggerValue")))?.focus({
            preventScroll: true,
            focusVisible: !pointer
          });
        });
      },
      cancelReturnFocus({ refs }) {
        refs.get("returnFocusFrame").cancel();
      },
      highlightMatchedItem({ scope, context, event, refs, prop }) {
        const collection = prop("collection");
        if (collection) {
          const value = collection.findByText(refs.get("typeaheadState").type(event.key), { activeValue: context.get("highlightedValue") });
          if (value != null) context.set("highlightedValue", value);
          return;
        }
        const node = getElemByKey(scope, {
          key: event.key,
          value: context.get("highlightedValue"),
          typeahead: refs.get("typeaheadState"),
          triggerValue: context.get("triggerValue")
        });
        if (!node) return;
        context.set("highlightedValue", getItemValue(node));
      },
      setParentMenu({ refs, event, context }) {
        refs.set("parent", event.value);
        context.set("isSubmenu", true);
      },
      setChildMenu({ refs, event }) {
        const children = refs.get("children");
        children[event.id] = event.value;
        refs.set("children", children);
      },
      removeChildMenu({ refs, event }) {
        const children = refs.get("children");
        if (children[event.id] !== event.value) return;
        delete children[event.id];
        refs.set("children", children);
      },
      closeSiblingMenus({ refs, event, scope, context }) {
        const target = event.target;
        if (!isTriggerItem(target)) return;
        const hoveredChildId = target?.getAttribute(parts.triggerItem.attr);
        const children = refs.get("children");
        for (const id in children) {
          if (id === hoveredChildId) continue;
          const child = children[id];
          const intentPolygon = child.context.get("intentPolygon");
          if (intentPolygon && event.point && isPointInPolygon(intentPolygon, event.point)) continue;
          getContentEl(scope, context.get("triggerValue"))?.focus({ preventScroll: true });
          child.send({
            type: "CLOSE",
            src: "trigger-hover"
          });
        }
      },
      closeRootMenu({ refs, event }) {
        closeRootMenu({
          parent: refs.get("parent"),
          src: "item-select",
          pointer: event.pointer
        });
      },
      openSubmenu({ refs, scope, computed, event }) {
        const id = scope.getById(computed("highlightedId"))?.getAttribute(parts.triggerItem.attr);
        const children = refs.get("children");
        (id ? children[id] : null)?.send({
          type: "OPEN_AUTOFOCUS",
          src: event.src
        });
      },
      focusParentMenu({ refs }) {
        refs.get("parent")?.send({ type: "FOCUS_MENU" });
      },
      setLastHighlightedItem({ context, event }) {
        context.set("lastHighlightedValue", getItemValue(event.target));
      },
      suggestHighlightedItem({ context, event }) {
        const value = event.value;
        if (!value) return;
        if (context.get("highlightedValue") != null) {
          context.set("lastHighlightedValue", value);
          return;
        }
        context.set("highlightedValue", value);
      },
      restoreHighlightedItem({ context }) {
        const last = context.get("lastHighlightedValue");
        context.set("lastHighlightedValue", null);
        if (!last) return;
        context.set("highlightedValue", last);
      },
      restoreParentHighlightedItem({ refs }) {
        refs.get("parent")?.send({ type: "HIGHLIGHTED.RESTORE" });
      },
      invokeOnOpen({ prop, event }) {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose({ prop, event }) {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      releaseParentRoutingLock({ refs, context }) {
        if (!context.get("isSubmenu")) return;
        unlockParentOnSubmenuClose(refs.get("parent"));
      },
      toggleVisibility({ prop, event, send }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      },
      setTriggerValue({ context, event }) {
        if (event.value === void 0) return;
        context.set("triggerValue", event.value);
      },
      setInstant({ context, event }) {
        context.set("instant", !!event.instant);
      }
    }
  }
});
function setViewportSize(params, size) {
  const { context, scope, refs, send } = params;
  context.set("viewportSize", size);
  const positionerEl = getPositionerEl(scope);
  for (const [key, value] of Object.entries(getViewportSizeStyle(size))) positionerEl?.style.setProperty(key, value);
  if (!refs.get("awaitingViewportSize")) return;
  refs.set("awaitingViewportSize", false);
  send({ type: "POSITIONING.SET" });
}
function highlightEdgeItem(params, edge) {
  const { context, scope, prop, refs } = params;
  refs.get("cancelEdgeHighlight")?.();
  const cancel = whenNode(() => getContentEl(scope, context.get("triggerValue")), () => {
    const value = getEdgeValue(scope, context.get("triggerValue"), prop("collection"), edge);
    if (value == null) return;
    context.set("highlightedValue", value);
  }, {
    defer: true,
    getRootNode: scope.getRootNode
  });
  refs.set("cancelEdgeHighlight", cancel);
}

// components/menu.ts
function triggerDisabledAttrs(disabled) {
  return {
    disabled: disabled || void 0,
    "aria-disabled": disabled ? "true" : "false",
    tabindex: disabled ? -1 : 0
  };
}
var parts2 = anatomy.build();
var Menu = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  children = [];
  submenuTriggerUnsubs = [];
  setChild(child) {
    this.api.setChild(child.machine.service);
    if (!this.children.includes(child)) {
      this.children.push(child);
    }
  }
  setParent(parent) {
    this.api.setParent(parent.machine.service);
  }
  clearSubmenuTriggerSubscriptions() {
    for (const unsub of this.submenuTriggerUnsubs) {
      unsub();
    }
    this.submenuTriggerUnsubs = [];
  }
  isOwnElement(el) {
    const nearestHook = el.closest('[phx-hook="Menu"]');
    return nearestHook === this.el;
  }
  renderSubmenuTriggers() {
    this.clearSubmenuTriggerSubscriptions();
    const contentEl = this.queryPart(parts2.content);
    if (!contentEl) return;
    const triggerItems = contentEl.querySelectorAll(
      '[data-scope="menu"][data-nested-menu]'
    );
    for (const triggerEl of triggerItems) {
      if (!this.isOwnElement(triggerEl)) continue;
      const nestedMenuId = triggerEl.dataset.nestedMenu;
      if (!nestedMenuId) continue;
      const childMenu = this.children.find((child) => child.el.id === `menu:${nestedMenuId}`);
      if (!childMenu) continue;
      const applyProps = () => {
        const disabled = triggerEl.hasAttribute("disabled");
        this.spreadProps(triggerEl, {
          ...this.api.getTriggerItemProps(childMenu.api),
          ...triggerDisabledAttrs(disabled)
        });
      };
      applyProps();
      this.submenuTriggerUnsubs.push(this.machine.subscribe(applyProps));
      this.submenuTriggerUnsubs.push(childMenu.machine.subscribe(applyProps));
    }
  }
  destroy = () => {
    this.clearSubmenuTriggerSubscriptions();
    this.unsubscribe?.();
    this.unsubscribe = void 0;
    this.el.removeAttribute("data-loading");
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };
  render() {
    const triggerEl = this.queryPart(parts2.trigger);
    if (triggerEl) {
      const disabled = triggerEl.hasAttribute("disabled");
      this.spreadProps(triggerEl, {
        ...this.api.getTriggerProps(),
        ...triggerDisabledAttrs(disabled)
      });
      if (disabled && this.api.open) this.api.setOpen(false);
    }
    const positionerEl = this.queryPart(parts2.positioner);
    const contentEl = this.queryPart(parts2.content);
    if (positionerEl && contentEl) {
      this.spreadProps(positionerEl, this.api.getPositionerProps());
      this.spreadProps(contentEl, this.api.getContentProps());
      contentEl.style.pointerEvents = "auto";
      positionerEl.hidden = !this.api.open;
      const isNested = !this.queryPart(parts2.trigger);
      const shouldApplyItems = this.api.open || isNested;
      if (shouldApplyItems) {
        const items = contentEl.querySelectorAll(partSelector(parts2.item));
        items.forEach((itemEl) => {
          if (!this.isOwnElement(itemEl)) return;
          const value = itemEl.dataset.value;
          if (value) {
            const disabled = itemEl.hasAttribute("disabled");
            this.spreadProps(
              itemEl,
              this.api.getItemProps({ value, disabled: disabled || void 0 })
            );
          }
        });
        const itemGroups = contentEl.querySelectorAll(partSelector(parts2.itemGroup));
        itemGroups.forEach((groupEl) => {
          if (!this.isOwnElement(groupEl)) return;
          const groupId = groupEl.dataset.id ?? "";
          if (!groupId) return;
          this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
          const labelEl = this.queryPart(parts2.itemGroupLabel, { root: groupEl });
          if (labelEl) {
            this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
          }
        });
        const separators = contentEl.querySelectorAll(partSelector(parts2.separator));
        separators.forEach((separatorEl) => {
          if (!this.isOwnElement(separatorEl)) return;
          this.spreadProps(separatorEl, this.api.getSeparatorProps());
        });
      }
    }
    const indicatorEl = this.queryPart(parts2.indicator);
    if (indicatorEl) {
      this.spreadProps(indicatorEl, this.api.getIndicatorProps());
    }
  }
};

// hooks/menu.ts
function findImmediateParentMenuHookEl(nestedEl) {
  let node = nestedEl.parentElement;
  while (node) {
    if (node.getAttribute("phx-hook") === "Menu") {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}
function wireSubmenuTriggersDeep(menu) {
  menu.renderSubmenuTriggers();
  for (const child of menu.children) {
    wireSubmenuTriggersDeep(child);
  }
}
function syncMenuPropsFromDom(menu) {
  const hookEl = menu.el;
  menu.updateProps({
    id: hookEl.id.replace(/^menu:/, ""),
    closeOnSelect: getBoolean(hookEl, "closeOnSelect"),
    loopFocus: getBoolean(hookEl, "loopFocus"),
    typeahead: getBoolean(hookEl, "typeahead"),
    popupType: getBoolean(hookEl, "composite") ? "menu" : "dialog",
    defaultHighlightedValue: getString(hookEl, "defaultHighlightedValue"),
    dir: getDir(hookEl),
    positioning: readPositioningOptions(hookEl)
  });
  for (const child of menu.children) {
    syncMenuPropsFromDom(child);
  }
}
function renderMenuTree(menu) {
  menu.render();
  for (const child of menu.children) {
    renderMenuTree(child);
  }
}
function destroyDescendantMenus(menu) {
  for (const child of [...menu.children]) {
    destroyDescendantMenus(child);
    child.destroy();
  }
}
function menuSetOpenMatches(elId, payload) {
  const targetId = readPayloadId(payload);
  if (!targetId) return false;
  return elId === targetId || elId === `menu:${targetId}`;
}
var MenuHook = createZagLiveHook({
  key: "menu",
  mount(hook, { dom, server }) {
    const el = hook.el;
    if (el.hasAttribute("data-nested")) {
      return;
    }
    const pushEvent = hook.pushEvent.bind(hook);
    const liveSocket = hook.liveSocket;
    const buildOnSelect = () => (details) => {
      if (getBoolean(el, "redirect") && details.value) {
        redirectCollectionItem(el, "menu", details.value, liveSocket);
      }
      notifyChange({
        el,
        canPushServer: canPushEvent(liveSocket),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value ?? null
        },
        serverEventName: getString(el, "onSelect"),
        clientEventName: getString(el, "onSelectClient")
      });
    };
    const menu = new Menu(el, {
      id: el.id.replace(/^menu:/, ""),
      closeOnSelect: getBoolean(el, "closeOnSelect"),
      loopFocus: getBoolean(el, "loopFocus"),
      typeahead: getBoolean(el, "typeahead"),
      popupType: getBoolean(el, "composite") ? "menu" : "dialog",
      defaultHighlightedValue: getString(el, "defaultHighlightedValue"),
      dir: getDir(el),
      positioning: readPositioningOptions(el),
      onSelect: buildOnSelect(),
      onOpenChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPushEvent(liveSocket),
          pushEvent,
          payload: {
            id: el.id,
            open: details.open ?? false
          },
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
      }
    });
    const nestedMenuElements = el.querySelectorAll(
      '[data-scope="menu"][data-nested="menu"]'
    );
    const menuByHookId = /* @__PURE__ */ new Map();
    const nestedMenuInstances = [];
    nestedMenuElements.forEach((nestedEl) => {
      const hookId = nestedEl.id;
      if (!hookId) return;
      const nestedMenu = new Menu(nestedEl, {
        id: hookId.replace(/^menu:/, ""),
        dir: getDir(nestedEl),
        closeOnSelect: getBoolean(nestedEl, "closeOnSelect"),
        loopFocus: getBoolean(nestedEl, "loopFocus"),
        typeahead: getBoolean(nestedEl, "typeahead"),
        popupType: getBoolean(nestedEl, "composite") ? "menu" : "dialog",
        positioning: readPositioningOptions(nestedEl),
        onSelect: buildOnSelect()
      });
      nestedMenu.init();
      menuByHookId.set(hookId, nestedMenu);
      nestedMenuInstances.push(nestedMenu);
    });
    hook.submenuWireTimer = setTimeout(() => {
      hook.submenuWireTimer = void 0;
      const rootMenu = hook.menu;
      if (!rootMenu) return;
      nestedMenuInstances.forEach((nestedMenu) => {
        const nestedEl = nestedMenu.el;
        const parentHookEl = findImmediateParentMenuHookEl(nestedEl);
        if (!parentHookEl) return;
        const parentMenu = parentHookEl === el ? rootMenu : menuByHookId.get(parentHookEl.id);
        if (!parentMenu) return;
        parentMenu.setChild(nestedMenu);
        nestedMenu.setParent(parentMenu);
      });
      if (rootMenu.children.length > 0) {
        wireSubmenuTriggersDeep(rootMenu);
      }
    }, 0);
    dom.add("corex:menu:set-open", (event) => {
      const { open } = event.detail;
      if (menu.api.open !== open) menu.api.setOpen(open);
    });
    server.add("menu_set_open", (payload) => {
      if (!menuSetOpenMatches(el.id, payload)) return;
      menu.api.setOpen(payload.open);
    });
    server.add("menu_open", (payload) => {
      if (!menuSetOpenMatches(el.id, payload)) return;
      hook.pushEvent("menu_open_response", {
        id: readPayloadId(payload),
        open: menu.api.open
      });
    });
    return menu;
  },
  update(_hook, menu) {
    syncMenuPropsFromDom(menu);
    renderMenuTree(menu);
    if (menu.children.length > 0) {
      wireSubmenuTriggersDeep(menu);
    }
  },
  destroy(hook, menu) {
    if (hook.submenuWireTimer !== void 0) {
      clearTimeout(hook.submenuWireTimer);
      hook.submenuWireTimer = void 0;
    }
    destroyDescendantMenus(menu);
  }
});
export {
  MenuHook as Menu,
  findImmediateParentMenuHookEl,
  menuSetOpenMatches
};
