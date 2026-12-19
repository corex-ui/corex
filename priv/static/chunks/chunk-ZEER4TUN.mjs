// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/array.mjs
function toArray(v) {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}
var first = (v) => v[0];
var last = (v) => v[v.length - 1];
var has = (v, t) => v.indexOf(t) !== -1;
var add = (v, ...items) => v.concat(items);
var remove = (v, ...items) => v.filter((t) => !items.includes(t));
var removeAt = (v, i) => v.filter((_, idx) => idx !== i);
var uniq = (v) => Array.from(new Set(v));
var diff = (a, b) => {
  const set = new Set(b);
  return a.filter((t) => !set.has(t));
};
var addOrRemove = (v, item) => has(v, item) ? remove(v, item) : add(v, item);
function nextIndex(v, idx, opts = {}) {
  const { step = 1, loop = true } = opts;
  const next2 = idx + step;
  const len = v.length;
  const last2 = len - 1;
  if (idx === -1) return step > 0 ? 0 : last2;
  if (next2 < 0) return loop ? last2 : 0;
  if (next2 >= len) return loop ? 0 : idx > len ? len : idx;
  return next2;
}
function prevIndex(v, idx, opts = {}) {
  const { step = 1, loop = true } = opts;
  return nextIndex(v, idx, {
    step: -step,
    loop
  });
}
function chunk(v, size) {
  return v.reduce((rows, value, index) => {
    if (index % size === 0) rows.push([value]);
    else last(rows)?.push(value);
    return rows;
  }, []);
}
function flatArray(arr) {
  return arr.reduce((flat, item) => {
    if (Array.isArray(item)) return flat.concat(flatArray(item));
    return flat.concat(item);
  }, []);
}
function partition(arr, fn) {
  return arr.reduce(([pass, fail], value) => {
    if (fn(value)) pass.push(value);
    else fail.push(value);
    return [pass, fail];
  }, [[], []]);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/equal.mjs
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
  const keys2 = Object.keys(b);
  if (Object.keys(a).length !== keys2.length) return false;
  for (let i = 0; i < keys2.length; i++) {
    const key = keys2[i];
    if (!hasOwn.call(a, key) || !isEqual(a[key], b[key])) return false;
  }
  return true;
};

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/guard.mjs
var isDev = () => true;
var isArray = (v) => Array.isArray(v);
var isBoolean = (v) => v === true || v === false;
var isObjectLike = (v) => v != null && typeof v === "object";
var isObject = (v) => isObjectLike(v) && !isArray(v);
var isNumber = (v) => typeof v === "number" && !Number.isNaN(v);
var isString = (v) => typeof v === "string";
var isFunction = (v) => typeof v === "function";
var isNull = (v) => v == null;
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

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/functions.mjs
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
function match(key, record, ...args) {
  if (key in record) {
    const fn = record[key];
    return isFunction(fn) ? fn(...args) : fn;
  }
  const error = /* @__PURE__ */ new Error(`No matching key: ${JSON.stringify(key)} in ${JSON.stringify(Object.keys(record))}`);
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
function throttle(fn, wait = 0) {
  let lastCall = 0;
  let timeout = null;
  return ((...args) => {
    const now = Date.now();
    const timeSinceLastCall = now - lastCall;
    if (timeSinceLastCall >= wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      fn(...args);
      lastCall = now;
    } else if (!timeout) timeout = setTimeout(() => {
      fn(...args);
      lastCall = Date.now();
      timeout = null;
    }, wait - timeSinceLastCall);
  });
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/number.mjs
var { floor, abs, round, min, max, pow, sign } = Math;
var isNaN = (v) => Number.isNaN(v);
var nan = (v) => isNaN(v) ? 0 : v;
var mod = (v, m) => (v % m + m) % m;
var wrap = (v, vmax) => (v % vmax + vmax) % vmax;
var isValueWithinRange = (v, vmin, vmax) => {
  const value = nan(v);
  return (vmin == null || value >= vmin) && (vmax == null || value <= vmax);
};
var roundValue = (v, vmin, step) => round((nan(v) - vmin) / step) * step + vmin;
var clampValue = (v, vmin, vmax) => min(max(nan(v), vmin), vmax);
var clampPercent = (v) => clampValue(v, 0, 1);
var getValuePercent = (v, vmin, vmax) => (nan(v) - vmin) / (vmax - vmin);
var getPercentValue = (p, vmin, vmax, step) => clampValue(roundValue(p * (vmax - vmin) + vmin, vmin, step), vmin, vmax);
var roundToStepPrecision = (v, step) => {
  let rv = v;
  let ss = step.toString();
  let pi = ss.indexOf(".");
  let p = pi >= 0 ? ss.length - pi : 0;
  if (p > 0) {
    let pw = pow(10, p);
    rv = round(rv * pw) / pw;
  }
  return rv;
};
var roundToDpr = (v, dpr) => typeof dpr === "number" ? floor(v * dpr + 0.5) / dpr : round(v);
var snapValueToStep = (v, vmin, vmax, step) => {
  const min2 = vmin != null ? Number(vmin) : 0;
  const max2 = Number(vmax);
  const remainder = (v - min2) % step;
  let snapped = abs(remainder) * 2 >= step ? v + sign(remainder) * (step - abs(remainder)) : v - remainder;
  snapped = roundToStepPrecision(snapped, step);
  if (!isNaN(min2) && snapped < min2) snapped = min2;
  else if (!isNaN(max2) && snapped > max2) {
    const scale = pow(10, Math.max(countDecimals(min2), countDecimals(max2), countDecimals(step)));
    const stepsInRange = floor((round(max2 * scale) - round(min2 * scale)) / round(step * scale));
    const largestValidStep = min2 + stepsInRange * step;
    snapped = stepsInRange <= 0 || largestValidStep < min2 ? max2 : largestValidStep;
  }
  return roundToStepPrecision(snapped, step);
};
var setValueAtIndex = (vs, i, v) => {
  if (vs[i] === v) return vs;
  return [
    ...vs.slice(0, i),
    v,
    ...vs.slice(i + 1)
  ];
};
var getValueRanges = (vs, vmin, vmax, gap) => vs.map((v, i) => ({
  min: i === 0 ? vmin : vs[i - 1] + gap,
  max: i === vs.length - 1 ? vmax : vs[i + 1] - gap,
  value: v
}));
var toFixedNumber = (v, d = 0, b = 10) => {
  const pow2 = Math.pow(b, d);
  return round(v * pow2) / pow2;
};
var countDecimals = (value) => {
  if (!Number.isFinite(value)) return 0;
  let e = 1, p = 0;
  while (Math.round(value * e) / e !== value) {
    e *= 10;
    p += 1;
  }
  return p;
};
var decimalOp = (a, op, b) => {
  let result = op === "+" ? a + b : a - b;
  if (a % 1 !== 0 || b % 1 !== 0) {
    const multiplier = 10 ** Math.max(countDecimals(a), countDecimals(b));
    a = Math.round(a * multiplier);
    b = Math.round(b * multiplier);
    result = op === "+" ? a + b : a - b;
    result /= multiplier;
  }
  return result;
};
var incrementValue = (v, s) => decimalOp(nan(v), "+", s);
var decrementValue = (v, s) => decimalOp(nan(v), "-", s);
var toPx = (v) => typeof v === "number" ? `${v}px` : v;

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/object.mjs
function compact(obj) {
  if (!isPlainObject(obj) || obj === void 0) return obj;
  const keys2 = Reflect.ownKeys(obj).filter((key) => typeof key === "string");
  const filtered = {};
  for (const key of keys2) {
    const value = obj[key];
    if (value !== void 0) filtered[key] = compact(value);
  }
  return filtered;
}
function pick(obj, keys2) {
  const filtered = {};
  for (const key of keys2) {
    const value = obj[key];
    if (value !== void 0) filtered[key] = value;
  }
  return filtered;
}
function mergeWithDefault(defaults, overrides) {
  if (!overrides) return defaults;
  const result = { ...defaults };
  const source = overrides;
  for (const key in source) {
    const value = source[key];
    if (value !== void 0) result[key] = value;
  }
  return result;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/store.mjs
function createStore(initialState, compare = Object.is) {
  let state2 = { ...initialState };
  const listeners = /* @__PURE__ */ new Set();
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const publish = () => {
    listeners.forEach((listener) => listener());
  };
  const get = (key) => {
    return state2[key];
  };
  const set = (key, value) => {
    if (!compare(state2[key], value)) {
      state2[key] = value;
      publish();
    }
  };
  const update = (updates) => {
    let hasChanges = false;
    for (const key in updates) {
      const value = updates[key];
      if (value !== void 0 && !compare(state2[key], value)) {
        state2[key] = value;
        hasChanges = true;
      }
    }
    if (hasChanges) publish();
  };
  const snapshot = () => ({ ...state2 });
  return {
    subscribe,
    get,
    set,
    update,
    snapshot
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.4/node_modules/@zag-js/utils/dist/warning.mjs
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
function ensureProps(props, keys2, scope) {
  let missingKeys = [];
  for (const key of keys2) if (props[key] == null) missingKeys.push(key);
  if (missingKeys.length > 0) throw new Error(`[zag-js${scope ? ` > ${scope}` : ""}] missing required props: ${missingKeys.join(", ")}`);
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/merge-props.mjs
var clsx = (...args) => args.map((str) => str?.trim?.()).filter(Boolean).join(" ");
var ownedBy = (...args) => Array.from(new Set(clsx(...args).split(/\s+/).filter(Boolean))).join(" ");
var CSS_REGEX = /((?:--)?(?:\w+-?)+)\s*:\s*([\s\S]*)/;
var serialize = (style) => {
  const res = {};
  const add2 = (declaration) => {
    const match3 = CSS_REGEX.exec(declaration);
    if (match3) res[match3[1]] = match3[2];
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
      add2(style.slice(start, i));
      start = i + 1;
    }
  }
  add2(style.slice(start));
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
    for (let key in result) {
      if (key.startsWith("on") && typeof result[key] === "function" && typeof props[key] === "function") {
        result[key] = callAll(props[key], result[key]);
        continue;
      }
      if (key === "className" || key === "class") {
        result[key] = clsx(result[key], props[key]);
        continue;
      }
      if (key === "style") {
        result[key] = css(result[key], props[key]);
        continue;
      }
      if (key === "data-ownedby") {
        result[key] = ownedBy(result[key], props[key]);
        continue;
      }
      result[key] = props[key] !== void 0 ? props[key] : result[key];
    }
    for (let key in props) if (result[key] === void 0) result[key] = props[key];
    const symbols = Object.getOwnPropertySymbols(props);
    for (let symbol of symbols) result[symbol] = props[symbol];
  }
  return result;
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/memo.mjs
function memo(getDeps, fn, opts) {
  let deps = [];
  let result;
  return (depArgs) => {
    const newDeps = getDeps(depArgs);
    if (!(newDeps.length !== deps.length || newDeps.some((dep, index) => !isEqual(deps[index], dep)))) return result;
    deps = newDeps;
    result = fn(newDeps, depArgs);
    opts?.onChange?.(result);
    return result;
  };
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/replace-tracker.mjs
function createReplaceTracker() {
  const newest = /* @__PURE__ */ new Map();
  return {
    claim(key) {
      const token = Symbol(key);
      newest.set(key, token);
      return token;
    },
    isReplaced(key, token) {
      return newest.get(key) !== token;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/state.mjs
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
  const visit = (basePath, state2) => {
    index.set(basePath, state2);
    const stateId = state2.id;
    if (stateId) {
      if (idIndex.has(stateId)) invariant(`[zag-js] Duplicate state id: "${stateId}"`);
      idIndex.set(stateId, basePath);
    }
    const childStates = state2.states;
    if (!childStates) return;
    ensure(state2.initial, () => `[zag-js] Compound state "${basePath}" has child states but no "initial" property`);
    if (!(state2.initial in childStates)) invariant(`[zag-js] Compound state "${basePath}" has initial "${String(state2.initial)}" which is not a child state`);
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
function buildStateChain(machine, state2) {
  const stateIndex = ensureStateIndex(machine);
  const segments = toSegments(state2);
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
function getStateChain(machine, state2) {
  if (!state2) return EMPTY_CHAIN;
  let byState = chainCache.get(machine);
  if (!byState) chainCache.set(machine, byState = /* @__PURE__ */ new Map());
  let chain = byState.get(state2);
  if (!chain) {
    chain = buildStateChain(machine, state2);
    byState.set(state2, chain);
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
function findTransition(machine, state2, eventType) {
  const chain = getStateChain(machine, state2);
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
function tagsFor(machine, state2) {
  let byState = tagCache.get(machine);
  if (!byState) tagCache.set(machine, byState = /* @__PURE__ */ new Map());
  let tags = byState.get(state2);
  if (!tags) {
    const set = /* @__PURE__ */ new Set();
    for (const item of getStateChain(machine, state2)) {
      const list = item.state.tags;
      if (list) for (const tag of list) set.add(tag);
    }
    tags = set;
    byState.set(state2, tags);
  }
  return tags;
}
function hasTag(machine, state2, tag) {
  return tagsFor(machine, state2).has(tag);
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/create-machine.mjs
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
    guards: createGuards(),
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

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/types.mjs
var MachineStatus = /* @__PURE__ */ (function(MachineStatus2) {
  MachineStatus2["NotStarted"] = "Not Started";
  MachineStatus2["Started"] = "Started";
  MachineStatus2["Stopped"] = "Stopped";
  return MachineStatus2;
})({});
var INIT_STATE = "__init__";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPrimitive.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/raf.mjs
var AnimationFrame = class AnimationFrame2 {
  constructor() {
    _defineProperty(this, "id", null);
    _defineProperty(this, "fn_cleanup", void 0);
    _defineProperty(this, "cancel", () => {
      if (this.id !== null) {
        globalThis.cancelAnimationFrame(this.id);
        this.id = null;
      }
      this.fn_cleanup?.();
      this.fn_cleanup = void 0;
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
      this.fn_cleanup = fn?.();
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
  const set = /* @__PURE__ */ new Set();
  function raf2(fn2) {
    const id = globalThis.requestAnimationFrame(fn2);
    set.add(() => globalThis.cancelAnimationFrame(id));
  }
  raf2(() => raf2(fn));
  return function cleanup() {
    set.forEach((fn2) => fn2());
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/animation.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/shared.mjs
var clamp = (value) => Math.max(0, Math.min(1, value));
var wrap2 = (v, idx) => {
  return v.map((_, index) => v[(Math.max(idx, 0) + index) % v.length]);
};
var pipe = (...fns) => (arg) => fns.reduce((acc, fn) => fn(acc), arg);
var noop2 = () => void 0;
var isObject2 = (v) => typeof v === "object" && v !== null;
var MAX_Z_INDEX = 2147483647;
var dataAttr = (guard) => guard ? "" : void 0;
var ariaAttr = (guard) => guard ? "true" : void 0;
var BACKSLASH_RE = /\\/g;
var DOUBLE_QUOTE_RE = /"/g;
var cssesc = (value) => globalThis.CSS?.escape?.(value) ?? value.replace(BACKSLASH_RE, "\\\\").replace(DOUBLE_QUOTE_RE, '\\"');
var getByOwnerId = (id) => `[data-ownedby~="${cssesc(String(id))}"]`;
var isOwnedBy = (el, id) => !!el?.matches(getByOwnerId(id));

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/node.mjs
var ELEMENT_NODE = 1;
var DOCUMENT_NODE = 9;
var DOCUMENT_FRAGMENT_NODE = 11;
var isElement = (el) => isObject2(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isHTMLElement = (el) => isObject2(el) && el.nodeType === ELEMENT_NODE && typeof el.nodeName === "string";
var isDocument = (el) => isObject2(el) && el.nodeType === DOCUMENT_NODE;
var isWindow = (el) => isObject2(el) && el === el.window;
var getNodeName = (node) => {
  if (isHTMLElement(node)) return node.localName || "";
  return "#document";
};
function isRootElement(node) {
  return [
    "html",
    "body",
    "#document"
  ].includes(getNodeName(node));
}
var isNode = (el) => isObject2(el) && el.nodeType !== void 0;
var isShadowRoot = (el) => isNode(el) && el.nodeType === DOCUMENT_FRAGMENT_NODE && "host" in el;
var isInputElement = (el) => isHTMLElement(el) && el.localName === "input";
var isAnchorElement = (el) => !!el?.matches("a[href]");
var isElementVisible = (el) => {
  if (!isHTMLElement(el)) return false;
  return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
};
function isActiveElement(element) {
  if (!element) return false;
  return getActiveElement(element.getRootNode()) === element;
}
var TEXTAREA_SELECT_REGEX = /(textarea|select)/;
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
function getParentNode(node) {
  if (getNodeName(node) === "html") return node;
  const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
  return isShadowRoot(result) ? result.host : result;
}
function getRootNode(node) {
  let result;
  try {
    result = node.getRootNode({ composed: true });
    if (isDocument(result) || isShadowRoot(result)) return result;
  } catch {
  }
  return node.ownerDocument ?? document;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/computed-style.mjs
var styleCache = /* @__PURE__ */ new WeakMap();
function getComputedStyle(el) {
  if (!styleCache.has(el)) styleCache.set(el, getWindow(el).getComputedStyle(el));
  return styleCache.get(el);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/platform.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/caret.mjs
function isCaretAtStart(input) {
  if (!input) return false;
  try {
    return input.selectionStart === 0 && input.selectionEnd === 0;
  } catch {
    return input.value === "";
  }
}
function setCaretToEnd(input) {
  if (!input) return;
  try {
    if (input.ownerDocument.activeElement !== input) return;
    const len = input.value.length;
    input.setSelectionRange(len, len);
  } catch {
  }
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/controller.mjs
var INTERACTIVE_CONTAINER_ROLE = /* @__PURE__ */ new Set([
  "menu",
  "listbox",
  "dialog",
  "grid",
  "tree",
  "region",
  "application"
]);
var isInteractiveContainerRole = (role) => INTERACTIVE_CONTAINER_ROLE.has(role);
var getAriaControls = (element) => element.getAttribute("aria-controls")?.split(" ") || [];
function isControlledElement(container, element) {
  const visitedIds = /* @__PURE__ */ new Set();
  const rootNode = getRootNode(container);
  const checkElement = (searchRoot) => {
    const controllingElements = searchRoot.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id of controlledIds) {
        if (!id || visitedIds.has(id)) continue;
        visitedIds.add(id);
        const controlledElement = rootNode.getElementById(id);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && isInteractiveContainerRole(role) && !modal) {
            if (controlledElement === element || controlledElement.contains(element)) return true;
            if (checkElement(controlledElement)) return true;
          }
        }
      }
    }
    return false;
  };
  return checkElement(container);
}
function findControlledElements(searchRoot, callback) {
  const rootNode = getRootNode(searchRoot);
  const visitedIds = /* @__PURE__ */ new Set();
  const findRecursive = (root) => {
    const controllingElements = root.querySelectorAll("[aria-controls]");
    for (const controller of controllingElements) {
      if (controller.getAttribute("aria-expanded") !== "true") continue;
      const controlledIds = getAriaControls(controller);
      for (const id of controlledIds) {
        if (!id || visitedIds.has(id)) continue;
        visitedIds.add(id);
        const controlledElement = rootNode.getElementById(id);
        if (controlledElement) {
          const role = controlledElement.getAttribute("role");
          const modal = controlledElement.getAttribute("aria-modal") === "true";
          if (role && INTERACTIVE_CONTAINER_ROLE.has(role) && !modal) {
            callback(controlledElement);
            findRecursive(controlledElement);
          }
        }
      }
    }
  };
  findRecursive(searchRoot);
}
function getControlledElements(container) {
  const controlledElements = /* @__PURE__ */ new Set();
  findControlledElements(container, (controlledElement) => {
    if (!container.contains(controlledElement)) controlledElements.add(controlledElement);
  });
  return Array.from(controlledElements);
}
function isInteractiveContainerElement(element) {
  const role = element.getAttribute("role");
  return Boolean(role && INTERACTIVE_CONTAINER_ROLE.has(role));
}
function isControllerElement(element) {
  return element.hasAttribute("aria-controls") && element.getAttribute("aria-expanded") === "true";
}
function hasControllerElements(element) {
  if (isControllerElement(element)) return true;
  return Boolean(element.querySelector?.('[aria-controls][aria-expanded="true"]'));
}
function isControlledByExpandedController(element) {
  if (!element.id) return false;
  const rootNode = getRootNode(element);
  const escapedId = CSS.escape(element.id);
  const selector = `[aria-controls~="${escapedId}"][aria-expanded="true"], [aria-controls="${escapedId}"][aria-expanded="true"]`;
  const controller = rootNode.querySelector(selector);
  return Boolean(controller && isInteractiveContainerElement(element));
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/cursor.mjs
function recordCursor(inputEl) {
  if (!inputEl || !isActiveElement(inputEl)) return;
  try {
    const { selectionStart: start, selectionEnd: end, value } = inputEl;
    if (start == null || end == null) return void 0;
    return {
      start,
      end,
      value
    };
  } catch {
    return;
  }
}
function restoreCursor(inputEl, selection) {
  if (!inputEl || !isActiveElement(inputEl)) return;
  if (!selection) {
    const len = inputEl.value.length;
    inputEl.setSelectionRange(len, len);
    return;
  }
  try {
    const newValue = inputEl.value;
    const { start, end, value: oldValue } = selection;
    if (newValue === oldValue) {
      inputEl.setSelectionRange(start, end);
      return;
    }
    const newStart = getNextCursorPosition(oldValue, newValue, start);
    const newEnd = start === end ? newStart : getNextCursorPosition(oldValue, newValue, end);
    const clampedStart = Math.max(0, Math.min(newStart, newValue.length));
    const clampedEnd = Math.max(clampedStart, Math.min(newEnd, newValue.length));
    inputEl.setSelectionRange(clampedStart, clampedEnd);
  } catch {
    const len = inputEl.value.length;
    inputEl.setSelectionRange(len, len);
  }
}
function getNextCursorPosition(oldValue, newValue, oldPosition) {
  const beforeCursor = oldValue.slice(0, oldPosition);
  const afterCursor = oldValue.slice(oldPosition);
  let prefixLength = 0;
  const maxPrefixLength = Math.min(beforeCursor.length, newValue.length);
  for (let i = 0; i < maxPrefixLength; i++) if (beforeCursor[i] === newValue[i]) prefixLength = i + 1;
  else break;
  let suffixLength = 0;
  const maxSuffixLength = Math.min(afterCursor.length, newValue.length - prefixLength);
  for (let i = 0; i < maxSuffixLength; i++) {
    const oldIndex = afterCursor.length - 1 - i;
    const newIndex = newValue.length - 1 - i;
    if (afterCursor[oldIndex] === newValue[newIndex]) suffixLength = i + 1;
    else break;
  }
  if (beforeCursor.length > 0 && prefixLength >= beforeCursor.length) return prefixLength;
  if (suffixLength >= afterCursor.length) return newValue.length - suffixLength;
  if (prefixLength > 0) return prefixLength;
  if (suffixLength > 0) return newValue.length - suffixLength;
  if (oldPosition === 0 && prefixLength === 0 && suffixLength === 0) return newValue.length;
  if (oldValue.length > 0) {
    const ratio = oldPosition / oldValue.length;
    return Math.round(ratio * newValue.length);
  }
  return newValue.length;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/data-url.mjs
function getDataUrl(svg, opts) {
  const { type, quality = 0.92, background, size } = opts;
  if (!svg) throw new Error("[zag-js > getDataUrl]: Could not find the svg element");
  const win = getWindow(svg);
  const doc = win.document;
  const svgBounds = size ?? svg.getBoundingClientRect();
  const svgClone = svg.cloneNode(true);
  if (!svgClone.hasAttribute("viewBox")) svgClone.setAttribute("viewBox", `0 0 ${svgBounds.width} ${svgBounds.height}`);
  const source = '<?xml version="1.0" standalone="no"?>\r\n' + new win.XMLSerializer().serializeToString(svgClone);
  const svgString = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
  if (type === "image/svg+xml") return Promise.resolve(svgString).then((str) => {
    svgClone.remove();
    return str;
  });
  const dpr = win.devicePixelRatio || 1;
  const canvas = doc.createElement("canvas");
  const image = new win.Image();
  image.src = svgString;
  canvas.width = svgBounds.width * dpr;
  canvas.height = svgBounds.height * dpr;
  const context = canvas.getContext("2d");
  if (type === "image/jpeg" || background) {
    context.fillStyle = background || "white";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  return new Promise((resolve) => {
    image.onload = () => {
      context?.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL(type, quality));
      svgClone.remove();
    };
  });
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/event.mjs
function getBeforeInputValue(event) {
  const { selectionStart, selectionEnd, value } = event.currentTarget;
  const data = event.data;
  return value.slice(0, selectionStart) + (data ?? "") + value.slice(selectionEnd);
}
function getComposedPath(event) {
  return event.composedPath?.() ?? event.nativeEvent?.composedPath?.();
}
function getEventTarget(event) {
  return getComposedPath(event)?.[0] ?? event.target;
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
function isVirtualClick(e) {
  if (e.pointerType === "" && e.isTrusted) return true;
  if (isAndroid() && e.pointerType) return e.type === "click" && e.buttons === 1;
  return e.detail === 0 && !e.pointerType;
}
var isLeftClick = (e) => e.button === 0;
var isContextMenuEvent = (e) => {
  return e.button === 2 || isMac() && e.ctrlKey && e.button === 0;
};
var isModifierKey = (e) => e.ctrlKey || e.altKey || e.metaKey;
var isTouchEvent = (event) => "touches" in event && event.touches.length > 0;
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
  let key = event.key;
  key = keyMap[key] ?? key;
  if (dir === "rtl" && orientation === "horizontal" && key in rtlKeyMap) key = rtlKeyMap[key];
  return key;
}
function getNativeEvent(event) {
  return event.nativeEvent ?? event;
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
function getEventStepValue(event, options) {
  const { step, largeStep, smallStep } = options;
  const isArrowKey = arrowKeys.has(event.key);
  if (smallStep != null && event.altKey && isArrowKey) return smallStep;
  return pageKeys.has(event.key) || event.shiftKey && isArrowKey ? largeStep : step;
}
function getEventPoint(event, type = "client") {
  const point = isTouchEvent(event) ? event.touches[0] || event.changedTouches[0] : event;
  return {
    x: point[`${type}X`],
    y: point[`${type}Y`]
  };
}
var addDomEvent = (target, eventName, handler, options) => {
  const node = typeof target === "function" ? target() : target;
  node?.addEventListener(eventName, handler, options);
  return () => {
    node?.removeEventListener(eventName, handler, options);
  };
};

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/mutation-observer.mjs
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
  const key = JSON.stringify(config);
  return { observe(target, listener) {
    const win = getWindow(target);
    if (typeof win.MutationObserver !== "function") return noop2;
    const configurations = targets.get(target) ?? /* @__PURE__ */ new Map();
    let entry = configurations.get(key);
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
      configurations.set(key, entry);
      targets.set(target, configurations);
    }
    const callback = (records) => listener(records);
    entry.listeners.add(callback);
    return () => {
      if (!entry.listeners.delete(callback) || entry.listeners.size > 0) return;
      entry.observer.disconnect();
      configurations.delete(key);
      if (configurations.size === 0) targets.delete(target);
    };
  } };
}
function observeAttributesImpl(node, options) {
  if (!node) return;
  const { attributes, callback: fn } = options;
  const obs = new (node.ownerDocument.defaultView || window).MutationObserver((changes) => {
    for (const change of changes) if (change.type === "attributes" && change.attributeName && attributes.includes(change.attributeName)) fn(change);
  });
  obs.observe(node, {
    attributes: true,
    attributeFilter: attributes
  });
  return () => obs.disconnect();
}
function observeAttributes(nodeOrFn, options) {
  const { defer: defer2 } = options;
  const func = defer2 ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const node = typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
    cleanups.push(observeAttributesImpl(node, options));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}
function observeChildrenImpl(node, options) {
  const { callback: fn, defer: _defer, ...observerInit } = options;
  if (!node) return;
  const obs = new (node.ownerDocument.defaultView || window).MutationObserver(fn);
  obs.observe(node, {
    childList: true,
    subtree: true,
    ...observerInit
  });
  return () => obs.disconnect();
}
function observeChildren(nodeOrFn, options) {
  const { defer: defer2 } = options;
  const func = defer2 ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const node = typeof nodeOrFn === "function" ? nodeOrFn() : nodeOrFn;
    cleanups.push(observeChildrenImpl(node, options));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/form.mjs
function getDescriptor(el, options) {
  const { type = "HTMLInputElement", property = "value" } = options;
  const proto = getWindow(el)[type].prototype;
  return Object.getOwnPropertyDescriptor(proto, property) ?? {};
}
function getElementType(el) {
  if (el.localName === "input") return "HTMLInputElement";
  if (el.localName === "textarea") return "HTMLTextAreaElement";
  if (el.localName === "select") return "HTMLSelectElement";
}
function setElementValue(el, value, property = "value") {
  if (!el) return;
  const type = getElementType(el);
  if (type) getDescriptor(el, {
    type,
    property
  }).set?.call(el, value);
  el.setAttribute(property, value);
}
function setElementChecked(el, checked) {
  if (!el) return;
  getDescriptor(el, {
    type: "HTMLInputElement",
    property: "checked"
  }).set?.call(el, checked);
  if (checked) el.setAttribute("checked", "");
  else el.removeAttribute("checked");
}
function dispatchInputValueEvent(el, options) {
  const { value, bubbles = true } = options;
  if (!el) return;
  const win = getWindow(el);
  if (!(el instanceof win.HTMLInputElement)) return;
  setElementValue(el, `${value}`);
  const event = new win.Event("input", { bubbles });
  el.dispatchEvent(markAsInternalChangeEvent(event));
}
function dispatchInputCheckedEvent(el, options) {
  const { checked, bubbles = true } = options;
  if (!el) return;
  const win = getWindow(el);
  if (!(el instanceof win.HTMLInputElement)) return;
  setElementChecked(el, checked);
  const event = new win.Event("click", { bubbles });
  el.dispatchEvent(markAsInternalChangeEvent(event));
}
function isFormElement(el) {
  return el.matches("textarea, input, select, button");
}
function trackFormReset(el, callback) {
  if (!el) return;
  const form = isFormElement(el) ? el.form : el.closest("form");
  const onReset = (e) => {
    if (e.defaultPrevented) return;
    callback();
  };
  form?.addEventListener("reset", onReset, { passive: true });
  return () => form?.removeEventListener("reset", onReset);
}
var fieldsetDisabledObserver = /* @__PURE__ */ createSharedMutationObserver({ attributeFilter: ["disabled"] });
function trackFieldsetDisabled(el, callback) {
  const fieldset = el?.closest("fieldset");
  if (!fieldset) return;
  const sync = () => callback(fieldset.matches(":disabled"));
  sync();
  const cleanups = [];
  for (let node = fieldset; node; node = node.parentElement?.closest("fieldset") ?? null) cleanups.push(fieldsetDisabledObserver.observe(node, sync));
  return () => cleanups.forEach((cleanup) => cleanup());
}
function trackFormControl(el, options) {
  if (!el) return;
  const { onFieldsetDisabledChange, onFormReset } = options;
  const cleanups = [trackFormReset(el, onFormReset), trackFieldsetDisabled(el, onFieldsetDisabledChange)];
  return () => cleanups.forEach((cleanup) => cleanup?.());
}
var INTERNAL_CHANGE_EVENT = Symbol.for("zag.changeEvent");
function isInternalChangeEvent(e) {
  return Object.prototype.hasOwnProperty.call(e, INTERNAL_CHANGE_EVENT);
}
function markAsInternalChangeEvent(event) {
  if (isInternalChangeEvent(event)) return event;
  Object.defineProperty(event, INTERNAL_CHANGE_EVENT, { value: true });
  return event;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/tabbable.mjs
var isFrame = (el) => isHTMLElement(el) && el.tagName === "IFRAME";
var NATURALLY_TABBABLE_REGEX = /^(audio|video|details)$/;
function parseTabIndex(el) {
  const attr = el.getAttribute("tabindex");
  if (!attr) return NaN;
  return parseInt(attr, 10);
}
var hasTabIndex = (el) => !Number.isNaN(parseTabIndex(el));
var hasNegativeTabIndex = (el) => parseTabIndex(el) < 0;
function isRadioInput(element) {
  return isInputElement(element) && element.type === "radio";
}
function isTabbableRadio(element) {
  if (!isRadioInput(element) || !element.name) return true;
  if (element.checked) return true;
  const selector = `input[type="radio"][name="${CSS.escape(element.name)}"]`;
  const scope = element.form ?? element.ownerDocument;
  const group = Array.from(scope.querySelectorAll(selector)).filter((radio) => radio.form === element.form && isFocusable(radio));
  const checked = group.find((radio) => radio.checked);
  if (checked) return checked === element;
  return group[0] === element;
}
function getShadowRootForNode(element, getShadowRoot) {
  if (!getShadowRoot) return null;
  if (getShadowRoot === true) return element.shadowRoot || null;
  const result = getShadowRoot(element);
  return (result === true ? element.shadowRoot : result) || null;
}
function collectElementsWithShadowDOM(elements, getShadowRoot, filterFn) {
  const allElements = [...elements];
  const toProcess = [...elements];
  const processed = /* @__PURE__ */ new Set();
  const positionMap = /* @__PURE__ */ new Map();
  elements.forEach((el, i) => positionMap.set(el, i));
  let processIndex = 0;
  while (processIndex < toProcess.length) {
    const element = toProcess[processIndex++];
    if (!element || processed.has(element)) continue;
    processed.add(element);
    const shadowRoot = getShadowRootForNode(element, getShadowRoot);
    if (shadowRoot) {
      const shadowElements = Array.from(shadowRoot.querySelectorAll(focusableSelector)).filter(filterFn);
      const hostIndex = positionMap.get(element);
      if (hostIndex !== void 0) {
        const insertPosition = hostIndex + 1;
        allElements.splice(insertPosition, 0, ...shadowElements);
        shadowElements.forEach((el, i) => {
          positionMap.set(el, insertPosition + i);
        });
        for (let i = insertPosition + shadowElements.length; i < allElements.length; i++) positionMap.set(allElements[i], i);
      } else {
        const insertPosition = allElements.length;
        allElements.push(...shadowElements);
        shadowElements.forEach((el, i) => {
          positionMap.set(el, insertPosition + i);
        });
      }
      toProcess.push(...shadowElements);
    }
  }
  return allElements;
}
var focusableSelector = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false']), details > summary:first-of-type";
var getFocusables = (container, options = {}) => {
  if (!container) return [];
  const { includeContainer = false, getShadowRoot } = options;
  const elements = Array.from(container.querySelectorAll(focusableSelector));
  if ((includeContainer == true || includeContainer == "if-empty" && elements.length === 0) && isHTMLElement(container) && isFocusable(container)) elements.unshift(container);
  const focusableElements = [];
  for (const element of elements) {
    if (!isFocusable(element)) continue;
    if (isFrame(element) && element.contentDocument) {
      const frameBody = element.contentDocument.body;
      focusableElements.push(...getFocusables(frameBody, { getShadowRoot }));
      continue;
    }
    focusableElements.push(element);
  }
  if (getShadowRoot) return collectElementsWithShadowDOM(focusableElements, getShadowRoot, isFocusable);
  return focusableElements;
};
function isFocusable(element) {
  if (!isHTMLElement(element) || element.closest("[inert]")) return false;
  return element.matches(focusableSelector) && isElementVisible(element);
}
function getFocusTarget(root, target) {
  let el = target;
  while (el) {
    if (el === root || isFocusable(el)) return el;
    el = el.parentElement;
  }
  return null;
}
function getTabbables(container, options = {}) {
  if (!container) return [];
  const { includeContainer, getShadowRoot } = options;
  const elements = Array.from(container.querySelectorAll(focusableSelector));
  if (includeContainer && isTabbable(container)) elements.unshift(container);
  const tabbableElements = [];
  for (const element of elements) {
    if (!isTabbable(element)) continue;
    if (isFrame(element) && element.contentDocument) {
      const frameBody = element.contentDocument.body;
      tabbableElements.push(...getTabbables(frameBody, { getShadowRoot }));
      continue;
    }
    tabbableElements.push(element);
  }
  if (getShadowRoot) {
    const allElements = collectElementsWithShadowDOM(tabbableElements, getShadowRoot, isTabbable);
    if (!allElements.length && includeContainer) return elements;
    return allElements;
  }
  if (!tabbableElements.length && includeContainer) return elements;
  return tabbableElements;
}
function isTabbable(el) {
  if (isHTMLElement(el) && el.tabIndex > 0) return true;
  if (!isFocusable(el) || hasNegativeTabIndex(el)) return false;
  return isTabbableRadio(el);
}
function isInteractiveDescendant(container, target) {
  if (!container || !isElement(target) || !contains(container, target)) return false;
  let el = target;
  while (el && el !== container) {
    if (isTabbable(el)) return true;
    el = getParentElement(el);
  }
  return false;
}
function getTabbableEdges(container, options = {}) {
  const elements = getTabbables(container, options);
  return [elements[0] || null, elements[elements.length - 1] || null];
}
function getAdjacentTabbable(el, options = {}) {
  if (!el) return null;
  const { exclude, backward, getShadowRoot } = options;
  const tabbables = getTabbables(el.ownerDocument.body, { getShadowRoot });
  const index = tabbables.indexOf(el);
  if (index === -1) return null;
  const excluded = Array.isArray(exclude) ? exclude : [exclude];
  const step = backward ? -1 : 1;
  for (let i = index + step; i >= 0 && i < tabbables.length; i += step) {
    const el2 = tabbables[i];
    if (excluded.some((node) => contains(node, el2))) continue;
    if (el2.closest("[aria-hidden=true]")) continue;
    return el2;
  }
  return null;
}
function getTabIndex(node) {
  if (node.tabIndex < 0) {
    if ((NATURALLY_TABBABLE_REGEX.test(node.localName) || isEditableElement(node)) && !hasTabIndex(node)) return 0;
  }
  return node.tabIndex;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/initial-focus.mjs
function getInitialFocus(options) {
  const { root, getInitialEl, filter, enabled = true } = options;
  if (!enabled) return false;
  let node = typeof getInitialEl === "function" ? getInitialEl() : getInitialEl;
  if (node === false) return false;
  node || (node = root?.matches("[data-autofocus],[autofocus]") ? root : root?.querySelector("[data-autofocus],[autofocus]"));
  if (!node) node = getTabbables(root).filter((el) => filter ? filter(el) : true).find((el) => !el.hasAttribute("data-no-autofocus"));
  return node || root || void 0;
}
function isValidTabEvent(event) {
  const container = event.currentTarget;
  if (!container) return false;
  const [firstTabbable, lastTabbable] = getTabbableEdges(container);
  if (isActiveElement(firstTabbable) && event.shiftKey) return false;
  if (isActiveElement(lastTabbable) && !event.shiftKey) return false;
  if (!firstTabbable && !lastTabbable) return false;
  return true;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/navigate.mjs
function getModifierKeys(event) {
  return {
    metaKey: !!event?.metaKey,
    ctrlKey: !!event?.ctrlKey,
    shiftKey: !!event?.shiftKey,
    altKey: !!event?.altKey
  };
}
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/overflow.mjs
function getNearestOverflowAncestor(el) {
  const parentNode = getParentNode(el);
  if (isRootElement(parentNode)) return getDocument(parentNode).body;
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
  return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(el, list = []) {
  const scrollableAncestor = getNearestOverflowAncestor(el);
  const isBody = scrollableAncestor === el.ownerDocument.body;
  const win = getWindow(scrollableAncestor);
  if (isBody) return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : []);
  return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, []));
}
var OVERFLOW_RE = /auto|scroll|overlay|hidden|clip/;
var nonOverflowValues = /* @__PURE__ */ new Set(["inline", "contents"]);
function isOverflowElement(el) {
  const { overflow, overflowX, overflowY, display } = getWindow(el).getComputedStyle(el);
  return OVERFLOW_RE.test(overflow + overflowY + overflowX) && !nonOverflowValues.has(display);
}
var SCROLL_RE = /auto|scroll|overlay|hidden/;
function isScrollable(el, options = {}) {
  const { axis } = options;
  const { overflowX, overflowY } = getWindow(el).getComputedStyle(el);
  const x = axis !== "y" && SCROLL_RE.test(overflowX) && el.scrollWidth > el.clientWidth;
  const y = axis !== "x" && SCROLL_RE.test(overflowY) && el.scrollHeight > el.clientHeight;
  return x || y;
}
var SCROLLABLE_RE = /auto|scroll/;
function getNearestScrollableAncestor(el) {
  const parent = getParentNode(el);
  if (isRootElement(parent)) return null;
  if (isHTMLElement(parent)) {
    const { overflow, overflowX, overflowY } = getWindow(parent).getComputedStyle(parent);
    if (SCROLLABLE_RE.test(overflow + overflowX + overflowY) && isScrollable(parent)) return parent;
  }
  return getNearestScrollableAncestor(parent);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/point.mjs
function getRelativePoint(point, element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  const offset = {
    x: point.x - left,
    y: point.y - top
  };
  const percent = {
    x: clamp(offset.x / width),
    y: clamp(offset.y / height)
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/pointer-lock.mjs
function requestPointerLock(doc, fn) {
  const body = doc.body;
  const supported = "pointerLockElement" in doc || "mozPointerLockElement" in doc;
  const isLocked = () => !!doc.pointerLockElement;
  function onPointerChange() {
    fn?.(isLocked());
  }
  function onPointerError(event) {
    if (isLocked()) fn?.(false);
    console.error("PointerLock error occurred:", event);
    doc.exitPointerLock();
  }
  if (!supported) return;
  try {
    body.requestPointerLock();
  } catch {
  }
  const cleanup = [addDomEvent(doc, "pointerlockchange", onPointerChange, false), addDomEvent(doc, "pointerlockerror", onPointerError, false)];
  return () => {
    cleanup.forEach((cleanup2) => cleanup2());
    doc.exitPointerLock();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/text-selection.mjs
var state = "default";
var userSelect = "";
var elementMap = /* @__PURE__ */ new WeakMap();
function disableTextSelectionImpl(options = {}) {
  const { target, doc } = options;
  const docNode = doc ?? document;
  const rootEl = docNode.documentElement;
  if (isIos()) {
    if (state === "default") {
      userSelect = rootEl.style.webkitUserSelect;
      rootEl.style.webkitUserSelect = "none";
    }
    state = "disabled";
  } else if (target) {
    elementMap.set(target, target.style.userSelect);
    target.style.userSelect = "none";
  }
  return () => restoreTextSelection({
    target,
    doc: docNode
  });
}
function restoreTextSelection(options = {}) {
  const { target, doc } = options;
  const rootEl = (doc ?? document).documentElement;
  if (isIos()) {
    if (state !== "disabled") return;
    state = "restoring";
    setTimeout(() => {
      nextTick(() => {
        if (state === "restoring") {
          if (rootEl.style.webkitUserSelect === "none") rootEl.style.webkitUserSelect = userSelect || "";
          userSelect = "";
          state = "default";
        }
      });
    }, 300);
  } else if (target && elementMap.has(target)) {
    const prevUserSelect = elementMap.get(target);
    if (target.style.userSelect === "none") target.style.userSelect = prevUserSelect ?? "";
    if (target.getAttribute("style") === "") target.removeAttribute("style");
    elementMap.delete(target);
  }
}
function disableTextSelection(options = {}) {
  const { defer: defer2, target, ...restOptions } = options;
  const func = defer2 ? raf : (v) => v();
  const cleanups = [];
  cleanups.push(func(() => {
    const node = typeof target === "function" ? target() : target;
    cleanups.push(disableTextSelectionImpl({
      ...restOptions,
      target: node
    }));
  }));
  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/pointer-move.mjs
function trackPointerMove(doc, handlers) {
  const { onPointerMove, onPointerUp } = handlers;
  const handleMove = (event) => {
    const point = getEventPoint(event);
    if (Math.sqrt(point.x ** 2 + point.y ** 2) < (event.pointerType === "touch" ? 10 : 5)) return;
    if (event.pointerType === "mouse" && event.buttons === 0) {
      handleUp(event);
      return;
    }
    onPointerMove({
      point,
      event
    });
  };
  const handleUp = (event) => {
    const point = getEventPoint(event);
    onPointerUp({
      point,
      event
    });
  };
  const cleanups = [
    addDomEvent(doc, "pointermove", handleMove, false),
    addDomEvent(doc, "pointerup", handleUp, false),
    addDomEvent(doc, "pointercancel", handleUp, false),
    addDomEvent(doc, "contextmenu", handleUp, false),
    disableTextSelection({ doc })
  ];
  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/press.mjs
function trackPress(options) {
  const { pointerNode, keyboardNode = pointerNode, onPress, onPressStart, onPressEnd, isValidKey = (e) => e.key === "Enter" } = options;
  if (!pointerNode) return noop2;
  const win = getWindow(pointerNode);
  let removeStartListeners = noop2;
  let removeEndListeners = noop2;
  let removeAccessibleListeners = noop2;
  const getInfo = (event) => ({
    point: getEventPoint(event),
    event
  });
  function startPress(event) {
    onPressStart?.(getInfo(event));
  }
  function cancelPress(event) {
    onPressEnd?.(getInfo(event));
  }
  const startPointerPress = (startEvent) => {
    removeEndListeners();
    const endPointerPress = (endEvent) => {
      const target = getEventTarget(endEvent);
      if (contains(pointerNode, target)) onPress?.(getInfo(endEvent));
      else onPressEnd?.(getInfo(endEvent));
    };
    const removePointerUpListener = addDomEvent(win, "pointerup", endPointerPress, {
      passive: !onPress,
      once: true
    });
    const removePointerCancelListener = addDomEvent(win, "pointercancel", cancelPress, {
      passive: !onPressEnd,
      once: true
    });
    removeEndListeners = pipe(removePointerUpListener, removePointerCancelListener);
    if (isActiveElement(keyboardNode) && startEvent.pointerType === "mouse") startEvent.preventDefault();
    startPress(startEvent);
  };
  const removePointerListener = addDomEvent(pointerNode, "pointerdown", startPointerPress, { passive: !onPressStart });
  const removeFocusListener = addDomEvent(keyboardNode, "focus", startAccessiblePress);
  removeStartListeners = pipe(removePointerListener, removeFocusListener);
  function startAccessiblePress() {
    const handleKeydown = (keydownEvent) => {
      if (!isValidKey(keydownEvent)) return;
      const handleKeyup = (keyupEvent) => {
        if (!isValidKey(keyupEvent)) return;
        const evt = new win.PointerEvent("pointerup");
        const info = getInfo(evt);
        onPress?.(info);
        onPressEnd?.(info);
      };
      removeEndListeners();
      removeEndListeners = addDomEvent(keyboardNode, "keyup", handleKeyup);
      startPress(new win.PointerEvent("pointerdown"));
    };
    const handleBlur = () => {
      cancelPress(new win.PointerEvent("pointercancel"));
    };
    const removeKeydownListener = addDomEvent(keyboardNode, "keydown", handleKeydown);
    const removeBlurListener = addDomEvent(keyboardNode, "blur", handleBlur);
    removeAccessibleListeners = pipe(removeKeydownListener, removeBlurListener);
  }
  return () => {
    removeStartListeners();
    removeEndListeners();
    removeAccessibleListeners();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/query.mjs
function queryAll(root, selector) {
  return Array.from(root?.querySelectorAll(selector) ?? []);
}
function query(root, selector) {
  return root?.querySelector(selector) ?? null;
}
var defaultItemToId = (v) => v.id;
function itemById(v, id, itemToId = defaultItemToId) {
  return v.find((item) => itemToId(item) === id);
}
function indexOfId(v, id, itemToId = defaultItemToId) {
  const item = itemById(v, id, itemToId);
  return item ? v.indexOf(item) : -1;
}
function nextById(v, id, loop = true) {
  let idx = indexOfId(v, id);
  idx = loop ? (idx + 1) % v.length : Math.min(idx + 1, v.length - 1);
  return v[idx];
}
function prevById(v, id, loop = true) {
  let idx = indexOfId(v, id);
  if (idx === -1) return loop ? v[v.length - 1] : null;
  idx = loop ? (idx - 1 + v.length) % v.length : Math.max(0, idx - 1);
  return v[idx];
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/relative-direction.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/resize-observer.mjs
function createSharedResizeObserver(options) {
  const listeners = /* @__PURE__ */ new WeakMap();
  let observer;
  const entries = /* @__PURE__ */ new WeakMap();
  const getObserver = (win) => {
    if (observer) return observer;
    observer = new win.ResizeObserver((observedEntries) => {
      for (const entry of observedEntries) {
        entries.set(entry.target, entry);
        const elementListeners = listeners.get(entry.target);
        if (elementListeners) for (const listener of elementListeners) listener(entry);
      }
    });
    return observer;
  };
  const observe = (element, listener) => {
    const win = getWindow(element);
    if (typeof win.ResizeObserver !== "function") return noop2;
    let elementListeners = listeners.get(element) || /* @__PURE__ */ new Set();
    elementListeners.add(listener);
    listeners.set(element, elementListeners);
    getObserver(win).observe(element, options);
    return () => {
      const elementListeners2 = listeners.get(element);
      if (!elementListeners2) return;
      elementListeners2.delete(listener);
      if (elementListeners2.size === 0) {
        listeners.delete(element);
        getObserver(win).unobserve(element);
      }
    };
  };
  const unobserve = (element) => {
    listeners.delete(element);
    observer?.unobserve(element);
  };
  return {
    observe,
    unobserve
  };
}
var resizeObserverContentBox = /* @__PURE__ */ createSharedResizeObserver({ box: "content-box" });
var resizeObserverBorderBox = /* @__PURE__ */ createSharedResizeObserver({ box: "border-box" });

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/scale.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/timeout.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/scroll.mjs
function scrollIntoView(el, options) {
  const { rootEl, ...scrollOptions } = options || {};
  if (!el || !rootEl) return;
  if (!isScrollable(rootEl)) return;
  el.scrollIntoView(scrollOptions);
}
function getNearestScrollOffset(el, options) {
  const { rootEl } = options || {};
  if (!el || !rootEl || !rootEl.contains(el)) return null;
  const win = getWindow(rootEl);
  const rootRect = rootEl.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  const rootStyle = win.getComputedStyle(rootEl);
  const elStyle = win.getComputedStyle(el);
  const scaleX = rootEl.offsetWidth ? rootRect.width / rootEl.offsetWidth : 1;
  const scaleY = rootEl.offsetHeight ? rootRect.height / rootEl.offsetHeight : 1;
  const { clientTop, clientLeft, clientWidth, clientHeight } = rootEl;
  const deltaY = alignNearest(clientTop + getLength(rootStyle.scrollPaddingTop, clientHeight), clientTop + clientHeight - getLength(rootStyle.scrollPaddingBottom, clientHeight), (elRect.top - rootRect.top) / scaleY - getNumericStyle(elStyle.scrollMarginTop), (elRect.bottom - rootRect.top) / scaleY + getNumericStyle(elStyle.scrollMarginBottom));
  const deltaX = alignNearest(clientLeft + getLength(rootStyle.scrollPaddingLeft, clientWidth), clientLeft + clientWidth - getLength(rootStyle.scrollPaddingRight, clientWidth), (elRect.left - rootRect.left) / scaleX - getNumericStyle(elStyle.scrollMarginLeft), (elRect.right - rootRect.left) / scaleX + getNumericStyle(elStyle.scrollMarginRight));
  if (deltaX === 0 && deltaY === 0) return null;
  return {
    top: rootEl.scrollTop + deltaY,
    left: rootEl.scrollLeft + deltaX
  };
}
function scrollToNearest(el, options) {
  const { rootEl } = options || {};
  const offset = getNearestScrollOffset(el, { rootEl });
  if (!rootEl || !offset) return false;
  let behavior = options?.behavior;
  if (behavior === "smooth" && prefersReducedMotion(rootEl)) behavior = "instant";
  rootEl.scrollTo({
    ...offset,
    ...behavior && { behavior }
  });
  return true;
}
function alignNearest(viewStart, viewEnd, start, end) {
  if (start < viewStart && end > viewEnd) return 0;
  const isLarger = end - start > viewEnd - viewStart;
  if (start < viewStart) return isLarger ? end - viewEnd : start - viewStart;
  if (end > viewEnd) return isLarger ? start - viewStart : end - viewEnd;
  return 0;
}
var prefersReducedMotion = (el) => !!getWindow(el).matchMedia?.("(prefers-reduced-motion: reduce)").matches;
var getNumericStyle = (value) => {
  const numericValue = Number.parseFloat(value);
  return Number.isNaN(numericValue) ? 0 : numericValue;
};
var getLength = (value, basis) => {
  const numericValue = getNumericStyle(value);
  return value.trim().endsWith("%") ? numericValue * basis / 100 : numericValue;
};
function trackScrollEnd(target, fn, options = {}) {
  const { delay = 150, immediate = false, capture = false, timeout = Timeout.create() } = options;
  const restart = () => timeout.start(delay, fn);
  if (immediate) restart();
  const cleanup = addDomEvent(target, "scroll", restart, {
    capture,
    passive: true
  });
  return () => {
    cleanup();
    timeout.cancel();
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/searchable.mjs
var collator;
var getCollator = () => collator ?? (collator = new Intl.Collator(void 0, {
  usage: "search",
  sensitivity: "base"
}));
var normalize = (str) => str.normalize("NFC").trim();
var getValueText = (el) => {
  return normalize(el.dataset?.valuetext ?? el.textContent ?? "");
};
var match2 = (valueText, query2) => {
  const text = query2.normalize("NFC");
  return getCollator().compare(valueText.slice(0, text.length), text) === 0;
};
function getByText(v, text, currentId, itemToId = defaultItemToId) {
  const index = currentId ? indexOfId(v, currentId, itemToId) : -1;
  let items = currentId ? wrap2(v, index) : v;
  if (text.length === 1) items = items.filter((item) => itemToId(item) !== currentId);
  return items.find((item) => match2(getValueText(item), text));
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/set.mjs
function setAttribute(el, attr, v) {
  const prev2 = el.getAttribute(attr);
  const exists = prev2 != null;
  if (prev2 === v) return noop2;
  el.setAttribute(attr, v);
  return () => {
    if (!exists) el.removeAttribute(attr);
    else el.setAttribute(attr, prev2);
  };
}
function setStyle(el, style) {
  if (!el) return noop2;
  const prev2 = Object.keys(style).reduce((acc, key) => {
    acc[key] = el.style.getPropertyValue(key);
    return acc;
  }, {});
  if (isEqual2(prev2, style)) return noop2;
  Object.assign(el.style, style);
  return () => {
    Object.assign(el.style, prev2);
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function setStyleProperty(el, prop, value) {
  if (!el) return noop2;
  const prev2 = el.style.getPropertyValue(prop);
  if (prev2 === value) return noop2;
  el.style.setProperty(prop, value);
  return () => {
    el.style.setProperty(prop, prev2);
    if (el.style.length === 0) el.removeAttribute("style");
  };
}
function isEqual2(a, b) {
  return Object.keys(a).every((key) => a[key] === b[key]);
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/typeahead.mjs
function getByTypeaheadImpl(baseItems, options) {
  const { state: state2, activeId, key, timeout = 350, itemToId } = options;
  const search = state2.keysSoFar + key;
  const query2 = search.length > 1 && Array.from(search).every((char) => char === search[0]) ? search[0] : search;
  let items = baseItems.slice();
  const next2 = getByText(items, query2, activeId, itemToId);
  function cleanup() {
    clearTimeout(state2.timer);
    state2.timer = -1;
  }
  function update(value) {
    state2.keysSoFar = value;
    cleanup();
    if (value !== "") state2.timer = +setTimeout(() => {
      update("");
      cleanup();
    }, timeout);
  }
  update(search);
  return next2;
}
var getByTypeahead = /* @__PURE__ */ Object.assign(getByTypeaheadImpl, {
  defaultOptions: {
    keysSoFar: "",
    timer: -1
  },
  isValidEvent: isValidTypeaheadEvent
});
function isValidTypeaheadEvent(event) {
  return event.key.length === 1 && !event.ctrlKey && !event.metaKey;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/visually-hidden.mjs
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

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/wait-for.mjs
function waitForPromise(promise, controller, timeout) {
  const { signal } = controller;
  const wrappedPromise = new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(/* @__PURE__ */ new Error(`Timeout of ${timeout}ms exceeded`));
    }, timeout);
    signal.addEventListener("abort", () => {
      clearTimeout(timeoutId);
      reject(new DOMException("Promise aborted", "AbortError"));
    });
    promise.then((result) => {
      if (!signal.aborted) {
        clearTimeout(timeoutId);
        resolve(result);
      }
    }).catch((error) => {
      if (!signal.aborted) {
        clearTimeout(timeoutId);
        reject(error);
      }
    });
  });
  const abort = () => controller.abort();
  return [wrappedPromise, abort];
}
function waitForElement(target, options) {
  const { timeout, rootNode } = options;
  const win = getWindow(rootNode);
  const doc = getDocument(rootNode);
  const controller = new win.AbortController();
  let observer;
  const result = waitForPromise(new Promise((resolve) => {
    const el = target();
    if (el) {
      resolve(el);
      return;
    }
    observer = new win.MutationObserver(() => {
      const el2 = target();
      if (el2 && el2.isConnected) {
        observer?.disconnect();
        resolve(el2);
      }
    });
    observer.observe(doc.body, {
      childList: true,
      subtree: true
    });
  }), controller, timeout);
  const disconnect = () => observer?.disconnect();
  result[0].then(disconnect, disconnect);
  return result;
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.4/node_modules/@zag-js/dom-query/dist/when-node.mjs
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
      }) : noop2;
      const cancelFrame = raf(() => settle(getNode()));
      cleanups.push(stopObserving, cancelFrame);
    });
  }
  return (...args) => {
    cleanups.forEach((fn2) => fn2?.(...args));
  };
}

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/scope.mjs
function createScope(props) {
  const getRootNode2 = () => props.getRootNode?.() ?? document;
  const getDoc = () => getDocument(getRootNode2());
  const getWin = () => getDoc().defaultView ?? window;
  const getActiveElementFn = () => getActiveElement(getRootNode2());
  const getById = (id) => getRootNode2().getElementById(id);
  const queryFn = (selector) => getRootNode2().querySelector(selector) ?? null;
  const queryAllFn = (selector) => Array.from(getRootNode2().querySelectorAll(selector));
  const selectorFn = (part) => `[${part.attr}="${props.id}"]`;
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

// ../node_modules/.pnpm/@zag-js+core@2.0.0-next.4/node_modules/@zag-js/core/dist/watch-effect.mjs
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

// ../node_modules/.pnpm/@zag-js+types@2.0.0-next.4/node_modules/@zag-js/types/dist/prop-types.mjs
function createNormalizer(fn) {
  return new Proxy({}, { get(_target, key) {
    if (key === "style") return (props) => {
      return fn({ style: props }).style;
    };
    return fn;
  } });
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/normalize-props.mjs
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
    const key = propMap[prop] ?? prop;
    result[caseSensitiveSvgAttrs.has(key) ? key : key.toLowerCase()] = value;
  }
  return result;
});

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/spread-props.mjs
var spreads = /* @__PURE__ */ new WeakMap();
var assignableProps = /* @__PURE__ */ new Set([
  "value",
  "checked",
  "selected"
]);
var isEvent = (key) => key.startsWith("on");
var getAttributeName = (node, name) => {
  return (node.tagName === "svg" || node.namespaceURI === "http://www.w3.org/2000/svg") && caseSensitiveSvgAttrs.has(name) ? name : name.toLowerCase();
};
var toCssProperty = (key) => key.startsWith("--") ? key : key.replace(/[A-Z]/g, (match3) => `-${match3.toLowerCase()}`);
var applyStyle = (node, prevStyle, nextStyle) => {
  if (typeof nextStyle === "string") return node.setAttribute("style", nextStyle);
  if (nextStyle == null && typeof prevStyle === "string") return node.removeAttribute("style");
  const style = node.style;
  if (style == null) return;
  for (const key in prevStyle) if (nextStyle?.[key] == null) style.removeProperty(toCssProperty(key));
  for (const key in nextStyle) {
    const value = nextStyle[key];
    if (value == null) style.removeProperty(toCssProperty(key));
    else style.setProperty(toCssProperty(key), String(value));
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
  const setHandler = (key, handler) => {
    const type = key.slice(2).toLowerCase();
    handlers[type] = handler;
    if (handler && !listeners[type]) {
      listeners[type] = (event) => handlers[type]?.call(node, event);
      node.addEventListener(type, listeners[type]);
    } else if (!handler && listeners[type]) {
      node.removeEventListener(type, listeners[type]);
      delete listeners[type];
    }
  };
  for (const key in prevAttrs) {
    if (attrs[key] != null) continue;
    if (isEvent(key)) setHandler(key, void 0);
    else applyAttr(node, key, null, prevAttrs[key]);
  }
  for (const key in attrs) {
    const value = attrs[key];
    if (isEvent(key)) setHandler(key, value);
    else if (value !== prevAttrs[key]) applyAttr(node, key, value, prevAttrs[key]);
  }
  spread.attrs = attrs;
  return function cleanup() {
    for (const type in listeners) node.removeEventListener(type, listeners[type]);
    nodeSpreads.delete(scopeKey);
    if (nodeSpreads.size === 0) spreads.delete(node);
  };
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/bindable.mjs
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

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/refs.mjs
function createRefs(refs) {
  const ref = { current: refs };
  return {
    get(key) {
      return ref.current[key];
    },
    set(key, value) {
      ref.current[key] = value;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/merge-machine-props.mjs
var { defineProperty, getOwnPropertyDescriptor, getOwnPropertyDescriptors } = Object;
function mergeMachineProps(prev2, next2) {
  if (Object.is(prev2, next2)) return prev2;
  if (!isPlainObject(prev2) || !isPlainObject(next2)) return next2 === void 0 ? prev2 : next2;
  let result = prev2;
  const set = (key, descriptor) => {
    if (result === prev2) result = Object.defineProperties({}, getOwnPropertyDescriptors(prev2));
    defineProperty(result, key, descriptor);
  };
  for (const [key, descriptor] of Object.entries(getOwnPropertyDescriptors(next2))) {
    if (!descriptor.enumerable) continue;
    if (descriptor.get) {
      set(key, descriptor);
      continue;
    }
    const nextValue = descriptor.value;
    if (nextValue === void 0) continue;
    const prevIsGetter = !!getOwnPropertyDescriptor(prev2, key)?.get;
    const prevValue = prev2[key];
    const value = isPlainObject(prevValue) && isPlainObject(nextValue) ? mergeMachineProps(prevValue, nextValue) : nextValue;
    if (!prevIsGetter && Object.is(prevValue, value)) continue;
    set(key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
  return result;
}

// ../node_modules/.pnpm/@zag-js+vanilla@2.0.0-next.4/node_modules/@zag-js/vanilla/dist/machine.mjs
var defer = (fn) => queueMicrotask(fn);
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
      ...state2,
      matches: (...values) => values.some((value) => matchesState(state2.get(), value)),
      hasTag: (tag) => hasTag(machine, state2.get(), tag)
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
    const prop = (key) => {
      const props = getUserProps();
      return (machine.props?.({
        props: compact(props),
        scope
      }) ?? props)[key];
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
      get: (key) => context?.[key].get(),
      set: (key, value) => context?.[key].set(value),
      initial: (key) => context?.[key].initial,
      hash: (key) => context?.[key].hash(context?.[key].get())
    };
    const computed = (key) => {
      ensure(machine.computed, () => true ? "[zag-js] No computed object found on machine" : "");
      return machine.computed[key]({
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
    const action = (keys2) => {
      const names = isFunction(keys2) ? keys2(getParams()) : keys2;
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
    const startEffects = (path, keys2) => {
      const names = isFunction(keys2) ? keys2(getParams()) : keys2;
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
      if (status !== MachineStatus.Started) return;
      const key = nextEvent?.replaces;
      const token = key ? replaceTracker.claim(key) : void 0;
      defer(() => {
        if (!nextEvent) return;
        if (key && token && replaceTracker.isReplaced(key, token)) return;
        previousEvent = event;
        event = nextEvent;
        if (true) debug("send", nextEvent);
        const currentState = state2.get();
        const { transitions, source } = findTransition(machine, currentState, nextEvent.type);
        const next2 = choose(transitions);
        if (!next2) return;
        transition = next2;
        const target = resolveStateValue(machine, next2.target ?? currentState, source);
        if (true) debug("transition", next2);
        if (target !== currentState) state2.set(target);
        else if (next2.reenter) state2.invoke(currentState, currentState);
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
    const state2 = bindable2(() => ({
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
    this.state = state2;
    this.send = send;
    this.getParams = getParams;
    const start = () => {
      status = MachineStatus.Started;
      if (true) debug("initializing...");
      state2.invoke(state2.initial, INIT_STATE);
      machine.watch?.(getParams());
    };
    const stop = () => {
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
  const keys2 = Object.keys(props).sort();
  let out = "";
  for (const key of keys2) {
    if (HEAVY_PROP_KEYS.has(key)) continue;
    const value = props[key];
    if (typeof value === "function") continue;
    out += key;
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
    const key = stableUpdatePropsKey(props);
    if (!opts?.force && key === this.lastUpdatePropsKey) return false;
    this.lastUpdatePropsKey = key;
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
  const key = `data-${dashName}`;
  if (!element.hasAttribute(key)) return false;
  const raw = element.getAttribute(key);
  if (raw === "false" || raw === "0") return false;
  return true;
};
var getBooleanValue = (element, attrName) => {
  const raw = element.dataset[attrName];
  return raw === "true" ? true : raw === "false" ? false : void 0;
};
function getCheckedState(element, key) {
  const raw = element.dataset[key];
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
function snapshotDataset(el, keys2) {
  const snap = {};
  for (const key of keys2) {
    snap[key] = el.dataset[key];
  }
  return snap;
}
function datasetKeyChanged(before, el, key) {
  if (before === void 0) return true;
  return before[key] !== el.dataset[key];
}
function anyDatasetKeyChanged(before, el, keys2) {
  if (before === void 0) return true;
  return keys2.some((key) => datasetKeyChanged(before, el, key));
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

// ../node_modules/.pnpm/@zag-js+anatomy@2.0.0-next.4/node_modules/@zag-js/anatomy/dist/create-anatomy.mjs
var createAnatomy = (name, parts = []) => ({
  parts: (...values) => {
    if (isEmpty2(parts)) return createAnatomy(name, values);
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
var isEmpty2 = (v) => v.length === 0;

export {
  toArray,
  first,
  last,
  add,
  remove,
  removeAt,
  uniq,
  diff,
  addOrRemove,
  nextIndex,
  prevIndex,
  chunk,
  flatArray,
  partition,
  isEqual,
  isArray,
  isBoolean,
  isObject,
  isNumber,
  isFunction,
  isNull,
  hasProp,
  runIfFn,
  cast,
  noop,
  callAll,
  uuid,
  match,
  tryCatch,
  throttle,
  mod,
  wrap,
  isValueWithinRange,
  clampValue,
  clampPercent,
  getValuePercent,
  getPercentValue,
  roundToStepPrecision,
  roundToDpr,
  snapValueToStep,
  setValueAtIndex,
  getValueRanges,
  toFixedNumber,
  incrementValue,
  decrementValue,
  toPx,
  compact,
  pick,
  mergeWithDefault,
  createStore,
  warn,
  invariant,
  ensure,
  ensureProps,
  mergeProps,
  memo,
  createGuards,
  createMachine,
  setup,
  AnimationFrame,
  raf,
  nextTick,
  waitForAnimationEnd,
  MAX_Z_INDEX,
  dataAttr,
  ariaAttr,
  isOwnedBy,
  isElement,
  isHTMLElement,
  isDocument,
  isWindow,
  isShadowRoot,
  isAnchorElement,
  isEditableElement,
  contains,
  getDocument,
  getWindow,
  getActiveElement,
  isFocusOutside,
  getComputedStyle,
  isTouchDevice,
  isIPhone,
  isIos,
  isApple,
  isMac,
  isSafari,
  isFirefox,
  isWebKit,
  isAndroid,
  isCaretAtStart,
  setCaretToEnd,
  isControlledElement,
  findControlledElements,
  getControlledElements,
  hasControllerElements,
  isControlledByExpandedController,
  recordCursor,
  restoreCursor,
  getDataUrl,
  getBeforeInputValue,
  getEventTarget,
  isOpeningInNewTab,
  isDownloadingEvent,
  isComposingEvent,
  isCtrlOrMetaKey,
  isPrintableKey,
  isVirtualClick,
  isLeftClick,
  isContextMenuEvent,
  isModifierKey,
  getEventKey,
  getNativeEvent,
  getEventStep,
  getEventStepValue,
  getEventPoint,
  addDomEvent,
  createSharedMutationObserver,
  observeAttributes,
  observeChildren,
  setElementValue,
  setElementChecked,
  dispatchInputValueEvent,
  dispatchInputCheckedEvent,
  trackFormControl,
  isInternalChangeEvent,
  markAsInternalChangeEvent,
  getFocusables,
  isFocusable,
  getFocusTarget,
  getTabbables,
  isTabbable,
  isInteractiveDescendant,
  getAdjacentTabbable,
  getTabIndex,
  getInitialFocus,
  isValidTabEvent,
  getModifierKeys,
  clickIfLink,
  getNearestOverflowAncestor,
  getOverflowAncestors,
  isOverflowElement,
  isScrollable,
  getNearestScrollableAncestor,
  getRelativePoint,
  requestPointerLock,
  restoreTextSelection,
  disableTextSelection,
  trackPointerMove,
  trackPress,
  queryAll,
  query,
  indexOfId,
  nextById,
  prevById,
  getRelativeDirection,
  getPopupActivationDirection,
  resizeObserverContentBox,
  resizeObserverBorderBox,
  getScale,
  Timeout,
  AnimationFrameTimeout,
  AnimationFrameInterval,
  scrollIntoView,
  scrollToNearest,
  trackScrollEnd,
  setAttribute,
  setStyle,
  setStyleProperty,
  getByTypeahead,
  visuallyHiddenStyle,
  waitForElement,
  whenNode,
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
