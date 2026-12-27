"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// hooks/corex.ts
var corex_exports = {};
__export(corex_exports, {
  Hooks: () => Hooks,
  default: () => corex_default,
  destroyPresence: () => destroyPresence,
  syncPresence: () => syncPresence,
  usesPresence: () => usesPresence
});
module.exports = __toCommonJS(corex_exports);

// ../node_modules/.pnpm/@zag-js+presence@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/presence/dist/presence.connect.mjs
function connect(service, _normalize) {
  const { state, send, context } = service;
  const present = state.matches("mounted", "unmountSuspended");
  return {
    skip: !context.get("initial"),
    present,
    setNode(node) {
      if (!node) return;
      send({
        type: "NODE.SET",
        node
      });
    },
    unmount() {
      send({ type: "UNMOUNT" });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/guard.mjs
var isDev = () => true;
var isArray = (v) => Array.isArray(v);
var isObjectLike = (v) => v != null && typeof v === "object";
var isObject = (v) => isObjectLike(v) && !isArray(v);
var isString = (v) => typeof v === "string";
var isFunction = (v) => typeof v === "function";
var hasProp = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
var baseGetTag = (v) => Object.prototype.toString.call(v);
var fnToString = Function.prototype.toString;
var objectCtorString = fnToString.call(Object);
var isPlainObject = (v) => {
  if (!isObjectLike(v) || baseGetTag(v) != "[object Object]" || isFrameworkElement(v)) return false;
  const proto = Object.getPrototypeOf(v);
  if (proto === null) return true;
  const Ctor = hasProp(proto, "constructor") && proto.constructor;
  return typeof Ctor == "function" && Ctor instanceof Ctor && fnToString.call(Ctor) == objectCtorString;
};
var isReactElement = (x) => typeof x === "object" && x !== null && "$$typeof" in x && "props" in x;
var isVueElement = (x) => typeof x === "object" && x !== null && "__v_isVNode" in x;
var isFrameworkElement = (x) => isReactElement(x) || isVueElement(x);
function warn(...a) {
  const m = a.length === 1 ? a[0] : a[1];
  if ((a.length === 2 ? a[0] : true) && true) console.warn(m);
}
function invariant(...a) {
  const m = a.length === 1 ? a[0] : a[1];
  if ((a.length === 2 ? a[0] : true) && true) throw new Error(m);
}
function ensure(c, m) {
  if (c == null) throw new Error(m());
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/functions.mjs
var runIfFn = (v, ...a) => {
  return (typeof v === "function" ? v(...a) : v) ?? void 0;
};
var identity = (v) => v();
var noop = () => {
};

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/object.mjs
function compact(obj) {
  if (!isPlainObject(obj) || obj === void 0) return obj;
  const keys = Reflect.ownKeys(obj).filter((key2) => typeof key2 === "string");
  const filtered = {};
  for (const key2 of keys) {
    const value = obj[key2];
    if (value !== void 0) filtered[key2] = compact(value);
  }
  return filtered;
}
var hasOwn = Object.prototype.hasOwnProperty;
var isEqual = (a, b) => {
  if (Object.is(a, b)) return true;
  if (a == null || b == null) return false;
  if (typeof a.isEqual === "function" && typeof b.isEqual === "function") return a.isEqual(b);
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!isEqual(a[i], b[i])) return false;
    return true;
  }
  if (typeof a !== "object" || typeof b !== "object") return false;
  const keys = Object.keys(b);
  if (Object.keys(a).length !== keys.length) return false;
  for (let i = 0; i < keys.length; i++) {
    const key2 = keys[i];
    if (!hasOwn.call(a, key2) || !isEqual(a[key2], b[key2])) return false;
  }
  return true;
};

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/replace-tracker.mjs
function createReplaceTracker() {
  const newest = /* @__PURE__ */ new Map();
  return {
    claim(key2) {
      const token = Symbol(key2);
      newest.set(key2, token);
      return token;
    },
    isReplaced(key2, token) {
      return newest.get(key2) !== token;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/state.mjs
var STATE_DELIMITER = ".";
var ABSOLUTE_PREFIX = "#";
var EMPTY_CHAIN = [];
Object.freeze(EMPTY_CHAIN);
var stateIndexCache = /* @__PURE__ */ new WeakMap();
var stateIdIndexCache = /* @__PURE__ */ new WeakMap();
var chainCache = /* @__PURE__ */ new WeakMap();
var tagCache = /* @__PURE__ */ new WeakMap();
function joinStatePath(parts) {
  return parts.join(STATE_DELIMITER);
}
function isAbsoluteStatePath(value) {
  return value.includes(STATE_DELIMITER);
}
function isExplicitAbsoluteStatePath(value) {
  return value.startsWith(ABSOLUTE_PREFIX);
}
function isChildTarget(value) {
  return value.startsWith(STATE_DELIMITER);
}
function stripAbsolutePrefix(value) {
  return isExplicitAbsoluteStatePath(value) ? value.slice(1) : value;
}
function appendStatePath(base, segment) {
  return base ? `${base}${STATE_DELIMITER}${segment}` : segment;
}
function buildStateIndex(machine2) {
  const index = /* @__PURE__ */ new Map();
  const idIndex = /* @__PURE__ */ new Map();
  const visit = (basePath, state) => {
    index.set(basePath, state);
    const stateId = state.id;
    if (stateId) {
      if (idIndex.has(stateId)) invariant(`[zag-js] Duplicate state id: "${stateId}"`);
      idIndex.set(stateId, basePath);
    }
    const childStates = state.states;
    if (!childStates) return;
    ensure(state.initial, () => `[zag-js] Compound state "${basePath}" has child states but no "initial" property`);
    if (!(state.initial in childStates)) invariant(`[zag-js] Compound state "${basePath}" has initial "${String(state.initial)}" which is not a child state`);
    for (const [childKey, childState] of Object.entries(childStates)) {
      if (!childState) continue;
      const childPath = appendStatePath(basePath, childKey);
      visit(childPath, childState);
    }
  };
  for (const [topKey, topState] of Object.entries(machine2.states)) {
    if (!topState) continue;
    visit(topKey, topState);
  }
  return {
    index,
    idIndex
  };
}
function ensureStateIndex(machine2) {
  const cached = stateIndexCache.get(machine2);
  if (cached) return cached;
  const { index, idIndex } = buildStateIndex(machine2);
  stateIndexCache.set(machine2, index);
  stateIdIndexCache.set(machine2, idIndex);
  return index;
}
function getStatePathById(machine2, stateId) {
  ensureStateIndex(machine2);
  return stateIdIndexCache.get(machine2)?.get(stateId);
}
function toSegments(value) {
  if (!value) return [];
  return String(value).split(STATE_DELIMITER).filter(Boolean);
}
function buildStateChain(machine2, state) {
  const stateIndex = ensureStateIndex(machine2);
  const segments = toSegments(state);
  const chain = [];
  const statePath = [];
  for (const segment of segments) {
    statePath.push(segment);
    const path = joinStatePath(statePath);
    const current = stateIndex.get(path);
    if (!current) break;
    chain.push({
      path,
      state: current
    });
  }
  if (isDev()) Object.freeze(chain);
  return chain;
}
function getStateChain(machine2, state) {
  if (!state) return EMPTY_CHAIN;
  let byState = chainCache.get(machine2);
  if (!byState) chainCache.set(machine2, byState = /* @__PURE__ */ new Map());
  let chain = byState.get(state);
  if (!chain) {
    chain = buildStateChain(machine2, state);
    byState.set(state, chain);
  }
  return chain;
}
function resolveAbsoluteStateValue(machine2, value) {
  const stateIndex = ensureStateIndex(machine2);
  const segments = toSegments(value);
  if (!segments.length) return value;
  const resolved = [];
  for (const segment of segments) {
    resolved.push(segment);
    const path = joinStatePath(resolved);
    if (!stateIndex.has(path)) return value;
  }
  let resolvedPath = joinStatePath(resolved);
  let current = stateIndex.get(resolvedPath);
  while (current?.initial) {
    const nextPath = `${resolvedPath}${STATE_DELIMITER}${current.initial}`;
    const nextState = stateIndex.get(nextPath);
    if (!nextState) break;
    resolvedPath = nextPath;
    current = nextState;
  }
  return resolvedPath;
}
function hasStatePath(machine2, value) {
  return ensureStateIndex(machine2).has(value);
}
function resolveStateValue(machine2, value, source) {
  const stateValue = String(value);
  if (isExplicitAbsoluteStatePath(stateValue)) {
    const stateId = stripAbsolutePrefix(stateValue);
    const statePath = getStatePathById(machine2, stateId);
    ensure(statePath, () => `[zag-js] Unknown state id: "${stateId}"`);
    return resolveAbsoluteStateValue(machine2, statePath);
  }
  if (isChildTarget(stateValue) && source) return resolveAbsoluteStateValue(machine2, appendStatePath(source, stateValue.slice(1)));
  if (!isAbsoluteStatePath(stateValue) && source) {
    const sourceSegments = toSegments(source);
    for (let index = sourceSegments.length - 1; index >= 1; index--) {
      const candidate = appendStatePath(sourceSegments.slice(0, index).join(STATE_DELIMITER), stateValue);
      if (hasStatePath(machine2, candidate)) return resolveAbsoluteStateValue(machine2, candidate);
    }
    if (hasStatePath(machine2, stateValue)) return resolveAbsoluteStateValue(machine2, stateValue);
  }
  return resolveAbsoluteStateValue(machine2, stateValue);
}
function findTransition(machine2, state, eventType) {
  const chain = getStateChain(machine2, state);
  for (let index = chain.length - 1; index >= 0; index--) {
    const transition = chain[index]?.state.on?.[eventType];
    if (transition) return {
      transitions: transition,
      source: chain[index]?.path
    };
  }
  return {
    transitions: machine2.on?.[eventType],
    source: void 0
  };
}
function getExitEnterStates(machine2, prevState, nextState, reenter) {
  const prevChain = prevState ? getStateChain(machine2, prevState) : [];
  const nextChain = getStateChain(machine2, nextState);
  let commonIndex = 0;
  while (commonIndex < prevChain.length && commonIndex < nextChain.length && prevChain[commonIndex]?.path === nextChain[commonIndex]?.path) commonIndex += 1;
  let exiting = prevChain.slice(commonIndex).reverse();
  let entering = nextChain.slice(commonIndex);
  const sameLeaf = prevChain[prevChain.length - 1]?.path === nextChain[nextChain.length - 1]?.path;
  if (reenter && sameLeaf) {
    exiting = prevChain.slice().reverse();
    entering = nextChain.slice();
  }
  return {
    exiting,
    entering
  };
}
function matchesState(current, value) {
  if (!current) return false;
  return current === value || current.startsWith(`${value}${STATE_DELIMITER}`);
}
function tagsFor(machine2, state) {
  let byState = tagCache.get(machine2);
  if (!byState) tagCache.set(machine2, byState = /* @__PURE__ */ new Map());
  let tags = byState.get(state);
  if (!tags) {
    const set = /* @__PURE__ */ new Set();
    for (const item of getStateChain(machine2, state)) {
      const list = item.state.tags;
      if (list) for (const tag of list) set.add(tag);
    }
    tags = set;
    byState.set(state, tags);
  }
  return tags;
}
function hasTag(machine2, state, tag) {
  return tagsFor(machine2, state).has(tag);
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/create-machine.mjs
function createMachine(config) {
  ensureStateIndex(config);
  return config;
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/types.mjs
var MachineStatus = /* @__PURE__ */ (function(MachineStatus2) {
  MachineStatus2["NotStarted"] = "Not Started";
  MachineStatus2["Started"] = "Started";
  MachineStatus2["Stopped"] = "Stopped";
  return MachineStatus2;
})({});
var INIT_STATE = "__init__";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/node.mjs
var ELEMENT_NODE = 1;
var DOCUMENT_NODE = 9;
var DOCUMENT_FRAGMENT_NODE = 11;
var isHTMLElement = (el) => isObject(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isDocument = (el) => isObject(el) && el.nodeType === DOCUMENT_NODE;
var isWindow = (el) => isObject(el) && el === el.window;
var isNode = (el) => isObject(el) && el.nodeType !== void 0;
var isShadowRoot = (el) => isNode(el) && el.nodeType === DOCUMENT_FRAGMENT_NODE && "host" in el;
function getDocument(el) {
  if (isDocument(el)) return el;
  if (isWindow(el)) return el.document;
  return el?.ownerDocument ?? document;
}
function getWindow(el) {
  if (isShadowRoot(el)) return getWindow(el.host);
  if (isDocument(el)) return el.defaultView ?? window;
  if (isHTMLElement(el)) return el.ownerDocument?.defaultView ?? window;
  return window;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPrimitive.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/raf.mjs
var AnimationFrame = class AnimationFrame2 {
  constructor() {
    _defineProperty(this, "id", null);
    _defineProperty(this, "cleanupFn", void 0);
    _defineProperty(this, "cancel", () => {
      if (this.id !== null) {
        globalThis.cancelAnimationFrame(this.id);
        this.id = null;
      }
      this.cleanupFn?.();
      this.cleanupFn = void 0;
    });
    _defineProperty(this, "cleanup", () => {
      this.cancel();
    });
  }
  static create() {
    return new AnimationFrame2();
  }
  request(fn) {
    this.cancel();
    this.id = globalThis.requestAnimationFrame(() => {
      this.id = null;
      this.cleanupFn = fn?.();
    });
  }
  isActive() {
    return this.id !== null;
  }
};
function raf(fn) {
  const frame = AnimationFrame.create();
  frame.request(fn);
  return frame.cleanup;
}
function nextTick(fn) {
  const cancels = /* @__PURE__ */ new Set();
  const request = (callback) => {
    const id = globalThis.requestAnimationFrame(callback);
    cancels.add(() => globalThis.cancelAnimationFrame(id));
  };
  request(() => request(fn));
  return function cleanup() {
    cancels.forEach((cancel) => cancel());
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/focus.mjs
function getActiveElement(rootNode) {
  let activeElement = rootNode.activeElement;
  while (activeElement?.shadowRoot) {
    const el = activeElement.shadowRoot.activeElement;
    if (!el || el === activeElement) break;
    else activeElement = el;
  }
  return activeElement;
}
function isActiveElement(element) {
  if (!element) return false;
  return getActiveElement(element.getRootNode()) === element;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/query.mjs
var SELECTOR_STRING_RE = /[\x00-\x1f\x7f"\\]/g;
function escapeSelectorValue(value) {
  return String(value).replace(SELECTOR_STRING_RE, (char) => char === '"' || char === "\\" ? `\\${char}` : `\\${char.charCodeAt(0).toString(16)} `);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/event.mjs
function getComposedPath(event) {
  return event.composedPath?.() ?? event.nativeEvent?.composedPath?.();
}
function getEventTarget(event) {
  return getComposedPath(event)?.[0] ?? event.target;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/style.mjs
var styleCache = /* @__PURE__ */ new WeakMap();
function getComputedStyle(el) {
  if (!styleCache.has(el)) styleCache.set(el, getWindow(el).getComputedStyle(el));
  return styleCache.get(el);
}
function setStyle(el, style) {
  if (!el) return noop;
  const prev = Object.keys(style).reduce((acc, key2) => {
    acc[key2] = el.style[key2] ?? "";
    return acc;
  }, {});
  if (isEqual2(prev, style)) return noop;
  Object.assign(el.style, style);
  return () => {
    Object.assign(el.style, prev);
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function isEqual2(a, b) {
  return Object.keys(a).every((key2) => a[key2] === b[key2]);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/timeout.mjs
var Timeout = class Timeout2 {
  constructor() {
    _defineProperty(this, "id", null);
    _defineProperty(this, "cancel", () => {
      if (this.id === null) return;
      clearTimeout(this.id);
      this.id = null;
    });
  }
  static create() {
    return new Timeout2();
  }
  start(delay, fn) {
    this.cancel();
    this.id = setTimeout(() => {
      this.id = null;
      fn();
    }, delay);
  }
  isActive() {
    return this.id !== null;
  }
};

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/scope.mjs
function createScope(props) {
  const getRootNode2 = () => props.getRootNode?.() ?? document;
  const getDoc = () => getDocument(getRootNode2());
  const getWin = () => getDoc().defaultView ?? window;
  const getActiveElementFn = () => getActiveElement(getRootNode2());
  const getById = (id) => getRootNode2().getElementById(id);
  const queryFn = (selector) => getRootNode2().querySelector(selector) ?? null;
  const queryAllFn = (selector) => Array.from(getRootNode2().querySelectorAll(selector));
  const selectorFn = (part) => `[${part.attr}="${escapeSelectorValue(props.id)}"]`;
  return {
    ...props,
    getRootNode: getRootNode2,
    getDoc,
    getWin,
    getActiveElement: getActiveElementFn,
    isActiveElement,
    getById,
    query: queryFn,
    queryAll: queryAllFn,
    selector: selectorFn
  };
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/watch-effect.mjs
var $watchEffect = Symbol.for("zag.watchEffect");
function watchEffect(deps, setup2) {
  return {
    [$watchEffect]: true,
    deps,
    setup: setup2
  };
}
function isWatchEffect(value) {
  return typeof value === "object" && value !== null && $watchEffect in value;
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/registry.mjs
var key = Symbol.for("zag-js.machine-registry");
function getRegistry() {
  const store = globalThis;
  store[key] ?? (store[key] = {
    running: /* @__PURE__ */ new Set(),
    listeners: /* @__PURE__ */ new Set()
  });
  return store[key];
}
function registerMachine(running) {
  const registry = getRegistry();
  registry.running.add(running);
  registry.listeners.forEach((listener) => listener.onStart?.(running));
  return () => {
    if (!registry.running.delete(running)) return;
    registry.listeners.forEach((listener) => listener.onStop?.(running));
  };
}

// ../node_modules/.pnpm/@zag-js+presence@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/presence/dist/presence.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      ...props,
      present: !!props.present
    };
  },
  initialState({ prop }) {
    return prop("present") ? "mounted" : "unmounted";
  },
  refs() {
    return {
      node: null,
      styles: null,
      unmountFrame: AnimationFrame.create(),
      prevAnimationFrame: AnimationFrame.create()
    };
  },
  context({ bindable: bindable2 }) {
    return {
      unmountAnimationName: bindable2(() => ({ defaultValue: null })),
      prevAnimationName: bindable2(() => ({ defaultValue: null })),
      present: bindable2(() => ({ defaultValue: false })),
      initial: bindable2(() => ({
        sync: true,
        defaultValue: false
      }))
    };
  },
  exit: ["cancelFrames", "cleanupNode"],
  watch({ track, prop, send }) {
    track([() => prop("present")], () => {
      send({ type: "PRESENCE.CHANGED" });
    });
  },
  on: {
    "NODE.SET": { actions: ["setupNode"] },
    "PRESENCE.CHANGED": { actions: ["setInitial", "syncPresence"] }
  },
  states: {
    mounted: {
      effects: ["trackEnterAnimation"],
      on: {
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        },
        "UNMOUNT.SUSPEND": { target: "unmountSuspended" }
      }
    },
    unmountSuspended: {
      effects: ["trackExitAnimation"],
      on: {
        MOUNT: {
          target: "mounted",
          actions: ["setPrevAnimationName"]
        },
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        }
      }
    },
    unmounted: { on: { MOUNT: {
      target: "mounted",
      actions: ["setPrevAnimationName"]
    } } }
  },
  implementations: {
    actions: {
      setInitial: ({ context }) => {
        if (context.get("initial")) return;
        queueMicrotask(() => {
          context.set("initial", true);
        });
      },
      invokeOnExitComplete: ({ prop, refs }) => {
        prop("onExitComplete")?.();
        const node = refs.get("node");
        if (!node) return;
        const event = new (getWindow(node)).CustomEvent("exitcomplete", { bubbles: false });
        node.dispatchEvent(event);
      },
      setupNode: ({ refs, event }) => {
        if (refs.get("node") === event.node) return;
        refs.set("node", event.node);
        refs.set("styles", getComputedStyle(event.node));
      },
      cancelFrames: ({ refs }) => {
        refs.get("unmountFrame").cancel();
        refs.get("prevAnimationFrame").cancel();
      },
      cleanupNode: ({ refs }) => {
        refs.set("node", null);
        refs.set("styles", null);
      },
      syncPresence: ({ context, refs, send, prop }) => {
        const presentProp = prop("present");
        if (presentProp) return send({
          type: "MOUNT",
          src: "presence.changed"
        });
        const node = refs.get("node");
        if (!presentProp && node?.ownerDocument.visibilityState === "hidden") return send({
          type: "UNMOUNT",
          src: "visibilitychange"
        });
        refs.get("unmountFrame").request(() => {
          if (prop("present")) return;
          const animationName = getAnimationName(refs.get("styles"));
          context.set("unmountAnimationName", animationName);
          if (animationName === "none" || animationName === context.get("prevAnimationName") || refs.get("styles")?.display === "none" || refs.get("styles")?.animationDuration === "0s" || !hasRunningAnimation(refs.get("node"), animationName)) send({
            type: "UNMOUNT",
            src: "presence.changed"
          });
          else send({ type: "UNMOUNT.SUSPEND" });
        });
      },
      setPrevAnimationName: ({ context, refs }) => {
        refs.get("prevAnimationFrame").request(() => {
          context.set("prevAnimationName", getAnimationName(refs.get("styles")));
        });
      },
      clearPrevAnimationName: ({ context }) => {
        context.set("prevAnimationName", null);
      }
    },
    effects: {
      trackEnterAnimation: ({ context, refs, prop }) => {
        if (!prop("onEnterComplete") || !context.get("initial")) return;
        let cancel;
        const track = () => {
          cancel = raf(() => {
            const node = refs.get("node");
            if (!node || !node.isConnected) {
              track();
              return;
            }
            const styles = getComputedStyle(node);
            if (getAnimationName(styles) === "none" || styles.display === "none" || styles.animationDuration === "0s") {
              prop("onEnterComplete")?.();
              return;
            }
            const cleanup = () => {
              node.removeEventListener("animationend", onSettle);
              node.removeEventListener("animationcancel", onSettle);
            };
            const onSettle = (event) => {
              if (getEventTarget(event) !== node || !prop("present") || hasRunningCssAnimation(node)) return;
              cleanup();
              prop("onEnterComplete")?.();
            };
            node.addEventListener("animationend", onSettle);
            node.addEventListener("animationcancel", onSettle);
            return cleanup;
          });
        };
        track();
        return () => cancel?.();
      },
      trackExitAnimation: ({ context, refs, send, prop }) => {
        const node = refs.get("node");
        if (!node) return;
        const onStart = (event) => {
          if (getEventTarget(event) === node) context.set("prevAnimationName", getAnimationName(refs.get("styles")));
        };
        const onEnd = (event) => {
          const animationName = getAnimationName(refs.get("styles"));
          if (getEventTarget(event) === node && animationName === context.get("unmountAnimationName") && !prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationend"
          });
        };
        const onCancel = (event) => {
          if (getEventTarget(event) === node && !prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationcancel"
          });
        };
        const onAnimationCancel = () => {
          if (!prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationcancel"
          });
        };
        const animations = getCssAnimations(node);
        animations.forEach((animation) => animation.addEventListener("cancel", onAnimationCancel));
        node.addEventListener("animationstart", onStart);
        node.addEventListener("animationcancel", onCancel);
        node.addEventListener("animationend", onEnd);
        const cleanupStyles = setStyle(node, { animationFillMode: "forwards" });
        const exitTimeout = Timeout.create();
        const duration = getExitDuration(refs.get("styles"));
        if (duration != null) exitTimeout.start(duration, () => send({
          type: "UNMOUNT",
          src: "timeout"
        }));
        return () => {
          exitTimeout.cancel();
          animations.forEach((animation) => animation.removeEventListener("cancel", onAnimationCancel));
          node.removeEventListener("animationstart", onStart);
          node.removeEventListener("animationcancel", onCancel);
          node.removeEventListener("animationend", onEnd);
          nextTick(() => cleanupStyles());
        };
      }
    }
  }
});
function getAnimationName(styles) {
  return styles?.animationName || "none";
}
function supportsAnimations(node) {
  return typeof node.getAnimations === "function";
}
function isCssAnimation(animation) {
  return "animationName" in animation;
}
function isRunning(animation) {
  return animation.playState === "running";
}
function getCssAnimations(node) {
  if (!supportsAnimations(node)) return [];
  return node.getAnimations().filter(isCssAnimation);
}
function hasRunningCssAnimation(node) {
  return getCssAnimations(node).some(isRunning);
}
function hasRunningAnimation(node, animationName) {
  if (!node || !supportsAnimations(node)) return true;
  const names = animationName.split(",").map((name) => name.trim());
  return node.getAnimations().some((animation) => {
    if (!isRunning(animation)) return false;
    return !isCssAnimation(animation) || names.includes(animation.animationName);
  });
}
var EXIT_BUFFER_MS = 50;
function getExitDuration(styles) {
  if (!styles) return;
  const durations = parseTimes(styles.animationDuration);
  const delays = parseTimes(styles.animationDelay);
  const counts = (styles.animationIterationCount || "1").split(",").map((v) => Number.parseFloat(v) || 1);
  let max = 0;
  for (let i = 0; i < durations.length; i++) {
    const total = (delays[i % delays.length] ?? 0) + durations[i] * counts[i % counts.length];
    max = Math.max(max, total);
  }
  return max + EXIT_BUFFER_MS;
}
function parseTimes(value) {
  if (!value) return [0];
  return value.split(",").map((v) => {
    const n = Number.parseFloat(v);
    if (Number.isNaN(n)) return 0;
    return v.trim().endsWith("ms") ? n : n * 1e3;
  });
}

// ../node_modules/.pnpm/@zag-js+types@2.0.0-next.7/node_modules/@zag-js/types/dist/prop-types.mjs
function createNormalizer(fn) {
  return new Proxy({}, { get(_target, key2) {
    if (key2 === "style") return (props) => {
      return fn({ style: props }).style;
    };
    return fn;
  } });
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/normalize-props.mjs
var propMap = {
  onFocus: "onFocusin",
  onBlur: "onFocusout",
  onChange: "onInput",
  onDoubleClick: "onDblclick",
  htmlFor: "for",
  className: "class",
  defaultValue: "value",
  defaultChecked: "checked"
};
var caseSensitiveSvgAttrs = /* @__PURE__ */ new Set(["viewBox", "preserveAspectRatio"]);
var normalizeProps = createNormalizer((props) => {
  const result = {};
  for (const prop in props) {
    const value = props[prop];
    if (value === void 0) continue;
    const key2 = propMap[prop] ?? prop;
    result[caseSensitiveSvgAttrs.has(key2) ? key2 : key2.toLowerCase()] = value;
  }
  return result;
});

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/array.mjs
function toArray(v) {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/bindable.mjs
function createBindable(onUpdate) {
  function bindable2(props) {
    const initial = props().value ?? props().defaultValue;
    if (props().debug) console.log(`[bindable > ${props().debug}] initial`, initial);
    const eq = props().isEqual ?? Object.is;
    let value = initial;
    const current = () => {
      const controlled = props().value;
      return controlled !== void 0 ? controlled : value;
    };
    return {
      initial,
      ref: { get value() {
        return value;
      } },
      get: current,
      set(nextValue) {
        const params = props();
        const prev = params.value !== void 0 ? params.value : value;
        const next = isFunction(nextValue) ? nextValue(prev) : nextValue;
        if (params.debug) console.log(`[bindable > ${params.debug}] setValue`, {
          next,
          prev
        });
        if (params.value === void 0 && !Object.is(value, next)) {
          value = next;
          onUpdate?.();
        }
        if (!eq(next, prev)) params.onChange?.(next, prev);
      },
      invoke(nextValue, prevValue) {
        props().onChange?.(nextValue, prevValue);
      },
      hash(value2) {
        return props().hash?.(value2) ?? String(value2);
      }
    };
  }
  bindable2.cleanup = (_fn) => {
  };
  bindable2.ref = (defaultValue) => {
    let value = defaultValue;
    return {
      get: () => value,
      set: (next) => {
        value = next;
      }
    };
  };
  return bindable2;
}
var bindable = createBindable();

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/refs.mjs
function createRefs(refs) {
  const ref = { current: refs };
  return {
    get(key2) {
      return ref.current[key2];
    },
    set(key2, value) {
      ref.current[key2] = value;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/merge-machine-props.mjs
var { defineProperty, getOwnPropertyDescriptor, getOwnPropertyDescriptors } = Object;
function mergeMachineProps(prev, next) {
  if (Object.is(prev, next)) return prev;
  if (!isPlainObject(prev) || !isPlainObject(next)) return next === void 0 ? prev : next;
  let result = prev;
  const set = (key2, descriptor) => {
    if (result === prev) result = Object.defineProperties({}, getOwnPropertyDescriptors(prev));
    defineProperty(result, key2, descriptor);
  };
  for (const [key2, descriptor] of Object.entries(getOwnPropertyDescriptors(next))) {
    if (!descriptor.enumerable) continue;
    if (descriptor.get) {
      set(key2, descriptor);
      continue;
    }
    const nextValue = descriptor.value;
    if (nextValue === void 0) continue;
    const prevIsGetter = !!getOwnPropertyDescriptor(prev, key2)?.get;
    const prevValue = prev[key2];
    const value = isPlainObject(prevValue) && isPlainObject(nextValue) ? mergeMachineProps(prevValue, nextValue) : nextValue;
    if (!prevIsGetter && Object.is(prevValue, value)) continue;
    set(key2, {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
  return result;
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/machine.mjs
var defer = (fn) => queueMicrotask(fn);
var getterCache = /* @__PURE__ */ new WeakMap();
function hasGetters(props) {
  if (!props || typeof props !== "object") return false;
  let result = getterCache.get(props);
  if (result === void 0) {
    result = Object.values(Object.getOwnPropertyDescriptors(props)).some((descriptor) => descriptor.get);
    getterCache.set(props, result);
  }
  return result;
}
var VanillaMachine = class {
  start() {
    this.lifecycle.start();
  }
  stop() {
    this.lifecycle.stop();
  }
  updateProps(newProps) {
    this.lifecycle.updateProps(newProps);
  }
  constructor(machine2, userProps = {}) {
    let status = MachineStatus.NotStarted;
    let pendingEvents = [];
    let event = { type: "" };
    let previousEvent = event;
    let transition = null;
    let scheduled = false;
    let effectId = 0;
    const effects = /* @__PURE__ */ new Map();
    const trackers = [];
    let subscriptions = [];
    const replaceTracker = createReplaceTracker();
    let baseProps;
    const propSources = [];
    if (isFunction(userProps)) propSources.push(userProps);
    else baseProps = userProps;
    const debug = (...args) => {
      if (machine2.debug) console.log(...args);
    };
    const getUserProps = () => {
      let props = baseProps;
      for (const source of propSources) {
        const next = runIfFn(source);
        props = props ? mergeMachineProps(props, next) : next;
      }
      return props;
    };
    const getEvent = () => ({
      ...event,
      current: () => event,
      previous: () => previousEvent
    });
    const getState = () => ({
      ...state,
      matches: (...values) => values.some((value) => matchesState(state.get(), value)),
      hasTag: (tag) => hasTag(machine2, state.get(), tag)
    });
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      defer(() => {
        scheduled = false;
        if (status !== MachineStatus.Stopped) publish();
      });
    };
    const bindable2 = createBindable(schedule);
    const { id, ids, getRootNode: getRootNode2 } = runIfFn(userProps);
    const scope = createScope({
      id,
      ids,
      getRootNode: getRootNode2
    });
    let lastProps;
    let lastResolved;
    const prop = (key2) => {
      const props = getUserProps();
      if (props !== lastProps || hasGetters(props)) {
        lastResolved = machine2.props?.({
          props: compact(props),
          scope
        }) ?? props;
        lastProps = props;
      }
      return lastResolved[key2];
    };
    const context = machine2.context?.({
      prop,
      bindable: bindable2,
      scope,
      flush(fn) {
        defer(fn);
      },
      getContext: () => ctx,
      getComputed: () => computed,
      getRefs: () => refs,
      getEvent
    });
    const ctx = {
      get: (key2) => context?.[key2].get(),
      set: (key2, value) => context?.[key2].set(value),
      initial: (key2) => context?.[key2].initial,
      hash: (key2) => context?.[key2].hash(context?.[key2].get())
    };
    const computed = (key2) => {
      ensure(machine2.computed, () => true ? "[zag-js] No computed object found on machine" : "");
      return machine2.computed[key2]({
        context: ctx,
        event: getEvent(),
        prop,
        refs,
        scope,
        computed
      });
    };
    const refs = createRefs(machine2.refs?.({
      prop,
      context: ctx
    }) ?? {});
    const getImpl = (kind, name) => {
      const fn = machine2.implementations?.[kind]?.[name];
      if (!fn) warn(`[zag-js] No implementation found for ${kind.slice(0, -1)} "${JSON.stringify(name)}"`);
      return fn;
    };
    const action = (keys) => {
      const names = isFunction(keys) ? keys(getParams()) : keys;
      if (!names) return;
      const fns = names.map((name) => getImpl("actions", name));
      for (const fn of fns) fn?.(getParams());
    };
    const guard = (str) => {
      if (isFunction(str)) return str(getParams());
      return getImpl("guards", str)?.(getParams());
    };
    const choose = (transitions) => toArray(transitions).find((t) => {
      if (isString(t.guard)) return !!guard(t.guard);
      if (isFunction(t.guard)) return t.guard(getParams());
      return !t.guard;
    });
    const startEffects = (path, keys) => {
      const names = isFunction(keys) ? keys(getParams()) : keys;
      if (!names) return;
      for (const name of names) {
        const fn = getImpl("effects", name);
        if (!fn) continue;
        const result = fn({
          ...getParams(),
          watchEffect
        });
        const record = {
          id: ++effectId,
          path,
          cleanup: void 0
        };
        if (isWatchEffect(result)) {
          record.deps = result.deps;
          record.setup = result.setup;
          const cleanup = result.setup();
          record.cleanup = isFunction(cleanup) ? cleanup : void 0;
          record.values = result.deps.map((d) => d());
        } else if (isFunction(result)) record.cleanup = result;
        effects.set(record.id, record);
      }
    };
    const stopEffects = (path) => {
      for (const [id2, record] of effects) {
        if (record.path !== path) continue;
        record.cleanup?.("exit");
        effects.delete(id2);
      }
    };
    const reconcileEffects = () => {
      for (const record of effects.values()) {
        const deps = record.deps;
        if (!deps) continue;
        const next = deps.map((d) => d());
        if (!next.some((value, index) => !isEqual(record.values[index], value))) continue;
        record.values = next;
        record.cleanup?.("restart");
        const cleanup = record.setup();
        record.cleanup = isFunction(cleanup) ? cleanup : void 0;
      }
    };
    const callTrackers = () => {
      for (const { deps, fn } of trackers) {
        const next = deps.map((dep) => dep());
        if (!isEqual(fn.prev, next)) {
          fn();
          fn.prev = next;
        }
      }
    };
    const publish = () => {
      callTrackers();
      reconcileEffects();
      for (const fn of subscriptions) fn(this.service);
    };
    const send = (nextEvent) => {
      if (status !== MachineStatus.Started) {
        pendingEvents?.push(nextEvent);
        return;
      }
      const key2 = nextEvent?.replaces;
      const token = key2 ? replaceTracker.claim(key2) : void 0;
      defer(() => {
        if (!nextEvent) return;
        if (key2 && token && replaceTracker.isReplaced(key2, token)) return;
        previousEvent = event;
        event = nextEvent;
        if (true) debug("send", nextEvent);
        const currentState = state.get();
        const { transitions, source } = findTransition(machine2, currentState, nextEvent.type);
        const next = choose(transitions);
        if (!next) return;
        transition = next;
        const target = resolveStateValue(machine2, next.target ?? currentState, source);
        if (true) debug("transition", next);
        if (target !== currentState) state.set(target);
        else if (next.reenter) state.invoke(currentState, currentState);
        else action(next.actions);
      });
    };
    const getParams = () => ({
      state: getState(),
      context: ctx,
      event: getEvent(),
      prop,
      send,
      action,
      guard,
      track: (deps, fn) => {
        fn.prev = deps.map((dep) => dep());
        trackers.push({
          deps,
          fn
        });
      },
      refs,
      computed,
      flush: identity,
      scope,
      choose
    });
    const state = bindable2(() => ({
      defaultValue: resolveStateValue(machine2, machine2.initialState({ prop })),
      onChange: (nextState, prevState) => {
        const { exiting, entering } = getExitEnterStates(machine2, prevState, nextState, transition?.reenter);
        exiting.forEach((item) => stopEffects(item.path));
        exiting.forEach((item) => action(item.state?.exit));
        action(transition?.actions);
        entering.forEach((item) => startEffects(item.path, item.state?.effects));
        if (prevState === INIT_STATE) {
          action(machine2.entry);
          startEffects(INIT_STATE, machine2.effects);
        }
        entering.forEach((item) => action(item.state?.entry));
      }
    }));
    this.scope = scope;
    this.prop = prop;
    this.context = ctx;
    this.computed = computed;
    this.refs = refs;
    this.state = state;
    this.send = send;
    this.getParams = getParams;
    let unregister;
    const start = () => {
      status = MachineStatus.Started;
      if (true) debug("initializing...");
      state.invoke(state.initial, INIT_STATE);
      machine2.watch?.(getParams());
      const events = pendingEvents;
      pendingEvents = null;
      events?.forEach((event2) => send(event2));
      unregister = registerMachine({
        machine: machine2,
        getService: () => this.service,
        subscribe: (fn) => this.subscribe(() => fn())
      });
    };
    const stop = () => {
      unregister?.();
      unregister = void 0;
      effects.forEach((record) => record.cleanup?.("exit"));
      effects.clear();
      transition = null;
      action(machine2.exit);
      subscriptions = [];
      status = MachineStatus.Stopped;
      if (true) debug("unmounting...");
    };
    this.subscribe = (fn) => {
      subscriptions.push(fn);
      return () => {
        const index = subscriptions.indexOf(fn);
        if (index > -1) subscriptions.splice(index, 1);
      };
    };
    const updateProps = (newProps) => {
      if (isFunction(newProps)) propSources.push(newProps);
      else if (propSources.length === 0) baseProps = mergeMachineProps(baseProps, newProps);
      else {
        const lastIndex = propSources.length - 1;
        const previous = propSources[lastIndex];
        if (isFunction(previous)) {
          const patch = mergeMachineProps({}, newProps);
          if (patch && Object.keys(patch).length > 0) propSources.push(patch);
        } else propSources[lastIndex] = mergeMachineProps(previous, newProps);
      }
      publish();
    };
    this.lifecycle = {
      start,
      stop,
      updateProps
    };
    Object.defineProperty(this, "service", { get: () => ({
      state: getState(),
      send,
      context: ctx,
      prop,
      scope,
      refs,
      computed,
      event: getEvent(),
      getStatus: () => status
    }) });
  }
};

// lib/presence.ts
var handles = /* @__PURE__ */ new WeakMap();
function usesPresence(el) {
  const animation = el.dataset.animation ?? "instant";
  return animation !== "instant";
}
function syncPresence(node, present) {
  let handle = handles.get(node);
  if (!handle) {
    const service = new VanillaMachine(machine, {
      present
    });
    service.start();
    const api = connect(service.service, normalizeProps);
    api.setNode(node);
    const unsubscribe = service.subscribe(() => {
      const next = handles.get(node);
      if (!next) return;
      next.api = connect(service.service, normalizeProps);
      applyPresence(node, next.api, next.present);
    });
    handle = { machine: service, api, unsubscribe, present };
    handles.set(node, handle);
  } else if (handle.present !== present) {
    handle.present = present;
    handle.machine.updateProps({ present });
    handle.api = connect(handle.machine.service, normalizeProps);
  }
  applyPresence(node, handle.api, present);
  return handle.api;
}
function destroyPresence(node) {
  const handle = handles.get(node);
  if (!handle) return;
  handle.unsubscribe();
  handle.machine.stop();
  handles.delete(node);
}
function applyPresence(node, api, present) {
  node.hidden = !api.present;
  if (api.skip) {
    node.removeAttribute("data-state");
    return;
  }
  node.dataset.state = present ? "open" : "closed";
}

// hooks/lazy-hook.ts
function createLazyHook(importFn, exportName) {
  return {
    async mounted() {
      const el = this.el;
      const state = this;
      const run = async () => {
        try {
          const mod = await importFn();
          const real = mod[exportName];
          if (!real) {
            console.error(`Lazy hook: export "${exportName}" not found`);
            el.setAttribute("data-error", "");
            return;
          }
          state._realHook = real;
          if (state._destroyedBeforeMount) {
            real.destroyed?.call(this);
            return;
          }
          if (real.mounted) {
            await real.mounted.call(this);
          }
          if (state._destroyedBeforeMount) {
            real.destroyed?.call(this);
            return;
          }
          if (state._pendingBeforeUpdate) {
            const toEl = state._pendingBeforeUpdate === true ? el : state._pendingBeforeUpdate;
            state._pendingBeforeUpdate = void 0;
            real.beforeUpdate?.call(this, toEl);
          }
          if (state._pendingUpdated) {
            state._pendingUpdated = false;
            real.updated?.call(this);
          }
        } catch (error) {
          console.error(`Lazy hook: failed to load "${exportName}"`, error);
          el.setAttribute("data-error", "");
        } finally {
          el.removeAttribute("data-loading");
        }
      };
      state._mountPromise = run();
      await state._mountPromise;
    },
    updated() {
      const state = this;
      if (state._realHook?.updated) {
        state._realHook.updated.call(this);
      } else if (state._mountPromise) {
        state._pendingUpdated = true;
      }
    },
    destroyed() {
      const state = this;
      if (state._realHook?.destroyed) {
        state._realHook.destroyed.call(this);
      } else if (state._mountPromise) {
        state._destroyedBeforeMount = true;
      }
    },
    disconnected() {
      this._realHook?.disconnected?.call(this);
    },
    reconnected() {
      this._realHook?.reconnected?.call(this);
    },
    beforeUpdate(toEl) {
      const state = this;
      if (state._realHook?.beforeUpdate) {
        state._realHook.beforeUpdate.call(this, toEl);
      } else if (state._mountPromise) {
        state._pendingBeforeUpdate = toEl;
      }
    }
  };
}

// hooks/corex.ts
var Hooks = {
  Accordion: createLazyHook(() => import("corex/accordion"), "Accordion"),
  AngleSlider: createLazyHook(() => import("corex/angle-slider"), "AngleSlider"),
  Avatar: createLazyHook(() => import("corex/avatar"), "Avatar"),
  Carousel: createLazyHook(() => import("corex/carousel"), "Carousel"),
  Checkbox: createLazyHook(() => import("corex/checkbox"), "Checkbox"),
  Clipboard: createLazyHook(() => import("corex/clipboard"), "Clipboard"),
  Collapsible: createLazyHook(() => import("corex/collapsible"), "Collapsible"),
  Combobox: createLazyHook(() => import("corex/combobox"), "Combobox"),
  ColorPicker: createLazyHook(() => import("corex/color-picker"), "ColorPicker"),
  DatePicker: createLazyHook(() => import("corex/date-picker"), "DatePicker"),
  Dialog: createLazyHook(() => import("corex/dialog"), "Dialog"),
  Editable: createLazyHook(() => import("corex/editable"), "Editable"),
  FileUpload: createLazyHook(() => import("corex/file-upload"), "FileUpload"),
  FloatingPanel: createLazyHook(() => import("corex/floating-panel"), "FloatingPanel"),
  Listbox: createLazyHook(() => import("corex/listbox"), "Listbox"),
  Marquee: createLazyHook(() => import("corex/marquee"), "Marquee"),
  Menu: createLazyHook(() => import("corex/menu"), "Menu"),
  NumberInput: createLazyHook(() => import("corex/number-input"), "NumberInput"),
  Pagination: createLazyHook(() => import("corex/pagination"), "Pagination"),
  PasswordInput: createLazyHook(() => import("corex/password-input"), "PasswordInput"),
  PinInput: createLazyHook(() => import("corex/pin-input"), "PinInput"),
  RadioGroup: createLazyHook(() => import("corex/radio-group"), "RadioGroup"),
  Select: createLazyHook(() => import("corex/select"), "Select"),
  SignaturePad: createLazyHook(() => import("corex/signature-pad"), "SignaturePad"),
  Slider: createLazyHook(() => import("corex/slider"), "Slider"),
  Switch: createLazyHook(() => import("corex/switch"), "Switch"),
  TagsInput: createLazyHook(() => import("corex/tags-input"), "TagsInput"),
  Tabs: createLazyHook(() => import("corex/tabs"), "Tabs"),
  Timer: createLazyHook(() => import("corex/timer"), "Timer"),
  Toast: createLazyHook(() => import("corex/toast"), "Toast"),
  Tooltip: createLazyHook(() => import("corex/tooltip"), "Tooltip"),
  Toggle: createLazyHook(() => import("corex/toggle"), "Toggle"),
  ToggleGroup: createLazyHook(() => import("corex/toggle-group"), "ToggleGroup"),
  TreeView: createLazyHook(() => import("corex/tree-view"), "TreeView")
};
var corex_default = Hooks;
//# sourceMappingURL=corex.cjs.js.map
