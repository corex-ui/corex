import "./chunks/chunk-AWAO67BS.mjs";
import {
  trackDrag
} from "./chunks/chunk-OQYR57F5.mjs";
import "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import {
  bindArrayFieldSubmitIntent,
  isFormFieldUsed,
  setArrayValues,
  stripZagSubmitNames
} from "./chunks/chunk-57I6UAAW.mjs";
import {
  syncFormInput
} from "./chunks/chunk-C4HPXJE2.mjs";
import {
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  ariaAttr,
  canPushEvent,
  corexPart,
  createAnatomy,
  createMachine,
  dataAttr,
  getBoolean,
  getDir,
  getEventTarget,
  getNumber,
  getRelativePoint,
  getString,
  getWindow,
  idMatches,
  isLeftClick,
  isModifierKey,
  mergeWithDefault,
  parseDatasetValueList,
  partSelector,
  readPayloadId,
  specBind,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/signature-pad.anatomy.mjs
var anatomy = createAnatomy("signature-pad").parts("root", "control", "segment", "segmentPath", "guide", "clearTrigger", "label", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/image/canvas.mjs
function createCanvas(doc, width, height) {
  const canvas = doc.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context || canvas.width !== width || canvas.height !== height) throw new RangeError(`[zag-js] A ${width}\xD7${height} canvas is too large`);
  return {
    canvas,
    context
  };
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/image/load-image.mjs
var LOCAL_URL = /^(data|blob):/;
var loadError = () => /* @__PURE__ */ new Error("[zag-js] The image failed to load");
function whenLoaded(image) {
  return new Promise((resolve, reject) => {
    image.addEventListener("load", () => resolve(image), { once: true });
    image.addEventListener("error", () => reject(loadError()), { once: true });
  });
}
async function loadImage(source, options = {}) {
  if (typeof source !== "string" && !(source instanceof Blob)) {
    if (!source.complete) return whenLoaded(source);
    if (!source.naturalWidth) throw loadError();
    return source;
  }
  const { crossOrigin = "anonymous", doc = document } = options;
  const image = doc.createElement("img");
  const url = typeof source === "string" ? source : URL.createObjectURL(source);
  if (typeof source === "string" && crossOrigin && !LOCAL_URL.test(url)) image.crossOrigin = crossOrigin;
  const loaded = whenLoaded(image);
  image.src = url;
  try {
    return await loaded;
  } finally {
    if (typeof source !== "string") URL.revokeObjectURL(url);
  }
}

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/image/svg-to-data-url.mjs
async function svgToDataUrl(svg, options) {
  const { type, quality = 0.92, background, size } = options;
  if (!svg) throw new Error("[zag-js > svgToDataUrl]: Could not find the svg element");
  const win = getWindow(svg);
  const bounds = size ?? svg.getBoundingClientRect();
  const clone = svg.cloneNode(true);
  if (!clone.hasAttribute("viewBox")) clone.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
  const source = '<?xml version="1.0" standalone="no"?>\r\n' + new win.XMLSerializer().serializeToString(clone);
  const svgUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
  if (type === "image/svg+xml") return svgUrl;
  const dpr = win.devicePixelRatio || 1;
  const image = await loadImage(svgUrl, { doc: win.document });
  const { canvas, context } = createCanvas(win.document, Math.max(1, Math.round(bounds.width * dpr)), Math.max(1, Math.round(bounds.height * dpr)));
  if (type === "image/jpeg" || background) {
    context.fillStyle = background || "white";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL(type, quality);
}

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/signature-pad.dom.mjs
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:input`;
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getSegmentEl = (ctx) => ctx.query(ctx.selector(parts.segment));
var getDataUrl = (ctx, options) => {
  return svgToDataUrl(getSegmentEl(ctx), options);
};

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/signature-pad.connect.mjs
var defaultTranslations = {
  control: "signature pad",
  clearTrigger: "clear signature"
};
function connect(service, normalize) {
  const { state, send, prop, computed, context, scope } = service;
  const drawing = state.matches("drawing");
  const empty = computed("isEmpty");
  const interactive = computed("isInteractive");
  const disabled = !!prop("disabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const invalid = !!prop("invalid");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getRootState() {
    return {
      disabled,
      readOnly,
      required,
      invalid,
      drawing,
      empty
    };
  }
  return {
    empty,
    drawing,
    currentPath: context.get("currentPath"),
    paths: context.get("paths"),
    clear() {
      send({ type: "CLEAR" });
    },
    getDataUrl(type, quality) {
      if (computed("isEmpty")) return Promise.resolve("");
      return getDataUrl(scope, {
        type,
        quality
      });
    },
    getRootState,
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-invalid": dataAttr(rootState.invalid),
        "data-required": dataAttr(rootState.required),
        htmlFor: getHiddenInputId(scope),
        onClick(event) {
          if (!interactive) return;
          if (event.defaultPrevented) return;
          getControlEl(scope)?.focus({
            preventScroll: true,
            focusVisible: false
          });
        }
      });
    },
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid)
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        tabIndex: rootState.disabled ? void 0 : 0,
        role: "application",
        "aria-roledescription": "signature pad",
        "aria-label": translations.control,
        "aria-labelledby": prop("field")?.labelId,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "aria-disabled": rootState.disabled,
        "aria-invalid": ariaAttr(rootState.invalid),
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid),
        onPointerDown(event) {
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          if (!interactive) return;
          if (getEventTarget(event)?.closest("[data-signature-pad-clear-trigger]")) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          const point = {
            x: event.clientX,
            y: event.clientY
          };
          const controlEl = getControlEl(scope);
          if (!controlEl) return;
          const { offset } = getRelativePoint(point, controlEl);
          send({
            type: "POINTER_DOWN",
            point: offset,
            clientPoint: point,
            pressure: event.pressure,
            pointerType: event.pointerType,
            pointerId: event.pointerId
          });
        },
        onPointerUp(event) {
          if (!interactive) return;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        },
        style: {
          position: "relative",
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getSegmentProps() {
      return normalize.svg({
        ...parts.segment.attrs(scope.id),
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          fill: prop("drawing").fill
        }
      });
    },
    getSegmentPathProps(props) {
      return normalize.path({
        ...parts.segmentPath.attrs(scope.id),
        d: props.path
      });
    },
    getGuideProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.guide.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled)
      });
    },
    getClearTriggerProps() {
      const rootState = getRootState();
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        "aria-label": translations.clearTrigger,
        hidden: !context.get("paths").length || rootState.drawing,
        disabled: rootState.disabled,
        "data-readonly": dataAttr(rootState.readOnly),
        onClick() {
          if (!interactive) return;
          send({
            type: "CLEAR",
            src: "clear-trigger"
          });
        }
      });
    },
    getHiddenInputProps(props) {
      const rootState = getRootState();
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        id: getHiddenInputId(scope),
        type: "text",
        hidden: true,
        disabled: rootState.disabled,
        required: rootState.required,
        readOnly: rootState.readOnly,
        name: prop("name"),
        defaultValue: props.value
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/get-stroke.mjs
var CAP_STEPS = 12;
var DEFAULT_PRESSURE = 0.5;
var SIMULATED_PRESSURE_RATE = 0.275;
function getStroke(input, options = {}) {
  const { size = 2, thinning = 0.7, smoothing = 0.4, streamline = 0.6, simulatePressure = false } = options;
  const points = getStrokePoints(input, streamline);
  if (points.length === 0) return [];
  const radii = getRadii(points, {
    size,
    thinning,
    simulatePressure
  });
  const totalLength = points[points.length - 1].runningLength;
  if (points.length === 1 || totalLength === 0) return getCircle(points[0].point, radii[0]);
  const left = [];
  const right = [];
  const lastIndex = points.length - 1;
  for (let i = 0; i < points.length; i++) {
    const { point } = points[i];
    const radius = radii[i];
    const prev = points[Math.max(0, i - 1)].point;
    const next = points[Math.min(lastIndex, i + 1)].point;
    const normal = perpendicular(unit(sub(next, prev)));
    if (i > 0 && i < lastIndex) {
      const incoming = unit(sub(point, prev));
      if (dot(incoming, unit(sub(next, point))) < 0) {
        const incomingNormal = perpendicular(incoming);
        for (let step = 0; step <= CAP_STEPS; step++) {
          const angle = Math.PI * step / CAP_STEPS;
          left.push(add(point, rotate(scale(incomingNormal, radius), -angle)));
          right.push(add(point, rotate(scale(incomingNormal, -radius), angle)));
        }
        continue;
      }
    }
    const leftPoint = add(point, scale(normal, radius));
    const rightPoint = sub(point, scale(normal, radius));
    const minDistance = radius * smoothing;
    const isEnd = i === 0 || i === lastIndex;
    if (isEnd || left.length === 0 || distance(left[left.length - 1], leftPoint) >= minDistance) left.push(leftPoint);
    if (isEnd || right.length === 0 || distance(right[right.length - 1], rightPoint) >= minDistance) right.push(rightPoint);
  }
  const startCap = [];
  const endCap = [];
  const first = points[0].point;
  const startNormal = perpendicular(unit(sub(points[1].point, first)));
  for (let step = 1; step < CAP_STEPS; step++) startCap.push(add(first, rotate(scale(startNormal, -radii[0]), -Math.PI * step / CAP_STEPS)));
  const final = points[lastIndex].point;
  const endNormal = perpendicular(unit(sub(final, points[lastIndex - 1].point)));
  for (let step = 1; step < CAP_STEPS; step++) endCap.push(add(final, rotate(scale(endNormal, radii[lastIndex]), -Math.PI * step / CAP_STEPS)));
  return [
    ...left,
    ...endCap,
    ...right.reverse(),
    ...startCap
  ];
}
function getStrokePoints(input, streamline) {
  if (input.length === 0) return [];
  const follow = 0.15 + (1 - streamline) * 0.85;
  const first = input[0];
  const points = [{
    point: [first.x, first.y],
    pressure: first.pressure ?? DEFAULT_PRESSURE,
    runningLength: 0
  }];
  for (let i = 1; i < input.length; i++) {
    const raw = [input[i].x, input[i].y];
    const prev = points[points.length - 1];
    const point = lerp(prev.point, raw, follow);
    const length = distance(prev.point, point);
    if (length < 1) continue;
    points.push({
      point,
      pressure: input[i].pressure ?? DEFAULT_PRESSURE,
      runningLength: prev.runningLength + length
    });
  }
  return points;
}
function getRadii(points, options) {
  const { size, thinning, simulatePressure } = options;
  const radii = [];
  let pressure = points[0].pressure;
  for (let i = 0; i < points.length; i++) {
    if (simulatePressure) {
      const length = i === 0 ? 0 : points[i].runningLength - points[i - 1].runningLength;
      const speed = Math.min(1, length / size);
      pressure = Math.min(1, pressure + (1 - speed - pressure) * speed * SIMULATED_PRESSURE_RATE);
    } else pressure = points[i].pressure;
    radii.push(size * (0.5 + thinning * (pressure - 0.5)));
  }
  return radii;
}
function getCircle(center, radius) {
  const points = [];
  const steps = 24;
  for (let step = 0; step < steps; step++) points.push(add(center, rotate([radius, 0], 2 * Math.PI * step / steps)));
  return points;
}
function add(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}
function sub(a, b) {
  return [a[0] - b[0], a[1] - b[1]];
}
function scale(a, n) {
  return [a[0] * n, a[1] * n];
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1];
}
function distance(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}
function unit(a) {
  const length = Math.hypot(a[0], a[1]);
  return length === 0 ? [0, 0] : [a[0] / length, a[1] / length];
}
function perpendicular(a) {
  return [-a[1], a[0]];
}
function rotate(a, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [a[0] * cos - a[1] * sin, a[0] * sin + a[1] * cos];
}
function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/get-svg-path.mjs
var average = (a, b) => (a + b) / 2;
function getSvgPathFromStroke(points, closed = true) {
  const len = points.length;
  if (len < 4) return "";
  let a = points[0];
  let b = points[1];
  const c = points[2];
  let result = `M${a[0].toFixed(2)},${a[1].toFixed(2)} Q${b[0].toFixed(2)},${b[1].toFixed(2)} ${average(b[0], c[0]).toFixed(2)},${average(b[1], c[1]).toFixed(2)} T`;
  for (let i = 2, max = len - 1; i < max; i++) {
    a = points[i];
    b = points[i + 1];
    result += `${average(a[0], b[0]).toFixed(2)},${average(a[1], b[1]).toFixed(2)} `;
  }
  if (closed) result += "Z";
  return result;
}

// ../node_modules/.pnpm/@zag-js+signature-pad@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/signature-pad/dist/signature-pad.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      defaultPaths: [],
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      drawing: {
        size: 2,
        thinning: 0.7,
        smoothing: 0.4,
        streamline: 0.6,
        simulatePressure: false,
        ...props.drawing
      }
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable }) {
    return {
      paths: bindable(() => ({
        defaultValue: prop("defaultPaths"),
        value: prop("paths"),
        sync: true,
        onChange(value) {
          prop("onDraw")?.({
            paths: value,
            currentPath: null
          });
        }
      })),
      currentPoints: bindable(() => ({ defaultValue: [] })),
      currentPath: bindable(() => ({ defaultValue: null }))
    };
  },
  computed: {
    isInteractive: ({ prop }) => !(prop("disabled") || prop("readOnly")),
    isEmpty: ({ context }) => context.get("paths").length === 0
  },
  on: { CLEAR: { actions: ["clearPoints", "focusCanvasEl"] } },
  states: {
    idle: { on: { POINTER_DOWN: {
      target: "drawing",
      actions: ["addPoint"]
    } } },
    drawing: {
      effects: ["trackDrag"],
      on: {
        POINTER_MOVE: { actions: ["addPoint", "invokeOnDraw"] },
        POINTER_UP: {
          target: "idle",
          actions: ["endStroke"]
        }
      }
    }
  },
  implementations: {
    effects: { trackDrag({ scope, send, event }) {
      const doc = scope.getDoc();
      return trackDrag(doc, {
        startPoint: event.clientPoint,
        pointerId: event.pointerId,
        onMove({ events }) {
          const controlEl = getControlEl(scope);
          if (!controlEl) return;
          const { left, top } = controlEl.getBoundingClientRect();
          for (const e of events) send({
            type: "POINTER_MOVE",
            point: {
              x: e.clientX - left,
              y: e.clientY - top
            },
            pressure: e.pressure,
            pointerType: e.pointerType
          });
        },
        onEnd() {
          send({ type: "POINTER_UP" });
        }
      });
    } },
    actions: {
      addPoint({ context, event, prop }) {
        const pressure = event.pointerType === "pen" ? event.pressure : void 0;
        const nextPoints = [...context.get("currentPoints"), {
          ...event.point,
          pressure
        }];
        context.set("currentPoints", nextPoints);
        const stroke = getStroke(nextPoints, prop("drawing"));
        context.set("currentPath", getSvgPathFromStroke(stroke));
      },
      endStroke(params) {
        const { context } = params;
        const nextPaths = [...context.get("paths"), context.get("currentPath")];
        context.set("paths", nextPaths);
        context.set("currentPoints", []);
        context.set("currentPath", null);
        invokeOnDrawEnd(params, nextPaths);
      },
      clearPoints(params) {
        const { context } = params;
        context.set("currentPoints", []);
        context.set("paths", []);
        context.set("currentPath", null);
        invokeOnDrawEnd(params, []);
      },
      focusCanvasEl({ scope, event }) {
        if (event.src !== "clear-trigger") return;
        getControlEl(scope)?.focus({ preventScroll: true });
      },
      invokeOnDraw({ context, prop }) {
        prop("onDraw")?.({
          paths: context.get("paths"),
          currentPath: context.get("currentPath")
        });
      }
    }
  }
});
function invokeOnDrawEnd({ prop, scope }, paths) {
  prop("onDrawEnd")?.({
    paths: [...paths],
    getDataUrl(type, quality = 0.92) {
      if (paths.length === 0) return Promise.resolve("");
      return getDataUrl(scope, {
        type,
        quality
      });
    }
  });
}

// components/signature-pad.ts
var parts2 = anatomy.build();
var SignaturePad = class extends Component {
  imageURL = "";
  paths = [];
  name;
  initMachine(props) {
    this.name = props.name;
    return new VanillaMachine(machine, withSpecIds("signature-pad", props));
  }
  setName(name) {
    this.name = name;
  }
  setPaths(paths) {
    this.paths = paths;
  }
  initApi() {
    return this.zagConnect(connect);
  }
  applyPartDir = (el) => {
    if (el instanceof HTMLElement) {
      el.setAttribute("dir", getDir(this.el));
    }
  };
  syncPaths = () => {
    const segment = this.queryPart(parts2.segment);
    if (!segment) return;
    const totalPaths = this.api.paths.length + (this.api.currentPath ? 1 : 0);
    if (totalPaths === 0) {
      segment.innerHTML = "";
      this.imageURL = "";
      this.paths = [];
      const hiddenInput = this.queryPart(
        corexPart("signature-pad", "hidden-input")
      );
      if (hiddenInput && hiddenInput.value !== "") {
        hiddenInput.value = "";
      }
      return;
    }
    segment.innerHTML = "";
    this.api.paths.forEach((pathData) => {
      const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
      pathEl.setAttribute(parts2.segmentPath.attr, this.machine.scope.id ?? "");
      this.spreadProps(pathEl, this.api.getSegmentPathProps({ path: pathData }));
      segment.appendChild(pathEl);
    });
    if (this.api.currentPath) {
      const currentPathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
      currentPathEl.setAttribute(
        corexPart("signature-pad", "current-path").attr,
        this.machine.scope.id ?? ""
      );
      this.spreadProps(currentPathEl, this.api.getSegmentPathProps({ path: this.api.currentPath }));
      segment.appendChild(currentPathEl);
    }
  };
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    this.applyPartDir(rootEl);
    const label = this.queryPart(parts2.label, { root: rootEl });
    if (label) {
      this.spreadProps(label, this.api.getLabelProps());
      this.applyPartDir(label);
    }
    const control = this.queryPart(parts2.control, { root: rootEl });
    if (control) {
      this.spreadProps(control, this.api.getControlProps());
      this.applyPartDir(control);
    }
    const segment = this.queryPart(parts2.segment, { root: rootEl });
    if (segment) {
      this.spreadProps(segment, this.api.getSegmentProps());
      this.applyPartDir(segment);
    }
    const guide = rootEl.querySelector("[data-signature-pad-guide]");
    if (guide) {
      this.spreadProps(guide, this.api.getGuideProps());
      this.applyPartDir(guide);
    }
    const clearBtn = this.queryPart(parts2.clearTrigger, { root: rootEl });
    if (clearBtn) {
      this.spreadProps(clearBtn, this.api.getClearTriggerProps());
      this.applyPartDir(clearBtn);
    }
    const hiddenInput = this.queryPart(
      corexPart("signature-pad", "hidden-input"),
      { root: rootEl }
    );
    if (hiddenInput) {
      this.spreadProps(
        hiddenInput,
        this.api.getHiddenInputProps({
          value: this.api.paths.length > 0 ? this.api.paths.join("\n") : ""
        })
      );
      this.applyPartDir(hiddenInput);
      if (getString(this.el, "submitName")) {
        hiddenInput.removeAttribute("name");
        hiddenInput.removeAttribute("form");
      }
    }
    stripZagSubmitNames(this.el, "signature-pad");
    this.syncPaths();
  }
};

// hooks/signature-pad.ts
function getJsonStringList(el, datasetKey) {
  const raw = el.dataset[datasetKey];
  if (raw === void 0) return void 0;
  if (!raw || raw.trim() === "") return [];
  if (!raw.trim().startsWith("[")) return void 0;
  return parseDatasetValueList(raw);
}
function readFormFieldServerPaths(el, datasetKey = "defaultPaths") {
  if (!getBoolean(el, "formField")) {
    return void 0;
  }
  const json = getJsonStringList(el, datasetKey);
  if (json !== void 0) return json;
  const raw = el.dataset[datasetKey];
  if (!raw) return [];
  return raw.split("\n").map((line) => line.trim()).filter(Boolean);
}
function parsePathsFromDataset(el, key) {
  const json = getJsonStringList(el, key);
  if (json !== void 0) return json;
  const raw = el.dataset[key];
  if (!raw) return [];
  return raw.split("\n").map((line) => line.trim()).filter(Boolean);
}
function buildDrawingOptions(el) {
  const o = {
    fill: getString(el, "drawingFill"),
    size: getNumber(el, "drawingSize"),
    simulatePressure: getBoolean(el, "drawingSimulatePressure"),
    smoothing: getNumber(el, "drawingSmoothing"),
    thinning: getNumber(el, "drawingThinning"),
    streamline: getNumber(el, "drawingStreamline")
  };
  const easing = getString(el, "drawingEasing");
  if (easing) o.easing = easing;
  return o;
}
function zagNameForForm(el) {
  if (getString(el, "submitName")) return void 0;
  return getString(el, "name");
}
function syncSignatureFormForPhoenix(el, paths, opts) {
  const submitName = getString(el, "submitName");
  const fieldTouched = opts.fieldTouched === true;
  if (submitName) {
    setArrayValues(el, paths, {
      onTouched: opts.onPadTouched,
      scope: "signature-pad",
      submitName,
      notifyLiveView: opts.notifyLiveView ?? true,
      fieldTouched
    });
    return;
  }
  const input = el.querySelector(
    partSelector(corexPart("signature-pad", "hidden-input"))
  );
  if (!input) return;
  if (opts.notifyLiveView === false) {
    input.value = paths.length > 0 ? paths.join("\n") : "";
    return;
  }
  syncFormInput(input, () => paths.length > 0 ? paths.join("\n") : "", opts.onPadTouched);
}
var SignaturePadHook = zagHook({
  key: "signaturePad",
  scope: "signature-pad",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    hook.padTouched = false;
    const markTouched = () => {
      hook.padTouched = true;
    };
    const defaultPaths = parsePathsFromDataset(el, "defaultPaths");
    const signaturePad = new SignaturePad(el, {
      id: el.id,
      ...specBind("signature-pad", el, SPEC_BINDINGS["signature-pad"]),
      name: zagNameForForm(el),
      dir: getDir(el),
      ...defaultPaths.length > 0 ? { defaultPaths } : {},
      drawing: buildDrawingOptions(el),
      onDrawEnd: (details) => {
        signaturePad.setPaths(details.paths);
        syncSignatureFormForPhoenix(el, details.paths, {
          onPadTouched: markTouched,
          notifyLiveView: true,
          fieldTouched: true
        });
        details.getDataUrl("image/png").then((url) => {
          signaturePad.imageURL = url;
          const eventName = getString(el, "onDrawEnd");
          if (eventName && canPushEvent(hook.liveSocket)) {
            pushEvent(eventName, {
              id: el.id,
              paths: details.paths,
              url
            });
          }
          const eventNameClient = getString(el, "onDrawEndClient");
          if (eventNameClient) {
            el.dispatchEvent(
              new CustomEvent(eventNameClient, {
                bubbles: true,
                detail: {
                  id: el.id,
                  paths: details.paths,
                  url
                }
              })
            );
          }
        });
      }
    });
    const syncForm = (paths, opts) => {
      syncSignatureFormForPhoenix(el, paths, {
        onPadTouched: () => {
        },
        notifyLiveView: opts.notifyLiveView,
        fieldTouched: isFormFieldUsed(el, hook.padTouched || opts.fieldTouched === true)
      });
    };
    if (!hook.padTouched) {
      syncForm(defaultPaths, { notifyLiveView: false, fieldTouched: false });
    }
    hook.unbindSubmitIntent = bindArrayFieldSubmitIntent(el, () => {
      hook.padTouched = true;
      const paths = signaturePad.api.paths ?? [];
      syncForm(paths.length > 0 ? paths : [], { notifyLiveView: false, fieldTouched: true });
    });
    const clearPad = () => {
      signaturePad.api.clear();
      syncSignatureFormForPhoenix(el, [], {
        onPadTouched: markTouched,
        notifyLiveView: true,
        fieldTouched: true
      });
    };
    dom.add("corex:signature-pad:clear", (event) => {
      const { id: targetId } = event.detail;
      if (targetId && targetId !== el.id) return;
      clearPad();
    });
    server.add("corex:signature-pad:clear", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      clearPad();
    });
    return signaturePad;
  },
  update(hook, signaturePad) {
    const el = hook.el;
    signaturePad.updateProps({
      id: el.id,
      ...specBind("signature-pad", el, SPEC_BINDINGS["signature-pad"]),
      name: zagNameForForm(el),
      dir: getDir(el),
      drawing: buildDrawingOptions(el)
    });
    const serverPaths = readFormFieldServerPaths(el);
    if (serverPaths !== void 0 && !hook.padTouched) {
      signaturePad.setPaths(serverPaths);
      syncSignatureFormForPhoenix(el, serverPaths, {
        onPadTouched: () => {
        },
        notifyLiveView: false,
        fieldTouched: isFormFieldUsed(el, hook.padTouched)
      });
    }
  },
  destroy(hook) {
    hook.unbindSubmitIntent?.();
  }
});
export {
  SignaturePadHook as SignaturePad,
  buildDrawingOptions,
  parsePathsFromDataset
};
