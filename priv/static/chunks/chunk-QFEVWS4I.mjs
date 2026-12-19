import {
  trackInteractOutside
} from "./chunk-JUMSO4NH.mjs";
import {
  addDomEvent,
  contains,
  getDocument,
  getEventTarget,
  isEqual,
  isHTMLElement,
  nextTick,
  setStyle,
  waitForElement,
  warn,
  whenNode
} from "./chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/dismiss-reason.mjs
function getDismissReason(event) {
  if (event?.type === "keydown") return "escape-key";
  if (event?.type === "focus.outside") return "focus-outside";
  return "interact-outside";
}

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/escape-keydown.mjs
function trackEscapeKeydown(node, fn) {
  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;
    if (event.isComposing) return;
    fn?.(event);
  };
  return addDomEvent(getDocument(node), "keydown", handleKeyDown, { capture: true });
}

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/layer-stack.mjs
var LAYER_REQUEST_DISMISS_EVENT = "layer:request-dismiss";
var layerId = 0;
var cancelClosingAncestors;
function isPointerBlocking(layer) {
  const value = layer.pointerBlocking;
  return typeof value === "function" ? value() : !!value;
}
function indexById(layers) {
  const byId = /* @__PURE__ */ new Map();
  for (const layer of layers) if (layer.id && !byId.has(layer.id)) byId.set(layer.id, layer);
  return byId;
}
function* ancestorIds(layer, byId) {
  const seen = /* @__PURE__ */ new Set();
  let parentId = layer.parentId;
  while (parentId && !seen.has(parentId)) {
    seen.add(parentId);
    yield parentId;
    parentId = byId.get(parentId)?.parentId;
  }
}
var layerStack = {
  layers: [],
  branches: [],
  /** Ids of layers whose descendant just closed. */
  closingAncestors: /* @__PURE__ */ new Set(),
  /** Descendants queued to close with their ancestor. A new layer can't nest in them. */
  dismissing: /* @__PURE__ */ new WeakSet(),
  pendingReattach: /* @__PURE__ */ new Map(),
  count() {
    return this.layers.length;
  },
  topMostPointerBlockingIndex() {
    for (let i = this.count() - 1; i >= 0; i--) if (isPointerBlocking(this.layers[i])) return i;
    return -1;
  },
  topMostPointerBlockingLayer() {
    return this.layers[this.topMostPointerBlockingIndex()];
  },
  hasPointerBlockingLayer() {
    return this.topMostPointerBlockingIndex() !== -1;
  },
  isBelowPointerBlockingLayer(node) {
    return this.indexOf(node) < this.topMostPointerBlockingIndex();
  },
  isTopMost(node) {
    return this.layers[this.count() - 1]?.node === node;
  },
  layerFor(node) {
    return this.layers.find((layer) => layer.node === node);
  },
  parentFor(layer) {
    const origins = layer.origins?.filter(Boolean);
    for (let i = this.count() - 1; i >= 0; i--) {
      const candidate = this.layers[i];
      if (this.dismissing.has(candidate.node)) continue;
      if (!origins || origins.some((origin) => contains(candidate.node, origin))) return candidate;
    }
  },
  /** Top-level layers that opened from inside the new layer become its children. */
  adopt(layer) {
    if (!layer.origins) return [];
    const adopted = this.layers.filter((other) => !other.parentId && other.origins?.some((origin) => origin && origin !== layer.node && contains(layer.node, origin)));
    adopted.forEach((child) => child.parentId = layer.id);
    return adopted;
  },
  /** The most recently added layer in the same group, if any. */
  peerFor(group) {
    for (let i = this.count() - 1; i >= 0; i--) if (this.layers[i].group === group) return this.layers[i];
  },
  /** Descendants, shallowest first, so a cascade dismisses parents before their own children. */
  getNestedLayers(node) {
    const id = this.layerFor(node)?.id;
    if (!id) return [];
    const byId = indexById(this.layers);
    const depth = /* @__PURE__ */ new Map();
    for (const layer of this.layers) {
      let level = 0;
      for (const ancestorId of ancestorIds(layer, byId)) {
        level++;
        if (ancestorId !== id) continue;
        depth.set(layer, level);
        break;
      }
    }
    return [...depth.keys()].sort((a, b) => depth.get(a) - depth.get(b));
  },
  isInNestedLayer(node, target) {
    return this.getNestedLayers(node).some((layer) => contains(layer.node, target));
  },
  /** Focus leaving a closing descendant shouldn't dismiss its ancestors. */
  isClosingAncestor(node) {
    const id = this.layerFor(node)?.id;
    return !!id && this.closingAncestors.has(id);
  },
  isInBranch(target) {
    return Array.from(this.branches).some((branch) => contains(branch, target));
  },
  add(layer) {
    const existingIndex = this.indexOf(layer.node);
    const existing = existingIndex !== -1 ? this.layers[existingIndex] : void 0;
    const pending = this.pendingReattach.get(layer.node);
    if (existing) {
      layer.id ?? (layer.id = existing.id);
      layer.parentId = existing.parentId;
    } else if (pending) {
      layer.id ?? (layer.id = pending.id);
      layer.parentId = pending.parentId;
    } else {
      layer.id ?? (layer.id = `layer-${++layerId}`);
      const peer = layer.group ? this.peerFor(layer.group) : void 0;
      layer.parentId = peer ? peer.parentId : layer.parentId ?? this.parentFor(layer)?.id;
    }
    const adopted = existing || pending ? [] : this.adopt(layer);
    if (existing) this.layers[existingIndex] = layer;
    else if (pending) {
      this.pendingReattach.delete(layer.node);
      this.layers.splice(Math.min(pending.index, this.count()), 0, layer);
    } else if (adopted.length) this.layers.splice(this.indexOf(adopted[0].node), 0, layer);
    else this.layers.push(layer);
    this.syncLayers();
  },
  addBranch(node) {
    this.branches.push(node);
  },
  remove(node, options) {
    const index = this.indexOf(node);
    if (index < 0) return;
    const layer = this.layers[index];
    if (options?.reattach) this.pendingReattach.set(node, {
      id: layer.id,
      parentId: layer.parentId,
      index
    });
    else {
      for (const id of ancestorIds(layer, indexById(this.layers))) this.closingAncestors.add(id);
      cancelClosingAncestors?.();
      cancelClosingAncestors = nextTick(() => {
        cancelClosingAncestors = void 0;
        this.closingAncestors.clear();
      });
      this.dismissing.delete(node);
      const nested = this.getNestedLayers(node);
      nested.forEach((layer2) => this.dismissing.add(layer2.node));
      if (nested.length) queueMicrotask(() => nested.forEach((layer2) => this.dismiss(layer2.node, node)));
      for (const child of this.layers) if (child.parentId === layer.id) child.parentId = layer.parentId;
    }
    this.layers.splice(index, 1);
    if (layer.snapshot) publishSnapshot(layer, {
      ...layer.snapshot,
      active: false,
      blocked: false
    });
    this.syncLayers();
  },
  removeBranch(node) {
    const index = this.branches.indexOf(node);
    if (index >= 0) this.branches.splice(index, 1);
  },
  syncLayers() {
    const byId = indexById(this.layers);
    const nestedCounts = /* @__PURE__ */ new Map();
    const nestedInSameType = /* @__PURE__ */ new Set();
    for (const layer of this.layers) for (const parentId of ancestorIds(layer, byId)) {
      const parent = byId.get(parentId);
      if (!parent) break;
      if (parent.type !== layer.type) continue;
      nestedCounts.set(parentId, (nestedCounts.get(parentId) ?? 0) + 1);
      nestedInSameType.add(layer);
    }
    const highestBlockingIndex = this.topMostPointerBlockingIndex();
    this.layers.forEach((layer, index) => {
      const nestedCount = nestedCounts.get(layer.id) ?? 0;
      const snapshot = {
        active: true,
        type: layer.type,
        index,
        nested: nestedInSameType.has(layer),
        hasNested: nestedCount > 0,
        nestedCount,
        blocked: index < highestBlockingIndex
      };
      if (!isEqual(layer.snapshot, snapshot)) publishSnapshot(layer, snapshot);
    });
  },
  indexOf(node) {
    return this.layers.findIndex((layer) => layer.node === node);
  },
  dismiss(node, parent) {
    const index = this.indexOf(node);
    if (index === -1) return;
    const layer = this.layers[index];
    const event = fireCustomEvent(node, LAYER_REQUEST_DISMISS_EVENT, {
      originalLayer: node,
      targetLayer: parent,
      originalIndex: index,
      targetIndex: parent ? this.indexOf(parent) : -1
    });
    layer.requestDismiss?.(event);
    if (event.defaultPrevented) this.dismissing.delete(node);
    else layer.dismiss();
  }
};
function publishSnapshot(layer, snapshot) {
  layer.snapshot = snapshot;
  layer.onLayerChange?.(snapshot);
}
function fireCustomEvent(el, type, detail) {
  const event = new (el.ownerDocument.defaultView || window).CustomEvent(type, {
    cancelable: true,
    bubbles: true,
    detail
  });
  el.dispatchEvent(event);
  return event;
}

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/pointer-event-outside.mjs
var originalBodyPointerEvents = /* @__PURE__ */ new WeakMap();
var scheduled = /* @__PURE__ */ new WeakSet();
function syncBodyPointerEvents(doc) {
  if (scheduled.has(doc)) return;
  scheduled.add(doc);
  queueMicrotask(() => {
    scheduled.delete(doc);
    const body = doc.body;
    if (!body) return;
    const shouldBlock = layerStack.hasPointerBlockingLayer();
    if (shouldBlock === body.hasAttribute("data-inert")) return;
    if (shouldBlock) {
      originalBodyPointerEvents.set(body, body.style.pointerEvents);
      body.style.pointerEvents = "none";
      body.setAttribute("data-inert", "");
      return;
    }
    const original = originalBodyPointerEvents.get(body);
    if (original !== void 0) {
      body.style.pointerEvents = original;
      originalBodyPointerEvents.delete(body);
    }
    body.removeAttribute("data-inert");
    if (body.style.length === 0) body.removeAttribute("style");
  });
}
function disablePointerEventsOutside(node, persistentElements) {
  const doc = getDocument(node);
  const cleanups = [];
  syncBodyPointerEvents(doc);
  persistentElements?.forEach((el) => {
    const [promise, abort] = waitForElement(() => {
      const node2 = el();
      return isHTMLElement(node2) ? node2 : null;
    }, { timeout: 1e3 });
    promise.then((el2) => cleanups.push(setStyle(el2, { pointerEvents: "auto" })));
    cleanups.push(abort);
  });
  return () => {
    syncBodyPointerEvents(doc);
    cleanups.forEach((fn) => fn());
  };
}

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/dismissable-layer.mjs
function trackDismissableElementImpl(node, options) {
  const { onDismiss, onRequestDismiss, pointerBlocking, exclude: excludeContainers, debug, type = "dialog", group, onLayerChange } = options;
  const resolveExcluded = () => {
    const containers = typeof excludeContainers === "function" ? excludeContainers() : excludeContainers;
    return Array.isArray(containers) ? containers : [containers];
  };
  const triggers = resolveExcluded().filter(Boolean);
  const layer = {
    dismiss: onDismiss,
    node,
    type,
    group,
    pointerBlocking,
    requestDismiss: onRequestDismiss,
    onLayerChange,
    origins: triggers.length ? [node, ...triggers] : void 0
  };
  layerStack.add(layer);
  function onPointerDownOutside(event) {
    const target = getEventTarget(event.detail.originalEvent);
    if (layerStack.isBelowPointerBlockingLayer(node) || layerStack.isInBranch(target)) return;
    options.onPointerDownOutside?.(event);
    options.onInteractOutside?.(event);
    if (event.defaultPrevented) return;
    if (debug) console.log("onPointerDownOutside:", event.detail.originalEvent);
    onDismiss?.(event);
  }
  function onFocusOutside(event) {
    const target = getEventTarget(event.detail.originalEvent);
    if (layerStack.isInBranch(target) || layerStack.isClosingAncestor(node)) return;
    options.onFocusOutside?.(event);
    options.onInteractOutside?.(event);
    if (event.defaultPrevented) return;
    if (debug) console.log("onFocusOutside:", event.detail.originalEvent);
    onDismiss?.(event);
  }
  function onEscapeKeyDown(event) {
    if (!layerStack.isTopMost(node)) return;
    options.onEscapeKeyDown?.(event);
    if (!event.defaultPrevented && onDismiss) {
      event.preventDefault();
      onDismiss(event);
    }
  }
  function exclude(target) {
    const _containers = resolveExcluded();
    const persistentElements = options.persistentElements?.map((fn) => fn()).filter(isHTMLElement);
    if (persistentElements) _containers.push(...persistentElements);
    return _containers.some((node2) => contains(node2, target)) || layerStack.isInNestedLayer(node, target);
  }
  const cleanups = [
    isPointerBlocking(layer) ? disablePointerEventsOutside(node, options.persistentElements) : void 0,
    trackEscapeKeydown(node, onEscapeKeyDown),
    trackInteractOutside(node, {
      exclude,
      onFocusOutside,
      onPointerDownOutside,
      defer: options.defer
    })
  ];
  return (reason) => {
    layerStack.remove(node, { reattach: reason === "restart" });
    cleanups.forEach((fn) => fn?.());
  };
}
function trackDismissableElement(nodeOrFn, options) {
  const { warnOnMissingNode = true } = options;
  return whenNode(nodeOrFn, (node) => trackDismissableElementImpl(node, options), {
    defer: options.defer,
    getRootNode: options.getRootNode,
    onMissing: warnOnMissingNode ? () => warn("[@zag-js/dismissable] node is `null` or `undefined`") : void 0
  });
}
function trackDismissableBranch(nodeOrFn, options = {}) {
  return whenNode(nodeOrFn, (node) => {
    layerStack.addBranch(node);
    return () => {
      layerStack.removeBranch(node);
    };
  }, {
    defer: options.defer,
    getRootNode: options.getRootNode,
    onMissing: () => warn("[@zag-js/dismissable] branch node is `null` or `undefined`")
  });
}

// ../node_modules/.pnpm/@zag-js+dismissable@2.0.0-next.4/node_modules/@zag-js/dismissable/dist/layer-props.mjs
function getDismissableLayerAttrs(layer) {
  return {
    "data-nested": layer?.active && layer.nested ? layer.type : void 0,
    "data-has-nested": layer?.active && layer.hasNested ? layer.type : void 0
  };
}
function getDismissableLayerStyle(layer, options = {}) {
  const active = layer?.active === true;
  const style = {
    "--layer-index": layer ? `${layer.index}` : void 0,
    "--nested-layer-count": active ? `${layer.nestedCount}` : void 0
  };
  if (options.pointerEvents) style.pointerEvents = active ? layer.blocked ? "none" : "auto" : void 0;
  return style;
}

export {
  getDismissReason,
  trackDismissableElement,
  trackDismissableBranch,
  getDismissableLayerAttrs,
  getDismissableLayerStyle
};
