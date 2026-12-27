import {
  trackInteractOutside
} from "./chunk-W7YX3QUV.mjs";
import {
  addDomEvent,
  contains,
  createSharedMutationObserver,
  getDocument,
  getEventTarget,
  globalStore,
  isEqual,
  isHTMLElement,
  nextTick,
  setStyle,
  warn,
  whenNode
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/dismiss-reason.mjs
function isDismissable(dismissable, details) {
  if (typeof dismissable === "function") return dismissable(details);
  if (details.reason === "parent-close") return true;
  return dismissable ?? true;
}
function getDismissDetails(reason, event) {
  return {
    reason,
    event,
    target: event ? getEventTarget(event) : null,
    focusable: false,
    contextmenu: false
  };
}
function getOutsideDismissDetails(details) {
  return {
    reason: details.type === "focus" ? "focus-outside" : "interact-outside",
    event: details.event,
    target: details.target,
    focusable: details.focusable,
    contextmenu: details.contextmenu
  };
}
function isDismissedFromOutside(details) {
  return details.reason === "interact-outside" || details.reason === "focus-outside";
}
function isDismissedFromInside(details) {
  return !isDismissedFromOutside(details);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/escape-keydown.mjs
function trackEscapeKeydown(node, fn) {
  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;
    if (event.isComposing) return;
    fn?.(event);
  };
  return addDomEvent(getDocument(node), "keydown", handleKeyDown, { capture: true });
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/layer-stack.mjs
var shared = globalStore("layer-stack@2", () => ({
  layers: [],
  persistentLayers: [],
  closingAncestors: /* @__PURE__ */ new Set(),
  dismissing: /* @__PURE__ */ new WeakSet(),
  pendingReattach: /* @__PURE__ */ new Map(),
  layerId: 0,
  cancelClosingAncestors: void 0,
  listeners: /* @__PURE__ */ new Set()
}));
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
  get layers() {
    return shared.layers;
  },
  /** Surfaces like a toast region that stay usable over every popup */
  get persistentLayers() {
    return shared.persistentLayers;
  },
  /** Ids of layers whose descendant just closed */
  get closingAncestors() {
    return shared.closingAncestors;
  },
  /** Descendants queued to close with their ancestor. A new layer can't nest in them */
  get dismissing() {
    return shared.dismissing;
  },
  get pendingReattach() {
    return shared.pendingReattach;
  },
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
  /** Topmost within the node's own document */
  isTopMost(node) {
    if (!node) return false;
    for (let i = this.count() - 1; i >= 0; i--) {
      const layer = this.layers[i];
      if (layer.node.ownerDocument === node.ownerDocument) return layer.node === node;
    }
    return false;
  },
  layerFor(node) {
    return this.layers.find((layer) => layer.node === node);
  },
  parentFor(layer) {
    const origins = layer.origins?.filter(Boolean);
    const descendants = new Set(layer.id ? this.descendantsOf(layer.id) : []);
    for (let i = this.count() - 1; i >= 0; i--) {
      const candidate = this.layers[i];
      if (this.dismissing.has(candidate.node) || descendants.has(candidate)) continue;
      if (!origins || origins.some((origin) => contains(candidate.node, origin))) return candidate;
    }
  },
  /** Top-level layers that opened from inside the new layer become its children. */
  adopt(layer) {
    if (!layer.origins) return [];
    const ancestors = new Set(ancestorIds(layer, indexById(this.layers)));
    const adopted = this.layers.filter((other) => !other.parentId && !other.explicitParent && !ancestors.has(other.id) && other.origins?.some((origin) => origin && origin !== layer.node && contains(layer.node, origin)));
    adopted.forEach((child) => child.parentId = layer.id);
    return adopted;
  },
  isValidParent(id, parentId) {
    if (parentId === null) return true;
    if (parentId === id) return false;
    const parent = this.layers.find((layer) => layer.id === parentId);
    if (!parent) return true;
    return ![...ancestorIds(parent, indexById(this.layers))].includes(id);
  },
  /** Layers whose ancestors include `id`, in stack order */
  descendantsOf(id) {
    const byId = indexById(this.layers);
    return this.layers.filter((layer) => [...ancestorIds(layer, byId)].includes(id));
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
  isInPersistentLayer(target) {
    return this.persistentLayers.some((node) => contains(node, target));
  },
  add(layer) {
    const existingIndex = this.indexOf(layer.node);
    const existing = existingIndex !== -1 ? this.layers[existingIndex] : void 0;
    const pending = this.pendingReattach.get(layer.node);
    if (existing) {
      layer.id ?? (layer.id = existing.id);
      layer.parentId = existing.parentId;
      layer.explicitParent = existing.explicitParent;
    } else if (pending) {
      layer.id ?? (layer.id = pending.id);
      layer.parentId = pending.parentId;
      layer.explicitParent = pending.explicitParent;
    } else {
      layer.id ?? (layer.id = `layer-${++shared.layerId}`);
      layer.explicitParent = layer.parentId !== void 0 && this.isValidParent(layer.id, layer.parentId);
      if (!layer.explicitParent) {
        const peer = layer.group ? this.peerFor(layer.group) : void 0;
        const inferred = peer ? peer.parentId : this.parentFor(layer)?.id;
        layer.parentId = inferred && this.isValidParent(layer.id, inferred) ? inferred : void 0;
      }
    }
    if (!existing && !pending) this.adopt(layer);
    const descendants = existing || pending ? [] : this.descendantsOf(layer.id);
    if (existing) this.layers[existingIndex] = layer;
    else if (pending) {
      this.pendingReattach.delete(layer.node);
      this.layers.splice(Math.min(pending.index, this.count()), 0, layer);
    } else if (descendants.length) this.layers.splice(this.indexOf(descendants[0].node), 0, layer);
    else this.layers.push(layer);
    this.syncLayers();
  },
  addPersistentLayer(node) {
    if (this.persistentLayers.includes(node)) return;
    this.persistentLayers.push(node);
    this.notify();
  },
  remove(node, options) {
    const index = this.indexOf(node);
    if (index < 0) return;
    const layer = this.layers[index];
    if (options?.reattach) this.pendingReattach.set(node, {
      id: layer.id,
      parentId: layer.parentId,
      explicitParent: layer.explicitParent,
      index
    });
    else {
      for (const id of ancestorIds(layer, indexById(this.layers))) this.closingAncestors.add(id);
      shared.cancelClosingAncestors?.();
      shared.cancelClosingAncestors = nextTick(() => {
        shared.cancelClosingAncestors = void 0;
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
  removePersistentLayer(node) {
    const index = this.persistentLayers.indexOf(node);
    if (index < 0) return;
    this.persistentLayers.splice(index, 1);
    this.notify();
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
    this.notify();
  },
  notify() {
    shared.listeners.forEach((fn) => fn());
  },
  /** Called after every registration change */
  subscribe(fn) {
    shared.listeners.add(fn);
    return () => shared.listeners.delete(fn);
  },
  indexOf(node) {
    return this.layers.findIndex((layer) => layer.node === node);
  },
  dismiss(node, parent) {
    const index = this.indexOf(node);
    if (index === -1) return;
    const layer = this.layers[index];
    const details = {
      reason: "parent-close",
      target: parent ?? null,
      focusable: false,
      contextmenu: false
    };
    if (layer.isDismissable && !layer.isDismissable(details)) this.dismissing.delete(node);
    else layer.dismiss(details);
  }
};
function publishSnapshot(layer, snapshot) {
  layer.snapshot = snapshot;
  layer.onLayerChange?.(snapshot);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/pointer-event-outside.mjs
var childListObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
var { restoreBody, unblocked, scheduled } = globalStore("body-pointer-events@2", () => ({
  restoreBody: /* @__PURE__ */ new WeakMap(),
  unblocked: /* @__PURE__ */ new WeakMap(),
  scheduled: /* @__PURE__ */ new WeakSet()
}));
function syncPersistentLayers(doc, blocked) {
  let applied = unblocked.get(doc);
  if (!applied) unblocked.set(doc, applied = /* @__PURE__ */ new Set());
  const layers = blocked ? layerStack.persistentLayers.filter((node) => node.ownerDocument === doc) : [];
  for (const node of applied) {
    if (layers.includes(node)) continue;
    if (node.style.pointerEvents === "auto") node.style.removeProperty("pointer-events");
    applied.delete(node);
  }
  for (const node of layers) {
    if (applied.has(node) || node.style.pointerEvents) continue;
    node.style.pointerEvents = "auto";
    applied.add(node);
  }
}
function syncBodyPointerEvents(doc) {
  if (scheduled.has(doc)) return;
  scheduled.add(doc);
  queueMicrotask(() => {
    scheduled.delete(doc);
    const body = doc.body;
    if (!body) return;
    const shouldBlock = layerStack.hasPointerBlockingLayer();
    syncPersistentLayers(doc, shouldBlock);
    if (shouldBlock === body.hasAttribute("data-inert")) return;
    if (shouldBlock) {
      restoreBody.set(body, setStyle(body, { pointerEvents: "none" }));
      body.setAttribute("data-inert", "");
      return;
    }
    restoreBody.get(body)?.();
    restoreBody.delete(body);
    body.removeAttribute("data-inert");
  });
}
function syncPointerEvents(node) {
  syncBodyPointerEvents(getDocument(node));
}
function disablePointerEventsOutside(node, persistentElements) {
  const doc = getDocument(node);
  const cleanups = [];
  syncBodyPointerEvents(doc);
  const unblockedEls = /* @__PURE__ */ new Set();
  const unblockPersistentElements = () => {
    persistentElements?.forEach((getEl) => {
      const el = getEl();
      if (!isHTMLElement(el) || unblockedEls.has(el)) return;
      unblockedEls.add(el);
      cleanups.push(setStyle(el, { pointerEvents: "auto" }));
    });
  };
  unblockPersistentElements();
  if (persistentElements?.length) cleanups.push(childListObserver.observe(doc.body, unblockPersistentElements));
  return () => {
    syncBodyPointerEvents(doc);
    cleanups.forEach((fn) => fn());
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/dismissable-layer.mjs
function trackDismissableElementImpl(node, options, openingEl) {
  const { onDismiss, pointerBlocking, exclude: excludeContainers, debug, type = "dialog", group, onLayerChange } = options;
  const resolveExcluded = () => {
    const containers = typeof excludeContainers === "function" ? excludeContainers() : excludeContainers;
    return Array.isArray(containers) ? containers : [containers];
  };
  const triggers = resolveExcluded().filter(Boolean);
  const opener = openingEl?.isConnected ? openingEl : void 0;
  const origins = options.getOpeningElement ? [opener ?? node] : triggers.length ? [node, ...triggers] : void 0;
  const layer = {
    id: options.id,
    parentId: options.parentId,
    isDismissable: (details) => isDismissable(options.dismissable, details),
    dismiss: onDismiss,
    node,
    type,
    group,
    pointerBlocking,
    onLayerChange,
    origins
  };
  layerStack.add(layer);
  function onInteractOutside(outside) {
    const { target } = outside;
    if (layerStack.isInPersistentLayer(target)) return;
    if (outside.type === "pointer" && layerStack.isBelowPointerBlockingLayer(node)) return;
    if (outside.type === "focus" && layerStack.isClosingAncestor(node)) return;
    const details = getOutsideDismissDetails(outside);
    if (!isDismissable(options.dismissable, details)) return;
    if (debug) console.log("[dismissable]", details.reason, details.event);
    onDismiss(details);
  }
  function onEscapeKeyDown(event) {
    if (event.defaultPrevented || !layerStack.isTopMost(node)) return;
    const details = getDismissDetails("escape-key", event);
    if (!isDismissable(options.dismissable, details)) return;
    event.preventDefault();
    if (debug) console.log("[dismissable]", details.reason, details.event);
    onDismiss(details);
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
      onInteractOutside,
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
  const openingEl = options.getOpeningElement?.();
  return whenNode(nodeOrFn, (node) => trackDismissableElementImpl(node, options, openingEl), {
    defer: options.defer,
    getRootNode: options.getRootNode,
    onMissing: warnOnMissingNode ? () => warn("[zag-js > dismissable] node is `null` or `undefined`") : void 0
  });
}
function trackPersistentLayer(nodeOrFn, options = {}) {
  return whenNode(nodeOrFn, (node) => {
    layerStack.addPersistentLayer(node);
    syncPointerEvents(node);
    return () => {
      layerStack.removePersistentLayer(node);
      syncPointerEvents(node);
    };
  }, {
    defer: options.defer,
    getRootNode: options.getRootNode,
    onMissing: () => warn("[zag-js > dismissable] persistent layer node is `null` or `undefined`")
  });
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/dismissable/layer-props.mjs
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
  isDismissable,
  isDismissedFromOutside,
  isDismissedFromInside,
  layerStack,
  trackDismissableElement,
  trackPersistentLayer,
  getDismissableLayerAttrs,
  getDismissableLayerStyle
};
