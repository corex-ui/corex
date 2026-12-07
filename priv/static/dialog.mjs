import {
  isJsAnimation,
  prepareJsScaleInitialState,
  readScaleAnimationOptions,
  runScaleAnimation,
  stripHiddenFromProps
} from "./chunks/chunk-D3VOWCVW.mjs";
import {
  getDismissReason,
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  trackDismissableElement
} from "./chunks/chunk-QFEVWS4I.mjs";
import "./chunks/chunk-JUMSO4NH.mjs";
import {
  readBooleanControlledZagProps,
  readControlledOrDefaultBoolean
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
  addDomEvent,
  canPushEvent,
  contains,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  findControlledElements,
  getActiveElement,
  getBoolean,
  getComputedStyle,
  getControlledElements,
  getDir,
  getDocument,
  getEventTarget,
  getFocusables,
  getInitialFocus,
  getNearestScrollableAncestor,
  getString,
  getTabIndex,
  getTabbables,
  getWindow,
  hasControllerElements,
  isControlledByExpandedController,
  isControlledElement,
  isDocument,
  isElement,
  isFocusOutside,
  isFocusable,
  isFunction,
  isHTMLElement,
  isIos,
  isOverflowElement,
  isTabbable,
  partSelector,
  raf,
  setStyle,
  setStyleProperty
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.4/node_modules/@zag-js/dialog/dist/dialog.anatomy.mjs
var anatomy = createAnatomy("dialog").parts("trigger", "backdrop", "positioner", "content", "title", "description", "closeTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.4/node_modules/@zag-js/dialog/dist/dialog.dom.mjs
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getTriggerId = (ctx, value) => {
  const customId = ctx.ids?.trigger;
  if (customId != null) return isFunction(customId) ? customId(value) : customId;
  return value ? `${ctx.id}:trigger:${value}` : `${ctx.id}:trigger`;
};
var getTitleId = (ctx) => ctx.ids?.title ?? `${ctx.id}:title`;
var getDescriptionId = (ctx) => ctx.ids?.description ?? `${ctx.id}:description`;
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getTitleEl = (ctx) => ctx.query(ctx.selector(parts.title));
var getDescriptionEl = (ctx) => ctx.query(ctx.selector(parts.description));
var getCloseTriggerEl = (ctx) => ctx.query(ctx.selector(parts.closeTrigger));
var getTriggerEls = (ctx) => ctx.queryAll(ctx.selector(parts.trigger));
var getActiveTriggerEl = (ctx, value) => {
  if (value == null) return getTriggerEls(ctx)[0];
  return ctx.query(`${ctx.selector(parts.trigger)}[data-value="${value}"]`);
};
var getReturnFocusEl = (ctx, options) => {
  const finalFocusEl = options.finalFocusEl?.();
  if (finalFocusEl) return finalFocusEl;
  if (options.triggerValue) {
    const activeTriggerEl = getActiveTriggerEl(ctx, options.triggerValue);
    if (activeTriggerEl) return activeTriggerEl;
  }
  return getTriggerEls(ctx)[0] ?? null;
};

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.4/node_modules/@zag-js/dialog/dist/dialog.connect.mjs
function connect(service, normalize) {
  const { state, send, context, prop, scope } = service;
  const ariaLabel = prop("aria-label");
  const open = state.matches("open");
  const triggerValue = context.get("triggerValue");
  const layer = context.get("layer");
  function getTriggerState(props = {}) {
    const { value } = props;
    const current = value == null ? false : triggerValue === value;
    return {
      value,
      current,
      open: value == null ? open : open && current
    };
  }
  function getBackdropState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  function getPositionerState() {
    return {
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  function getContentState() {
    return {
      open,
      modal: prop("modal"),
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested
    };
  }
  return {
    open,
    modal: !!prop("modal"),
    setOpen(nextOpen, reason = "script") {
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    triggerValue,
    setTriggerValue(value) {
      send({
        type: "TRIGGER_VALUE.SET",
        value
      });
    },
    getTriggerState,
    getTriggerProps(props = {}) {
      const { value } = props;
      const triggerState = getTriggerState(props);
      const { current } = triggerState;
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        dir: prop("dir"),
        id: getTriggerId(scope, value),
        "data-value": value,
        "aria-haspopup": "dialog",
        type: "button",
        "aria-expanded": triggerState.open,
        "data-state": open ? "open" : "closed",
        "aria-controls": getContentId(scope),
        "data-current": dataAttr(current),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: open && value != null && !current ? "TRIGGER_VALUE.SET" : "TOGGLE",
            value,
            src: "trigger-click"
          });
        }
      });
    },
    getBackdropState,
    getBackdropProps() {
      const backdropState = getBackdropState();
      return normalize.element({
        ...parts.backdrop.attrs(scope.id),
        dir: prop("dir"),
        hidden: !backdropState.open,
        "data-state": backdropState.open ? "open" : "closed",
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer)
      });
    },
    getPositionerState,
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...getDismissableLayerStyle(layer),
          pointerEvents: !open || !prop("modal") ? "none" : void 0
        }
      });
    },
    getContentState,
    getContentProps() {
      const rendered = context.get("rendered");
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        dir: prop("dir"),
        role: prop("role"),
        hidden: !contentState.open,
        id: getContentId(scope),
        tabIndex: -1,
        "data-state": contentState.open ? "open" : "closed",
        "aria-modal": contentState.modal,
        "aria-label": ariaLabel || void 0,
        "aria-labelledby": ariaLabel || !rendered.title ? void 0 : getTitleId(scope),
        "aria-describedby": rendered.description ? getDescriptionId(scope) : void 0,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true })
      });
    },
    getTitleProps() {
      return normalize.element({
        ...parts.title.attrs(scope.id),
        dir: prop("dir"),
        id: getTitleId(scope)
      });
    },
    getDescriptionProps() {
      return normalize.element({
        ...parts.description.attrs(scope.id),
        dir: prop("dir"),
        id: getDescriptionId(scope)
      });
    },
    getCloseTriggerProps() {
      return normalize.button({
        ...parts.closeTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          event.stopPropagation();
          send({
            type: "CLOSE",
            src: "close-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+aria-hidden@2.0.0-next.4/node_modules/@zag-js/aria-hidden/dist/walk-tree-outside.mjs
var counterMap = /* @__PURE__ */ new WeakMap();
var uncontrolledNodes = /* @__PURE__ */ new WeakMap();
var markerMap = {};
var lockCount = 0;
var unwrapHost = (node) => node && (node.host || unwrapHost(node.parentNode));
var correctTargets = (parent, targets) => targets.map((target) => {
  if (parent.contains(target)) return target;
  const correctedTarget = unwrapHost(target);
  if (correctedTarget && parent.contains(correctedTarget)) return correctedTarget;
  console.error("[zag-js > ariaHidden] target", target, "in not contained inside", parent, ". Doing nothing");
  return null;
}).filter((x) => Boolean(x));
var LIVE_REGION_SELECTOR = 'output, status, next-route-announcer, [role="status"], [aria-live], [data-live-announcer]';
var isIgnoredNode = (node) => node.localName === "script" || node.matches(LIVE_REGION_SELECTOR);
var applyAttributeToOthers = (allTargets, props) => {
  var _markerMap;
  const { parentNode, markerName, attribute, followControlledElements = true } = props;
  const attributeValue = attribute === "aria-hidden" ? "true" : "";
  const targets = allTargets.filter((target) => parentNode.contains(target));
  if (!targets.length) return () => {
  };
  (_markerMap = markerMap)[markerName] || (_markerMap[markerName] = /* @__PURE__ */ new WeakMap());
  const markerCounter = markerMap[markerName];
  const hiddenNodes = [];
  const elementsToKeep = /* @__PURE__ */ new Set();
  const elementsToStop = new Set(targets);
  const keep = (el) => {
    if (!el || elementsToKeep.has(el)) return;
    elementsToKeep.add(el);
    keep(el.parentNode);
  };
  parentNode.querySelectorAll(LIVE_REGION_SELECTOR).forEach((region) => {
    if (targets.some((target) => target.contains(region) || region.contains(target))) return;
    keep(region);
    elementsToStop.add(region);
  });
  targets.forEach((target) => {
    keep(target);
    if (followControlledElements && isHTMLElement(target)) findControlledElements(target, (controlledElement) => {
      keep(controlledElement);
      elementsToStop.add(controlledElement);
    });
  });
  const deep = (parent) => {
    if (!parent || elementsToStop.has(parent)) return;
    Array.prototype.forEach.call(parent.children, (node) => {
      if (elementsToKeep.has(node)) deep(node);
      else try {
        if (isIgnoredNode(node)) return;
        const alreadyHidden = attribute === "aria-hidden" ? node.getAttribute(attribute) === "true" : node.hasAttribute(attribute);
        const counterValue = (counterMap.get(node) || 0) + 1;
        const markerValue = (markerCounter.get(node) || 0) + 1;
        counterMap.set(node, counterValue);
        markerCounter.set(node, markerValue);
        hiddenNodes.push(node);
        if (counterValue === 1 && alreadyHidden) uncontrolledNodes.set(node, true);
        if (markerValue === 1) node.setAttribute(markerName, "");
        if (!alreadyHidden) node.setAttribute(attribute, attributeValue);
      } catch (e) {
        console.error("[zag-js > ariaHidden] cannot operate on ", node, e);
      }
    });
  };
  deep(parentNode);
  elementsToKeep.clear();
  lockCount++;
  return () => {
    hiddenNodes.forEach((node) => {
      const counterValue = counterMap.get(node) - 1;
      const markerValue = markerCounter.get(node) - 1;
      counterMap.set(node, counterValue);
      markerCounter.set(node, markerValue);
      if (!counterValue) {
        if (!uncontrolledNodes.has(node)) node.removeAttribute(attribute);
        uncontrolledNodes.delete(node);
      }
      if (!markerValue) node.removeAttribute(markerName);
    });
    lockCount--;
    if (!lockCount) {
      counterMap = /* @__PURE__ */ new WeakMap();
      uncontrolledNodes = /* @__PURE__ */ new WeakMap();
      markerMap = {};
    }
  };
};
function createLockStack() {
  const locks = [];
  return {
    add(lock) {
      locks[locks.length - 1]?.pause();
      locks.push(lock);
      lock.resume();
    },
    remove(lock) {
      const index = locks.indexOf(lock);
      if (index === -1) return;
      const isTop = index === locks.length - 1;
      locks.splice(index, 1);
      if (!isTop) return;
      lock.pause();
      locks[locks.length - 1]?.resume();
    }
  };
}
var lockStacks = /* @__PURE__ */ new WeakMap();
var getLockStack = (doc) => {
  let stack = lockStacks.get(doc);
  if (!stack) {
    stack = createLockStack();
    lockStacks.set(doc, stack);
  }
  return stack;
};
var walkTreeOutside = (originalTarget, props) => {
  const { parentNode, attribute, followControlledElements = true } = props;
  const targets = correctTargets(parentNode, Array.isArray(originalTarget) ? originalTarget : [originalTarget]);
  if (!targets.length) return () => {
  };
  const hiddenSelector = attribute === "aria-hidden" ? '[aria-hidden="true"]' : "[inert]";
  let undo;
  let observer;
  const apply = () => {
    const prevUndo = undo;
    undo = applyAttributeToOthers(targets, props);
    prevUndo?.();
  };
  const release = () => {
    undo?.();
    undo = void 0;
  };
  const lock = {
    pause() {
      observer?.disconnect();
      observer = void 0;
      release();
    },
    resume() {
      apply();
      if (!followControlledElements) return;
      observer = new (getWindow(parentNode)).MutationObserver((records) => {
        if (records.some(({ target }) => isElement(target) && !target.closest(hiddenSelector))) apply();
      });
      observer.observe(parentNode, {
        attributes: true,
        attributeFilter: ["aria-expanded"],
        subtree: true
      });
    }
  };
  const lockStack = getLockStack(parentNode.ownerDocument);
  lockStack.add(lock);
  return () => lockStack.remove(lock);
};

// ../node_modules/.pnpm/@zag-js+aria-hidden@2.0.0-next.4/node_modules/@zag-js/aria-hidden/dist/aria-hidden.mjs
var getParentNode = (originalTarget) => {
  return (Array.isArray(originalTarget) ? originalTarget[0] : originalTarget).ownerDocument.body;
};
var hideOthers = (originalTarget, parentNode = getParentNode(originalTarget), markerName = "data-aria-hidden", followControlledElements = true) => {
  if (!parentNode) return;
  return walkTreeOutside(originalTarget, {
    parentNode,
    markerName,
    attribute: "aria-hidden",
    followControlledElements
  });
};

// ../node_modules/.pnpm/@zag-js+aria-hidden@2.0.0-next.4/node_modules/@zag-js/aria-hidden/dist/index.mjs
var raf2 = (fn) => {
  const frameId = requestAnimationFrame(() => fn());
  return () => cancelAnimationFrame(frameId);
};
function ariaHidden(targetsOrFn, options = {}) {
  const { defer = true } = options;
  const func = defer ? raf2 : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const elements = (typeof targetsOrFn === "function" ? targetsOrFn() : targetsOrFn).filter(Boolean);
    if (elements.length === 0) return;
    cleanups.push(hideOthers(elements));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPrimitive.mjs
function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/focus-trap.mjs
var activeFocusTraps = {
  activateTrap(trapStack, trap) {
    if (trapStack.length > 0) {
      const activeTrap = trapStack[trapStack.length - 1];
      if (activeTrap !== trap) activeTrap.pause();
    }
    const trapIndex = trapStack.indexOf(trap);
    if (trapIndex === -1) trapStack.push(trap);
    else {
      trapStack.splice(trapIndex, 1);
      trapStack.push(trap);
    }
  },
  deactivateTrap(trapStack, trap) {
    const trapIndex = trapStack.indexOf(trap);
    if (trapIndex !== -1) trapStack.splice(trapIndex, 1);
    if (trapStack.length > 0) trapStack[trapStack.length - 1].unpause();
  }
};
var sharedTrapStack = [];
var FocusTrap = class {
  addPortalContainer(controlledElement) {
    const portalContainer = controlledElement.parentElement;
    if (portalContainer && !this.portalContainers.has(portalContainer)) {
      this.portalContainers.add(portalContainer);
      if (this.state.active && !this.state.paused) this.observePortalContainer(portalContainer);
    }
  }
  observePortalContainer(portalContainer) {
    this._mutationObserver?.observe(portalContainer, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-controls", "aria-expanded"]
    });
  }
  updatePortalContainers() {
    if (!this.config.followControlledElements) return;
    this.state.containers.forEach((container) => {
      getControlledElements(container).forEach((controlledElement) => {
        this.addPortalContainer(controlledElement);
      });
    });
  }
  get active() {
    return this.state.active;
  }
  get paused() {
    return this.state.paused;
  }
  constructor(elements, options) {
    _defineProperty(this, "trapStack", void 0);
    _defineProperty(this, "config", void 0);
    _defineProperty(this, "doc", void 0);
    _defineProperty(this, "state", {
      containers: [],
      containerGroups: [],
      tabbableGroups: [],
      nodeFocusedBeforeActivation: null,
      mostRecentlyFocusedNode: null,
      active: false,
      paused: false,
      delayInitialFocusTimer: void 0,
      recentNavEvent: void 0
    });
    _defineProperty(this, "lastInteractionType", "keyboard");
    _defineProperty(this, "portalContainers", /* @__PURE__ */ new Set());
    _defineProperty(this, "listenerCleanups", []);
    _defineProperty(this, "handleFocus", (event) => {
      const target = getEventTarget(event);
      const targetContained = this.findContainerIndex(target, event) >= 0;
      if (targetContained || isDocument(target)) {
        if (targetContained) this.state.mostRecentlyFocusedNode = target;
      } else {
        event.stopImmediatePropagation();
        let nextNode;
        let navAcrossContainers = true;
        if (this.state.mostRecentlyFocusedNode) {
          if (getTabIndex(this.state.mostRecentlyFocusedNode) > 0) {
            const mruContainerIdx = this.findContainerIndex(this.state.mostRecentlyFocusedNode);
            const { tabbableNodes } = this.state.containerGroups[mruContainerIdx];
            if (tabbableNodes.length > 0) {
              const mruTabIdx = tabbableNodes.findIndex((node) => node === this.state.mostRecentlyFocusedNode);
              if (mruTabIdx >= 0) {
                if (this.config.isKeyForward(this.state.recentNavEvent)) {
                  if (mruTabIdx + 1 < tabbableNodes.length) {
                    nextNode = tabbableNodes[mruTabIdx + 1];
                    navAcrossContainers = false;
                  }
                } else if (mruTabIdx - 1 >= 0) {
                  nextNode = tabbableNodes[mruTabIdx - 1];
                  navAcrossContainers = false;
                }
              }
            }
          } else if (!this.state.containerGroups.some((g) => g.tabbableNodes.some((n) => getTabIndex(n) > 0))) navAcrossContainers = false;
        } else navAcrossContainers = false;
        if (navAcrossContainers) nextNode = this.findNextNavNode({
          target: this.state.mostRecentlyFocusedNode,
          isBackward: this.config.isKeyBackward(this.state.recentNavEvent)
        });
        if (nextNode) this.tryFocus(nextNode);
        else this.tryFocus(this.state.mostRecentlyFocusedNode || this.getInitialFocusNode());
      }
      this.state.recentNavEvent = void 0;
    });
    _defineProperty(this, "handlePointerDown", (event) => {
      this.lastInteractionType = "pointer";
      const target = getEventTarget(event);
      if (this.findContainerIndex(target, event) >= 0) return;
      if (valueOrHandler(this.config.clickOutsideDeactivates, event)) {
        this.deactivate({ returnFocus: this.config.returnFocusOnDeactivate });
        return;
      }
      if (valueOrHandler(this.config.allowOutsideClick, event)) return;
      event.preventDefault();
    });
    _defineProperty(this, "handleClick", (event) => {
      const target = getEventTarget(event);
      if (this.findContainerIndex(target, event) >= 0) return;
      if (valueOrHandler(this.config.clickOutsideDeactivates, event)) return;
      if (valueOrHandler(this.config.allowOutsideClick, event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    });
    _defineProperty(this, "handleTabKey", (event) => {
      this.lastInteractionType = "keyboard";
      if (this.config.isKeyForward(event) || this.config.isKeyBackward(event)) {
        this.state.recentNavEvent = event;
        const isBackward = this.config.isKeyBackward(event);
        const destinationNode = this.findNextNavNode({
          event,
          isBackward
        });
        if (!destinationNode) return;
        if (isTabEvent(event)) event.preventDefault();
        this.tryFocus(destinationNode);
      }
    });
    _defineProperty(this, "handleEscapeKey", (event) => {
      if (isEscapeEvent(event) && valueOrHandler(this.config.escapeDeactivates, event) !== false) {
        event.preventDefault();
        this.deactivate();
      }
    });
    _defineProperty(this, "_mutationObserver", void 0);
    _defineProperty(this, "setupMutationObserver", () => {
      const win = this.doc.defaultView || window;
      this._mutationObserver = new win.MutationObserver((mutations) => {
        if (mutations.some((mutation) => {
          return Array.from(mutation.removedNodes).some((node) => node === this.state.mostRecentlyFocusedNode);
        })) this.tryFocus(this.getInitialFocusNode());
        if (mutations.some((mutation) => {
          if (mutation.type === "attributes" && (mutation.attributeName === "aria-controls" || mutation.attributeName === "aria-expanded")) return true;
          if (mutation.type === "childList" && mutation.addedNodes.length > 0) return Array.from(mutation.addedNodes).some((node) => {
            if (node.nodeType !== Node.ELEMENT_NODE) return false;
            const element = node;
            if (hasControllerElements(element)) return true;
            if (element.id && !this.state.containers.some((c) => c.contains(element))) return isControlledByExpandedController(element);
            return false;
          });
          return false;
        }) && this.state.active && !this.state.paused) {
          this.updateTabbableNodes();
          this.updatePortalContainers();
        }
      });
    });
    _defineProperty(this, "updateObservedNodes", () => {
      this._mutationObserver?.disconnect();
      if (this.state.active && !this.state.paused) {
        this.state.containers.map((container) => {
          this._mutationObserver?.observe(container, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["aria-controls", "aria-expanded"]
          });
        });
        this.portalContainers.forEach((portalContainer) => {
          this.observePortalContainer(portalContainer);
        });
      }
    });
    _defineProperty(this, "getInitialFocusNode", () => {
      let node = this.getNodeForOption("initialFocus", { hasFallback: true });
      if (node === false) return false;
      if (node === void 0 || node && !isFocusable(node)) {
        const activeElement = getActiveElement(this.doc);
        if (activeElement && this.findContainerIndex(activeElement) >= 0) node = activeElement;
        else {
          const firstTabbableGroup = this.state.tabbableGroups[0];
          node = firstTabbableGroup && firstTabbableGroup.firstTabbableNode || this.getNodeForOption("fallbackFocus");
        }
      } else if (node === null) node = this.getNodeForOption("fallbackFocus");
      if (!node) throw new Error("Your focus-trap needs to have at least one focusable element");
      if (!node.isConnected) node = this.getNodeForOption("fallbackFocus");
      if (!node || !node.isConnected) throw new Error("Your focus-trap needs to have at least one focusable element");
      return node;
    });
    _defineProperty(this, "tryFocus", (node, focusOptions) => {
      if (node === false) return;
      if (node === getActiveElement(this.doc)) return;
      if (!node || !node.focus) {
        this.tryFocus(this.getInitialFocusNode());
        return;
      }
      node.focus({
        preventScroll: !!this.config.preventScroll,
        ...focusOptions
      });
      this.state.mostRecentlyFocusedNode = node;
      if (isSelectableInput(node)) node.select();
    });
    _defineProperty(this, "deactivate", (deactivateOptions) => {
      if (!this.state.active) return this;
      const options2 = {
        onDeactivate: this.config.onDeactivate,
        onPostDeactivate: this.config.onPostDeactivate,
        checkCanReturnFocus: this.config.checkCanReturnFocus,
        ...deactivateOptions
      };
      clearTimeout(this.state.delayInitialFocusTimer);
      this.state.delayInitialFocusTimer = void 0;
      this.removeListeners();
      this.state.active = false;
      this.state.paused = false;
      this.updateObservedNodes();
      activeFocusTraps.deactivateTrap(this.trapStack, this);
      this.portalContainers.clear();
      const onDeactivate = this.getOption(options2, "onDeactivate");
      const onPostDeactivate = this.getOption(options2, "onPostDeactivate");
      const checkCanReturnFocus = this.getOption(options2, "checkCanReturnFocus");
      const returnFocus = this.getOption(options2, "returnFocus", "returnFocusOnDeactivate");
      onDeactivate?.();
      const finishDeactivation = () => {
        delay(() => {
          if (returnFocus && this.isSafeToOverrideFocus()) {
            const returnFocusNode = this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation);
            const focusOptions = this.lastInteractionType === "keyboard" ? { focusVisible: true } : void 0;
            this.tryFocus(returnFocusNode, focusOptions);
          }
          onPostDeactivate?.();
        });
      };
      if (returnFocus && checkCanReturnFocus) {
        checkCanReturnFocus(this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation)).then(finishDeactivation, finishDeactivation);
        return this;
      }
      finishDeactivation();
      return this;
    });
    _defineProperty(this, "pause", (pauseOptions) => {
      if (this.state.paused || !this.state.active) return this;
      const onPause = this.getOption(pauseOptions, "onPause");
      const onPostPause = this.getOption(pauseOptions, "onPostPause");
      this.state.paused = true;
      onPause?.();
      this.removeListeners();
      this.updateObservedNodes();
      onPostPause?.();
      return this;
    });
    _defineProperty(this, "unpause", (unpauseOptions) => {
      if (!this.state.paused || !this.state.active) return this;
      const onUnpause = this.getOption(unpauseOptions, "onUnpause");
      const onPostUnpause = this.getOption(unpauseOptions, "onPostUnpause");
      this.state.paused = false;
      onUnpause?.();
      try {
        this.updateTabbableNodes();
      } catch {
      }
      this.attachListeners();
      try {
        this.commitInitialFocus();
      } catch {
      }
      this.updateObservedNodes();
      onPostUnpause?.();
      return this;
    });
    _defineProperty(this, "updateContainerElements", (containerElements) => {
      this.state.containers = Array.isArray(containerElements) ? containerElements.filter(Boolean) : [containerElements].filter(Boolean);
      if (this.state.active) this.updateTabbableNodes();
      this.updateObservedNodes();
      return this;
    });
    _defineProperty(this, "getReturnFocusNode", (previousActiveElement) => {
      const node = this.getNodeForOption("setReturnFocus", { params: [previousActiveElement] });
      return node ? node : node === false ? false : previousActiveElement;
    });
    _defineProperty(this, "getOption", (configOverrideOptions, optionName, configOptionName) => {
      return configOverrideOptions && configOverrideOptions[optionName] !== void 0 ? configOverrideOptions[optionName] : this.config[configOptionName || optionName];
    });
    _defineProperty(this, "getNodeForOption", (optionName, { hasFallback = false, params = [] } = {}) => {
      let optionValue = this.config[optionName];
      if (typeof optionValue === "function") optionValue = optionValue(...params);
      if (optionValue === true) optionValue = void 0;
      if (!optionValue) {
        if (optionValue === void 0 || optionValue === false) return optionValue;
        throw new Error(`\`${optionName}\` was specified but was not a node, or did not return a node`);
      }
      let node = optionValue;
      if (typeof optionValue === "string") {
        try {
          node = this.doc.querySelector(optionValue);
        } catch (err) {
          throw new Error(`\`${optionName}\` appears to be an invalid selector; error="${err.message}"`);
        }
        if (!node) {
          if (!hasFallback) throw new Error(`\`${optionName}\` as selector refers to no known node`);
        }
      }
      return node;
    });
    _defineProperty(this, "findNextNavNode", (opts) => {
      const { event, isBackward = false } = opts;
      const target = opts.target || getEventTarget(event);
      this.updateTabbableNodes();
      let destinationNode = null;
      if (this.state.tabbableGroups.length > 0) {
        const containerIndex = this.findContainerIndex(target, event);
        const containerGroup = containerIndex >= 0 ? this.state.containerGroups[containerIndex] : void 0;
        if (containerIndex < 0) {
          if (isBackward) destinationNode = this.state.tabbableGroups[this.state.tabbableGroups.length - 1].lastTabbableNode;
          else destinationNode = this.state.tabbableGroups[0].firstTabbableNode;
        } else if (isBackward) {
          let startOfGroupIndex = this.state.tabbableGroups.findIndex(({ firstTabbableNode }) => target === firstTabbableNode);
          if (startOfGroupIndex < 0 && (containerGroup?.container === target || isFocusable(target) && !isTabbable(target) && !containerGroup?.nextTabbableNode(target, false))) startOfGroupIndex = containerIndex;
          if (startOfGroupIndex >= 0) {
            const destinationGroupIndex = startOfGroupIndex === 0 ? this.state.tabbableGroups.length - 1 : startOfGroupIndex - 1;
            const destinationGroup = this.state.tabbableGroups[destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? destinationGroup.lastTabbableNode : destinationGroup.lastDomTabbableNode;
          } else if (!isTabEvent(event)) destinationNode = containerGroup?.nextTabbableNode(target, false);
        } else {
          let lastOfGroupIndex = this.state.tabbableGroups.findIndex(({ lastTabbableNode }) => target === lastTabbableNode);
          if (lastOfGroupIndex < 0 && (containerGroup?.container === target || isFocusable(target) && !isTabbable(target) && !containerGroup?.nextTabbableNode(target))) lastOfGroupIndex = containerIndex;
          if (lastOfGroupIndex >= 0) {
            const destinationGroupIndex = lastOfGroupIndex === this.state.tabbableGroups.length - 1 ? 0 : lastOfGroupIndex + 1;
            const destinationGroup = this.state.tabbableGroups[destinationGroupIndex];
            destinationNode = getTabIndex(target) >= 0 ? destinationGroup.firstTabbableNode : destinationGroup.firstDomTabbableNode;
          } else if (!isTabEvent(event)) destinationNode = containerGroup?.nextTabbableNode(target);
        }
      } else destinationNode = this.getNodeForOption("fallbackFocus");
      return destinationNode;
    });
    this.trapStack = options.trapStack || sharedTrapStack;
    const config = {
      returnFocusOnDeactivate: true,
      escapeDeactivates: true,
      delayInitialFocus: true,
      followControlledElements: true,
      isKeyForward,
      isKeyBackward,
      ...options
    };
    this.doc = config.document || getDocument(Array.isArray(elements) ? elements[0] : elements);
    this.config = config;
    this.updateContainerElements(elements);
    this.setupMutationObserver();
  }
  findContainerIndex(element, event) {
    const composedPath = typeof event?.composedPath === "function" ? event.composedPath() : void 0;
    return this.state.containerGroups.findIndex(({ container, tabbableNodes }) => container.contains(element) || composedPath?.includes(container) || tabbableNodes.find((node) => node === element) || this.isControlledElement(container, element) || this.isPersistentElement(element, event));
  }
  isControlledElement(container, element) {
    if (!this.config.followControlledElements) return false;
    return isControlledElement(container, element);
  }
  isPersistentElement(element, event) {
    const persistentElements = this.config.persistentElements;
    if (!persistentElements || persistentElements.length === 0) return false;
    const composedPath = typeof event?.composedPath === "function" ? event.composedPath() : void 0;
    return persistentElements.some((getEl) => {
      const el = getEl();
      return contains(el, element) || el != null && composedPath?.includes(el);
    });
  }
  updateTabbableNodes() {
    this.state.containerGroups = this.state.containers.map((container) => {
      const tabbableNodes = getTabbables(container, { getShadowRoot: this.config.getShadowRoot });
      const focusableNodes = getFocusables(container, { getShadowRoot: this.config.getShadowRoot });
      const firstTabbableNode = tabbableNodes[0];
      const lastTabbableNode = tabbableNodes[tabbableNodes.length - 1];
      const firstDomTabbableNode = firstTabbableNode;
      const lastDomTabbableNode = lastTabbableNode;
      let posTabIndexesFound = false;
      for (let i = 0; i < tabbableNodes.length; i++) if (getTabIndex(tabbableNodes[i]) > 0) {
        posTabIndexesFound = true;
        break;
      }
      function nextTabbableNode(node, forward = true) {
        const nodeIdx = tabbableNodes.indexOf(node);
        if (nodeIdx >= 0) return tabbableNodes[nodeIdx + (forward ? 1 : -1)];
        const focusableIdx = focusableNodes.indexOf(node);
        if (focusableIdx < 0) return void 0;
        if (forward) {
          for (let i = focusableIdx + 1; i < focusableNodes.length; i++) if (isTabbable(focusableNodes[i])) return focusableNodes[i];
        } else for (let i = focusableIdx - 1; i >= 0; i--) if (isTabbable(focusableNodes[i])) return focusableNodes[i];
      }
      return {
        container,
        tabbableNodes,
        focusableNodes,
        posTabIndexesFound,
        firstTabbableNode,
        lastTabbableNode,
        firstDomTabbableNode,
        lastDomTabbableNode,
        nextTabbableNode
      };
    });
    this.state.tabbableGroups = this.state.containerGroups.filter((group) => group.tabbableNodes.length > 0);
    if (this.state.tabbableGroups.length <= 0 && !this.getNodeForOption("fallbackFocus")) throw new Error("Your focus-trap must have at least one container with at least one tabbable node in it at all times");
    if (this.state.containerGroups.find((g) => g.posTabIndexesFound) && this.state.containerGroups.length > 1) throw new Error("At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps.");
  }
  attachListeners() {
    if (!this.state.active) return;
    activeFocusTraps.activateTrap(this.trapStack, this);
    this.listenerCleanups.push(addDomEvent(this.doc, "focusin", this.handleFocus, true), addDomEvent(this.doc, "mousedown", this.handlePointerDown, {
      capture: true,
      passive: false
    }), addDomEvent(this.doc, "touchstart", this.handlePointerDown, {
      capture: true,
      passive: false
    }), addDomEvent(this.doc, "click", this.handleClick, {
      capture: true,
      passive: false
    }), addDomEvent(this.doc, "keydown", this.handleTabKey, {
      capture: true,
      passive: false
    }), addDomEvent(this.doc, "keydown", this.handleEscapeKey));
    return this;
  }
  commitInitialFocus() {
    this.state.delayInitialFocusTimer = this.config.delayInitialFocus ? delay(() => {
      this.tryFocus(this.getInitialFocusNode());
    }) : this.tryFocus(this.getInitialFocusNode());
    return this;
  }
  addListeners() {
    if (!this.state.active) return;
    this.attachListeners();
    this.commitInitialFocus();
    return this;
  }
  removeListeners() {
    if (!this.state.active) return;
    this.listenerCleanups.forEach((cleanup) => cleanup());
    this.listenerCleanups = [];
    return this;
  }
  containsElement(element) {
    return this.state.containers.some((container) => contains(container, element));
  }
  isSafeToOverrideFocus() {
    const activeEl = getActiveElement(this.doc);
    if (!activeEl || activeEl === this.doc.body) return true;
    if (this.containsElement(activeEl)) return true;
    return this.trapStack.some((trap) => trap !== this && trap.containsElement(activeEl));
  }
  activate(activateOptions) {
    if (this.state.active) return this;
    const onActivate = this.getOption(activateOptions, "onActivate");
    const onPostActivate = this.getOption(activateOptions, "onPostActivate");
    const checkCanFocusTrap = this.getOption(activateOptions, "checkCanFocusTrap");
    if (!checkCanFocusTrap) this.updateTabbableNodes();
    this.state.active = true;
    this.state.paused = false;
    this.state.nodeFocusedBeforeActivation = getActiveElement(this.doc);
    onActivate?.();
    const finishActivation = () => {
      if (checkCanFocusTrap) this.updateTabbableNodes();
      this.addListeners();
      this.updateObservedNodes();
      onPostActivate?.();
    };
    if (checkCanFocusTrap) {
      checkCanFocusTrap(this.state.containers.concat()).then(finishActivation, finishActivation);
      return this;
    }
    finishActivation();
    return this;
  }
};
var isKeyboardEvent = (event) => event?.type === "keydown";
var isTabEvent = (event) => isKeyboardEvent(event) && event?.key === "Tab";
var isKeyForward = (e) => isKeyboardEvent(e) && e.key === "Tab" && !e?.shiftKey;
var isKeyBackward = (e) => isKeyboardEvent(e) && e.key === "Tab" && e?.shiftKey;
var valueOrHandler = (value, ...params) => typeof value === "function" ? value(...params) : value;
var isEscapeEvent = (event) => !event.isComposing && event.key === "Escape";
var delay = (fn) => setTimeout(fn, 0);
var isSelectableInput = (node) => node.localName === "input" && "select" in node && typeof node.select === "function";

// ../node_modules/.pnpm/@zag-js+focus-trap@2.0.0-next.4/node_modules/@zag-js/focus-trap/dist/index.mjs
function trapFocus(el, options = {}) {
  let trap;
  const cleanup = raf(() => {
    const resolvedElements = (Array.isArray(el) ? el : [el]).map((e) => typeof e === "function" ? e() : e).filter((e) => e != null);
    if (resolvedElements.length === 0) return;
    const primaryEl = resolvedElements[0];
    trap = new FocusTrap(resolvedElements, {
      escapeDeactivates: false,
      allowOutsideClick: true,
      preventScroll: true,
      returnFocusOnDeactivate: true,
      delayInitialFocus: false,
      fallbackFocus: primaryEl,
      ...options,
      document: getDocument(primaryEl)
    });
    try {
      trap.activate();
    } catch {
    }
  });
  return function destroy(options2) {
    trap?.deactivate(options2);
    cleanup();
  };
}

// ../node_modules/.pnpm/@zag-js+remove-scroll@2.0.0-next.4/node_modules/@zag-js/remove-scroll/dist/index.mjs
var LOCK_CLASSNAME = "data-scroll-lock";
var lockMap = /* @__PURE__ */ new WeakMap();
function getPaddingProperty(documentElement) {
  const documentLeft = documentElement.getBoundingClientRect().left;
  return Math.round(documentLeft) + documentElement.scrollLeft ? "paddingLeft" : "paddingRight";
}
function hasStableScrollbarGutter(element) {
  const scrollbarGutter = getComputedStyle(element)?.scrollbarGutter;
  return scrollbarGutter === "stable" || scrollbarGutter?.startsWith("stable ") === true;
}
function getScrollContainer(doc) {
  const { documentElement, body } = doc;
  return isOverflowElement(documentElement) ? documentElement : body;
}
function isInScrollableArea(target) {
  if (!isHTMLElement(target)) return false;
  const { overflowX, overflowY } = getComputedStyle(target) ?? {};
  const self = /auto|scroll/.test(`${overflowX}${overflowY}`);
  const overflows = target.scrollHeight > target.clientHeight || target.scrollWidth > target.clientWidth;
  return self && overflows || getNearestScrollableAncestor(target) != null;
}
function preventTouchScroll(doc) {
  let start;
  const onTouchStart = (event) => {
    const touch = event.touches[0];
    start = event.touches.length === 1 && touch ? {
      id: touch.identifier,
      x: touch.clientX,
      y: touch.clientY
    } : void 0;
  };
  const onTouchMove = (event) => {
    if (event.touches.length > 1) return;
    const touch = event.touches[0];
    if (start && touch && touch.identifier === start.id && Math.hypot(touch.clientX - start.x, touch.clientY - start.y) <= 0.01) return;
    start = void 0;
    if (isInScrollableArea(getEventTarget(event))) return;
    if (event.cancelable) event.preventDefault();
  };
  const cleanups = [addDomEvent(doc, "touchstart", onTouchStart, { passive: true }), addDomEvent(doc, "touchmove", onTouchMove, { passive: false })];
  return () => cleanups.forEach((fn) => fn());
}
function applyLock(doc) {
  const win = doc.defaultView ?? window;
  const { documentElement, body } = doc;
  const scroller = getScrollContainer(doc);
  const hasStableGutter = hasStableScrollbarGutter(documentElement) || hasStableScrollbarGutter(body);
  const scrollbarWidth = win.innerWidth - documentElement.clientWidth;
  body.setAttribute(LOCK_CLASSNAME, "");
  const setScrollbarWidthProperty = () => setStyleProperty(documentElement, "--scrollbar-width", `${scrollbarWidth}px`);
  const paddingProperty = getPaddingProperty(documentElement);
  const setScrollerStyle = () => {
    const styles = { overflow: "hidden" };
    if (!hasStableGutter && scrollbarWidth > 0) styles[paddingProperty] = `${scrollbarWidth}px`;
    return setStyle(scroller, styles);
  };
  const cleanups = [
    setScrollbarWidthProperty(),
    setScrollerStyle(),
    isIos() ? preventTouchScroll(doc) : void 0
  ];
  return () => {
    cleanups.forEach((fn) => fn?.());
    body.removeAttribute(LOCK_CLASSNAME);
  };
}
function preventBodyScroll(_document) {
  const doc = _document ?? document;
  let state = lockMap.get(doc);
  if (!state) {
    state = {
      count: 0,
      cleanup: applyLock(doc)
    };
    lockMap.set(doc, state);
  }
  state.count++;
  const lockState = state;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockState.count--;
    if (lockState.count === 0) {
      lockState.cleanup();
      lockMap.delete(doc);
    }
  };
}

// ../node_modules/.pnpm/@zag-js+dialog@2.0.0-next.4/node_modules/@zag-js/dialog/dist/dialog.machine.mjs
var machine = createMachine({
  props({ props, scope }) {
    const alertDialog = props.role === "alertdialog";
    const initialFocusEl = alertDialog ? () => getCloseTriggerEl(scope) : void 0;
    const modal = typeof props.modal === "boolean" ? props.modal : true;
    return {
      role: "dialog",
      modal,
      trapFocus: modal,
      preventScroll: modal,
      closeOnInteractOutside: modal && !alertDialog,
      closeOnEscape: true,
      restoreFocus: true,
      initialFocusEl,
      ...props
    };
  },
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") ? "open" : "closed";
  },
  context({ bindable, prop, scope }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      rendered: bindable(() => ({ defaultValue: {
        title: true,
        description: true
      } })),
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
      }))
    };
  },
  refs() {
    return {
      returnFocusEl: null,
      returnFocusFrame: AnimationFrame.create(),
      initialFocusFrame: AnimationFrame.create(),
      renderedFrame: AnimationFrame.create()
    };
  },
  exit: ["cancelFrames"],
  watch({ track, action, prop }) {
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  states: {
    open: {
      entry: [
        "checkRenderedElements",
        "setReturnFocusEl",
        "setInitialFocus"
      ],
      effects: [
        "trackDismissableElement",
        "trapFocus",
        "preventScroll",
        "hideContentBelow"
      ],
      exit: ["cancelInitialFocus"],
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["setFinalFocus"]
        },
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose", "setFinalFocus"]
        }],
        TOGGLE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "closed",
          actions: ["invokeOnClose", "setFinalFocus"]
        }],
        "TRIGGER_VALUE.SET": { actions: ["setTriggerValue"] }
      }
    },
    closed: { on: {
      "CONTROLLED.OPEN": { target: "open" },
      OPEN: [{
        guard: "isOpenControlled",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }, {
        target: "open",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }],
      TOGGLE: [{
        guard: "isOpenControlled",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }, {
        target: "open",
        actions: ["invokeOnOpen", "setTriggerValue"]
      }],
      "TRIGGER_VALUE.SET": { actions: ["setTriggerValue"] }
    } }
  },
  implementations: {
    guards: { isOpenControlled: ({ prop }) => prop("open") != void 0 },
    effects: {
      trackDismissableElement({ scope, send, prop, context, watchEffect }) {
        return watchEffect([() => prop("modal")], () => {
          const getContentEl$1 = () => getContentEl(scope);
          let restoreFocus = true;
          return trackDismissableElement(getContentEl$1, {
            type: "dialog",
            defer: true,
            getRootNode: scope.getRootNode,
            pointerBlocking: prop("modal"),
            onLayerChange(layer) {
              context.set("layer", layer);
            },
            exclude: [getTriggerEl(scope), ...getTriggerEls(scope)].filter(Boolean),
            onInteractOutside(event) {
              prop("onInteractOutside")?.(event);
              if (!prop("closeOnInteractOutside")) event.preventDefault();
              restoreFocus = !(event.detail.focusable || event.detail.contextmenu);
            },
            persistentElements: prop("persistentElements"),
            onFocusOutside: prop("onFocusOutside"),
            onPointerDownOutside: prop("onPointerDownOutside"),
            onRequestDismiss: prop("onRequestDismiss"),
            onEscapeKeyDown(event) {
              prop("onEscapeKeyDown")?.(event);
              if (!prop("closeOnEscape")) event.preventDefault();
            },
            onDismiss(event) {
              send({
                type: "CLOSE",
                src: getDismissReason(event),
                restoreFocus
              });
            }
          });
        });
      },
      preventScroll({ scope, prop, watchEffect }) {
        return watchEffect([() => prop("preventScroll")], () => {
          if (!prop("preventScroll")) return;
          return preventBodyScroll(scope.getDoc());
        });
      },
      trapFocus({ scope, prop, context, watchEffect }) {
        return watchEffect([() => prop("trapFocus")], () => {
          if (!prop("trapFocus")) return;
          const contentEl = () => getContentEl(scope);
          const destroy = trapFocus(contentEl, {
            preventScroll: true,
            returnFocusOnDeactivate: !!prop("restoreFocus"),
            initialFocus: () => getInitialFocus({
              root: getContentEl(scope),
              getInitialEl: prop("initialFocusEl")
            }),
            setReturnFocus: (el) => getReturnFocusEl(scope, {
              finalFocusEl: prop("finalFocusEl"),
              triggerValue: context.get("triggerValue")
            }) ?? el,
            getShadowRoot: true
          });
          return () => destroy({ returnFocus: !!prop("restoreFocus") && !!prop("trapFocus") });
        });
      },
      hideContentBelow({ scope, prop, watchEffect }) {
        return watchEffect([() => prop("modal")], () => {
          if (!prop("modal")) return;
          const getElements = () => [getContentEl(scope)];
          return ariaHidden(getElements, { defer: true });
        });
      }
    },
    actions: {
      setReturnFocusEl({ refs, scope }) {
        refs.get("returnFocusFrame").request(() => refs.set("returnFocusEl", scope.getActiveElement()));
      },
      setFinalFocus({ event, prop, refs, scope, context }) {
        if (prop("trapFocus") || !prop("restoreFocus")) return;
        if ((event.restoreFocus ?? event.previousEvent?.restoreFocus) === false) return;
        const contentEl = getContentEl(scope);
        const returnFocusEl = getReturnFocusEl(scope, {
          finalFocusEl: prop("finalFocusEl"),
          triggerValue: context.get("triggerValue")
        }) ?? refs.get("returnFocusEl");
        raf(() => {
          if (isFocusOutside(scope.getActiveElement(), [contentEl])) return;
          returnFocusEl?.focus({ preventScroll: true });
        });
      },
      setInitialFocus({ prop, scope, refs }) {
        if (prop("trapFocus")) return;
        refs.get("initialFocusFrame").request(() => {
          const element = getInitialFocus({
            root: getContentEl(scope),
            getInitialEl: prop("initialFocusEl")
          });
          if (!element) return;
          element.focus({ preventScroll: true });
        });
      },
      checkRenderedElements({ context, scope, refs }) {
        refs.get("renderedFrame").request(() => {
          context.set("rendered", {
            title: !!getTitleEl(scope),
            description: !!getDescriptionEl(scope)
          });
        });
      },
      cancelInitialFocus({ refs }) {
        refs.get("initialFocusFrame").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("returnFocusFrame").cancel();
        refs.get("initialFocusFrame").cancel();
        refs.get("renderedFrame").cancel();
      },
      invokeOnClose({ prop, event }) {
        prop("onOpenChange")?.({
          open: false,
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnOpen({ prop, event }) {
        prop("onOpenChange")?.({
          open: true,
          reason: getOpenChangeReason(event)
        });
      },
      setTriggerValue({ context, event }) {
        if (event.value === void 0) return;
        context.set("triggerValue", event.value);
      },
      toggleVisibility({ prop, send, event }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
function getOpenChangeReason(event) {
  return event.src;
}

// components/dialog.ts
function dialogInitialAriaLabel(rootEl) {
  const titleEl = rootEl.querySelector(partSelector(parts2.title));
  if (titleEl?.textContent?.trim()) return void 0;
  const fromDataset = getString(rootEl, "dialogDefaultLabel")?.trim();
  if (fromDataset) return fromDataset;
  return "Dialog";
}
function syncDialogContentAriaRefs(rootEl, contentEl) {
  const titleEl = rootEl.querySelector(partSelector(parts2.title));
  if (!titleEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-labelledby");
    const label = dialogInitialAriaLabel(rootEl);
    if (label) {
      contentEl.setAttribute("aria-label", label);
    } else {
      contentEl.removeAttribute("aria-label");
    }
  } else {
    contentEl.removeAttribute("aria-label");
  }
  const descriptionEl = rootEl.querySelector(partSelector(parts2.description));
  if (!descriptionEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-describedby");
  }
}
var parts2 = anatomy.build();
var Dialog = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.el;
    const animation = rootEl.dataset.animation ?? "instant";
    const triggerEl = this.queryPart(parts2.trigger, { root: rootEl });
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());
    const backdropEl = this.queryPart(parts2.backdrop, { root: rootEl });
    if (backdropEl) {
      const rawBackdrop = this.api.getBackdropProps();
      if (animation === "instant") {
        this.spreadProps(backdropEl, rawBackdrop);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(backdropEl, stripHiddenFromProps(rawBackdrop));
        backdropEl.removeAttribute("hidden");
      }
    }
    const positionerEl = this.queryPart(parts2.positioner, { root: rootEl });
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());
    const contentEl = this.queryPart(parts2.content, { root: rootEl });
    if (contentEl) {
      const rawContent = this.api.getContentProps();
      if (animation === "instant") {
        this.spreadProps(contentEl, rawContent);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(contentEl, stripHiddenFromProps(rawContent));
        contentEl.removeAttribute("hidden");
        if (!this.api.open) {
          contentEl.style.removeProperty("pointer-events");
        }
      }
      syncDialogContentAriaRefs(rootEl, contentEl);
    }
    const titleEl = this.queryPart(parts2.title, { root: rootEl });
    if (titleEl) this.spreadProps(titleEl, this.api.getTitleProps());
    const descriptionEl = this.queryPart(parts2.description, { root: rootEl });
    if (descriptionEl) this.spreadProps(descriptionEl, this.api.getDescriptionProps());
    const closeTriggerEl = this.queryPart(parts2.closeTrigger, { root: rootEl });
    if (closeTriggerEl) this.spreadProps(closeTriggerEl, this.api.getCloseTriggerProps());
  }
};

// lib/focus.ts
function resolveFocusElement(root, id) {
  if (!id) return null;
  const scoped = root.querySelector(`#${CSS.escape(id)}`);
  if (scoped) return scoped;
  const byId = document.getElementById(id);
  if (byId && root.contains(byId)) return byId;
  return null;
}

// hooks/dialog.ts
var parts3 = anatomy.build();
var DIALOG_SCALE_SELECTOR = "[data-dialog-backdrop], [data-dialog-content]";
function readDialogLayoutProps(el) {
  const role = getString(el, "role", ["dialog", "alertdialog"]) ?? "dialog";
  const initialFocusId = getString(el, "initialFocus");
  const finalFocusId = getString(el, "finalFocus");
  return {
    id: el.id,
    role,
    modal: getBoolean(el, "modal"),
    closeOnInteractOutside: getBoolean(el, "closeOnInteractOutside"),
    closeOnEscape: getBoolean(el, "closeOnEscapeKeyDown"),
    preventScroll: getBoolean(el, "preventScroll"),
    restoreFocus: getBoolean(el, "restoreFocus"),
    dir: getDir(el),
    initialFocusEl: initialFocusId ? () => resolveFocusElement(el, initialFocusId) : void 0,
    finalFocusEl: finalFocusId ? () => resolveFocusElement(el, finalFocusId) : void 0
  };
}
function runDialogScaleTransitions(el, isOpen) {
  const opts = readScaleAnimationOptions(el);
  const blockRoot = opts.blockInteraction ? el : void 0;
  const backdrop = el.querySelector(partSelector(parts3.backdrop));
  const content = el.querySelector(partSelector(parts3.content));
  if (backdrop) runScaleAnimation(backdrop, isOpen, opts, blockRoot);
  if (content) runScaleAnimation(content, isOpen, opts, blockRoot);
}
function runDialogScaleIfJs(el, isOpen) {
  if (!isJsAnimation(el)) return;
  runDialogScaleTransitions(el, isOpen);
}
var DialogHook = createZagLiveHook({
  key: "dialog",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    self.lastOpen = readControlledOrDefaultBoolean(el, "open", "defaultOpen");
    const dialog = new Dialog(el, {
      ...readDialogLayoutProps(el),
      ...readBooleanControlledZagProps(el, "open", "defaultOpen"),
      "aria-label": dialogInitialAriaLabel(el),
      onOpenChange: (details) => {
        const controlled = getBoolean(el, "controlled");
        const previousOpen = controlled ? readControlledOrDefaultBoolean(el, "open", "defaultOpen") : self.lastOpen ?? false;
        if (!controlled) {
          self.lastOpen = details.open;
        }
        const payload = {
          id: el.id,
          open: details.open,
          previousOpen
        };
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload,
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
        if (isJsAnimation(el) && !getBoolean(el, "controlled")) {
          runDialogScaleTransitions(el, details.open);
        }
      }
    });
    prepareJsScaleInitialState(el, DIALOG_SCALE_SELECTOR, (sub) => {
      if (sub.dataset.part === "backdrop") return { scale: false };
    });
    dom.add("corex:dialog:set-open", (event) => {
      const { open } = event.detail;
      dialog.api.setOpen(open);
    });
    server.add("dialog_set_open", (payload) => {
      if (!payload || typeof payload !== "object") return;
      const o = payload;
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof o.open === "boolean") dialog.api.setOpen(o.open);
    });
    server.add("dialog_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("dialog_open_response", {
        id: el.id,
        value: dialog.api.open
      });
    });
    return dialog;
  },
  beforeUpdate(hook) {
    const { el } = hook;
    if (getBoolean(el, "controlled") && isJsAnimation(el)) {
      hook.previousOpen = getBoolean(el, "open");
    }
  },
  update(hook, dialog) {
    const { el } = hook;
    const layout = readDialogLayoutProps(el);
    if (!getBoolean(el, "controlled")) {
      dialog.updateProps(layout);
      return;
    }
    const nextOpen = getBoolean(el, "open") ?? false;
    const prevOpen = hook.previousOpen ?? hook.lastOpen ?? false;
    hook.previousOpen = void 0;
    hook.lastOpen = nextOpen;
    dialog.updateProps({ ...layout, open: nextOpen });
    if (nextOpen !== prevOpen) {
      runDialogScaleIfJs(el, nextOpen);
    }
  }
});
export {
  DialogHook as Dialog,
  readDialogLayoutProps
};
