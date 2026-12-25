import {
  hasSelectionWithin
} from "./chunk-XWSQJ2K6.mjs";
import {
  getInitialFocus
} from "./chunk-CGXNHQNC.mjs";
import {
  isDismissable,
  layerStack,
  trackDismissableElement
} from "./chunk-MS556G77.mjs";
import {
  findControlledElements,
  getControlledElements,
  hasControllerElements,
  isControlledByExpandedController,
  isControlledElement
} from "./chunk-QW53NIRO.mjs";
import {
  canScrollAxis,
  isOverflowElement
} from "./chunk-IAMLXHUD.mjs";
import {
  getInteractionModality
} from "./chunk-TQP7BMWF.mjs";
import {
  getFocusables,
  getTabIndex,
  getTabbables,
  isFocusable,
  isTabbable
} from "./chunk-WRY7JOVA.mjs";
import {
  AnimationFrame,
  Timeout,
  _defineProperty,
  addDomEvent,
  addGlobalEvent,
  contains,
  createSharedMutationObserver,
  getActiveElement,
  getComputedStyle,
  getDocument,
  getEventTarget,
  getWindow,
  globalStore,
  isDocument,
  isElement,
  isElementVisible,
  isFocusOutside,
  isHTMLElement,
  isIos,
  isRootElement,
  isShadowRoot,
  raf,
  runIfFn,
  setStyle,
  setStyleProperty,
  whenNode
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/popup/interaction.mjs
function getClickInteraction(event, pointerType) {
  if (event.detail === 0) return "keyboard";
  if (pointerType) return pointerType;
  return isIos() ? "touch" : "mouse";
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/focus-trap/focus-trap.mjs
var containerObserver = /* @__PURE__ */ createSharedMutationObserver({
  subtree: true,
  childList: true,
  attributes: true,
  attributeFilter: ["aria-controls", "aria-expanded"]
});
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
var sharedTrapStack = globalStore("focus-trap-stack@1", () => []);
var FocusTrap = class {
  addPortalContainer(controlledElement) {
    const portalContainer = controlledElement.parentElement;
    if (portalContainer && !this.portalContainers.has(portalContainer)) {
      this.portalContainers.add(portalContainer);
      if (this.state.active && !this.state.paused) this.observePortalContainer(portalContainer);
    }
  }
  observePortalContainer(portalContainer) {
    this.stopObserving.push(containerObserver.observe(portalContainer, this.handleMutations));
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
      recentNavEvent: void 0
    });
    _defineProperty(this, "initialFocusTimer", Timeout.create());
    _defineProperty(this, "returnFocusTimer", Timeout.create());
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
      if (runIfFn(this.config.clickOutsideDeactivates, event)) {
        this.deactivate({ returnFocus: this.config.returnFocusOnDeactivate });
        return;
      }
      if (runIfFn(this.config.allowOutsideClick, event)) return;
      event.preventDefault();
    });
    _defineProperty(this, "handleClick", (event) => {
      const target = getEventTarget(event);
      if (this.findContainerIndex(target, event) >= 0) return;
      if (runIfFn(this.config.clickOutsideDeactivates, event)) return;
      if (runIfFn(this.config.allowOutsideClick, event)) return;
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
      if (isEscapeEvent(event) && runIfFn(this.config.escapeDeactivates, event) !== false) {
        event.preventDefault();
        this.deactivate();
      }
    });
    _defineProperty(this, "stopObserving", []);
    _defineProperty(this, "handleMutations", (mutations) => {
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
    _defineProperty(this, "updateObservedNodes", () => {
      this.stopObserving.forEach((stop) => stop());
      this.stopObserving = [];
      if (this.state.active && !this.state.paused) {
        this.state.containers.forEach((container) => {
          this.stopObserving.push(containerObserver.observe(container, this.handleMutations));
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
      this.initialFocusTimer.cancel();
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
        this.returnFocusTimer.start(0, () => {
          if (returnFocus && !this.state.active && this.isSafeToOverrideFocus()) {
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
      const persistentEl = isFocusable(target) && !isTabbable(target) && !this.state.containers.some((c) => c.contains(target)) ? this.getPersistentElement(target, event) : void 0;
      if (persistentEl) {
        const tabbables = getTabbables(persistentEl, { getShadowRoot: this.config.getShadowRoot });
        const entry = isBackward ? tabbables[tabbables.length - 1] : tabbables[0];
        if (entry) return entry;
      }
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
            destinationNode = this.state.tabbableGroups[destinationGroupIndex].lastTabbableNode;
          } else if (!isTabEvent(event)) destinationNode = containerGroup?.nextTabbableNode(target, false);
        } else {
          let lastOfGroupIndex = this.state.tabbableGroups.findIndex(({ lastTabbableNode }) => target === lastTabbableNode);
          if (lastOfGroupIndex < 0 && (containerGroup?.container === target || isFocusable(target) && !isTabbable(target) && !containerGroup?.nextTabbableNode(target))) lastOfGroupIndex = containerIndex;
          if (lastOfGroupIndex >= 0) {
            const destinationGroupIndex = lastOfGroupIndex === this.state.tabbableGroups.length - 1 ? 0 : lastOfGroupIndex + 1;
            destinationNode = this.state.tabbableGroups[destinationGroupIndex].firstTabbableNode;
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
    return !!this.getPersistentElement(element, event);
  }
  getPersistentElement(element, event) {
    const option = this.config.persistentElements;
    const elements = typeof option === "function" ? option() : option?.map((getEl) => getEl());
    if (!elements || elements.length === 0) return void 0;
    const composedPath = typeof event?.composedPath === "function" ? event.composedPath() : void 0;
    return elements.find((el) => contains(el, element) || el != null && composedPath?.includes(el)) ?? void 0;
  }
  updateTabbableNodes() {
    this.state.containerGroups = this.state.containers.map((container) => {
      const tabbableNodes = getTabbables(container, { getShadowRoot: this.config.getShadowRoot });
      const focusableNodes = getFocusables(container, { getShadowRoot: this.config.getShadowRoot });
      const firstTabbableNode = tabbableNodes[0];
      const lastTabbableNode = tabbableNodes[tabbableNodes.length - 1];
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
    if (this.config.delayInitialFocus) this.initialFocusTimer.start(0, () => this.tryFocus(this.getInitialFocusNode()));
    else this.tryFocus(this.getInitialFocusNode());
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
  isSafeToOverrideFocus() {
    const containers = [this, ...this.trapStack].flatMap((trap) => trap.state.containers);
    return !isFocusOutside(getActiveElement(this.doc), containers);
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
var isEscapeEvent = (event) => !event.isComposing && event.key === "Escape";
var isSelectableInput = (node) => node.localName === "input" && "select" in node && typeof node.select === "function";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/focus-trap/index.mjs
function trapFocus(el, options = {}) {
  const { getRootNode, ...trapOptions } = options;
  const elements = Array.isArray(el) ? el : [el];
  const resolve = (e) => typeof e === "function" ? e() : e;
  let trap;
  const activate = () => {
    if (trap) return;
    const resolvedElements = elements.map(resolve).filter((e) => e != null);
    if (resolvedElements.length === 0) return;
    const primaryEl = resolvedElements[0];
    trap = new FocusTrap(resolvedElements, {
      escapeDeactivates: false,
      allowOutsideClick: true,
      preventScroll: true,
      returnFocusOnDeactivate: true,
      delayInitialFocus: false,
      fallbackFocus: primaryEl,
      ...trapOptions,
      document: getDocument(primaryEl)
    });
    try {
      trap.activate();
    } catch {
    }
  };
  const cancelFrame = raf(activate);
  const cancelEarly = whenNode(() => resolve(elements[0]), (node) => {
    if (isElementVisible(node)) activate();
  }, {
    defer: true,
    getRootNode
  });
  return function destroy(options2) {
    trap?.deactivate(options2);
    cancelFrame();
    cancelEarly();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/inert/walk-tree-outside.mjs
var shared = globalStore("inert@1", () => ({
  counterMap: /* @__PURE__ */ new WeakMap(),
  uncontrolledNodes: /* @__PURE__ */ new WeakMap(),
  lockCount: 0,
  lockStacks: /* @__PURE__ */ new WeakMap()
}));
var expandedObserver = /* @__PURE__ */ createSharedMutationObserver({
  attributeFilter: ["aria-expanded"],
  subtree: true
});
var getHost = (node) => {
  const root = node.getRootNode();
  return isShadowRoot(root) ? root.host : null;
};
var correctTargets = (parent, originals) => {
  const targets = [];
  const valid = [];
  originals.forEach((target) => {
    let node = target;
    while (node && !parent.contains(node)) node = getHost(node);
    if (node) {
      targets.push(node);
      valid.push(target);
    } else console.error("[zag-js > inertOutside] target", target, "is not contained inside", parent, ". Doing nothing");
  });
  return {
    targets,
    valid
  };
};
var getShadowScopes = (parent, targets) => {
  const parentRoot = isShadowRoot(parent) ? parent : parent.getRootNode();
  const scopes = /* @__PURE__ */ new Map();
  targets.forEach((target) => {
    const path = [];
    let node = target;
    let root = node.getRootNode();
    while (isShadowRoot(root) && root !== parentRoot) {
      path.push([root, node]);
      node = root.host;
      if (targets.some((other) => other.contains(node))) return;
      root = node.getRootNode();
    }
    path.forEach(([root2, node2]) => {
      const scope = scopes.get(root2);
      if (scope) scope.push(node2);
      else scopes.set(root2, [node2]);
    });
  });
  return scopes;
};
var KEEP_SELECTOR = 'output, next-route-announcer, [role="alert"], [role="log"], [role="status"], [aria-live], [data-live-announcer], [data-inert-ignore]';
var isIgnoredNode = (node) => node.localName === "script" || node.matches(KEEP_SELECTOR);
var applyAttributeToOthers = (allTargets, props) => {
  const { parentNode, attribute, followControlledElements = true } = props;
  const attributeValue = attribute === "aria-hidden" ? "true" : "";
  const targets = allTargets.filter((target) => parentNode.contains(target));
  if (!targets.length) return () => {
  };
  const hiddenNodes = [];
  const elementsToKeep = /* @__PURE__ */ new Set();
  const elementsToStop = new Set(targets);
  const keep = (el) => {
    if (!el || elementsToKeep.has(el)) return;
    elementsToKeep.add(el);
    keep(el.parentNode);
  };
  parentNode.querySelectorAll(KEEP_SELECTOR).forEach((region) => {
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
        const counterValue = (shared.counterMap.get(node) || 0) + 1;
        shared.counterMap.set(node, counterValue);
        hiddenNodes.push(node);
        if (counterValue === 1 && alreadyHidden) shared.uncontrolledNodes.set(node, true);
        if (!alreadyHidden) node.setAttribute(attribute, attributeValue);
      } catch (e) {
        console.error("[zag-js > inertOutside] cannot operate on ", node, e);
      }
    });
  };
  deep(parentNode);
  elementsToKeep.clear();
  shared.lockCount++;
  return () => {
    hiddenNodes.forEach((node) => {
      const counterValue = shared.counterMap.get(node) - 1;
      shared.counterMap.set(node, counterValue);
      if (!counterValue) {
        if (!shared.uncontrolledNodes.has(node)) node.removeAttribute(attribute);
        shared.uncontrolledNodes.delete(node);
      }
    });
    shared.lockCount--;
    if (!shared.lockCount) {
      shared.counterMap = /* @__PURE__ */ new WeakMap();
      shared.uncontrolledNodes = /* @__PURE__ */ new WeakMap();
    }
  };
};
function getLocks(doc) {
  let locks = shared.lockStacks.get(doc);
  if (!locks) shared.lockStacks.set(doc, locks = []);
  return locks;
}
function addLock(locks, lock) {
  locks[locks.length - 1]?.pause();
  locks.push(lock);
  lock.resume();
}
function removeLock(locks, lock) {
  const index = locks.indexOf(lock);
  if (index === -1) return;
  const isTop = index === locks.length - 1;
  locks.splice(index, 1);
  if (!isTop) return;
  lock.pause();
  locks[locks.length - 1]?.resume();
}
var walkTreeOutside = (originalTarget, props) => {
  const { parentNode, attribute, followControlledElements = true } = props;
  const readTargets = () => {
    const value = typeof originalTarget === "function" ? originalTarget() : originalTarget;
    return Array.isArray(value) ? value : [value];
  };
  if (!correctTargets(parentNode, readTargets()).targets.length) return Object.assign(() => {
  }, { refresh() {
  } });
  const hiddenSelector = attribute === "aria-hidden" ? '[aria-hidden="true"]' : "[inert]";
  let undo;
  const observed = /* @__PURE__ */ new Map();
  const apply = () => {
    const { targets, valid } = correctTargets(parentNode, readTargets());
    const scopes = [...getShadowScopes(parentNode, valid)];
    const prevUndo = undo;
    const undos = [applyAttributeToOthers(targets, props), ...scopes.map(([root, scopeTargets]) => applyAttributeToOthers(scopeTargets, {
      ...props,
      parentNode: root
    }))];
    undo = () => undos.forEach((fn) => fn());
    prevUndo?.();
    return scopes.map(([root]) => root);
  };
  const onChange = (records) => {
    if (records.some(({ target }) => isElement(target) && !target.closest(hiddenSelector))) sync();
  };
  const sync = () => {
    const scopeRoots = apply();
    if (!followControlledElements) return;
    const roots = /* @__PURE__ */ new Set([parentNode, ...scopeRoots]);
    observed.forEach((stop, root) => {
      if (roots.has(root)) return;
      stop();
      observed.delete(root);
    });
    roots.forEach((root) => {
      if (!observed.has(root)) observed.set(root, expandedObserver.observe(root, onChange));
    });
  };
  const lock = {
    pause() {
      observed.forEach((stop) => stop());
      observed.clear();
      undo?.();
      undo = void 0;
    },
    resume: sync
  };
  const locks = getLocks(parentNode.ownerDocument);
  addLock(locks, lock);
  return Object.assign(() => removeLock(locks, lock), { refresh() {
    if (undo) sync();
  } });
};

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/inert/index.mjs
var supportsInert = () => typeof HTMLElement !== "undefined" && "inert" in HTMLElement.prototype;
function inertOutside(targetsOrFn, options = {}) {
  const { defer = true } = options;
  const readElements = () => {
    return (typeof targetsOrFn === "function" ? targetsOrFn() : targetsOrFn).filter(Boolean);
  };
  let walk;
  const start = () => {
    const elements = readElements();
    if (elements.length === 0) return;
    walk = walkTreeOutside(readElements, {
      parentNode: elements[0].ownerDocument.body,
      attribute: supportsInert() ? "inert" : "aria-hidden"
    });
  };
  const cancel = defer ? raf(start) : (start(), void 0);
  return Object.assign(() => {
    cancel?.();
    walk?.();
  }, { refresh: () => walk?.refresh() });
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll-lock/touch-scroll.mjs
function isRangeInput(el) {
  return el.localName === "input" && el.type === "range";
}
function isScrollContainer(el) {
  return canScrollAxis(el, "x") || canScrollAxis(el, "y");
}
function canScrollToward(el, axis, delta) {
  if (!canScrollAxis(el, axis)) return false;
  if (axis === "y") {
    const max2 = el.scrollHeight - el.clientHeight;
    if (max2 < 1) return false;
    return delta > 0 ? el.scrollTop > 0 : Math.ceil(el.scrollTop) < max2;
  }
  const max = el.scrollWidth - el.clientWidth;
  if (max < 1) return false;
  const left = getComputedStyle(el).direction === "rtl" ? el.scrollLeft + max : el.scrollLeft;
  return delta > 0 ? left > 0 : Math.ceil(left) < max;
}
function canGestureScroll(path, axis, delta) {
  for (const node of path) {
    if (!isHTMLElement(node) || isRootElement(node)) continue;
    if (isRangeInput(node)) return true;
    if (canScrollToward(node, axis, delta)) return true;
  }
  return false;
}
function isSelectingText(doc, target) {
  if (!isHTMLElement(target)) return false;
  const active = doc.activeElement;
  if (active && contains(active, target) && typeof active.selectionStart === "number") return active.selectionStart !== active.selectionEnd;
  return hasSelectionWithin(doc, target);
}
function preventTouchScroll(doc) {
  const state = {
    phase: "idle",
    id: -1,
    x: 0,
    y: 0,
    axis: void 0,
    restoreContain: []
  };
  function send(input) {
    switch (input.type) {
      case "START": {
        const { event } = input;
        const touch = event.touches[0];
        if (event.touches.length !== 1 || !touch) {
          state.phase = "idle";
          return;
        }
        begin(touch, event);
        return;
      }
      case "MOVE": {
        const { event } = input;
        if (state.phase !== "tracking" || event.touches.length > 1 || !event.cancelable) return;
        const touch = event.touches[0];
        if (!touch || touch.identifier !== state.id) return;
        return move(touch, event);
      }
    }
  }
  function begin(touch, event) {
    state.phase = isSelectingText(doc, getEventTarget(event)) ? "selecting" : "tracking";
    state.id = touch.identifier;
    state.x = touch.clientX;
    state.y = touch.clientY;
    state.axis = void 0;
    releaseContain();
    for (const node of event.composedPath()) {
      if (!isHTMLElement(node) || isRootElement(node) || !isScrollContainer(node)) continue;
      state.restoreContain.push(setStyle(node, { overscrollBehavior: "contain" }));
    }
  }
  function move(touch, event) {
    const dx = touch.clientX - state.x;
    const dy = touch.clientY - state.y;
    if (Math.hypot(dx, dy) <= 0.01) return;
    state.x = touch.clientX;
    state.y = touch.clientY;
    state.axis ?? (state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y");
    const delta = state.axis === "x" ? dx : dy;
    if (delta === 0 || canGestureScroll(event.composedPath(), state.axis, delta)) return;
    event.preventDefault();
  }
  function releaseContain() {
    state.restoreContain.forEach((fn) => fn());
    state.restoreContain = [];
  }
  const cleanups = [addDomEvent(doc, "touchstart", (event) => send({
    type: "START",
    event
  }), {
    passive: true,
    capture: true
  }), addDomEvent(doc, "touchmove", (event) => send({
    type: "MOVE",
    event
  }), {
    passive: false,
    capture: true
  })];
  return () => {
    cleanups.forEach((fn) => fn());
    releaseContain();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/scroll-lock/scroll-lock.mjs
var LOCK_ATTR = "data-scroll-lock";
var LOCKED_OVERFLOW = /hidden|clip/;
var lockMap = globalStore("scroll-lock@1", () => /* @__PURE__ */ new WeakMap());
var attributeObserver = /* @__PURE__ */ createSharedMutationObserver({ attributes: true });
function getViewportScroller(doc) {
  const { documentElement, body } = doc;
  return isOverflowElement(documentElement) ? documentElement : body;
}
function isPageLocked(doc) {
  return LOCKED_OVERFLOW.test(getComputedStyle(getViewportScroller(doc)).overflowY);
}
function hasStableGutter(el) {
  return getComputedStyle(el).scrollbarGutter?.startsWith("stable") === true;
}
function getScrollbarSide(html) {
  return Math.round(html.getBoundingClientRect().left) + html.scrollLeft ? "Left" : "Right";
}
function lockStyles(doc) {
  const win = getWindow(doc);
  const { documentElement: html, body } = doc;
  const scroller = getViewportScroller(doc);
  const width = html.offsetWidth;
  const scrollbarWidth = Math.max(0, win.innerWidth - html.clientWidth);
  const needsGutter = scrollbarWidth > 0 && !hasStableGutter(html) && !hasStableGutter(body);
  const side = needsGutter ? getScrollbarSide(html) : "Right";
  const padding = needsGutter ? parseFloat(getComputedStyle(scroller)[`padding${side}`]) || 0 : 0;
  const cleanups = [setStyle(scroller, {
    overflowX: "hidden",
    overflowY: "hidden"
  }), setStyle(html, { overscrollBehaviorY: "none" })];
  let shift = 0;
  if (needsGutter) {
    const restoreGutter = setStyle(html, { scrollbarGutter: "stable" });
    if (html.offsetWidth === width) cleanups.push(restoreGutter);
    else {
      restoreGutter();
      cleanups.push(setStyle(scroller, { [`padding${side}`]: `${padding + scrollbarWidth}px` }));
      shift = scrollbarWidth;
    }
  }
  cleanups.push(setStyleProperty(html, "--scrollbar-width", `${shift}px`));
  return () => {
    for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i]();
  };
}
function applyLock(doc) {
  const { documentElement: html, body } = doc;
  let cleanupStyles;
  let stopObserving = [];
  if (isPageLocked(doc)) {
    const onChange = () => {
      if (isPageLocked(doc)) return;
      stopObserving.forEach((stop) => stop());
      stopObserving = [];
      cleanupStyles = lockStyles(doc);
    };
    stopObserving = [attributeObserver.observe(html, onChange), attributeObserver.observe(body, onChange)];
  } else cleanupStyles = lockStyles(doc);
  const ios = isIos();
  const cleanupTouch = ios ? preventTouchScroll(doc) : void 0;
  const win = getWindow(doc);
  const { scrollX, scrollY } = win;
  body.setAttribute(LOCK_ATTR, "");
  return () => {
    stopObserving.forEach((stop) => stop());
    cleanupStyles?.();
    cleanupTouch?.();
    body.removeAttribute(LOCK_ATTR);
    if (ios && (win.scrollX !== scrollX || win.scrollY !== scrollY)) win.scrollTo({
      left: scrollX,
      top: scrollY,
      behavior: "instant"
    });
  };
}
function lockScroll(_document) {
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/popup/track-popup-tab-order.mjs
function trackPopupTabOrder(popup, opener) {
  const doc = (resolveElement(popup) ?? resolveElement(opener))?.ownerDocument ?? document;
  function onKeyDown(event) {
    if (event.key !== "Tab" || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const trigger = resolveElement(opener);
    const content = resolveElement(popup);
    const active = getActiveElement(doc);
    if (!trigger || !content || !active) return;
    const inside = contains(content, active) || event.composedPath().includes(content);
    if (active === trigger && event.shiftKey) return;
    if (!inside && active !== trigger && !event.shiftKey) return;
    const stops = getTabOrder([content]);
    const fallback = isFocusable(content) ? content : void 0;
    const first = stops[0] ?? fallback;
    const last = stops.at(-1) ?? fallback;
    const position = stops.indexOf(active);
    if (active === trigger) {
      if (first) moveFocus(event, first);
      return;
    }
    if (!inside) {
      if (last && active === getNextPageStop(trigger, content)) moveFocus(event, last);
      return;
    }
    if (event.shiftKey && (active === first || active === content && position < 0)) {
      moveFocus(event, trigger);
      return;
    }
    if (!event.shiftKey && (active === last || !stops.length)) {
      const next = getNextPageStop(trigger, content);
      if (next) moveFocus(event, next);
      return;
    }
    if (active === content && position < 0 && first) {
      moveFocus(event, first);
      return;
    }
    const adjacent = position < 0 ? void 0 : stops[position + (event.shiftKey ? -1 : 1)];
    if (adjacent && (active.tabIndex > 0 || adjacent.tabIndex > 0)) moveFocus(event, adjacent);
  }
  return addGlobalEvent(doc, "keydown", onKeyDown);
}
function moveFocus(event, target) {
  event.preventDefault();
  target.focus({ preventScroll: true });
}
function resolveElement(value) {
  return typeof value === "function" ? value() : value ?? null;
}
function getTabOrder(elements, anchor, exclude) {
  function ordered(stops2) {
    return [...stops2.filter((stop) => stop.index > 0).sort((a, b) => a.index - b.index), ...stops2.filter((stop) => stop.index <= 0)].flatMap((stop) => stop.elements);
  }
  function walk(elements2, stops2) {
    for (const element of elements2) {
      if (!isHTMLElement(element) || element === exclude || element.hasAttribute("inert")) continue;
      const shadowRoot = element.shadowRoot;
      const slot = element.localName === "slot" ? element : null;
      const canTabToElement = !shadowRoot?.delegatesFocus && isTabbable(element) && !element.matches(":disabled") && (element.tabIndex <= 0 || isFocusable(element));
      const ownStop = element === anchor || canTabToElement;
      const index = element.hasAttribute("tabindex") ? element.tabIndex : 0;
      if (shadowRoot || slot) {
        if (index < 0) {
          if (element === anchor) stops2.push({
            index,
            elements: [element]
          });
          continue;
        }
        const children = slot?.assignedElements({ flatten: true });
        const inner = [];
        walk(shadowRoot?.children ?? (children?.length ? children : element.children), inner);
        const nestedStops = ordered(inner);
        if (ownStop) nestedStops.unshift(element);
        stops2.push({
          index,
          elements: nestedStops
        });
      } else {
        if (ownStop) stops2.push({
          index,
          elements: [element]
        });
        walk(element.children, stops2);
      }
    }
  }
  const stops = [];
  walk(elements, stops);
  return ordered(stops);
}
function getNextPageStop(trigger, content) {
  const stops = getTabOrder(trigger.ownerDocument.body.children, trigger, content);
  const index = stops.indexOf(trigger);
  if (index < 0) return;
  return stops.slice(index + 1).find((element) => !element.closest("[aria-hidden=true]"));
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/popup/track-popup.mjs
var pendingReturnFocus = globalStore("popup-return-focus@1", () => /* @__PURE__ */ new WeakMap());
var restarts = /* @__PURE__ */ new WeakMap();
function trackPopup(getContentEl, optionsOrFn) {
  const read = () => typeof optionsOrFn === "function" ? optionsOrFn() : optionsOrFn;
  const options = read();
  const manageFocus = options.manageFocus ?? true;
  const preserveTabOrder = manageFocus && options.type === "popover" && options.modal === false;
  const effects = getModalEffects(options.modal ?? true, manageFocus);
  const getLayerEl = () => (read().getLayerEl ?? getContentEl)();
  const getDoc = () => getDocument(options.getRootNode?.() ?? getContentEl() ?? document);
  const getFocusRoot = () => {
    const root = options.getRootNode?.();
    return isShadowRoot(root) ? root : getDoc();
  };
  const captureFrame = AnimationFrame.create();
  const focusFrame = AnimationFrame.create();
  const cleanups = [];
  const restart = takeRestart(getLayerEl());
  let focusedBeforeOpen = restart?.focusedBeforeOpen ?? null;
  let exitedByTab = false;
  const opensFresh = !restart && manageFocus;
  const inherited = restart?.inherited ?? (opensFresh ? takePendingReturnFocus(getDoc()) : []);
  const focusedAtOpen = restart ? restart.focusedAtOpen : opensFresh ? getFocusedOutsideContent() : null;
  if (opensFresh) captureFrame.request(captureFocusedBeforeOpen);
  cleanups.push(trackDismissableElement(getLayerEl, {
    type: options.type,
    group: options.group,
    id: options.id,
    parentId: options.parentId,
    getOpeningElement: options.getOpeningElement,
    defer: true,
    getRootNode: options.getRootNode,
    pointerBlocking: effects.blockPointer,
    onLayerChange: (snapshot) => read().onLayerChange(snapshot),
    exclude: () => compact(read().getTriggerEls?.() ?? []),
    persistentElements: options.persistentElements,
    dismissable: (details) => isDismissable(read().dismissable, details),
    onDismiss(details) {
      exitedByTab = false;
      read().onDismiss(details);
    }
  }));
  const getLiveEls = () => {
    const layerEl = getLayerEl();
    const owned = layerEl ? layerStack.getNestedLayers(layerEl).map((layer) => layer.node) : [];
    const persistent = layerStack.persistentLayers.filter((node) => node.isConnected && getDocument(node) === getDoc());
    return [...owned, ...persistent];
  };
  const inert = effects.inert ? inertOutside(() => [
    getLayerEl(),
    ...(read().persistentElements ?? []).map((getEl) => getEl()),
    ...getLiveEls()
  ], { defer: true }) : void 0;
  if (inert) cleanups.push(inert);
  const trap = effects.trapFocus ? trapFocus(getContentEl, {
    preventScroll: true,
    returnFocusOnDeactivate: false,
    initialFocus: resolveInitialFocus,
    getShadowRoot: true,
    getRootNode: options.getRootNode,
    persistentElements: () => [...(read().persistentElements ?? []).map((getEl) => getEl()), ...getLiveEls()]
  }) : void 0;
  if (trap) cleanups.push(() => trap({ returnFocus: false }));
  if (inert) {
    let live = getLiveEls();
    cleanups.push(layerStack.subscribe(() => {
      const next = getLiveEls();
      if (next.length === live.length && next.every((el, i) => el === live[i])) return;
      live = next;
      inert.refresh();
    }));
  }
  if (opensFresh && !effects.trapFocus) focusFrame.request(() => {
    const el = resolveInitialFocus();
    if (el) el.focus({ preventScroll: true });
  });
  if (effects.lockScroll) cleanups.push(lockScroll(getDoc()));
  if (preserveTabOrder) cleanups.push(raf(() => {
    const contentEl = getContentEl();
    if (!contentEl) return;
    const stopTabExit = trackTabExit(contentEl, onTabExit);
    const triggerEl = read().getOpeningElement?.();
    if (!isHTMLElement(triggerEl) || contains(triggerEl.parentElement, contentEl)) return stopTabExit;
    const stopTabOrder = trackPopupTabOrder(getContentEl, triggerEl);
    return () => {
      stopTabOrder();
      stopTabExit();
    };
  }));
  function getFocusedEl() {
    return getActiveElement(getFocusRoot()) ?? getActiveElement(getDoc());
  }
  function onTabExit(originalEvent, target) {
    const layerEl = getLayerEl();
    if (!layerEl || layerStack.isClosingAncestor(layerEl)) return;
    const details = {
      reason: "focus-outside",
      event: originalEvent,
      target,
      focusable: false,
      contextmenu: false
    };
    if (!isDismissable(read().dismissable, details)) return;
    exitedByTab = true;
    read().onDismiss(details);
  }
  function getFocusedOutsideContent() {
    const activeEl = getFocusedEl();
    return activeEl && activeEl !== getDoc().body && !contains(getContentEl(), activeEl) ? activeEl : null;
  }
  function captureFocusedBeforeOpen() {
    const activeEl = getFocusedOutsideContent();
    if (activeEl) focusedBeforeOpen = activeEl;
  }
  function resolveInitialFocus() {
    const contentEl = getContentEl();
    if (!contentEl || contains(contentEl, getFocusedEl())) return false;
    const { initialFocusEl, getOpenInteraction } = read();
    if (initialFocusEl == null && getOpenInteraction?.() === "touch") return contentEl;
    const el = initialFocusEl === false ? false : getInitialFocus({
      root: contentEl,
      getInitialEl: initialFocusEl
    });
    if (el === false) return effects.inert ? contentEl : false;
    return el ?? false;
  }
  function returnFocus() {
    const { finalFocusEl, getOpeningElement, getTriggerEls } = read();
    if (finalFocusEl === false) return;
    const doc = getDoc();
    const contentEl = getContentEl();
    let target = finalFocusEl?.();
    if (!target) {
      const opener = getOpeningElement?.();
      target = isHTMLElement(opener) ? opener : getTriggerEls?.()[0];
    }
    const targets = [
      target,
      focusedBeforeOpen,
      ...inherited,
      focusedAtOpen
    ];
    scheduleReturnFocus(doc, targets, () => {
      if (isFocusOutside(getFocusedEl(), [contentEl])) return true;
      const focusVisible = getInteractionModality() === "keyboard";
      for (const el of targets) {
        if (!el?.isConnected || contains(contentEl, el)) continue;
        el.focus({
          preventScroll: true,
          focusVisible
        });
        if (getFocusedEl() === el) return true;
      }
      return false;
    });
  }
  return (reason) => {
    captureFrame.cancel();
    focusFrame.cancel();
    for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i](reason);
    if (reason === "restart") {
      handRestart(getLayerEl(), {
        focusedBeforeOpen,
        focusedAtOpen,
        inherited
      });
      return;
    }
    if (manageFocus && !exitedByTab) returnFocus();
  };
}
function trackTabExit(content, onExit) {
  const doc = content.ownerDocument;
  const timer = Timeout.create();
  const frame = AnimationFrame.create();
  let tabKey;
  const stopKeyDown = addGlobalEvent(content, "keydown", (event) => {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
    tabKey = event;
    timer.start(0, () => {
      tabKey = void 0;
    });
  });
  const stopFocusOut = addGlobalEvent(content, "focusout", (event) => {
    if (!tabKey || tabKey.defaultPrevented || event.relatedTarget) return;
    frame.request(() => {
      if (getActiveElement(doc) === doc.body) onExit(event, doc.body);
    });
  });
  return () => {
    timer.cancel();
    frame.cancel();
    stopKeyDown();
    stopFocusOut();
  };
}
function getModalEffects(modal, manageFocus) {
  return {
    blockPointer: modal === true || modal === "pointer",
    trapFocus: (modal === true || modal === "trap-focus") && manageFocus,
    inert: modal === true,
    lockScroll: modal === true || modal === "pointer"
  };
}
function handRestart(el, state) {
  if (!el) return;
  restarts.set(el, state);
  queueMicrotask(() => restarts.delete(el));
}
function takeRestart(el) {
  if (!el) return;
  const state = restarts.get(el);
  restarts.delete(el);
  return state;
}
function takePendingReturnFocus(doc) {
  const pending = pendingReturnFocus.get(doc);
  if (!pending) return [];
  pending.cancel();
  pendingReturnFocus.delete(doc);
  return pending.targets;
}
function scheduleReturnFocus(doc, targets, attempt) {
  const previous = pendingReturnFocus.get(doc);
  previous?.cancel();
  const attempts = [attempt, ...previous?.attempts ?? []];
  const cancel = raf(() => {
    pendingReturnFocus.delete(doc);
    attempts.some((tryFocus) => tryFocus());
  });
  pendingReturnFocus.set(doc, {
    cancel,
    attempts,
    targets: [...targets, ...previous?.targets ?? []]
  });
}
function compact(items) {
  return items.filter((item) => item != null);
}

export {
  getClickInteraction,
  trackPopup
};
