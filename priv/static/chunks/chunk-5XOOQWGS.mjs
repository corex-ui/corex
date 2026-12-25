// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/guard.mjs
var isDev = () => true;
var isArray = (v) => Array.isArray(v);
var isBoolean = (v) => v === true || v === false;
var isObjectLike = (v) => v != null && typeof v === "object";
var isObject = (v) => isObjectLike(v) && !isArray(v);
var isNumber = (v) => typeof v === "number" && !Number.isNaN(v);
var isString = (v) => typeof v === "string";
var isFunction = (v) => typeof v === "function";
var isNull = (v) => v == null;
var isPromiseLike = (v) => v != null && isFunction(v.then);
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
function ensureProps(props, keys, scope) {
  let missingKeys = [];
  for (const key2 of keys) if (props[key2] == null) missingKeys.push(key2);
  if (missingKeys.length > 0) throw new Error(`[zag-js${scope ? ` > ${scope}` : ""}] missing required props: ${missingKeys.join(", ")}`);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/functions.mjs
var runIfFn = (v, ...a) => {
  return (typeof v === "function" ? v(...a) : v) ?? void 0;
};
var cast = (v) => v;
var identity = (v) => v();
var noop = () => {
};
var callAll = (...fns) => (...a) => {
  fns.forEach(function(fn) {
    fn?.(...a);
  });
};
var uuid = /* @__PURE__ */ (() => {
  let id = 0;
  return () => {
    id++;
    return id.toString(36);
  };
})();
function match(key2, record, ...args) {
  if (key2 in record) {
    const fn = record[key2];
    return isFunction(fn) ? fn(...args) : fn;
  }
  const error = /* @__PURE__ */ new Error(`No matching key: ${JSON.stringify(key2)} in ${JSON.stringify(Object.keys(record))}`);
  Error.captureStackTrace?.(error, match);
  throw error;
}
var tryCatch = (fn, fallback) => {
  try {
    return fn();
  } catch (error) {
    if (error instanceof Error) Error.captureStackTrace?.(error, tryCatch);
    return fallback?.();
  }
};

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/merge-props.mjs
var clsx = (...args) => args.map((str) => str?.trim?.()).filter(Boolean).join(" ");
var ownedBy = (...args) => Array.from(new Set(clsx(...args).split(/\s+/).filter(Boolean))).join(" ");
var CSS_REGEX = /((?:--)?(?:\w+-?)+)\s*:\s*([\s\S]*)/;
var serialize = (style) => {
  const res = {};
  const add = (declaration) => {
    const match2 = CSS_REGEX.exec(declaration);
    if (match2) res[match2[1]] = match2[2];
  };
  let start = 0;
  let depth = 0;
  let quote = "";
  let comment = false;
  for (let i = 0; i < style.length; i++) {
    const char = style[i];
    if (comment) {
      if (char === "*" && style[i + 1] === "/") {
        comment = false;
        i++;
      }
    } else if (quote) {
      if (char === "\\") i++;
      if (char === quote) quote = "";
    } else if (char === "\\") i++;
    else if (char === "/" && style[i + 1] === "*") {
      comment = true;
      i++;
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "(") depth++;
    else if (char === ")" && depth) depth--;
    else if (char === ";" && !depth) {
      add(style.slice(start, i));
      start = i + 1;
    }
  }
  add(style.slice(start));
  return res;
};
var css = (a, b) => {
  if (isString(a)) {
    if (isString(b)) return `${a};${b}`;
    a = serialize(a);
  } else if (isString(b)) b = serialize(b);
  return Object.assign({}, a ?? {}, b ?? {});
};
function mergeProps(...args) {
  let result = {};
  for (let props of args) {
    if (!props) continue;
    for (let key2 in result) {
      if (key2.startsWith("on") && typeof result[key2] === "function" && typeof props[key2] === "function") {
        result[key2] = callAll(props[key2], result[key2]);
        continue;
      }
      if (key2 === "className" || key2 === "class") {
        result[key2] = clsx(result[key2], props[key2]);
        continue;
      }
      if (key2 === "style") {
        result[key2] = css(result[key2], props[key2]);
        continue;
      }
      if (key2 === "data-ownedby") {
        result[key2] = ownedBy(result[key2], props[key2]);
        continue;
      }
      result[key2] = props[key2] !== void 0 ? props[key2] : result[key2];
    }
    for (let key2 in props) if (result[key2] === void 0) result[key2] = props[key2];
    const symbols = Object.getOwnPropertySymbols(props);
    for (let symbol of symbols) result[symbol] = props[symbol];
  }
  return result;
}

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
function pick(obj, keys) {
  const filtered = {};
  for (const key2 of keys) {
    const value = obj[key2];
    if (value !== void 0) filtered[key2] = value;
  }
  return filtered;
}
function mergeWithDefault(defaults, overrides) {
  if (!overrides) return defaults;
  const result = { ...defaults };
  const source = overrides;
  for (const key2 in source) {
    const value = source[key2];
    if (value !== void 0) result[key2] = value;
  }
  return result;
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

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/memo.mjs
var createCache = () => ({
  ready: false,
  deps: [],
  result: void 0
});
function memo(getDeps, fn, opts) {
  const shared = createCache();
  const caches = /* @__PURE__ */ new WeakMap();
  const getCache = (depArgs) => {
    const key2 = depArgs?.refs;
    if (!key2 || typeof key2 !== "object") return shared;
    let cache = caches.get(key2);
    if (!cache) {
      cache = createCache();
      caches.set(key2, cache);
    }
    return cache;
  };
  return (depArgs) => {
    const cache = getCache(depArgs);
    const newDeps = getDeps(depArgs);
    if (!(!cache.ready || newDeps.length !== cache.deps.length || newDeps.some((dep, index) => !isEqual(cache.deps[index], dep)))) return cache.result;
    cache.ready = true;
    cache.deps = newDeps;
    cache.result = fn(newDeps, depArgs);
    opts?.onChange?.(cache.result);
    return cache.result;
  };
}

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
function buildStateIndex(machine) {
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
  for (const [topKey, topState] of Object.entries(machine.states)) {
    if (!topState) continue;
    visit(topKey, topState);
  }
  return {
    index,
    idIndex
  };
}
function ensureStateIndex(machine) {
  const cached = stateIndexCache.get(machine);
  if (cached) return cached;
  const { index, idIndex } = buildStateIndex(machine);
  stateIndexCache.set(machine, index);
  stateIdIndexCache.set(machine, idIndex);
  return index;
}
function getStatePathById(machine, stateId) {
  ensureStateIndex(machine);
  return stateIdIndexCache.get(machine)?.get(stateId);
}
function toSegments(value) {
  if (!value) return [];
  return String(value).split(STATE_DELIMITER).filter(Boolean);
}
function buildStateChain(machine, state) {
  const stateIndex = ensureStateIndex(machine);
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
function getStateChain(machine, state) {
  if (!state) return EMPTY_CHAIN;
  let byState = chainCache.get(machine);
  if (!byState) chainCache.set(machine, byState = /* @__PURE__ */ new Map());
  let chain = byState.get(state);
  if (!chain) {
    chain = buildStateChain(machine, state);
    byState.set(state, chain);
  }
  return chain;
}
function resolveAbsoluteStateValue(machine, value) {
  const stateIndex = ensureStateIndex(machine);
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
function hasStatePath(machine, value) {
  return ensureStateIndex(machine).has(value);
}
function resolveStateValue(machine, value, source) {
  const stateValue = String(value);
  if (isExplicitAbsoluteStatePath(stateValue)) {
    const stateId = stripAbsolutePrefix(stateValue);
    const statePath = getStatePathById(machine, stateId);
    ensure(statePath, () => `[zag-js] Unknown state id: "${stateId}"`);
    return resolveAbsoluteStateValue(machine, statePath);
  }
  if (isChildTarget(stateValue) && source) return resolveAbsoluteStateValue(machine, appendStatePath(source, stateValue.slice(1)));
  if (!isAbsoluteStatePath(stateValue) && source) {
    const sourceSegments = toSegments(source);
    for (let index = sourceSegments.length - 1; index >= 1; index--) {
      const candidate = appendStatePath(sourceSegments.slice(0, index).join(STATE_DELIMITER), stateValue);
      if (hasStatePath(machine, candidate)) return resolveAbsoluteStateValue(machine, candidate);
    }
    if (hasStatePath(machine, stateValue)) return resolveAbsoluteStateValue(machine, stateValue);
  }
  return resolveAbsoluteStateValue(machine, stateValue);
}
function findTransition(machine, state, eventType) {
  const chain = getStateChain(machine, state);
  for (let index = chain.length - 1; index >= 0; index--) {
    const transition = chain[index]?.state.on?.[eventType];
    if (transition) return {
      transitions: transition,
      source: chain[index]?.path
    };
  }
  return {
    transitions: machine.on?.[eventType],
    source: void 0
  };
}
function getExitEnterStates(machine, prevState, nextState, reenter) {
  const prevChain = prevState ? getStateChain(machine, prevState) : [];
  const nextChain = getStateChain(machine, nextState);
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
function tagsFor(machine, state) {
  let byState = tagCache.get(machine);
  if (!byState) tagCache.set(machine, byState = /* @__PURE__ */ new Map());
  let tags = byState.get(state);
  if (!tags) {
    const set = /* @__PURE__ */ new Set();
    for (const item of getStateChain(machine, state)) {
      const list = item.state.tags;
      if (list) for (const tag of list) set.add(tag);
    }
    tags = set;
    byState.set(state, tags);
  }
  return tags;
}
function hasTag(machine, state, tag) {
  return tagsFor(machine, state).has(tag);
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/core/dist/create-machine.mjs
function createGuards() {
  return {
    and: (...guards) => {
      return function andGuard(params) {
        return guards.every((str) => params.guard(str));
      };
    },
    or: (...guards) => {
      return function orGuard(params) {
        return guards.some((str) => params.guard(str));
      };
    },
    not: (guard) => {
      return function notGuard(params) {
        return !params.guard(guard);
      };
    }
  };
}
function createMachine(config) {
  ensureStateIndex(config);
  return config;
}
function setup() {
  return {
    ...createGuards(),
    createMachine: (config) => {
      return createMachine(config);
    },
    choose: (transitions) => {
      return function chooseFn({ choose }) {
        return choose(transitions)?.actions;
      };
    }
  };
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
var TEXT_NODE = 3;
var isElement = (el) => isObject(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isHTMLElement = (el) => isObject(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isDocument = (el) => isObject(el) && el.nodeType === DOCUMENT_NODE;
var isWindow = (el) => isObject(el) && el === el.window;
var getNodeName = (node) => {
  if (isHTMLElement(node)) return node.localName || "";
  return "#document";
};
var ROOT_NODE_NAMES = /* @__PURE__ */ new Set([
  "html",
  "body",
  "#document"
]);
function isRootElement(node) {
  return ROOT_NODE_NAMES.has(getNodeName(node));
}
var isNode = (el) => isObject(el) && el.nodeType !== void 0;
var isShadowRoot = (el) => isNode(el) && el.nodeType === DOCUMENT_FRAGMENT_NODE && "host" in el;
var isInputElement = (el) => isHTMLElement(el) && el.localName === "input";
var isFileInputElement = (el) => isInputElement(el) && el.type === "file";
var isAnchorElement = (el) => !!el?.matches("a[href]");
var isElementVisible = (el) => {
  if (!isHTMLElement(el)) return false;
  return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
};
var TEXTAREA_SELECT_REGEX = /^(textarea|select)$/;
function isEditableElement(el) {
  if (el == null || !isHTMLElement(el)) return false;
  try {
    return isInputElement(el) && el.selectionStart != null || TEXTAREA_SELECT_REGEX.test(el.localName) || el.isContentEditable || el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "";
  } catch {
    return false;
  }
}
function getParentElement(node) {
  const parentNode = node.parentNode;
  if (isShadowRoot(parentNode)) return parentNode.host;
  return parentNode;
}
function contains(parent, child) {
  if (!parent || !child) return false;
  if (!isHTMLElement(parent) || !isNode(child)) return false;
  if (isHTMLElement(child) && parent === child) return true;
  if (parent.contains(child)) return true;
  const rootNode = child.getRootNode?.();
  if (rootNode && isShadowRoot(rootNode)) {
    let next2 = child;
    while (next2) {
      if (parent === next2) return true;
      next2 = next2.parentNode || next2.host;
    }
  }
  const frameEl = child.ownerDocument?.defaultView?.frameElement;
  if (frameEl && child.ownerDocument !== parent.ownerDocument) return contains(parent, frameEl);
  return false;
}
function getDocument(el) {
  if (isDocument(el)) return el;
  if (isWindow(el)) return el.document;
  return el?.ownerDocument ?? document;
}
function getDocumentElement(el) {
  return getDocument(el).documentElement;
}
function getWindow(el) {
  if (isShadowRoot(el)) return getWindow(el.host);
  if (isDocument(el)) return el.defaultView ?? window;
  if (isHTMLElement(el)) return el.ownerDocument?.defaultView ?? window;
  return window;
}
function getParentNode(node) {
  if (getNodeName(node) === "html") return node;
  const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
  return isShadowRoot(result) ? result.host : result;
}
var WHITESPACE_RE = /\s+/g;
var isHiddenText = (el) => el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true";
function getVisibleText(node) {
  let text = "";
  for (let child = node.firstChild; child; child = child.nextSibling) if (child.nodeType === TEXT_NODE) text += child.nodeValue;
  else if (isElement(child) && !isHiddenText(child)) text += getVisibleText(child);
  return text;
}
function getElementText(el) {
  const valueText = el.dataset?.valuetext;
  if (valueText) return valueText;
  if (isHiddenText(el)) return "";
  return getVisibleText(el).replace(WHITESPACE_RE, " ").trim() || el.getAttribute("aria-label") || "";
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
function queueBeforeEvent(el, type, cb) {
  const cancelTimer = raf(() => {
    el.removeEventListener(type, exec, true);
    cb();
  });
  const exec = () => {
    cancelTimer();
    cb();
  };
  el.addEventListener(type, exec, {
    once: true,
    capture: true
  });
  return cancelTimer;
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
function isFocusOutside(activeEl, containers) {
  if (!activeEl || activeEl === getDocument(activeEl).body) return false;
  return !containers.some((container) => contains(container, activeEl));
}
function isActiveElement(element) {
  if (!element) return false;
  return getActiveElement(element.getRootNode()) === element;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/query.mjs
function queryAll(root, selector) {
  return Array.from(root?.querySelectorAll(selector) ?? []);
}
function query(root, selector) {
  return root?.querySelector(selector) ?? null;
}
var SELECTOR_STRING_RE = /[\x00-\x1f\x7f"\\]/g;
function escapeSelectorValue(value) {
  return String(value).replace(SELECTOR_STRING_RE, (char) => char === '"' || char === "\\" ? `\\${char}` : `\\${char.charCodeAt(0).toString(16)} `);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/global-store.mjs
function globalStore(key2, init) {
  const store = globalThis;
  const symbol = Symbol.for(`zag-js.dom-query.${key2}`);
  return store[symbol] ?? (store[symbol] = init());
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/observe/mutation-observer.mjs
var targets = /* @__PURE__ */ new WeakMap();
function normalizeOptions(options) {
  const config = {
    childList: !!options.childList,
    subtree: !!options.subtree,
    attributes: options.attributes ?? (options.attributeOldValue !== void 0 || options.attributeFilter !== void 0),
    characterData: options.characterData ?? options.characterDataOldValue !== void 0,
    attributeOldValue: !!options.attributeOldValue,
    characterDataOldValue: !!options.characterDataOldValue
  };
  if (options.attributeFilter !== void 0) config.attributeFilter = [...new Set(options.attributeFilter)].sort();
  return config;
}
function createSharedMutationObserver(options) {
  const config = normalizeOptions(options);
  const key2 = JSON.stringify(config);
  return { observe(target, listener) {
    const win = getWindow(target);
    if (typeof win.MutationObserver !== "function") return noop;
    const configurations = targets.get(target) ?? /* @__PURE__ */ new Map();
    let entry = configurations.get(key2);
    if (!entry) {
      const listeners = /* @__PURE__ */ new Set();
      const observer = new win.MutationObserver((records) => {
        for (const callback2 of [...listeners]) {
          if (!listeners.has(callback2)) continue;
          try {
            callback2(records);
          } catch (error) {
            win.queueMicrotask(() => {
              throw error;
            });
          }
        }
      });
      observer.observe(target, config);
      entry = {
        observer,
        listeners
      };
      configurations.set(key2, entry);
      targets.set(target, configurations);
    }
    const callback = (records) => listener(records);
    entry.listeners.add(callback);
    return () => {
      if (!entry.listeners.delete(callback) || entry.listeners.size > 0) return;
      entry.observer.disconnect();
      configurations.delete(key2);
      if (configurations.size === 0) targets.delete(target);
    };
  } };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/when-node.mjs
var childListObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true
});
function whenNode(nodeOrFn, fn, options = {}) {
  const { defer: defer2, onMissing, getRootNode: getRootNode2 } = options;
  const getNode = () => typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
  const cleanups = [];
  const setup2 = (node) => {
    if (!node) return onMissing?.();
    cleanups.push(fn(node));
  };
  if (!defer2) setup2(getNode());
  else {
    let cancelled = false;
    cleanups.push(() => {
      cancelled = true;
    });
    queueMicrotask(() => {
      if (cancelled) return;
      const committed = getNode();
      if (committed) {
        setup2(committed);
        return;
      }
      let settled = false;
      const settle = (node) => {
        if (cancelled || settled) return;
        settled = true;
        stopObserving();
        cancelFrame();
        setup2(node);
      };
      const rootNode = getRootNode2?.();
      const stopObserving = rootNode ? childListObserver.observe(rootNode, () => {
        const node = getNode();
        if (node) settle(node);
      }) : noop;
      const cancelFrame = raf(() => settle(getNode()));
      cleanups.push(stopObserving, cancelFrame);
    });
  }
  return (...args) => {
    cleanups.forEach((fn2) => fn2?.(...args));
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/event.mjs
function getComposedPath(event) {
  return event.composedPath?.() ?? event.nativeEvent?.composedPath?.();
}
function getEventTarget(event) {
  return getComposedPath(event)?.[0] ?? event.target;
}
function getNativeEvent(event) {
  return event.nativeEvent ?? event;
}
function getInputType(event) {
  return getNativeEvent(event).inputType;
}
var addDomEvent = (target, eventName, handler, options) => {
  const node = typeof target === "function" ? target() : target;
  node?.addEventListener(eventName, handler, options);
  return () => {
    node?.removeEventListener(eventName, handler, options);
  };
};
var registry = /* @__PURE__ */ new WeakMap();
var nativeListeners = /* @__PURE__ */ new WeakMap();
var getKey = (type, { capture = false, passive = false }) => `${type}:${capture ? 1 : 0}:${passive ? 1 : 0}`;
function addGlobalEvent(target, type, handler, options = {}) {
  let byKey = registry.get(target);
  if (!byKey) {
    byKey = /* @__PURE__ */ new Map();
    registry.set(target, byKey);
  }
  const key2 = getKey(type, options);
  let handlers = byKey.get(key2);
  if (!handlers) {
    const set = /* @__PURE__ */ new Set();
    handlers = set;
    byKey.set(key2, set);
    const dispatch = (event) => {
      for (const fn of Array.from(set)) if (set.has(fn)) fn(event);
    };
    target.addEventListener(type, dispatch, {
      capture: !!options.capture,
      passive: !!options.passive
    });
    nativeListeners.set(set, dispatch);
  }
  handlers.add(handler);
  return () => {
    const set = byKey.get(key2);
    if (!set || !set.delete(handler) || set.size > 0) return;
    target.removeEventListener(type, nativeListeners.get(set), { capture: !!options.capture });
    nativeListeners.delete(set);
    byKey.delete(key2);
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/platform.mjs
var isDom = () => typeof document !== "undefined";
function getPlatform() {
  return navigator.userAgentData?.platform ?? navigator.platform;
}
function getUserAgent() {
  const ua2 = navigator.userAgentData;
  if (ua2 && Array.isArray(ua2.brands)) return ua2.brands.map(({ brand, version }) => `${brand}/${version}`).join(" ");
  return navigator.userAgent;
}
var pt = (v) => isDom() && v.test(getPlatform());
var ua = (v) => isDom() && v.test(getUserAgent());
var vn = (v) => isDom() && v.test(navigator.vendor);
var IPHONE_REGEX = /^iPhone/i;
var IPAD_REGEX = /^iPad/i;
var MAC_REGEX = /^Mac/i;
var APPLE_VENDOR_REGEX = /apple/i;
var FIREFOX_REGEX = /Firefox/i;
var CHROME_REGEX = /Chrome/i;
var WEBKIT_REGEX = /AppleWebKit/i;
var ANDROID_REGEX = /Android/i;
var isTouchDevice = () => isDom() && !!navigator.maxTouchPoints;
var isIPhone = () => pt(IPHONE_REGEX);
var isIPad = () => pt(IPAD_REGEX) || isMac() && navigator.maxTouchPoints > 1;
var isIos = () => isIPhone() || isIPad();
var isApple = () => isMac() || isIos();
var isMac = () => pt(MAC_REGEX);
var isSafari = () => isApple() && vn(APPLE_VENDOR_REGEX);
var isFirefox = () => ua(FIREFOX_REGEX);
var isChrome = () => ua(CHROME_REGEX);
var isWebKit = () => ua(WEBKIT_REGEX) && !isChrome();
var isAndroid = () => pt(ANDROID_REGEX) || isDom() && ANDROID_REGEX.test(navigator.userAgent);

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/keyboard.mjs
function isComposingEvent(event) {
  return getNativeEvent(event).isComposing || event.keyCode === 229;
}
function isCtrlOrMetaKey(e) {
  if (isMac()) return e.metaKey;
  return e.ctrlKey;
}
function isPrintableKey(e) {
  return e.key.length === 1 && !e.ctrlKey && !e.metaKey;
}
var isModifierKey = (e) => e.ctrlKey || e.altKey || e.metaKey;
var keyMap = {
  Up: "ArrowUp",
  Down: "ArrowDown",
  Esc: "Escape",
  " ": "Space",
  ",": "Comma",
  Left: "ArrowLeft",
  Right: "ArrowRight"
};
var rtlKeyMap = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft"
};
function getEventKey(event, options = {}) {
  const { dir = "ltr", orientation = "horizontal" } = options;
  let key2 = event.key;
  key2 = keyMap[key2] ?? key2;
  if (dir === "rtl" && orientation === "horizontal" && key2 in rtlKeyMap) key2 = rtlKeyMap[key2];
  return key2;
}
function getEventMove(event, options = {}) {
  if (event.isComposing) return null;
  const key2 = getEventKey(event, options);
  if (key2 === "Home") return { bound: "min" };
  if (key2 === "End") return { bound: "max" };
  if (key2 === "PageUp" || key2 === "PageDown") return {
    direction: key2 === "PageUp" ? 1 : -1,
    size: "large"
  };
  const { arrows = "all" } = options;
  const direction = (arrows === "horizontal" ? 0 : key2 === "ArrowUp" ? 1 : key2 === "ArrowDown" ? -1 : 0) || (arrows === "vertical" ? 0 : key2 === "ArrowRight" ? 1 : key2 === "ArrowLeft" ? -1 : 0);
  if (!direction) return null;
  return {
    direction,
    size: event.shiftKey ? "large" : event.altKey ? "small" : "step"
  };
}
var pageKeys = /* @__PURE__ */ new Set(["PageUp", "PageDown"]);
var arrowKeys = /* @__PURE__ */ new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight"
]);
function getEventStep(event) {
  return pageKeys.has(event.key) || event.shiftKey && arrowKeys.has(event.key) ? 10 : 1;
}
function getModifierKeys(event) {
  return {
    metaKey: !!event?.metaKey,
    ctrlKey: !!event?.ctrlKey,
    shiftKey: !!event?.shiftKey,
    altKey: !!event?.altKey
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/number.mjs
var { floor, round, min, max } = Math;
var isNaN = (v) => Number.isNaN(v);
var nan = (v) => isNaN(v) ? 0 : v;
var mod = (v, m) => (v % m + m) % m;
var wrap = (v, vmax) => (v % vmax + vmax) % vmax;
var isValueWithinRange = (v, vmin, vmax) => {
  const value = nan(v);
  return (vmin == null || value >= vmin) && (vmax == null || value <= vmax);
};
var clampValue = (v, vmin, vmax) => min(max(nan(v), vmin), vmax);
var clampPercent = (v) => clampValue(v, 0, 1);
var LOG_SCALE = {
  to: Math.log,
  from: Math.exp
};
var scaleFns = (scale) => scale === "log" ? LOG_SCALE : scale;
var getValuePercent = (v, vmin, vmax, scale = "linear") => {
  if (vmax === vmin) return 0;
  if (scale === "linear") return (nan(v) - vmin) / (vmax - vmin);
  const { to } = scaleFns(scale);
  const low = to(vmin);
  return (to(clampValue(nan(v), vmin, vmax)) - low) / (to(vmax) - low);
};
var getPercentValue = (p, vmin, vmax, step, scale = "linear") => {
  let v = p * (vmax - vmin) + vmin;
  if (scale !== "linear") {
    const { to, from } = scaleFns(scale);
    v = from(to(vmin) + p * (to(vmax) - to(vmin)));
  }
  return clampValue(snapToGrid(v, vmin, step, round), vmin, vmax);
};
var decimalsOf = (v) => {
  if (!Number.isFinite(v) || Number.isInteger(v)) return 0;
  const [mantissa, exponent = "0"] = String(v).toLowerCase().split("e");
  return max(0, (mantissa.split(".")[1]?.length ?? 0) - Number(exponent));
};
var toFixedNumber = (v, d = 0, b = 10) => {
  const p = Math.pow(b, d);
  return round(v * p) / p;
};
var roundTo = (v, decimals) => {
  const p = 10 ** decimals;
  return round(v * p) / p;
};
var trimFloat = (n) => Number(n.toPrecision(15));
var snapToGrid = (v, base, step, fn) => {
  const decimals = max(decimalsOf(step), decimalsOf(trimFloat(base)));
  const scale = 10 ** decimals;
  const count = trimFloat((trimFloat(v * scale) - round(base * scale)) / round(step * scale));
  return roundTo(base + fn(count) * step, decimals);
};
var roundToStepPrecision = (v, step) => {
  const decimals = decimalsOf(step);
  return decimals === 0 ? v : roundTo(v, decimals + 1);
};
var roundToDpr = (v, dpr) => typeof dpr === "number" ? floor(v * dpr + 0.5) / dpr : round(v);
var snapValueToStep = (v, vmin, vmax, step) => {
  const lo = vmin != null ? Number(vmin) : 0;
  const hi = Number(vmax);
  if (!(step > 0)) return clampValue(v, isNaN(lo) ? -Infinity : lo, isNaN(hi) ? Infinity : hi);
  const snapped = snapToGrid(v, lo, step, round);
  if (!isNaN(lo) && snapped < lo) return lo;
  if (!isNaN(hi) && snapped > hi) {
    const top = snapToGrid(hi, lo, step, floor);
    return top <= lo ? hi : top;
  }
  return snapped;
};
var snapValueToStepDirection = (v, base, step, direction) => snapToGrid(v, base, step, direction > 0 ? floor : Math.ceil);
var setValueAtIndex = (vs, i, v) => {
  if (vs[i] === v) return vs;
  return [
    ...vs.slice(0, i),
    v,
    ...vs.slice(i + 1)
  ];
};
var getValueRanges = (vs, vmin, vmax, gap) => vs.map((v, i) => ({
  min: i === 0 ? vmin : trimFloat(vs[i - 1] + gap),
  max: i === vs.length - 1 ? vmax : trimFloat(vs[i + 1] - gap),
  value: v
}));
var decimalOp = (a, op, b) => {
  if (Number.isInteger(a) && Number.isInteger(b)) return op === "+" ? a + b : a - b;
  const decimals = max(decimalsOf(a), decimalsOf(b));
  return roundTo(op === "+" ? a + b : a - b, decimals);
};
var incrementValue = (v, s) => decimalOp(nan(v), "+", s);
var decrementValue = (v, s) => decimalOp(nan(v), "-", s);
var toPx = (v) => typeof v === "number" ? `${v}px` : v;

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/pointer.mjs
function isVirtualClick(e) {
  if (e.pointerType === "" && e.isTrusted) return true;
  if (isAndroid() && e.pointerType) return e.type === "click" && e.buttons === 1;
  return e.detail === 0 && !e.pointerType;
}
var isLeftClick = (e) => e.button === 0;
var isContextMenuEvent = (e) => {
  return e.button === 2 || isMac() && e.ctrlKey && e.button === 0;
};
var isTouchEvent = (event) => "touches" in event && event.touches.length > 0;
function getEventPoint(event, type = "client") {
  const point = isTouchEvent(event) ? event.touches[0] || event.changedTouches[0] : event;
  return {
    x: point[`${type}X`],
    y: point[`${type}Y`]
  };
}
function getRelativePoint(point, element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  const offset = {
    x: point.x - left,
    y: point.y - top
  };
  const percent = {
    x: clampPercent(offset.x / width),
    y: clampPercent(offset.y / height)
  };
  function getPercentValue2(options = {}) {
    const { dir = "ltr", orientation = "horizontal", inverted } = options;
    const invertX = typeof inverted === "object" ? inverted.x : inverted;
    const invertY = typeof inverted === "object" ? inverted.y : inverted;
    if (orientation === "horizontal") return dir === "rtl" || invertX ? 1 - percent.x : percent.x;
    return invertY ? 1 - percent.y : percent.y;
  }
  return {
    offset,
    percent,
    getPercentValue: getPercentValue2
  };
}
function getScale(element) {
  const rect = element.getBoundingClientRect();
  const offsetWidth = element.offsetWidth;
  const offsetHeight = element.offsetHeight;
  const hasTransform = Math.round(rect.width) !== offsetWidth || Math.round(rect.height) !== offsetHeight;
  let x = hasTransform ? Math.round(rect.width) / offsetWidth : 1;
  let y = hasTransform ? Math.round(rect.height) / offsetHeight : 1;
  if (!x || !Number.isFinite(x)) x = 1;
  if (!y || !Number.isFinite(y)) y = 1;
  return {
    x,
    y
  };
}
function getRelativeDirection(fromEl, toEl, options = {}) {
  if (!fromEl || !toEl || fromEl === toEl) return "none";
  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();
  const dx = toRect.left - fromRect.left;
  const dy = toRect.top - fromRect.top;
  const { orientation = Math.abs(dx) >= Math.abs(dy) ? "horizontal" : "vertical" } = options;
  if (orientation === "horizontal") {
    if (dx === 0) return "none";
    return dx > 0 ? "right" : "left";
  }
  if (dy === 0) return "none";
  return dy > 0 ? "down" : "up";
}
var POPUP_DIRECTION_TOLERANCE = 5;
function getPopupActivationDirection(fromEl, toEl) {
  if (!fromEl || !toEl || fromEl === toEl) return null;
  const from = getCenter(fromEl);
  const to = getCenter(toEl);
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const horizontal = dx > POPUP_DIRECTION_TOLERANCE ? "right" : dx < -5 ? "left" : null;
  const vertical = dy > POPUP_DIRECTION_TOLERANCE ? "down" : dy < -5 ? "up" : null;
  if (horizontal && vertical) return `${horizontal} ${vertical}`;
  return horizontal ?? vertical;
}
function getCenter(el) {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/link.mjs
function hasModifierKey(modifiers) {
  return modifiers.metaKey || modifiers.ctrlKey || modifiers.shiftKey || modifiers.altKey;
}
function clickIfLink(el, modifiers) {
  const init = getModifierKeys(modifiers);
  const hasModifier = hasModifierKey(init);
  const click = () => {
    const win = getWindow(el);
    if (hasModifier && isWebKit() && isMac() && !isIPad()) el.dispatchEvent(new win.KeyboardEvent("keydown", {
      keyIdentifier: "Enter",
      ...init
    }));
    else el.dispatchEvent(new win.MouseEvent("click", init));
  };
  if (isFirefox()) queueBeforeEvent(el, "keyup", click);
  else queueMicrotask(click);
}
function isOpeningInNewTab(event) {
  const element = event.currentTarget;
  if (!element) return false;
  if (!element.matches("a[href], button[type='submit'], input[type='submit']")) return false;
  const isMiddleClick = event.button === 1;
  const isModKeyClick = isCtrlOrMetaKey(event);
  return isMiddleClick || isModKeyClick;
}
function isDownloadingEvent(event) {
  const element = event.currentTarget;
  if (!element) return false;
  const localName = element.localName;
  if (!event.altKey) return false;
  if (localName === "a") return true;
  if (localName === "button" && element.type === "submit") return true;
  if (localName === "input" && element.type === "submit") return true;
  return false;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/geometry/angle.mjs
function getPointAngle(rect, point, reference = rect.center) {
  const x = point.x - reference.x;
  const y = point.y - reference.y;
  return 360 - (Math.atan2(x, y) * (180 / Math.PI) + 180);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/geometry/contains.mjs
function containsPoint(r, p, padding = 0) {
  return p.x >= r.x - padding && p.x <= r.x + r.width + padding && p.y >= r.y - padding && p.y <= r.y + r.height + padding;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/geometry/equality.mjs
var isSizeEqual = (a, b) => {
  return a.width === b?.width && a.height === b?.height;
};
var isPointEqual = (a, b) => {
  return a.x === b?.x && a.y === b?.y;
};

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/geometry/rect.mjs
var ZERO_POINT = Object.freeze({
  x: 0,
  y: 0
});
var createPoint = (x, y) => ({
  x,
  y
});
var subtractPoints = (a, b) => {
  if (!b) return a;
  return createPoint(a.x - b.x, a.y - b.y);
};
function createRect(r) {
  const { x, y, width, height } = r;
  const midX = x + width / 2;
  const midY = y + height / 2;
  return {
    x,
    y,
    width,
    height,
    minX: x,
    minY: y,
    maxX: x + width,
    maxY: y + height,
    midX,
    midY,
    center: createPoint(midX, midY)
  };
}
function getRectCorners(v) {
  return {
    topLeft: createPoint(v.minX, v.minY),
    topRight: createPoint(v.maxX, v.minY),
    bottomRight: createPoint(v.maxX, v.maxY),
    bottomLeft: createPoint(v.minX, v.maxY)
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/geometry/polygon.mjs
function getElementPolygon(rectValue, placement) {
  const rect = createRect(rectValue);
  const { topLeft, topRight, bottomRight, bottomLeft } = getRectCorners(rect);
  const [base] = placement.split("-");
  return {
    top: [
      bottomLeft,
      topLeft,
      topRight,
      bottomRight
    ],
    right: [
      topLeft,
      topRight,
      bottomRight,
      bottomLeft
    ],
    bottom: [
      topLeft,
      bottomLeft,
      bottomRight,
      topRight
    ],
    left: [
      topRight,
      topLeft,
      bottomLeft,
      bottomRight
    ]
  }[base];
}
function isPointInPolygon(polygon, point) {
  if (polygon.length < 3) return false;
  const { x, y } = point;
  let c = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function getRectPolygon(rect, padding = 0) {
  const minX = rect.x - padding;
  const minY = rect.y - padding;
  const maxX = rect.x + rect.width + padding;
  const maxY = rect.y + rect.height + padding;
  return [
    createPoint(minX, minY),
    createPoint(maxX, minY),
    createPoint(maxX, maxY),
    createPoint(minX, maxY)
  ];
}
function getConvexHull(points) {
  if (points.length < 3) return [];
  const sorted = points.slice().sort((a, b) => a.x !== b.x ? a.x - b.x : a.y - b.y);
  const lower = [];
  for (const point of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) lower.pop();
    lower.push(point);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const point = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) upper.pop();
    upper.push(point);
  }
  lower.pop();
  upper.pop();
  const hull = lower.concat(upper);
  return hull.length < 3 ? [] : hull;
}
function cross(o, a, b) {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/style.mjs
var MAX_Z_INDEX = 2147483647;
var styleCache = /* @__PURE__ */ new WeakMap();
function getComputedStyle(el) {
  if (!styleCache.has(el)) styleCache.set(el, getWindow(el).getComputedStyle(el));
  return styleCache.get(el);
}
function setStyle(el, style) {
  if (!el) return noop;
  const prev2 = Object.keys(style).reduce((acc, key2) => {
    acc[key2] = el.style[key2] ?? "";
    return acc;
  }, {});
  if (isEqual2(prev2, style)) return noop;
  Object.assign(el.style, style);
  return () => {
    Object.assign(el.style, prev2);
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function setStyleProperty(el, prop, value) {
  if (!el) return noop;
  const prev2 = el.style.getPropertyValue(prop);
  if (prev2 === value) return noop;
  el.style.setProperty(prop, value);
  return () => {
    el.style.setProperty(prop, prev2);
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function isEqual2(a, b) {
  return Object.keys(a).every((key2) => a[key2] === b[key2]);
}
var visuallyHiddenStyle = {
  border: "0",
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: "0",
  position: "absolute",
  width: "1px",
  whiteSpace: "nowrap",
  wordWrap: "normal"
};

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/rect.mjs
function getElementRect(el, opts = {}) {
  return createRect(getClientRect(el, opts));
}
function getClientRect(el, opts = {}) {
  const { excludeScrollbar = false, excludeBorders = false } = opts;
  const { x, y, width, height } = el.getBoundingClientRect();
  const r = {
    x,
    y,
    width,
    height
  };
  const { borderLeftWidth, borderTopWidth, borderRightWidth, borderBottomWidth } = getComputedStyle(el);
  const borderXWidth = sum(borderLeftWidth, borderRightWidth);
  const borderYWidth = sum(borderTopWidth, borderBottomWidth);
  if (excludeBorders) {
    r.width -= borderXWidth;
    r.height -= borderYWidth;
    r.x += px(borderLeftWidth);
    r.y += px(borderTopWidth);
  }
  if (excludeScrollbar) {
    const scrollbarWidth = el.offsetWidth - el.clientWidth - borderXWidth;
    const scrollbarHeight = el.offsetHeight - el.clientHeight - borderYWidth;
    r.width -= scrollbarWidth;
    r.height -= scrollbarHeight;
  }
  return r;
}
var px = (v) => parseFloat(v.replace("px", ""));
var sum = (...vals) => vals.reduce((sum2, v) => sum2 + (v ? px(v) : 0), 0);
function getWindowRect(win, opts = {}) {
  return createRect(getViewportRect(win, opts));
}
function getViewportRect(win, opts) {
  const { excludeScrollbar = false } = opts;
  const { innerWidth, innerHeight, document: doc, visualViewport } = win;
  const rect = {
    x: 0,
    y: 0,
    width: visualViewport?.width || innerWidth,
    height: visualViewport?.height || innerHeight
  };
  if (excludeScrollbar) {
    const scrollbarWidth = innerWidth - doc.documentElement.clientWidth;
    const scrollbarHeight = innerHeight - doc.documentElement.clientHeight;
    rect.width -= scrollbarWidth;
    rect.height -= scrollbarHeight;
  }
  return rect;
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
var AnimationFrameTimeout = class AnimationFrameTimeout2 {
  constructor() {
    _defineProperty(this, "id", null);
    _defineProperty(this, "cancel", () => {
      if (this.id === null) return;
      globalThis.cancelAnimationFrame(this.id);
      this.id = null;
    });
  }
  static create() {
    return new AnimationFrameTimeout2();
  }
  start(delay, fn) {
    this.cancel();
    const startMs = performance.now();
    const tick = (now) => {
      if (now - startMs < delay) {
        this.id = globalThis.requestAnimationFrame(tick);
        return;
      }
      this.id = null;
      fn();
    };
    this.id = globalThis.requestAnimationFrame(tick);
  }
  isActive() {
    return this.id !== null;
  }
};
var AnimationFrameInterval = class AnimationFrameInterval2 {
  constructor() {
    _defineProperty(this, "id", null);
    _defineProperty(this, "cancel", () => {
      if (this.id === null) return;
      globalThis.cancelAnimationFrame(this.id);
      this.id = null;
    });
  }
  static create() {
    return new AnimationFrameInterval2();
  }
  /** Calls `fn` with the time since the previous call */
  start(interval, fn) {
    this.cancel();
    let startMs = performance.now();
    const tick = (now) => {
      this.id = globalThis.requestAnimationFrame(tick);
      const deltaMs = now - startMs;
      if (deltaMs < interval) return;
      startMs = interval > 0 ? now - deltaMs % interval : now;
      fn(deltaMs);
    };
    this.id = globalThis.requestAnimationFrame(tick);
  }
  isActive() {
    return this.id !== null;
  }
};
var Microtask = class Microtask2 {
  constructor() {
    _defineProperty(this, "pending", null);
    _defineProperty(this, "cancel", () => {
      this.pending = null;
    });
  }
  static create() {
    return new Microtask2();
  }
  request(fn) {
    const queued = this.pending !== null;
    this.pending = fn;
    if (queued) return;
    queueMicrotask(() => {
      const pending = this.pending;
      this.pending = null;
      pending?.();
    });
  }
  isActive() {
    return this.pending !== null;
  }
};

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/animation.mjs
function waitForAnimationEnd(el, fn) {
  const frame = AnimationFrame.create();
  let cancelled = false;
  const check = () => {
    const animations = getFiniteAnimations(el);
    if (!animations.length) {
      if (!cancelled) fn();
      return;
    }
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (!cancelled) frame.request(check);
    });
  };
  frame.request(() => frame.request(check));
  return () => {
    cancelled = true;
    frame.cancel();
  };
}
function getFiniteAnimations(el) {
  return (el.getAnimations?.({ subtree: true }) ?? []).filter((animation) => {
    if (animation.playState === "finished" || animation.playState === "idle") return false;
    return animation.effect?.getComputedTiming().endTime !== Infinity;
  });
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/motion.mjs
var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function prefersReducedMotion(win) {
  return !!win.matchMedia?.(REDUCED_MOTION_QUERY).matches;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/attr.mjs
var dataAttr = (guard) => guard ? "" : void 0;
var ariaAttr = (guard) => guard ? "true" : void 0;
var getByOwnerId = (id) => `[data-ownedby~="${escapeSelectorValue(String(id))}"]`;
var isOwnedBy = (el, id) => !!el?.matches(getByOwnerId(id));
function setAttribute(el, attr, v) {
  const prev2 = el.getAttribute(attr);
  const exists = prev2 != null;
  if (prev2 === v) return noop;
  el.setAttribute(attr, v);
  return () => {
    if (!exists) el.removeAttribute(attr);
    else el.setAttribute(attr, prev2);
  };
}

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
  const registry2 = getRegistry();
  registry2.running.add(running);
  registry2.listeners.forEach((listener) => listener.onStart?.(running));
  return () => {
    if (!registry2.running.delete(running)) return;
    registry2.listeners.forEach((listener) => listener.onStop?.(running));
  };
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

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/vanilla/dist/spread-props.mjs
var spreads = /* @__PURE__ */ new WeakMap();
var assignableProps = /* @__PURE__ */ new Set([
  "value",
  "checked",
  "selected"
]);
var isEvent = (key2) => key2.startsWith("on");
var getAttributeName = (node, name) => {
  return (node.tagName === "svg" || node.namespaceURI === "http://www.w3.org/2000/svg") && caseSensitiveSvgAttrs.has(name) ? name : name.toLowerCase();
};
var toCssProperty = (key2) => key2.startsWith("--") ? key2 : key2.replace(/[A-Z]/g, (match2) => `-${match2.toLowerCase()}`);
var applyStyle = (node, prevStyle, nextStyle) => {
  if (typeof nextStyle === "string") return node.setAttribute("style", nextStyle);
  if (nextStyle == null && typeof prevStyle === "string") return node.removeAttribute("style");
  const style = node.style;
  if (style == null) return;
  for (const key2 in prevStyle) if (nextStyle?.[key2] == null) style.removeProperty(toCssProperty(key2));
  for (const key2 in nextStyle) {
    const value = nextStyle[key2];
    if (value == null) style.removeProperty(toCssProperty(key2));
    else style.setProperty(toCssProperty(key2), String(value));
  }
};
var applyAttr = (node, name, value, prev2) => {
  if (name === "class") node.className = value ?? "";
  else if (name === "style") applyStyle(node, prev2, value);
  else if (assignableProps.has(name)) node[name] = value ?? "";
  else if (typeof value === "boolean" && !name.includes("aria-")) node.toggleAttribute(getAttributeName(node, name), value);
  else if (name === "children" && value != null) node.innerHTML = value;
  else if (value != null) node.setAttribute(getAttributeName(node, name), value);
  else node.removeAttribute(getAttributeName(node, name));
};
function spreadProps(node, attrs, machineId) {
  const scopeKey = machineId || "default";
  let nodeSpreads = spreads.get(node);
  if (!nodeSpreads) spreads.set(node, nodeSpreads = /* @__PURE__ */ new Map());
  let spread = nodeSpreads.get(scopeKey);
  if (!spread) nodeSpreads.set(scopeKey, spread = {
    attrs: {},
    handlers: {},
    listeners: {}
  });
  const { attrs: prevAttrs, handlers, listeners } = spread;
  const setHandler = (key2, handler) => {
    const type = key2.slice(2).toLowerCase();
    handlers[type] = handler;
    if (handler && !listeners[type]) {
      listeners[type] = (event) => handlers[type]?.call(node, event);
      node.addEventListener(type, listeners[type]);
    } else if (!handler && listeners[type]) {
      node.removeEventListener(type, listeners[type]);
      delete listeners[type];
    }
  };
  for (const key2 in prevAttrs) {
    if (attrs[key2] != null) continue;
    if (isEvent(key2)) setHandler(key2, void 0);
    else applyAttr(node, key2, null, prevAttrs[key2]);
  }
  for (const key2 in attrs) {
    const value = attrs[key2];
    if (isEvent(key2)) setHandler(key2, value);
    else if (value !== prevAttrs[key2]) applyAttr(node, key2, value, prevAttrs[key2]);
  }
  spread.attrs = attrs;
  return function cleanup() {
    for (const type in listeners) node.removeEventListener(type, listeners[type]);
    nodeSpreads.delete(scopeKey);
    if (nodeSpreads.size === 0) spreads.delete(node);
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/array.mjs
function toArray(v) {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}
var diff = (a, b) => {
  const set = new Set(b);
  return a.filter((t) => !set.has(t));
};
var addOrRemove = (v, item) => v.includes(item) ? v.filter((t) => t !== item) : [...v, item];
function nextIndex(v, idx, opts = {}) {
  const { step = 1, loop = true } = opts;
  const next2 = idx + step;
  const len = v.length;
  const last = len - 1;
  if (idx === -1) return step > 0 ? 0 : last;
  if (next2 < 0) return loop ? last : 0;
  if (next2 >= len) return loop ? 0 : idx > len ? len : idx;
  return next2;
}
function next(v, idx, opts = {}) {
  return v[nextIndex(v, idx, opts)];
}
function prevIndex(v, idx, opts = {}) {
  const { step = 1, loop = true } = opts;
  return nextIndex(v, idx, {
    step: -step,
    loop
  });
}
function prev(v, index, opts = {}) {
  return v[prevIndex(v, index, opts)];
}
function chunk(v, size) {
  return v.reduce((rows, value, index) => {
    if (index % size === 0) rows.push([value]);
    else rows[rows.length - 1].push(value);
    return rows;
  }, []);
}
function partition(arr, fn) {
  return arr.reduce(([pass, fail], value) => {
    if (fn(value)) pass.push(value);
    else fail.push(value);
    return [pass, fail];
  }, [[], []]);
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
        const prev2 = params.value !== void 0 ? params.value : value;
        const next2 = isFunction(nextValue) ? nextValue(prev2) : nextValue;
        if (params.debug) console.log(`[bindable > ${params.debug}] setValue`, {
          next: next2,
          prev: prev2
        });
        if (params.value === void 0 && !Object.is(value, next2)) {
          value = next2;
          onUpdate?.();
        }
        if (!eq(next2, prev2)) params.onChange?.(next2, prev2);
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
      set: (next2) => {
        value = next2;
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
function mergeMachineProps(prev2, next2) {
  if (Object.is(prev2, next2)) return prev2;
  if (!isPlainObject(prev2) || !isPlainObject(next2)) return next2 === void 0 ? prev2 : next2;
  let result = prev2;
  const set = (key2, descriptor) => {
    if (result === prev2) result = Object.defineProperties({}, getOwnPropertyDescriptors(prev2));
    defineProperty(result, key2, descriptor);
  };
  for (const [key2, descriptor] of Object.entries(getOwnPropertyDescriptors(next2))) {
    if (!descriptor.enumerable) continue;
    if (descriptor.get) {
      set(key2, descriptor);
      continue;
    }
    const nextValue = descriptor.value;
    if (nextValue === void 0) continue;
    const prevIsGetter = !!getOwnPropertyDescriptor(prev2, key2)?.get;
    const prevValue = prev2[key2];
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
  constructor(machine, userProps = {}) {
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
      if (machine.debug) console.log(...args);
    };
    const getUserProps = () => {
      let props = baseProps;
      for (const source of propSources) {
        const next2 = runIfFn(source);
        props = props ? mergeMachineProps(props, next2) : next2;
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
      hasTag: (tag) => hasTag(machine, state.get(), tag)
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
        lastResolved = machine.props?.({
          props: compact(props),
          scope
        }) ?? props;
        lastProps = props;
      }
      return lastResolved[key2];
    };
    const context = machine.context?.({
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
      ensure(machine.computed, () => true ? "[zag-js] No computed object found on machine" : "");
      return machine.computed[key2]({
        context: ctx,
        event: getEvent(),
        prop,
        refs,
        scope,
        computed
      });
    };
    const refs = createRefs(machine.refs?.({
      prop,
      context: ctx
    }) ?? {});
    const getImpl = (kind, name) => {
      const fn = machine.implementations?.[kind]?.[name];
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
        const next2 = deps.map((d) => d());
        if (!next2.some((value, index) => !isEqual(record.values[index], value))) continue;
        record.values = next2;
        record.cleanup?.("restart");
        const cleanup = record.setup();
        record.cleanup = isFunction(cleanup) ? cleanup : void 0;
      }
    };
    const callTrackers = () => {
      for (const { deps, fn } of trackers) {
        const next2 = deps.map((dep) => dep());
        if (!isEqual(fn.prev, next2)) {
          fn();
          fn.prev = next2;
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
        const { transitions, source } = findTransition(machine, currentState, nextEvent.type);
        const next2 = choose(transitions);
        if (!next2) return;
        transition = next2;
        const target = resolveStateValue(machine, next2.target ?? currentState, source);
        if (true) debug("transition", next2);
        if (target !== currentState) state.set(target);
        else if (next2.reenter) state.invoke(currentState, currentState);
        else action(next2.actions);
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
      defaultValue: resolveStateValue(machine, machine.initialState({ prop })),
      onChange: (nextState, prevState) => {
        const { exiting, entering } = getExitEnterStates(machine, prevState, nextState, transition?.reenter);
        exiting.forEach((item) => stopEffects(item.path));
        exiting.forEach((item) => action(item.state?.exit));
        action(transition?.actions);
        entering.forEach((item) => startEffects(item.path, item.state?.effects));
        if (prevState === INIT_STATE) {
          action(machine.entry);
          startEffects(INIT_STATE, machine.effects);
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
      machine.watch?.(getParams());
      const events = pendingEvents;
      pendingEvents = null;
      events?.forEach((event2) => send(event2));
      unregister = registerMachine({
        machine,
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
      action(machine.exit);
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

// lib/core.ts
function partSelector(part, direct = false) {
  const sel = `[${part.attr}]`;
  return direct ? `:scope > ${sel}` : sel;
}
function corexPart(scope, part) {
  return { attr: `data-${scope}-${part}` };
}
function asAttrs(props) {
  return props;
}
var HEAVY_PROP_KEYS = /* @__PURE__ */ new Set(["collection"]);
var objectRefIds = /* @__PURE__ */ new WeakMap();
var nextObjectRefId = 1;
function objectRefId(value) {
  let id = objectRefIds.get(value);
  if (id === void 0) {
    id = nextObjectRefId++;
    objectRefIds.set(value, id);
  }
  return `#${id}`;
}
function isPlainObject2(value) {
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function stableValueKey(value) {
  if (value === null) return "null";
  const type = typeof value;
  if (type === "string") return JSON.stringify(value);
  if (type === "number" || type === "boolean") return String(value);
  if (type === "undefined") return "undefined";
  if (type === "function" || type === "symbol" || type === "bigint") return "";
  if (typeof value !== "object") return String(value);
  if (Array.isArray(value)) {
    let out = "[";
    for (let i = 0; i < value.length; i++) {
      if (i > 0) out += ",";
      out += stableValueKey(value[i]);
    }
    return out + "]";
  }
  if (isPlainObject2(value)) {
    try {
      return JSON.stringify(value, (_key, nested) => {
        if (typeof nested === "function") return void 0;
        return nested;
      });
    } catch {
      return objectRefId(value);
    }
  }
  const asString = String(value);
  if (asString !== "[object Object]") {
    return JSON.stringify(asString);
  }
  return objectRefId(value);
}
function stableUpdatePropsKey(props) {
  const keys = Object.keys(props).sort();
  let out = "";
  for (const key2 of keys) {
    if (HEAVY_PROP_KEYS.has(key2)) continue;
    const value = props[key2];
    if (typeof value === "function") continue;
    out += key2;
    out += ":";
    out += stableValueKey(value);
    out += ";";
  }
  return out;
}
var Component = class {
  el;
  doc;
  machine;
  api;
  unsubscribe;
  lastUpdatePropsKey;
  spreadCleanups = /* @__PURE__ */ new Map();
  constructor(el, props, beforeInitMachine) {
    if (!el) throw new Error("Root element not found");
    this.el = el;
    this.doc = document;
    beforeInitMachine?.(this);
    this.machine = this.initMachine(props);
    this.api = this.initApi();
  }
  init = () => {
    try {
      this.machine.start();
      this.api = this.initApi();
      this.render();
      this.unsubscribe = this.machine.subscribe(() => {
        this.api = this.initApi();
        this.render();
      });
    } finally {
      this.el.removeAttribute("data-loading");
    }
  };
  clearSpreadPropsCleanups = () => {
    for (const cleanup of this.spreadCleanups.values()) {
      cleanup();
    }
    this.spreadCleanups.clear();
  };
  destroy = () => {
    this.el.removeAttribute("data-loading");
    this.unsubscribe?.();
    this.unsubscribe = void 0;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };
  spreadProps = (el, props) => {
    const cleanup = spreadProps(el, asAttrs(props), this.machine.scope.id);
    this.spreadCleanups.set(el, cleanup);
  };
  /**
   * Finds a part element. Pass `root` to search under a nested node, and
   * `direct` for a `:scope >` child (the checkbox hidden input, for example).
   */
  queryPart(part, options) {
    const root = options?.root ?? this.el;
    return root.querySelector(partSelector(part, options?.direct ?? false));
  }
  updateProps(props, opts) {
    const key2 = stableUpdatePropsKey(props);
    if (!opts?.force && key2 === this.lastUpdatePropsKey) return false;
    this.lastUpdatePropsKey = key2;
    this.machine.updateProps(props);
    return true;
  }
  zagConnect(connectFn) {
    return connectFn(this.machine.service, normalizeProps);
  }
};

// lib/util.ts
var DIR_VALUES = ["ltr", "rtl"];
function getDir(element) {
  const fromEl = element.dataset.dir;
  if (fromEl !== void 0 && DIR_VALUES.includes(fromEl)) {
    return fromEl;
  }
  const fromDoc = document.documentElement.getAttribute("dir");
  if (fromDoc === "ltr" || fromDoc === "rtl") return fromDoc;
  return "ltr";
}
var getString = (element, attrName, validValues) => {
  const value = element.dataset[attrName];
  if (value !== void 0 && (!validValues || validValues.includes(value))) {
    return value;
  }
  return void 0;
};
var getStringList = (element, attrName) => {
  const value = element.dataset[attrName];
  if (typeof value !== "string") return void 0;
  const trimmed = value.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) {
        return parsed;
      }
      return [];
    } catch {
      return [];
    }
  }
  return trimmed.split(",").map((v) => v.trim()).filter((v) => v.length > 0);
};
var getNumber = (element, attrName, validValues) => {
  const raw = element.dataset[attrName];
  if (raw === void 0) return void 0;
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) return void 0;
  if (validValues && !validValues.includes(parsed)) return 0;
  return parsed;
};
var getBoolean = (element, attrName) => {
  const dashName = attrName.replace(/([A-Z])/g, "-$1").toLowerCase();
  const key2 = `data-${dashName}`;
  if (!element.hasAttribute(key2)) return false;
  const raw = element.getAttribute(key2);
  if (raw === "false" || raw === "0") return false;
  return true;
};
var getBooleanValue = (element, attrName) => {
  const raw = element.dataset[attrName];
  return raw === "true" ? true : raw === "false" ? false : void 0;
};
function getCheckedState(element, key2) {
  const raw = element.dataset[key2];
  if (raw === "indeterminate") return "indeterminate";
  return raw === "true";
}
function templatesContentRoot(el, dataTemplates) {
  const host = el.querySelector(`[data-templates="${dataTemplates}"]`);
  if (!host) return null;
  if (host instanceof HTMLTemplateElement) return host.content;
  return host;
}
function cloneTemplateChildren(template, target) {
  if (!template || template.childNodes.length === 0) return false;
  const sourceId = template.id;
  if (sourceId && target.dataset.templateSource === sourceId && target.childNodes.length > 0) {
    return true;
  }
  target.replaceChildren(...Array.from(template.childNodes, (node) => node.cloneNode(true)));
  if (sourceId) target.dataset.templateSource = sourceId;
  else delete target.dataset.templateSource;
  return true;
}
var generateId = (element, fallbackId = "element") => {
  if (element?.id) return element.id;
  return `${fallbackId}-${Math.random().toString(36).substring(2, 9)}`;
};
function canPushEvent(liveSocket) {
  return liveSocket.getSocket().isConnected();
}
function associateInputWithFormIfOutside(input, hookEl) {
  const formId = getString(hookEl, "form");
  if (!formId) return;
  if (hookEl.closest("form") !== null) return;
  input.setAttribute("form", formId);
}
function syncInputFormAssociation(input, hookEl) {
  if (!input) return;
  if (hookEl.closest("form") !== null) {
    input.removeAttribute("form");
  } else {
    associateInputWithFormIfOutside(input, hookEl);
  }
}
function safeParseJson(raw, fallback) {
  if (raw == null || raw === "") return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to parse JSON", error);
    return fallback;
  }
}
function parseJsonStringList(raw) {
  const parsed = safeParseJson(raw, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item) => typeof item === "string");
}

// lib/controlled-attr-snapshot.ts
function snapshotDataset(el, keys) {
  const snap = {};
  for (const key2 of keys) {
    snap[key2] = el.dataset[key2];
  }
  return snap;
}
function datasetKeyChanged(before, el, key2) {
  if (before === void 0) return true;
  return before[key2] !== el.dataset[key2];
}
function anyDatasetKeyChanged(before, el, keys) {
  if (before === void 0) return true;
  return keys.some((key2) => datasetKeyChanged(before, el, key2));
}

// lib/dom-events.ts
function createDomEventRegistry(target) {
  const entries = [];
  return {
    add(eventName, listener) {
      const wrapped = listener;
      target.addEventListener(eventName, wrapped);
      entries.push({ eventName, listener: wrapped });
    },
    teardown() {
      for (const { eventName, listener } of entries) {
        target.removeEventListener(eventName, listener);
      }
      entries.length = 0;
    }
  };
}

// lib/hook-handlers.ts
function createHookHandleEventRegistry(hook) {
  const refs = [];
  return {
    add(eventName, fn) {
      refs.push(hook.handleEvent(eventName, fn));
    },
    teardown() {
      for (const ref of refs) {
        hook.removeHandleEvent(ref);
      }
      refs.length = 0;
    }
  };
}

// lib/zag-live-hook.ts
function datasetDigest(el) {
  const keys = Object.keys(el.dataset).sort();
  let out = "";
  for (const key2 of keys) {
    const value = el.dataset[key2];
    if (value === void 0) continue;
    out += key2;
    out += "=";
    out += value;
    out += ";";
  }
  return out;
}
var REGISTRIES = Symbol("corex:zag-hook-registries");
function createZagLiveHook(config) {
  const componentOf = (hook) => hook[config.key];
  const withComponent = (hook, fn) => {
    const component = componentOf(hook);
    if (component && fn) fn(component);
    return component;
  };
  return {
    mounted() {
      const registries = {
        dom: createDomEventRegistry(this.el),
        server: createHookHandleEventRegistry(this)
      };
      this[REGISTRIES] = registries;
      const component = config.mount(this, registries) || void 0;
      if (!component) return;
      component.init();
      this[config.key] = component;
      config.afterInit?.(this, component);
    },
    beforeUpdate(_toEl) {
      if (config.controlledKeys) {
        this.beforeAttrs = snapshotDataset(this.el, config.controlledKeys);
      }
      this.propsDigest = datasetDigest(this.el);
      config.beforeUpdate?.(this);
    },
    updated() {
      const component = componentOf(this);
      if (!component) return;
      try {
        config.update?.(this, component);
      } finally {
        this.beforeAttrs = void 0;
      }
    },
    disconnected() {
      withComponent(this, (component) => config.disconnected?.(this, component));
    },
    reconnected() {
      withComponent(this, (component) => config.reconnected?.(this, component));
    },
    destroyed() {
      const registries = this[REGISTRIES];
      registries?.dom.teardown();
      registries?.server.teardown();
      this[REGISTRIES] = void 0;
      const component = withComponent(this, (component2) => config.destroy?.(this, component2));
      component?.destroy();
      this[config.key] = void 0;
      this.beforeAttrs = void 0;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+anatomy@2.0.0-next.7/node_modules/@zag-js/anatomy/dist/create-anatomy.mjs
var createAnatomy = (name, parts = []) => ({
  parts: (...values) => {
    if (isEmpty(parts)) return createAnatomy(name, values);
    throw new Error("createAnatomy().parts(...) should only be called once. Did you mean to use .extendWith(...) ?");
  },
  extendWith: (...values) => createAnatomy(name, [...parts, ...values]),
  omit: (...values) => createAnatomy(name, parts.filter((part) => !values.includes(part))),
  rename: (newName) => createAnatomy(newName, parts),
  keys: () => parts,
  build: () => [...new Set(parts)].reduce((prev2, part) => {
    const attrName = `data-${toKebabCase(name)}-${toKebabCase(part)}`;
    return Object.assign(prev2, { [part]: {
      selector: [`&[${attrName}]`, `& [${attrName}]`].join(", "),
      attr: attrName,
      attrs: (uid = "") => {
        return { [attrName]: uid };
      }
    } });
  }, {})
});
var toKebabCase = (value) => value.replace(/([A-Z])([A-Z])/g, "$1-$2").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
var isEmpty = (v) => v.length === 0;

export {
  isArray,
  isBoolean,
  isObject,
  isNumber,
  isFunction,
  isNull,
  isPromiseLike,
  hasProp,
  warn,
  invariant,
  ensure,
  ensureProps,
  runIfFn,
  cast,
  noop,
  callAll,
  uuid,
  match,
  tryCatch,
  mergeProps,
  compact,
  pick,
  mergeWithDefault,
  isEqual,
  memo,
  createGuards,
  createMachine,
  setup,
  isElement,
  isHTMLElement,
  isDocument,
  isWindow,
  isRootElement,
  isNode,
  isShadowRoot,
  isInputElement,
  isFileInputElement,
  isAnchorElement,
  isElementVisible,
  isEditableElement,
  getParentElement,
  contains,
  getDocument,
  getWindow,
  getParentNode,
  getElementText,
  _defineProperty,
  AnimationFrame,
  raf,
  nextTick,
  getActiveElement,
  isFocusOutside,
  isActiveElement,
  queryAll,
  query,
  escapeSelectorValue,
  globalStore,
  createSharedMutationObserver,
  whenNode,
  getEventTarget,
  getNativeEvent,
  getInputType,
  addDomEvent,
  addGlobalEvent,
  isTouchDevice,
  isIPhone,
  isIos,
  isApple,
  isMac,
  isSafari,
  isFirefox,
  isWebKit,
  isAndroid,
  isComposingEvent,
  isCtrlOrMetaKey,
  isPrintableKey,
  isModifierKey,
  getEventKey,
  getEventMove,
  getEventStep,
  getModifierKeys,
  mod,
  wrap,
  isValueWithinRange,
  clampValue,
  clampPercent,
  getValuePercent,
  getPercentValue,
  decimalsOf,
  toFixedNumber,
  roundToStepPrecision,
  roundToDpr,
  snapValueToStep,
  snapValueToStepDirection,
  setValueAtIndex,
  getValueRanges,
  incrementValue,
  decrementValue,
  toPx,
  isVirtualClick,
  isLeftClick,
  isContextMenuEvent,
  getEventPoint,
  getRelativePoint,
  getScale,
  getRelativeDirection,
  getPopupActivationDirection,
  clickIfLink,
  isOpeningInNewTab,
  isDownloadingEvent,
  getPointAngle,
  containsPoint,
  isSizeEqual,
  isPointEqual,
  subtractPoints,
  createRect,
  getElementPolygon,
  isPointInPolygon,
  getRectPolygon,
  getConvexHull,
  MAX_Z_INDEX,
  getComputedStyle,
  setStyle,
  setStyleProperty,
  visuallyHiddenStyle,
  getElementRect,
  getWindowRect,
  Timeout,
  AnimationFrameTimeout,
  AnimationFrameInterval,
  Microtask,
  waitForAnimationEnd,
  prefersReducedMotion,
  dataAttr,
  ariaAttr,
  isOwnedBy,
  setAttribute,
  toArray,
  diff,
  addOrRemove,
  nextIndex,
  next,
  prevIndex,
  prev,
  chunk,
  partition,
  VanillaMachine,
  createAnatomy,
  partSelector,
  corexPart,
  Component,
  getDir,
  getString,
  getStringList,
  getNumber,
  getBoolean,
  getBooleanValue,
  getCheckedState,
  templatesContentRoot,
  cloneTemplateChildren,
  generateId,
  canPushEvent,
  associateInputWithFormIfOutside,
  syncInputFormAssociation,
  safeParseJson,
  parseJsonStringList,
  datasetKeyChanged,
  anyDatasetKeyChanged,
  createZagLiveHook
};
