import {
  trackPopup
} from "./chunks/chunk-WG35H76K.mjs";
import {
  formatNumber
} from "./chunks/chunk-FJFJYKXU.mjs";
import "./chunks/chunk-AWAO67BS.mjs";
import {
  trackDrag
} from "./chunks/chunk-OQYR57F5.mjs";
import {
  disableTextSelection
} from "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import "./chunks/chunk-EC2CDZ7M.mjs";
import {
  getInitialFocus
} from "./chunks/chunk-MEY7FCK6.mjs";
import {
  getPlacement,
  getPlacementDetails,
  getPlacementStyles
} from "./chunks/chunk-PL3R4V7E.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissedFromOutside
} from "./chunks/chunk-XZWD6BGR.mjs";
import "./chunks/chunk-W7YX3QUV.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-6XBXV72O.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import "./chunks/chunk-CP6JUCUQ.mjs";
import "./chunks/chunk-Q3U7LV3R.mjs";
import {
  notifyPhoenixFormChange,
  syncHiddenInputValue
} from "./chunks/chunk-C4HPXJE2.mjs";
import {
  dispatchInputValueEvent,
  setElementValue,
  trackFormControl
} from "./chunks/chunk-HB7DKNR2.mjs";
import "./chunks/chunk-PXDJQMJH.mjs";
import {
  trackRenderedParts
} from "./chunks/chunk-WHJHXKLB.mjs";
import {
  AnimationFrame,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  ariaAttr,
  bindProps,
  canPushEvent,
  clampValue,
  contains,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  dataAttr,
  decimalsOf,
  getBoolean,
  getDir,
  getEventKey,
  getEventMove,
  getEventPoint,
  getEventStep,
  getPercentValue,
  getRelativePoint,
  getString,
  getValuePercent,
  idMatches,
  isComposingEvent,
  isFocusOutside,
  isLeftClick,
  isModifierKey,
  mergeWithDefault,
  mod,
  notifyChange,
  partSelector,
  query,
  queryAll,
  readPayloadId,
  readUpdatedProps,
  requireBindings,
  snapValueToStep,
  toFixedNumber,
  tryCatch,
  visuallyHiddenStyle,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.anatomy.mjs
var anatomy = createAnatomy("color-picker", [
  "root",
  "label",
  "control",
  "trigger",
  "positioner",
  "content",
  "area",
  "areaThumb",
  "gamutOverlay",
  "valueText",
  "areaBackground",
  "channelSlider",
  "channelSliderLabel",
  "channelSliderTrack",
  "channelSliderThumb",
  "channelSliderValueText",
  "channelInput",
  "transparencyGrid",
  "swatchGroup",
  "swatchTrigger",
  "swatchIndicator",
  "swatch",
  "eyeDropperTrigger",
  "formatTrigger",
  "formatSelect",
  "hiddenInput"
]);
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/math.mjs
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
var toLinear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
var fromLinear = (c) => c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
var mul = (m, [x, y, z]) => [
  m[0] * x + m[1] * y + m[2] * z,
  m[3] * x + m[4] * y + m[5] * z,
  m[6] * x + m[7] * y + m[8] * z
];
var RGB_LMS = [
  0.4122214708,
  0.5363325363,
  0.0514459929,
  0.2119034982,
  0.6806995451,
  0.1073969566,
  0.0883024619,
  0.2817188376,
  0.6299787005
];
var LMS_LAB = [
  0.2104542553,
  0.793617785,
  -0.0040720468,
  1.9779984951,
  -2.428592205,
  0.4505937099,
  0.0259040371,
  0.7827717662,
  -0.808675766
];
var LAB_LMS = [
  1,
  0.3963377774,
  0.2158037573,
  1,
  -0.1055613458,
  -0.0638541728,
  1,
  -0.0894841775,
  -1.291485548
];
var LMS_RGB = [
  4.0767416621,
  -3.3077115913,
  0.2309699292,
  -1.2684380046,
  2.6097574011,
  -0.341319396,
  -0.0041960863,
  -0.7034186147,
  1.707614701
];
var P3_SRGB = [
  1.2249401762805596,
  -0.22494017628055993,
  0,
  -0.04205695470968818,
  1.0420569547096883,
  0,
  -0.019637554590334436,
  -0.07863604555063189,
  1.0982736001409663
];
var XYZ_SRGB = [
  12831 / 3959,
  -329 / 214,
  -1974 / 3959,
  -851781 / 878810,
  1648619 / 878810,
  36519 / 878810,
  705 / 12673,
  -2585 / 12673,
  705 / 667
];
var D50_D65 = [
  0.955473421488075,
  -0.02309845494876471,
  0.06325924320057072,
  -0.0283697093338637,
  1.0099953980813041,
  0.021041441191917323,
  0.012314014864481998,
  -0.020507649298898964,
  1.330365926242124
];
var D50_WHITE = [
  0.3457 / 0.3585,
  1,
  0.2958 / 0.3585
];
var KAPPA = 24389 / 27;
var EPSILON = 216 / 24389;
var SRGB_P3 = [
  0.8224619687143625,
  0.17753803128563778,
  0,
  0.033194198850961636,
  0.9668058011490384,
  0,
  0.01708263072112004,
  0.07239744066396346,
  0.9105199286149167
];
var linearRgbToP3 = (rgb) => mul(SRGB_P3, rgb).map(fromLinear);
var xyzToLinearRgb = (xyz) => mul(XYZ_SRGB, xyz);
var xyzD50ToLinearRgb = (xyz) => xyzToLinearRgb(mul(D50_D65, xyz));
var p3ToLinearRgb = (p3) => mul(P3_SRGB, p3.map(toLinear));
var labToLinearRgb = ([L, a, b]) => {
  const y = (L + 16) / 116;
  const x = a / 500 + y;
  const z = y - b / 200;
  const f = (t) => t ** 3 > EPSILON ? t ** 3 : (116 * t - 16) / KAPPA;
  return xyzD50ToLinearRgb([
    f(x) * D50_WHITE[0],
    (L > KAPPA * EPSILON ? y ** 3 : L / KAPPA) * D50_WHITE[1],
    f(z) * D50_WHITE[2]
  ]);
};
var fromPolar = ([L, C, H]) => {
  const h = H * Math.PI / 180;
  return [
    L,
    C * Math.cos(h),
    C * Math.sin(h)
  ];
};
var linearRgbToOklab = (rgb) => mul(LMS_LAB, mul(RGB_LMS, rgb).map(Math.cbrt));
var oklabToLinearRgb = (lab) => mul(LMS_RGB, mul(LAB_LMS, lab).map((v) => v * v * v));
var oklchToOklab = fromPolar;
var OKLCH_ACHROMATIC = 4e-6;
var oklabToOklch = ([L, a, b]) => {
  const C = Math.sqrt(a * a + b * b);
  if (C <= OKLCH_ACHROMATIC) return [
    L,
    0,
    0
  ];
  const H = Math.atan2(b, a) * 180 / Math.PI;
  return [
    L,
    C,
    H < 0 ? H + 360 : H
  ];
};
var isLinearRgbInSrgbGamut = (rgb, eps = 1e-3) => rgb.every((v) => v >= -eps && v <= 1 + eps);
var hsvToRgb = (h, s, v) => {
  const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
  return [
    f(5),
    f(3),
    f(1)
  ];
};
var isDisplayP3HsvInSrgbGamut = (h, s, v, eps = 1e-3) => isLinearRgbInSrgbGamut(p3ToLinearRgb(hsvToRgb(h, s, v)), eps);

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPrimitive.mjs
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

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/color.mjs
var spec = (minValue, maxValue, step, pageSize, format, extra) => ({
  range: {
    minValue,
    maxValue,
    step,
    pageSize
  },
  format,
  ...extra
});
var PERCENT_FORMAT = { style: "percent" };
var OK_FORMAT = {
  style: "decimal",
  maximumFractionDigits: 4
};
var HUE = spec(0, 360, 1, 15, {
  style: "unit",
  unit: "degree",
  unitDisplay: "narrow",
  maximumFractionDigits: 2
});
var PERCENT = spec(0, 100, 1, 10, PERCENT_FORMAT, { scale: 100 });
var ALPHA = spec(0, 1, 0.01, 0.1, PERCENT_FORMAT);
var BYTE = spec(0, 255, 1, 17, {
  style: "decimal",
  maximumFractionDigits: 0
});
var OK_ALPHA = spec(0, 1, 0.01, 0.1, OK_FORMAT);
var OK_LIGHTNESS = spec(0, 1, 1e-3, 0.05, OK_FORMAT);
var OK_AB = spec(-0.4, 0.4, 1e-3, 0.02, OK_FORMAT);
var f2 = (v) => toFixedNumber(v, 2);
var f4 = (v) => toFixedNumber(v, 4);
var hex = (v) => Math.round(v).toString(16).padStart(2, "0");
var hueCss = (name) => (v, alpha, format) => {
  const body = `${f2(v[0])}, ${f2(v[1])}%, ${f2(v[2])}%`;
  if (format === name) return `${name}(${body})`;
  if (format === name + "a" || format === "css" && name === "hsl") return `${name}a(${body}, ${alpha})`;
};
var okCss = (name, order) => (v, alpha, format) => {
  if (format !== "css" && format !== name) return;
  const body = order.map(([i, d]) => toFixedNumber(v[i], d)).join(" ");
  return alpha >= 1 ? `${name}(${body})` : `${name}(${body} / ${f4(alpha)})`;
};
var SPACES = {
  rgba: {
    ch: [
      "red",
      "green",
      "blue"
    ],
    specs: [
      BYTE,
      BYTE,
      BYTE,
      ALPHA
    ],
    json: [
      "r",
      "g",
      "b",
      "a"
    ],
    css: ([r, g, b], alpha, format) => {
      if (format === "hex" || format === "hexa") return "#" + (hex(r) + hex(g) + hex(b) + (format === "hexa" ? hex(alpha * 255) : "")).toUpperCase();
      const body = [
        r,
        g,
        b
      ].map(Math.round).join(", ");
      if (format === "rgb") return `rgb(${body})`;
      if (format === "css" || format === "rgba") return `rgba(${body}, ${alpha})`;
    }
  },
  hsla: {
    ch: [
      "hue",
      "saturation",
      "lightness"
    ],
    specs: [
      HUE,
      PERCENT,
      PERCENT,
      ALPHA
    ],
    json: [
      "h",
      "s",
      "l",
      "a"
    ],
    css: hueCss("hsl")
  },
  hsba: {
    ch: [
      "hue",
      "saturation",
      "brightness"
    ],
    specs: [
      HUE,
      PERCENT,
      PERCENT,
      ALPHA
    ],
    json: [
      "h",
      "s",
      "b",
      "a"
    ],
    css: hueCss("hsb")
  },
  oklab: {
    ch: [
      "lightness",
      "a",
      "b"
    ],
    specs: [
      OK_LIGHTNESS,
      OK_AB,
      OK_AB,
      OK_ALPHA
    ],
    json: [
      "l",
      "a",
      "b",
      "alpha"
    ],
    css: okCss("oklab", [
      [0, 4],
      [1, 4],
      [2, 4]
    ])
  },
  oklch: {
    ch: [
      "lightness",
      "hue",
      "chroma"
    ],
    specs: [
      OK_LIGHTNESS,
      {
        ...HUE,
        range: {
          ...HUE.range,
          step: 0.01
        },
        wrap: true
      },
      spec(0, 0.5, 1e-3, 0.02, OK_FORMAT),
      OK_ALPHA
    ],
    json: [
      "l",
      "h",
      "c",
      "alpha"
    ],
    css: okCss("oklch", [
      [0, 4],
      [2, 4],
      [1, 2]
    ])
  }
};
var FORMAT_OF = {
  hex: "rgba",
  hexa: "rgba",
  rgb: "rgba",
  hsl: "hsla",
  hsb: "hsba"
};
var read = (n) => toFixedNumber(n, 4);
function hueOf(r, g, b) {
  const min = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const chroma = max - min;
  let hue = 0;
  if (chroma !== 0) hue = max === r ? (g - b) / chroma + (g < b ? 6 : 0) : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
  return {
    hue: hue * 60,
    min,
    max,
    chroma
  };
}
var hueRgb = (channel, offsets) => offsets.map((n) => channel(n));
var hslToRgb = ([h, s, l]) => {
  const [S, L] = [s / 100, l / 100];
  const a = S * Math.min(L, 1 - L);
  return hueRgb((n, k = (n + h / 30) % 12) => L - a * Math.max(Math.min(k - 3, 9 - k, 1), -1), [
    0,
    8,
    4
  ]);
};
var hsbToRgb = ([h, s, b]) => {
  const [S, B] = [s / 100, b / 100];
  return hueRgb((n, k = (n + h / 60) % 6) => B - S * B * Math.max(Math.min(k, 4 - k, 1), 0), [
    5,
    3,
    1
  ]);
};
var rgbToHsl = ([r, g, b]) => {
  const { hue, min, max, chroma } = hueOf(r, g, b);
  const l = (max + min) / 2;
  return [
    hue,
    chroma === 0 ? 0 : chroma / (l < 0.5 ? max + min : 2 - max - min) * 100,
    l * 100
  ];
};
var rgbToHsb = ([r, g, b]) => {
  const { hue, max, chroma } = hueOf(r, g, b);
  return [
    hue,
    max === 0 ? 0 : chroma / max * 100,
    max * 100
  ];
};
var clip = (rgb) => rgb.map(clamp01);
var labToRgb = (lab) => oklabToLinearRgb(lab).map(fromLinear);
var rgbToLab = (rgb) => linearRgbToOklab(rgb.map(toLinear));
var HUB = {
  rgba: [(v) => v.map((c) => c / 255), (rgb) => clip(rgb).map((c) => c * 255)],
  hsla: [hslToRgb, (rgb) => rgbToHsl(clip(rgb))],
  hsba: [hsbToRgb, (rgb) => rgbToHsb(clip(rgb))],
  oklab: [labToRgb, rgbToLab],
  oklch: [([L, H, C]) => labToRgb(oklchToOklab([
    L,
    C,
    H
  ])), (rgb) => {
    const [L, C, H] = oklabToOklch(rgbToLab(rgb));
    return [
      L,
      H,
      C
    ];
  }]
};
function hslHsb(v, to) {
  const [h, s, x] = [
    v[0],
    v[1] / 100,
    v[2] / 100
  ];
  if (to === "hsba") {
    const b = x + s * Math.min(x, 1 - x);
    return [
      h,
      b === 0 ? 0 : 2 * (1 - x / b) * 100,
      b * 100
    ];
  }
  const l = x * (1 - s / 2);
  return [
    h,
    l === 0 || l === 1 ? 0 : (x - l) / Math.min(l, 1 - l) * 100,
    l * 100
  ];
}
function convert(from, v, alpha, to) {
  return new ColorValue(to, from[0] === "h" && to[0] === "h" ? hslHsb(v, to) : HUB[to][1](HUB[from][0](v)), alpha);
}
var ColorValue = class ColorValue2 {
  constructor(f, values, alpha) {
    this.f = f;
    this.alpha = alpha;
    _defineProperty(this, "v", void 0);
    this.v = values;
  }
  spec(channel) {
    const { ch, specs } = SPACES[this.f];
    const result = specs[channel === "alpha" ? 3 : ch.indexOf(channel)];
    if (!result) throw new Error("Unknown color channel: " + channel);
    return result;
  }
  getFormat() {
    return this.f;
  }
  getChannels() {
    return SPACES[this.f].ch;
  }
  toFormat(format) {
    if (format === this.f) return this;
    if (!SPACES[format]) throw new Error(`Unsupported color conversion: ${this.f} -> ${format}`);
    return convert(this.f, this.v, this.alpha, format);
  }
  toString(format = "css") {
    if (format === "css" && this.f === "hsba") return this.toFormat("hsla").toString("css");
    const own = SPACES[this.f].css(this.v, this.alpha, format);
    if (own != null) return own;
    return this.toFormat(FORMAT_OF[format] ?? format).toString(format);
  }
  toJSON() {
    const [a, b, c, alpha] = SPACES[this.f].json;
    const [x, y, z] = this.v.map(read);
    return {
      [a]: x,
      [b]: y,
      [c]: z,
      [alpha]: this.alpha
    };
  }
  toHexInt() {
    if (this.f !== "rgba") return this.toFormat("rgba").toHexInt();
    const [r, g, b] = this.v.map(Math.round);
    return r << 16 | g << 8 | b;
  }
  clone() {
    return new ColorValue2(this.f, [...this.v], this.alpha);
  }
  getChannelValue(channel) {
    if (channel === "alpha") return this.alpha;
    const index = SPACES[this.f].ch.indexOf(channel);
    if (index < 0) throw new Error("Unsupported color channel: " + channel);
    return read(this.v[index]);
  }
  withChannelValue(channel, value) {
    const { range, wrap } = this.spec(channel);
    let next = clampValue(value, range.minValue, range.maxValue);
    if (wrap) next = mod(next, range.maxValue);
    if (channel === "alpha") return new ColorValue2(this.f, [...this.v], next);
    const v = [...this.v];
    v[SPACES[this.f].ch.indexOf(channel)] = next;
    return new ColorValue2(this.f, v, this.alpha);
  }
  getChannelRange(channel) {
    return { ...this.spec(channel).range };
  }
  formatChannelValue(channel, locale) {
    const { format, scale = 1 } = this.spec(channel);
    return formatNumber(this.getChannelValue(channel) / scale, locale, format);
  }
  getChannelValuePercent(channel, valueToCheck) {
    const value = valueToCheck ?? this.getChannelValue(channel);
    const { minValue, maxValue } = this.getChannelRange(channel);
    return getValuePercent(value, minValue, maxValue);
  }
  getChannelPercentValue(channel, percentToCheck) {
    const { minValue, maxValue, step } = this.getChannelRange(channel);
    return snapValueToStep(getPercentValue(percentToCheck, minValue, maxValue, step), minValue, maxValue, step);
  }
  getColorAxes(xyChannels) {
    const { xChannel, yChannel } = xyChannels;
    const channels = this.getChannels();
    const x = xChannel || channels.find((c) => c !== yChannel);
    const y = yChannel || channels.find((c) => c !== x);
    return {
      xChannel: x,
      yChannel: y,
      zChannel: channels.find((c) => c !== x && c !== y)
    };
  }
  incrementChannel(channel, stepSize) {
    const { minValue, maxValue, step } = this.getChannelRange(channel);
    const value = clampValue(this.getChannelValue(channel) + stepSize, minValue, maxValue);
    return this.withChannelValue(channel, snapValueToStep(value, minValue, maxValue, step));
  }
  decrementChannel(channel, stepSize) {
    return this.incrementChannel(channel, -stepSize);
  }
  isEqual(color) {
    const a = this.toJSON();
    const b = color.toJSON();
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]) && this.alpha === color.getChannelValue("alpha");
  }
};
function getChannelColor(color, channel) {
  const format = color.getFormat();
  if (channel === "alpha" || color.getChannels().includes(channel)) return color;
  switch (channel) {
    case "hue":
    case "saturation":
      return color.toFormat(format === "hsla" ? "hsla" : "hsba");
    case "lightness":
      return color.toFormat("hsla");
    case "brightness":
      return color.toFormat("hsba");
    case "a":
    case "b":
      return color.toFormat("oklab");
    case "chroma":
      return color.toFormat("oklch");
    default:
      return color.toFormat("rgba");
  }
}
var isHsx = (format) => format === "hsla" || format === "hsba";
function isHuePowerless(color) {
  switch (color.getFormat()) {
    case "hsba":
      return color.getChannelValue("saturation") === 0 || color.getChannelValue("brightness") === 0;
    case "hsla": {
      const lightness = color.getChannelValue("lightness");
      return color.getChannelValue("saturation") === 0 || lightness === 0 || lightness === 100;
    }
    case "oklch":
      return color.getChannelValue("chroma") === 0;
    default:
      return false;
  }
}
function getHueIn(source, format) {
  const from = source.getFormat();
  const hue = source.getChannelValue("hue");
  if (from === format || isHsx(from) && isHsx(format)) return hue;
  return getVividColor(source).toFormat(format).getChannelValue("hue");
}
function getVividColor(color) {
  const hue = color.getChannelValue("hue");
  const alpha = color.getChannelValue("alpha");
  switch (color.getFormat()) {
    case "oklch":
      return new ColorValue("oklch", [
        0.7,
        hue,
        0.15
      ], alpha);
    case "hsla":
      return new ColorValue("hsla", [
        hue,
        100,
        50
      ], alpha);
    default:
      return new ColorValue("hsba", [
        hue,
        100,
        100
      ], alpha);
  }
}
function withHueOf(color, source) {
  if (!color.getChannels().includes("hue") || !source.getChannels().includes("hue")) return color;
  if (!isHuePowerless(color)) return color;
  return color.withChannelValue("hue", getHueIn(source, color.getFormat()));
}
function isSaturationPowerless(color) {
  switch (color.getFormat()) {
    case "hsba":
      return color.getChannelValue("brightness") === 0;
    case "hsla": {
      const lightness = color.getChannelValue("lightness");
      return lightness === 0 || lightness === 100;
    }
    default:
      return false;
  }
}
function withSaturationOf(color, source) {
  if (!isHsx(color.getFormat()) || !isHsx(source.getFormat())) return color;
  if (!isSaturationPowerless(color)) return color;
  return color.withChannelValue("saturation", source.toFormat(color.getFormat()).getChannelValue("saturation"));
}
function toDisplayP3Hsb(color) {
  const lab = color.toFormat("oklab");
  const linear = oklabToLinearRgb([
    lab.getChannelValue("lightness"),
    lab.getChannelValue("a"),
    lab.getChannelValue("b")
  ]);
  const p3 = linearRgbToP3(linear).map(clamp01);
  return new ColorValue("hsba", rgbToHsb(p3), color.getChannelValue("alpha"));
}
function fromDisplayP3Hsb(color, format) {
  const hsb = color.toFormat("hsba");
  const p3 = hsbToRgb([
    hsb.getChannelValue("hue"),
    hsb.getChannelValue("saturation"),
    hsb.getChannelValue("brightness")
  ]);
  return new ColorValue("oklab", linearRgbToOklab(p3ToLinearRgb(p3)), color.getChannelValue("alpha")).toFormat(format);
}
function getDisplayP3HsbCss(color) {
  const hsb = color.toFormat("hsba");
  const [r, g, b] = hsbToRgb([
    hsb.getChannelValue("hue"),
    hsb.getChannelValue("saturation"),
    hsb.getChannelValue("brightness")
  ]).map((v) => toFixedNumber(v, 4));
  return `color(display-p3 ${r} ${g} ${b} / ${hsb.getChannelValue("alpha")})`;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/gradient.mjs
var HUES = [
  0,
  60,
  120,
  180,
  240,
  300
];
var hueStops = (stop, last) => [...HUES, last].map(stop).join(",");
var hueStrip = (alpha) => hueStops((h) => `hsla(${h},100%,50%,${alpha})`, 359);
var masked = (background, maskImage) => ({
  ...background,
  WebkitMaskImage: maskImage,
  maskImage
});
function getColorAreaGradient(color, options) {
  const { xChannel, yChannel, dir: dirProp = "ltr", displayP3 } = options;
  const { zChannel } = color.getColorAxes({
    xChannel,
    yChannel
  });
  const z = color.getChannelValue(zChannel);
  const { minValue, maxValue } = color.getChannelRange(zChannel);
  const alpha = (z - minValue) / (maxValue - minValue);
  const sides = ["top", dirProp === "rtl" ? "left" : "right"];
  const format = color.getFormat();
  const at = (flip) => [sides[Number(flip)], sides[Number(!flip)]];
  const empty = {
    areaStyles: {},
    areaGradientStyles: {}
  };
  switch (zChannel) {
    case "red":
    case "green":
    case "blue": {
      const index = [
        "red",
        "green",
        "blue"
      ].indexOf(zChannel);
      const [a, b] = at(xChannel === (zChannel === "red" ? "green" : "red"));
      const rgb = (x, y) => {
        const v = [x, y];
        v.splice(index, 0, z);
        return `rgb(${v.join(",")})`;
      };
      return {
        areaStyles: { backgroundImage: `linear-gradient(to ${a},${rgb(0, 0)},${rgb(255, 0)})` },
        areaGradientStyles: masked({ backgroundImage: `linear-gradient(to ${a},${rgb(0, 255)},${rgb(255, 255)})` }, `linear-gradient(to ${b}, transparent, #000)`)
      };
    }
    case "hue": {
      const [a, b] = at(xChannel !== "saturation");
      const background = format === "hsla" ? [`linear-gradient(to ${a}, hsla(0,0%,0%,1) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,1) 100%)`, `linear-gradient(to ${b},hsl(0,0%,50%),hsla(0,0%,50%,0))`] : [`linear-gradient(to ${a},hsl(0,0%,0%),hsla(0,0%,0%,0))`, `linear-gradient(to ${b},hsl(0,0%,100%),hsla(0,0%,100%,0))`];
      const base = displayP3 && format === "hsba" ? getDisplayP3HsbCss(new ColorValue("hsba", [
        z,
        100,
        100
      ], 1)) : `hsl(${z}, 100%, 50%)`;
      return {
        areaStyles: {},
        areaGradientStyles: { background: [...background, base].join(",") }
      };
    }
    case "saturation": {
      const [a, b] = at(xChannel === "hue");
      return {
        areaStyles: {},
        areaGradientStyles: { background: (format === "hsla" ? [
          `linear-gradient(to ${b}, hsla(0,0%,0%,${alpha}) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,${alpha}) 100%)`,
          `linear-gradient(to ${a},${hueStrip(alpha)})`,
          "hsl(0, 0%, 50%)"
        ] : [
          `linear-gradient(to ${b},hsla(0,0%,0%,${alpha}),hsla(0,0%,0%,0))`,
          `linear-gradient(to ${a},${hueStrip(alpha)})`,
          `linear-gradient(to ${b},hsl(0,0%,0%),hsl(0,0%,100%))`
        ]).join(",") }
      };
    }
    case "brightness": {
      const [a, b] = at(xChannel === "hue");
      return {
        areaStyles: {},
        areaGradientStyles: { background: [
          `linear-gradient(to ${b},hsla(0,0%,100%,${alpha}),hsla(0,0%,100%,0))`,
          `linear-gradient(to ${a},${hueStrip(alpha)})`,
          "#000"
        ].join(",") }
      };
    }
    case "lightness": {
      if (format === "oklab") {
        const [a2, b2] = at(xChannel === "b");
        const l = z === 0 ? "none" : `${(z * 100).toFixed(2)}%`;
        const mask = `linear-gradient(to ${b2}, black, transparent)`;
        const plane = (y) => `linear-gradient(to ${a2} in oklab, oklab(${l} -100% ${y}), oklab(${l} 100% ${y}))`;
        return {
          areaStyles: { background: plane("100%") },
          areaGradientStyles: {
            background: plane("-100%"),
            maskImage: mask,
            WebkitMaskImage: mask
          }
        };
      }
      const [a, b] = at(xChannel === "hue");
      return {
        areaStyles: {},
        areaGradientStyles: { backgroundImage: [`linear-gradient(to ${b},hsl(0,0%,${z}%),hsla(0,0%,${z}%,0))`, `linear-gradient(to ${a},${hueStops((h) => `hsl(${h},100%,${z}%)`, 360)})`].join(",") }
      };
    }
  }
  return empty;
}
var RAINBOW = "rgb(255, 0, 0) 0%, rgb(255, 255, 0) 17%, rgb(0, 255, 0) 33%, rgb(0, 255, 255) 50%, rgb(0, 0, 255) 67%, rgb(255, 0, 255) 83%, rgb(255, 0, 0) 100%";
function getChannelGradient(color, channel, side) {
  const format = color.getFormat();
  if (channel === "hue") {
    if (format !== "oklch") return `linear-gradient(to ${side}, ${RAINBOW})`;
    const L = color.getChannelValue("lightness");
    const C = color.getChannelValue("chroma");
    return `linear-gradient(to ${side} in oklch increasing hue, oklch(${L} ${C} 0), oklch(${L} ${C} 360))`;
  }
  const { minValue, maxValue } = color.getChannelRange(channel);
  const at = (v) => color.withChannelValue(channel, v).toString("css");
  const stops = channel === "lightness" ? [
    minValue,
    (maxValue - minValue) / 2,
    maxValue
  ] : [minValue, maxValue];
  return `linear-gradient(to ${side}${format === "oklab" && (channel === "a" || channel === "b") || format === "oklch" && channel === "chroma" ? ` in ${format}` : ""}, ${stops.map(at).join(", ")})`;
}
function getChannelThumbColor(color, channel) {
  if (channel === "alpha") return color;
  if (channel === "hue" && color.getFormat() !== "oklch") return new ColorValue("hsla", [
    color.getChannelValue("hue"),
    100,
    50
  ], 1);
  return color.withChannelValue("alpha", 1);
}
var gamutRows = (pixelRatio) => Math.min(200, Math.round(80 * Math.max(1, pixelRatio)));
function getSrgbGamutPath(hue, pixelRatio = 1) {
  const rows = gamutRows(pixelRatio);
  const points = [];
  for (let i = 0; i <= rows; i++) {
    const brightness = i / rows;
    if (brightness < 0.01) continue;
    let lo = 0;
    let hi = 1;
    for (let j = 0; j < 20; j++) {
      const mid = (lo + hi) / 2;
      if (isDisplayP3HsvInSrgbGamut(hue, mid, brightness)) lo = mid;
      else hi = mid;
    }
    points.push({
      x: Math.min(lo * 100, 100),
      y: 100 - brightness * 100
    });
  }
  if (points.length < 2) return null;
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
  const labelY = 96;
  let labelX = points[0].x;
  if (points[0].y >= labelY) for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (a.y >= labelY && b.y <= labelY || a.y <= labelY && b.y >= labelY) {
      labelX = a.x + (labelY - a.y) / (b.y - a.y) * (b.x - a.x);
      break;
    }
  }
  return {
    path,
    labelPosition: {
      x: Math.min(labelX - 16, 99),
      y: labelY
    }
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/name.mjs
var HUES2 = [
  [0, "pink"],
  [15, "red"],
  [48, "orange"],
  [94, "yellow"],
  [135, "green"],
  [175, "cyan"],
  [264, "blue"],
  [284, "purple"],
  [320, "magenta"],
  [349, "pink"]
];
function getHueName(hue, lightness) {
  const index = HUES2.findLastIndex(([start2]) => hue >= start2);
  const [start, name] = HUES2[index];
  const [end, next] = HUES2[index + 1] ?? [360, HUES2[0][1]];
  if (name === "orange" && lightness < 0.68) return "brown";
  return hue - start > (end - start) / 2 && next !== name ? `${name} ${next}` : name;
}
function getLightnessName(lightness) {
  if (lightness < 0.3) return "very dark";
  if (lightness < 0.55) return "dark";
  if (lightness < 0.7) return "";
  if (lightness < 0.85) return "light";
  return "very light";
}
function getChromaName(chroma, lightness) {
  if (chroma < 0.1) return lightness >= 0.7 ? "pale" : "grayish";
  if (chroma >= 0.15) return "vibrant";
  return "";
}
function getColorName(color) {
  const oklch = color.toFormat("oklch");
  const lightness = oklch.getChannelValue("lightness");
  const chroma = oklch.getChannelValue("chroma");
  const alpha = color.getChannelValue("alpha");
  let name;
  if (lightness > 0.999) name = "white";
  else if (lightness < 1e-3) name = "black";
  else if (chroma < 1e-3) name = [getLightnessName(lightness), "gray"].filter(Boolean).join(" ");
  else {
    const hue = getHueName(oklch.getChannelValue("hue"), lightness);
    name = [
      getLightnessName(lightness),
      getChromaName(chroma, lightness),
      hue
    ].filter(Boolean).join(" ");
  }
  if (alpha >= 1) return name;
  if (alpha <= 0) return "transparent";
  return `${name}, ${Math.round((1 - alpha) * 100)}% transparent`;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/parse.mjs
var NAMES = "aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgray:d3d3d3,lightgreen:90ee90,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370db,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:db7093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32,transparent:00000000";
var names;
var getNamedColor = (name) => {
  if (!names) {
    names = /* @__PURE__ */ new Map();
    for (const entry of NAMES.split(",")) {
      const [key, value] = entry.split(":");
      names.set(key, `#${value}`);
      if (key.includes("gray")) names.set(key.replace("gray", "grey"), `#${value}`);
    }
  }
  return names.get(name);
};
var NUMBER = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i;
var HEX = /^#[\da-f]+$/i;
function args(value, names2) {
  const start = value.indexOf("(");
  if (start < 0 || value[value.length - 1] !== ")" || !names2.includes(value.slice(0, start))) return;
  const body = value.slice(start + 1, -1);
  let tokens;
  if (body.includes(",")) tokens = body.split(",");
  else {
    const [main, alpha, ...rest] = body.split("/");
    if (rest.length) return;
    tokens = main.trim().split(/\s+/);
    if (alpha !== void 0) tokens.push(alpha);
  }
  return tokens.length < 3 || tokens.length > 4 ? void 0 : tokens;
}
function num(token, percentOf) {
  token = token.trim();
  const percent = token.endsWith("%");
  if (percent) {
    if (percentOf === void 0) return;
    token = token.slice(0, -1);
  }
  if (!NUMBER.test(token)) return;
  return percent ? Number(token) / 100 * percentOf : Number(token);
}
function parseRgb(value) {
  const c = [];
  if (HEX.test(value) && [
    4,
    5,
    7,
    9
  ].includes(value.length)) {
    const digits = value.length < 6 ? value.replace(/[^#]/g, "$&$&") : value;
    for (let i = 1; i < digits.length; i += 2) c.push(parseInt(digits.slice(i, i + 2), 16));
    if (c[3] !== void 0) c[3] /= 255;
  }
  const tokens = args(value, ["rgb", "rgba"]);
  if (tokens) for (let i = 0; i < tokens.length; i++) {
    const max = i < 3 ? 255 : 1;
    const n = num(tokens[i], max);
    if (n === void 0) return;
    c[i] = clampValue(n, 0, max);
  }
  if (c.length >= 3) return new ColorValue("rgba", c.slice(0, 3), c[3] ?? 1);
}
function parseHue(value, name) {
  const tokens = args(value, [name, name + "a"]);
  if (!tokens) return;
  const hueToken = tokens[0].trim();
  const hue = num(hueToken.endsWith("deg") ? hueToken.slice(0, -3) : hueToken);
  const x = num(tokens[1], 100);
  const y = num(tokens[2], 100);
  const alpha = tokens[3] === void 0 ? 1 : num(tokens[3], 1);
  if (hue === void 0 || x === void 0 || y === void 0 || alpha === void 0) return;
  const v = [
    mod(hue, 360),
    clampValue(x, 0, 100),
    clampValue(y, 0, 100)
  ];
  return new ColorValue(name === "hsl" ? "hsla" : "hsba", v, clampValue(alpha, 0, 1));
}
function cssValue(token) {
  const t = token.trim().toLowerCase();
  const n = Number.parseFloat(t);
  if (t === "none" || !Number.isFinite(n)) return;
  if (t.endsWith("%")) return n / 100;
  if (t.endsWith("turn")) return n * 360;
  if (t.endsWith("grad")) return n / 400 * 360;
  if (t.endsWith("rad")) return n * 180 / Math.PI;
  return n;
}
function fnArgs(value) {
  const open = value.indexOf("(");
  const end = value.lastIndexOf(")");
  if (open < 0 || end < open) return;
  const [main, alphaPart] = value.slice(open + 1, end).split(/\s*\/\s*/);
  let alpha = 1;
  const av = alphaPart && cssValue(alphaPart);
  if (av !== void 0 && av !== "") alpha = clampValue(av, 0, 1);
  return {
    name: value.slice(0, open).toLowerCase(),
    tokens: main.trim().split(/\s+/).filter(Boolean),
    alpha
  };
}
function parseOk(value) {
  const f = fnArgs(value);
  if (!f || f.name !== "oklab" && f.name !== "oklch" || f.tokens.length < 3) return;
  const { name, tokens, alpha } = f;
  const [a, b, c] = tokens.map(cssValue);
  if (a === void 0 || b === void 0 || c === void 0) return;
  const isPercent = (i) => tokens[i].endsWith("%");
  if (name === "oklab") return new ColorValue("oklab", [
    clampValue(a, 0, 1),
    b,
    c
  ], alpha);
  const chroma = clampValue(isPercent(1) ? b * 0.5 : b, 0, 0.5);
  return new ColorValue("oklch", [
    isPercent(0) ? a : clampValue(a, 0, 1),
    mod(c, 360),
    chroma
  ], alpha);
}
var LINEAR = {
  "srgb-linear": (v) => v,
  "display-p3": p3ToLinearRgb,
  xyz: xyzToLinearRgb,
  "xyz-d65": xyzToLinearRgb,
  "xyz-d50": xyzD50ToLinearRgb
};
var okFromLinear = (rgb, alpha) => new ColorValue("oklab", linearRgbToOklab(rgb), alpha);
function parseCss4(value) {
  const f = fnArgs(value);
  if (!f) return;
  const { alpha } = f;
  const tokens = [...f.tokens];
  const space = f.name === "color" ? tokens.shift()?.toLowerCase() : f.name;
  if (!space || tokens.length !== 3) return;
  const v = tokens.map((t) => t.toLowerCase() === "none" ? 0 : cssValue(t));
  if (v.some((n) => n === void 0)) return;
  const [x, y, z] = v;
  const pct = (i, of, n) => tokens[i].endsWith("%") ? n * of : n;
  switch (space) {
    case "hwb": {
      const w = tokens[1].endsWith("%") ? y : y / 100;
      const b = tokens[2].endsWith("%") ? z : z / 100;
      const total = w + b;
      const brightness = total >= 1 ? w / total : 1 - b;
      const saturation = total >= 1 || brightness === 0 ? 0 : 1 - w / brightness;
      return new ColorValue("hsba", [
        mod(x, 360),
        saturation * 100,
        brightness * 100
      ], alpha);
    }
    case "srgb":
      return new ColorValue("rgba", [
        x,
        y,
        z
      ].map((n) => clampValue(n * 255, 0, 255)), alpha);
    case "lab":
      return okFromLinear(labToLinearRgb([
        pct(0, 100, x),
        pct(1, 125, y),
        pct(2, 125, z)
      ]), alpha);
    case "lch": {
      const lab = fromPolar([
        pct(0, 100, x),
        pct(1, 150, y),
        z
      ]);
      return okFromLinear(labToLinearRgb(lab), alpha).toFormat("oklch");
    }
  }
  const toLinear2 = LINEAR[space];
  return toLinear2 && okFromLinear(toLinear2([
    x,
    y,
    z
  ]), alpha);
}
var parseColor = (value) => {
  const named = getNamedColor(value.trim().toLowerCase());
  if (named) return parseColor(named);
  const result = parseOk(value) || parseRgb(value) || parseHue(value, "hsb") || parseHue(value, "hsl") || parseCss4(value);
  if (!result) {
    const error = /* @__PURE__ */ new Error("Invalid color value: " + value);
    Error.captureStackTrace?.(error, parseColor);
    throw error;
  }
  return result;
};
var normalizeColor = (v) => typeof v === "string" ? parseColor(v) : v;
var HEX_DIGITS = /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
function isValidHex(value) {
  return HEX_DIGITS.test(value);
}
function prefixHex(value) {
  if (value.startsWith("#")) return value;
  return isValidHex(value) ? `#${value}` : value;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/color/ops.mjs
var valuesOf = (color) => color.getChannels().map((c) => color.getChannelValue(c));
var oklabOf = (color) => valuesOf(color.toFormat("oklab"));
var distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
var isInSrgbGamut = (color) => isLinearRgbInSrgbGamut(oklabToLinearRgb(oklabOf(color)));
var JND = 0.02;
var EPSILON2 = 1e-4;
var GAMUTS = {
  srgb: [(lab) => oklabToLinearRgb(lab).map(fromLinear), (rgb) => linearRgbToOklab(rgb.map(toLinear))],
  p3: [(lab) => linearRgbToP3(oklabToLinearRgb(lab)), (rgb) => linearRgbToOklab(p3ToLinearRgb(rgb))]
};
var inRange = (rgb) => rgb.every((v) => v >= -75e-6 && v <= 1.000075);
var clip2 = (rgb) => rgb.map(clamp01);
function toGamut(color, gamut = "srgb") {
  const [toRgb, toLab] = GAMUTS[gamut];
  const format = color.getFormat();
  const alpha = color.getChannelValue("alpha");
  const [L, H, C] = valuesOf(color.toFormat("oklch"));
  const result = (rgb) => new ColorValue("oklab", toLab(rgb), alpha).toFormat(format);
  if (L >= 1) return result([
    1,
    1,
    1
  ]);
  if (L <= 0) return result([
    0,
    0,
    0
  ]);
  const at = (chroma) => oklchToOklab([
    L,
    chroma,
    H
  ]);
  if (inRange(toRgb(at(C)))) return color;
  let clipped = clip2(toRgb(at(C)));
  if (distance(toLab(clipped), at(C)) < JND) return result(clipped);
  let min = 0;
  let max = C;
  let minInGamut = true;
  while (max - min > EPSILON2) {
    const chroma = (min + max) / 2;
    const current = at(chroma);
    if (minInGamut && inRange(toRgb(current))) {
      min = chroma;
      continue;
    }
    clipped = clip2(toRgb(current));
    const e = distance(toLab(clipped), current);
    if (e >= JND) max = chroma;
    else if (JND - e < EPSILON2) break;
    else {
      minInGamut = false;
      min = chroma;
    }
  }
  return result(clipped);
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.utils.mjs
function isWideGamutFormat(format) {
  return format === "oklch" || format === "oklab";
}
function getAreaFormat(format) {
  return format.startsWith("hsl") ? "hsla" : "hsba";
}
function toAreaColor(value, format) {
  return isWideGamutFormat(format) ? toDisplayP3Hsb(value) : value.toFormat(getAreaFormat(format));
}
function fromAreaColor(color, format) {
  return isWideGamutFormat(format) ? fromDisplayP3Hsb(color, format) : color.toFormat(format);
}
var hasHue = (color) => color.getChannels().includes("hue");
function getAreaHueColor(color, format) {
  return fromAreaColor(getVividColor(color), format);
}
function getAreaColor(value, format, previous) {
  if (previous && isAreaColorOf(previous.color, value, format)) return previous.color;
  const color = toAreaColor(value, format);
  const hueSource = hasHue(value) && !(previous && isSameHue(previous.value, value)) ? toAreaColor(getVividColor(value), format) : previous?.color;
  const withHue = hueSource ? withHueOf(color, hueSource) : color;
  return previous ? withSaturationOf(withHue, previous.color) : withHue;
}
function isSameHue(a, b) {
  return a.getFormat() === b.getFormat() && a.getChannelValue("hue") === b.getChannelValue("hue");
}
function isAreaColorOf(color, value, format) {
  return color.getFormat() === getAreaFormat(format) && fromAreaColor(color, format).isEqual(value);
}
function getChannelValue(color, channel) {
  if (channel == null) return "";
  if (channel === "hex" || channel === "css") return color.toString(channel);
  const owner = getChannelColor(color, channel);
  const value = owner.getChannelValue(channel);
  const { step } = owner.getChannelRange(channel);
  return String(toFixedNumber(value, Math.min(4, decimalsOf(step))));
}
var HEX_RANGE = {
  minValue: 0,
  maxValue: 16777215,
  pageSize: 10,
  step: 1
};
function getChannelRange(color, channel) {
  if (channel === "hex") return HEX_RANGE;
  if (channel === "css") return void 0;
  return getChannelColor(color, channel).getChannelRange(channel);
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:hidden-input`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getAreaThumbId = (ctx) => ctx.ids?.areaThumb ?? `${ctx.id}:area-thumb`;
var getChannelSliderThumbId = (ctx, channel) => ctx.ids?.channelSliderThumb?.(channel) ?? `${ctx.id}:slider-thumb:${channel}`;
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getAreaThumbEl = (ctx) => ctx.query(ctx.selector(parts.areaThumb));
var getChannelSliderThumbEl = (ctx, channel) => ctx.query(`${ctx.selector(parts.channelSliderThumb)}[data-channel="${channel}"]`);
var getFormatSelectEl = (ctx) => ctx.query(ctx.selector(parts.formatSelect));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getAreaEl = (ctx) => ctx.query(ctx.selector(parts.area));
var getAreaValueFromPoint = (ctx, point, dir) => {
  const areaEl = getAreaEl(ctx);
  if (!areaEl) return;
  const { getPercentValue: getPercentValue2 } = getRelativePoint(point, areaEl);
  return {
    x: getPercentValue2({
      dir,
      orientation: "horizontal"
    }),
    y: getPercentValue2({ orientation: "vertical" })
  };
};
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getChannelSliderTrackEl = (ctx, channel) => ctx.query(`${ctx.selector(parts.channelSliderTrack)}[data-channel="${channel}"]`);
var getChannelSliderValueFromPoint = (ctx, point, channel, dir) => {
  const trackEl = getChannelSliderTrackEl(ctx, channel);
  if (!trackEl) return;
  const { getPercentValue: getPercentValue2 } = getRelativePoint(point, trackEl);
  return {
    x: getPercentValue2({
      dir,
      orientation: "horizontal"
    }),
    y: getPercentValue2({
      orientation: "vertical",
      inverted: true
    })
  };
};
var getChannelInputEls = (ctx) => {
  return [...queryAll(getContentEl(ctx), "input[data-channel]"), ...queryAll(getControlEl(ctx), "input[data-channel]")];
};
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getLabelEl = (ctx) => ctx.getById(getLabelId(ctx));

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.translations.mjs
var channelLabels = {
  hue: "Hue",
  saturation: "Saturation",
  brightness: "Brightness",
  lightness: "Lightness",
  red: "Red",
  green: "Green",
  blue: "Blue",
  a: "A",
  b: "B",
  chroma: "Chroma",
  alpha: "Alpha",
  hex: "Hex",
  css: "CSS color"
};
var defaultTranslations = {
  triggerLabel: (valueAsString) => `select color. current color is ${valueAsString}`,
  channelLabel: (channel) => channelLabels[channel],
  areaThumbLabel: ({ xLabel, yLabel }) => `${xLabel} and ${yLabel}`,
  areaThumbRoleDescription: "2d slider",
  eyeDropperTriggerLabel: "Pick a color from the screen",
  swatchTriggerLabel: (valueAsString) => `select ${valueAsString} as the color`,
  formatTriggerLabel: (nextFormat) => `change color format to ${nextFormat}`,
  formatSelectLabel: "change color format",
  colorName: getColorName
};

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.connect.mjs
var AREA_KEYS = {
  ArrowUp: {
    axis: "y",
    direction: 1
  },
  ArrowDown: {
    axis: "y",
    direction: -1
  },
  ArrowLeft: {
    axis: "x",
    direction: -1
  },
  ArrowRight: {
    axis: "x",
    direction: 1
  },
  PageUp: {
    axis: "y",
    direction: 1,
    page: true
  },
  PageDown: {
    axis: "y",
    direction: -1,
    page: true
  },
  Home: {
    axis: "x",
    direction: -1,
    page: true
  },
  End: {
    axis: "x",
    direction: 1,
    page: true
  }
};
function connect(service, normalize) {
  const { context, send, prop, computed, state, scope, refs } = service;
  const layer = context.get("layer");
  const value = context.get("value");
  const rendered = context.get("rendered");
  const field = prop("field");
  const labelId = field?.labelId ?? (rendered.label ? getLabelId(scope) : void 0);
  const format = context.get("format");
  const locale = prop("locale");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const areaValue = computed("areaValue");
  const valueAsString = computed("valueAsString");
  const disabled = computed("disabled");
  const readOnly = !!prop("readOnly");
  const invalid = !!prop("invalid");
  const required = !!prop("required");
  const interactive = computed("interactive");
  const dir = prop("dir");
  const fieldAttrs = {
    "data-disabled": dataAttr(disabled),
    "data-readonly": dataAttr(readOnly),
    "data-invalid": dataAttr(invalid)
  };
  const eyeDropperSupported = context.get("platform").supportsEyeDropper;
  const inSrgbGamut = isInSrgbGamut(value);
  const colorName = translations.colorName(value);
  const dragging = state.hasTag("dragging");
  const open = state.hasTag("open");
  const focused = state.hasTag("focused");
  const getAreaChannels = (props) => {
    const channels = areaValue.getChannels();
    return {
      xChannel: props.xChannel ?? channels[1],
      yChannel: props.yChannel ?? channels[2]
    };
  };
  function resolveGamutOverlay(props = {}) {
    if (format !== "oklch" && format !== "oklab") return null;
    const { xChannel, yChannel } = getAreaChannels(props);
    if (xChannel !== "saturation" || yChannel !== "brightness") return null;
    const pixelRatio = props.pixelRatio ?? globalThis.devicePixelRatio ?? 1;
    return getSrgbGamutPath(areaValue.getChannelValue("hue"), pixelRatio);
  }
  const wideGamut = isWideGamutFormat(format);
  const getAreaGradient = (props) => getColorAreaGradient(areaValue, {
    ...getAreaChannels(props),
    dir,
    displayP3: wideGamut
  });
  const currentPlacement = context.get("currentPlacement");
  const { side: currentPlacementSide, align: currentPlacementAlign } = getPlacementDetails(currentPlacement);
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getSwatchTriggerState(props) {
    const color = normalizeColor(props.value).toFormat(format);
    return {
      value: color,
      valueAsString: color.toString("hex"),
      checked: color.isEqual(value),
      disabled: props.disabled || !interactive
    };
  }
  function getRootState() {
    return {
      disabled,
      readOnly,
      invalid
    };
  }
  function getTriggerState() {
    return {
      open,
      focused,
      disabled,
      invalid,
      readOnly,
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign
    };
  }
  function getContentState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign
    };
  }
  return {
    dragging,
    open,
    valueAsString,
    value,
    isInSrgbGamut: inSrgbGamut,
    fitToGamut(gamut = "srgb") {
      send({
        type: "VALUE.SET",
        value: toGamut(value, gamut),
        src: "script"
      });
    },
    getGamutOverlay(props = {}) {
      return resolveGamutOverlay(props);
    },
    inline: !!prop("inline"),
    setOpen(nextOpen, reason = "script") {
      if (prop("inline")) return;
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    setValue(value2) {
      send({
        type: "VALUE.SET",
        value: normalizeColor(value2),
        src: "script"
      });
    },
    getChannelValue(channel) {
      return getChannelValue(value, channel);
    },
    getChannelValueText(channel, channelLocale = locale) {
      return (channel === "alpha" || value.getChannels().includes(channel) ? value : areaValue).formatChannelValue(channel, channelLocale);
    },
    setChannelValue(channel, channelValue) {
      const color = value.withChannelValue(channel, channelValue);
      send({
        type: "VALUE.SET",
        value: color,
        src: "script"
      });
    },
    format: context.get("format"),
    setFormat(format2) {
      send({
        type: "FORMAT.SET",
        format: format2,
        src: "script"
      });
    },
    alpha: value.getChannelValue("alpha"),
    setAlpha(alphaValue) {
      const color = value.withChannelValue("alpha", alphaValue);
      send({
        type: "VALUE.SET",
        value: color,
        src: "script"
      });
    },
    getRootState,
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir,
        ...fieldAttrs,
        "data-out-of-gamut": dataAttr(!inSrgbGamut),
        style: { "--value": value.toString("css") }
      });
    },
    getLabelProps() {
      return normalize.element({
        ...parts.label.attrs(scope.id),
        dir,
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope),
        ...fieldAttrs,
        "data-required": dataAttr(required),
        "data-focus": dataAttr(focused),
        onClick(event) {
          event.preventDefault();
          query(getControlEl(scope), "[data-channel=hex]")?.focus({ preventScroll: true });
        }
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir,
        ...fieldAttrs,
        "data-state": open ? "open" : "closed",
        "data-focus": dataAttr(focused)
      });
    },
    getTriggerState,
    getTriggerProps() {
      const triggerState = getTriggerState();
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        id: getTriggerId(scope),
        dir,
        disabled: triggerState.disabled,
        "aria-label": translations.triggerLabel(valueAsString),
        "aria-controls": getContentId(scope),
        "aria-labelledby": labelId ? `${labelId} ${getTriggerId(scope)}` : void 0,
        "aria-describedby": field?.ariaDescribedby,
        "aria-haspopup": prop("inline") ? void 0 : "dialog",
        "data-disabled": dataAttr(triggerState.disabled),
        "data-readonly": dataAttr(triggerState.readOnly),
        "data-invalid": dataAttr(triggerState.invalid),
        "data-placement": triggerState.placement,
        "data-side": triggerState.side,
        "data-align": triggerState.align,
        "aria-expanded": triggerState.open,
        "data-state": triggerState.open ? "open" : "closed",
        "data-focus": dataAttr(triggerState.focused),
        type: "button",
        onClick() {
          if (!interactive) return;
          send({
            type: "TRIGGER.CLICK",
            src: "trigger-click"
          });
        },
        onBlur() {
          if (!interactive) return;
          send({ type: "TRIGGER.BLUR" });
        },
        style: { position: "relative" }
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir,
        ...getDismissableLayerAttrs(layer),
        style: {
          ...popperStyles.floating,
          ...getDismissableLayerStyle(layer)
        }
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        id: getContentId(scope),
        dir,
        role: prop("inline") ? void 0 : "dialog",
        "aria-labelledby": !prop("inline") ? labelId : void 0,
        tabIndex: -1,
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-align": contentState.align,
        "data-state": contentState.open ? "open" : "closed",
        hidden: !contentState.open,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true })
      });
    },
    getValueTextProps() {
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir,
        "data-disabled": dataAttr(disabled),
        "data-focus": dataAttr(focused)
      });
    },
    getAreaProps(props = {}) {
      const { xChannel, yChannel } = getAreaChannels(props);
      const { areaStyles } = getAreaGradient(props);
      return normalize.element({
        ...parts.area.attrs(scope.id),
        role: "group",
        ...fieldAttrs,
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          const point = getEventPoint(event);
          send({
            type: "POINTER_DOWN",
            point,
            channel: {
              xChannel,
              yChannel
            },
            id: "area",
            pointerId: event.pointerId,
            src: "area-drag"
          });
          event.preventDefault();
        },
        style: {
          position: "relative",
          touchAction: "none",
          forcedColorAdjust: "none",
          ...areaStyles
        }
      });
    },
    getAreaBackgroundProps(props = {}) {
      const { areaGradientStyles } = getAreaGradient(props);
      return normalize.element({
        ...parts.areaBackground.attrs(scope.id),
        ...fieldAttrs,
        style: {
          position: "relative",
          touchAction: "none",
          forcedColorAdjust: "none",
          ...areaGradientStyles
        }
      });
    },
    getGamutOverlayProps(props = {}) {
      const data = resolveGamutOverlay(props);
      return normalize.element({
        ...parts.gamutOverlay.attrs(scope.id),
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": true,
        "data-state": data ? "visible" : "hidden",
        style: {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          pointerEvents: "none"
        }
      });
    },
    getAreaThumbProps(props = {}) {
      const { xChannel, yChannel } = getAreaChannels(props);
      const channel = {
        xChannel,
        yChannel
      };
      const { x, y } = context.get("areaDragPosition") ?? {
        x: areaValue.getChannelValuePercent(xChannel),
        y: 1 - areaValue.getChannelValuePercent(yChannel)
      };
      const xLabel = translations.channelLabel(xChannel);
      const yLabel = translations.channelLabel(yChannel);
      const xRange = areaValue.getChannelRange(xChannel);
      const yRange = areaValue.getChannelRange(yChannel);
      const xText = areaValue.formatChannelValue(xChannel, locale);
      const yText = areaValue.formatChannelValue(yChannel, locale);
      const color = fromAreaColor(areaValue.withChannelValue("alpha", 1), format).toString("css");
      return normalize.element({
        ...parts.areaThumb.attrs(scope.id),
        id: getAreaThumbId(scope),
        dir,
        tabIndex: disabled ? void 0 : 0,
        ...fieldAttrs,
        role: "slider",
        "aria-disabled": ariaAttr(disabled),
        "aria-invalid": ariaAttr(invalid),
        "aria-valuemin": xRange.minValue,
        "aria-valuemax": xRange.maxValue,
        "aria-valuenow": areaValue.getChannelValue(xChannel),
        "aria-label": translations.areaThumbLabel({
          xLabel,
          yLabel
        }),
        "aria-roledescription": translations.areaThumbRoleDescription,
        "aria-valuetext": `${xLabel} ${xText}, ${yLabel} ${yText}, ${colorName}`,
        "data-out-of-gamut": dataAttr(!inSrgbGamut),
        style: {
          position: "absolute",
          left: `${(dir === "rtl" ? 1 - x : x) * 100}%`,
          top: `${y * 100}%`,
          transform: "translate(-50%, -50%)",
          touchAction: "none",
          forcedColorAdjust: "none",
          "--color": color,
          background: color
        },
        onFocus() {
          if (!interactive) return;
          send({
            type: "AREA.FOCUS",
            id: "area",
            channel
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          const key = getEventKey(event, { dir });
          if (key === "Escape") event.stopPropagation();
          const move = AREA_KEYS[key];
          if (move) {
            const isX = move.axis === "x";
            const step = move.page ? (isX ? xRange : yRange).pageSize : getEventStep(event);
            send({
              type: "CHANNEL.STEP",
              channel: isX ? xChannel : yChannel,
              step: move.direction * step,
              src: "keyboard"
            });
          } else if (key !== "Escape") return;
          event.preventDefault();
        }
      });
    },
    getTransparencyGridProps(props = {}) {
      const { size = "12px" } = props;
      return normalize.element({
        ...parts.transparencyGrid.attrs(scope.id),
        style: {
          "--size": size,
          width: "100%",
          height: "100%",
          position: "absolute",
          backgroundColor: "#fff",
          backgroundImage: "conic-gradient(#eeeeee 0 25%, transparent 0 50%, #eeeeee 0 75%, transparent 0)",
          backgroundSize: "var(--size) var(--size)",
          inset: "0px",
          zIndex: "auto",
          pointerEvents: "none"
        }
      });
    },
    getChannelSliderProps(props) {
      const { orientation = "horizontal", channel, format: format2 } = props;
      return normalize.element({
        ...parts.channelSlider.attrs(scope.id),
        "data-channel": channel,
        "data-orientation": orientation,
        role: "presentation",
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          const point = getEventPoint(event);
          send({
            type: "POINTER_DOWN",
            channel,
            format: format2,
            point,
            id: channel,
            orientation,
            pointerId: event.pointerId,
            src: "channel-drag"
          });
          event.preventDefault();
        },
        style: {
          position: "relative",
          touchAction: "none"
        }
      });
    },
    getChannelSliderTrackProps(props) {
      const { orientation = "horizontal", channel, format: format2 } = props;
      const normalizedValue = format2 ? value.toFormat(format2) : areaValue;
      return normalize.element({
        ...parts.channelSliderTrack.attrs(scope.id),
        role: "group",
        "data-channel": channel,
        "data-orientation": orientation,
        style: {
          position: "relative",
          forcedColorAdjust: "none",
          backgroundImage: getChannelGradient(normalizedValue, channel, orientation === "vertical" ? "top" : dir === "rtl" ? "left" : "right")
        }
      });
    },
    getChannelSliderLabelProps(props) {
      const { channel } = props;
      return normalize.element({
        ...parts.channelSliderLabel.attrs(scope.id),
        "data-channel": channel,
        onClick(event) {
          if (!interactive) return;
          event.preventDefault();
          const thumbId = getChannelSliderThumbId(scope, channel);
          scope.getById(thumbId)?.focus({ preventScroll: true });
        },
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getChannelSliderValueTextProps(props) {
      return normalize.element({
        ...parts.channelSliderValueText.attrs(scope.id),
        "data-channel": props.channel
      });
    },
    getChannelSliderThumbProps(props) {
      const { orientation = "horizontal", channel, format: format2 } = props;
      const normalizedValue = format2 ? value.toFormat(format2) : areaValue;
      const channelRange = normalizedValue.getChannelRange(channel);
      const channelValue = normalizedValue.getChannelValue(channel);
      const valueText = normalizedValue.formatChannelValue(channel, locale);
      const offset = (context.get("activeId") === channel ? context.get("sliderDragPercent") : null) ?? normalizedValue.getChannelValuePercent(channel);
      const thumbColor = getChannelThumbColor(areaValue, channel).toString("css");
      const placementStyles = orientation === "horizontal" ? {
        left: `${(dir === "rtl" ? 1 - offset : offset) * 100}%`,
        top: "50%"
      } : {
        top: `${(1 - offset) * 100}%`,
        left: "50%"
      };
      return normalize.element({
        ...parts.channelSliderThumb.attrs(scope.id),
        id: getChannelSliderThumbId(scope, channel),
        role: "slider",
        "aria-label": translations.channelLabel(channel),
        tabIndex: disabled ? void 0 : 0,
        "data-channel": channel,
        "data-disabled": dataAttr(disabled),
        "data-orientation": orientation,
        "aria-disabled": ariaAttr(disabled),
        "aria-invalid": ariaAttr(invalid),
        "aria-orientation": orientation,
        "aria-valuemax": channelRange.maxValue,
        "aria-valuemin": channelRange.minValue,
        "aria-valuenow": channelValue,
        "aria-valuetext": channel === "alpha" ? valueText : `${valueText}, ${colorName}`,
        style: {
          forcedColorAdjust: "none",
          position: "absolute",
          "--color": thumbColor,
          background: thumbColor,
          ...placementStyles
        },
        onFocus() {
          if (!interactive) return;
          send({
            type: "CHANNEL_SLIDER.FOCUS",
            channel
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (event.key === "Escape") {
            event.stopPropagation();
            return;
          }
          const move = getEventMove(event, { dir });
          if (!move) return;
          if ("bound" in move) send({
            type: "CHANNEL.STEP",
            channel,
            format: format2,
            bound: move.bound,
            src: "keyboard"
          });
          else {
            const { pageSize, step } = channelRange;
            const size = event.key.startsWith("Page") ? pageSize : move.size === "large" ? step * 10 : step;
            send({
              type: "CHANNEL.STEP",
              channel,
              format: format2,
              step: move.direction * size,
              src: "keyboard"
            });
          }
          event.preventDefault();
        }
      });
    },
    getChannelInputProps(props) {
      const { channel } = props;
      const isTextField = channel === "hex" || channel === "css";
      const channelRange = getChannelRange(value, channel);
      const draft = refs.get("channelDraft");
      return normalize.input({
        ...parts.channelInput.attrs(scope.id),
        dir,
        type: isTextField ? "text" : "number",
        "data-channel": channel,
        "aria-label": translations.channelLabel(channel),
        "aria-invalid": ariaAttr(invalid),
        spellCheck: false,
        autoComplete: "off",
        disabled,
        ...fieldAttrs,
        readOnly,
        defaultValue: draft?.channel === channel ? draft.value : getChannelValue(value, channel),
        min: channelRange?.minValue,
        max: channelRange?.maxValue,
        step: channelRange?.step,
        onBeforeInput(event) {
          if (isTextField || !interactive) return;
          if (event.currentTarget.value.match(/[^0-9.]/g)) event.preventDefault();
        },
        onFocus(event) {
          if (!interactive) return;
          refs.set("channelDraft", null);
          send({
            type: "CHANNEL_INPUT.FOCUS",
            channel
          });
          event.currentTarget.select();
        },
        onInput(event) {
          if (!interactive) return;
          refs.set("channelDraft", {
            channel,
            value: event.currentTarget.value,
            el: event.currentTarget
          });
        },
        onBlur(event) {
          if (!interactive) return;
          const edited = refs.get("channelDraft")?.channel === channel;
          refs.set("channelDraft", null);
          const value2 = isTextField ? event.currentTarget.value : event.currentTarget.valueAsNumber;
          send({
            type: "CHANNEL_INPUT.BLUR",
            channel,
            value: value2,
            isTextField,
            edited,
            src: "channel-input"
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (isComposingEvent(event)) return;
          const inputEl = event.currentTarget;
          const commit = (value2) => {
            refs.set("channelDraft", null);
            send({
              type: "CHANNEL_INPUT.CHANGE",
              channel,
              value: value2,
              isTextField,
              src: "channel-input"
            });
          };
          const stepBy = (direction) => {
            const count = getEventStep(event);
            if (direction > 0) inputEl.stepUp(count);
            else inputEl.stepDown(count);
            commit(inputEl.valueAsNumber);
          };
          const exec = {
            Enter() {
              commit(isTextField ? inputEl.value : inputEl.valueAsNumber);
            },
            ...!isTextField && {
              ArrowUp: () => stepBy(1),
              ArrowDown: () => stepBy(-1)
            }
          }[event.key];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
        },
        style: { appearance: "textfield" }
      });
    },
    getHiddenInputProps() {
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        type: "text",
        disabled,
        name: prop("name"),
        tabIndex: -1,
        readOnly,
        required,
        id: getHiddenInputId(scope),
        style: visuallyHiddenStyle,
        defaultValue: valueAsString
      });
    },
    getEyeDropperTriggerProps() {
      return normalize.button({
        ...parts.eyeDropperTrigger.attrs(scope.id),
        type: "button",
        dir,
        disabled: disabled || !eyeDropperSupported,
        ...fieldAttrs,
        "data-disabled": dataAttr(disabled || !eyeDropperSupported),
        "data-unsupported": dataAttr(!eyeDropperSupported),
        "aria-label": translations.eyeDropperTriggerLabel,
        onClick() {
          if (!interactive) return;
          send({ type: "EYEDROPPER.CLICK" });
        }
      });
    },
    getSwatchGroupProps() {
      return normalize.element({
        ...parts.swatchGroup.attrs(scope.id),
        role: "group"
      });
    },
    getSwatchTriggerState,
    getSwatchTriggerProps(props) {
      const swatchState = getSwatchTriggerState(props);
      return normalize.button({
        ...parts.swatchTrigger.attrs(scope.id),
        disabled: swatchState.disabled,
        dir,
        type: "button",
        "aria-label": props.label ?? translations.swatchTriggerLabel(swatchState.valueAsString),
        "aria-pressed": swatchState.checked,
        "data-state": swatchState.checked ? "checked" : "unchecked",
        "data-value": swatchState.valueAsString,
        "data-disabled": dataAttr(swatchState.disabled),
        onClick() {
          if (swatchState.disabled) return;
          send({
            type: "SWATCH_TRIGGER.CLICK",
            value: swatchState.value,
            src: "item-select"
          });
        },
        style: {
          "--color": swatchState.valueAsString,
          position: "relative"
        }
      });
    },
    getSwatchIndicatorProps(props) {
      const swatchState = getSwatchTriggerState(props);
      return normalize.element({
        ...parts.swatchIndicator.attrs(scope.id),
        dir,
        hidden: !swatchState.checked
      });
    },
    getSwatchProps(props) {
      const { respectAlpha = true } = props;
      const swatchState = getSwatchTriggerState(props);
      const color = swatchState.value.toString(respectAlpha ? "css" : "hex");
      return normalize.element({
        ...parts.swatch.attrs(scope.id),
        dir,
        "data-state": swatchState.checked ? "checked" : "unchecked",
        "data-out-of-gamut": dataAttr(!isInSrgbGamut(swatchState.value)),
        "data-value": swatchState.valueAsString,
        style: {
          "--color": color,
          position: "relative",
          background: color
        }
      });
    },
    getFormatTriggerProps() {
      return normalize.button({
        ...parts.formatTrigger.attrs(scope.id),
        dir,
        type: "button",
        "aria-label": translations.formatTriggerLabel(getNextFormat(format)),
        onClick(event) {
          if (event.currentTarget.disabled) return;
          const nextFormat = getNextFormat(format);
          send({
            type: "FORMAT.SET",
            format: nextFormat,
            src: "format-trigger"
          });
        }
      });
    },
    getFormatSelectProps() {
      return normalize.select({
        ...parts.formatSelect.attrs(scope.id),
        "aria-label": translations.formatSelectLabel,
        dir,
        defaultValue: format,
        disabled,
        onChange(event) {
          const format2 = assertFormat(event.currentTarget.value);
          send({
            type: "FORMAT.SET",
            format: format2,
            src: "format-select"
          });
        }
      });
    }
  };
}
var formats = [
  "hsba",
  "hsla",
  "rgba",
  "oklab",
  "oklch"
];
var getNextFormat = (format) => formats[(formats.indexOf(format) + 1) % formats.length];
function assertFormat(format) {
  if (formats.includes(format)) return format;
  throw new Error(`Unsupported color format: ${format}`);
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.parse.mjs
var parse = (colorString) => {
  return parseColor(colorString);
};

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/color-picker/dist/color-picker.machine.mjs
var { and } = createGuards();
var hashObject = (obj) => {
  let hash = "";
  for (const key in obj) hash += `${key}:${obj[key] ?? ""};`;
  return hash;
};
var DEFAULT_COLOR = parse("#000000");
var OPEN = [{
  guard: "isOpenControlled",
  actions: ["invokeOnOpen"]
}, {
  target: "open",
  actions: ["invokeOnOpen", "setInitialFocus"]
}];
var OPEN_ON = {
  "CONTROLLED.OPEN": {
    target: "open",
    actions: ["setInitialFocus"]
  },
  OPEN,
  "TRIGGER.CLICK": OPEN
};
var machine = createMachine({
  props({ props }) {
    const color = props.value ?? props.defaultValue ?? DEFAULT_COLOR;
    return {
      dir: "ltr",
      locale: "en-US",
      defaultValue: DEFAULT_COLOR,
      defaultFormat: color.getFormat(),
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      positioning: {
        placement: "bottom",
        ...props.positioning
      }
    };
  },
  initialState({ prop }) {
    return prop("open") || prop("defaultOpen") || prop("inline") ? "open" : "idle";
  },
  refs() {
    return {
      valueReason: void 0,
      focusFrame: AnimationFrame.create(),
      inputSyncFrame: AnimationFrame.create(),
      formatSyncFrame: AnimationFrame.create(),
      channelDraft: null
    };
  },
  context({ prop, bindable, getContext, getEvent, getRefs }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      value: bindable(() => ({
        defaultValue: fitGamut(prop, prop("defaultValue").toFormat(prop("format") ?? prop("defaultFormat"))),
        value: prop("value")?.toFormat(prop("format") ?? prop("defaultFormat")),
        isEqual(a, b) {
          return b != null && a.isEqual(b);
        },
        hash(a) {
          return hashObject(a.toJSON());
        },
        onChange(value) {
          const format = getContext().get("format");
          const reason = getRefs().get("valueReason") ?? getValueChangeReason(getEvent());
          prop("onValueChange")?.({
            value,
            valueAsString: value.toString(format),
            reason
          });
        }
      })),
      format: bindable(() => ({
        defaultValue: prop("defaultFormat"),
        value: prop("format"),
        onChange(format) {
          const reason = getEvent().src;
          prop("onFormatChange")?.({
            format,
            reason
          });
        }
      })),
      activeId: bindable(() => ({ defaultValue: null })),
      activeChannel: bindable(() => ({ defaultValue: null })),
      activeOrientation: bindable(() => ({ defaultValue: null })),
      areaColor: bindable(() => ({ defaultValue: null })),
      areaDragPosition: bindable(() => ({ defaultValue: null })),
      sliderDragPercent: bindable(() => ({ defaultValue: null })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      rendered: bindable(() => ({ defaultValue: { label: true } })),
      restoreFocus: bindable(() => ({ defaultValue: true })),
      platform: bindable(() => ({ defaultValue: { supportsEyeDropper: false } })),
      currentPlacement: bindable(() => ({ defaultValue: void 0 }))
    };
  },
  computed: {
    rtl: ({ prop }) => prop("dir") === "rtl",
    disabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    interactive: ({ prop }) => !(prop("disabled") || prop("readOnly")),
    valueAsString: ({ context }) => context.get("value").toString(context.get("format")),
    areaValue: ({ context }) => {
      const value = context.get("value");
      const format = context.get("format");
      return getAreaColor(value, format, context.get("areaColor"));
    }
  },
  effects: [
    "trackFormControl",
    "detectPlatform",
    "trackRenderedElements"
  ],
  entry: ["syncFormatSelectElement", "syncAreaColor"],
  exit: ["cancelFrames"],
  watch({ prop, context, action, track, computed, send }) {
    track([() => computed("disabled"), () => prop("readOnly")], () => {
      if (!computed("disabled") && !prop("readOnly")) return;
      send({
        type: "POINTER_UP",
        src: context.get("activeId") === "area" ? "area-drag" : "channel-drag"
      });
    });
    track([() => context.hash("value")], () => {
      action([
        "syncAreaColor",
        "syncInputElements",
        "dispatchChangeEvent"
      ]);
    });
    track([() => context.get("format")], () => {
      action([
        "syncFormatSelectElement",
        "syncValueWithFormat",
        "syncAreaColor"
      ]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  on: {
    "VALUE.SET": { actions: ["setValue"] },
    "FORMAT.SET": { actions: ["setFormat"] },
    "CHANNEL_INPUT.CHANGE": { actions: ["setChannelColorFromInput"] },
    "EYEDROPPER.CLICK": { actions: ["openEyeDropper"] },
    "SWATCH_TRIGGER.CLICK": { actions: ["setValue", "invokeOnChangeEnd"] }
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        ...OPEN_ON,
        "CHANNEL_INPUT.FOCUS": {
          target: "focused",
          actions: ["setActiveChannel"]
        }
      }
    },
    focused: {
      id: "color-picker-focused",
      tags: ["closed", "focused"],
      on: {
        ...OPEN_ON,
        "CHANNEL_INPUT.FOCUS": { actions: ["setActiveChannel"] },
        "CHANNEL_INPUT.BLUR": {
          target: "idle",
          actions: ["setChannelColorFromInput"]
        },
        "TRIGGER.BLUR": { target: "idle" }
      }
    },
    open: {
      tags: ["open"],
      effects: ["trackPositioning", "trackPopup"],
      exit: ["clearContentChannelDraft"],
      initial: "idle",
      on: {
        "CONTROLLED.CLOSE": [{
          guard: "shouldRestoreFocus",
          target: "focused",
          actions: ["setReturnFocus"]
        }, { target: "idle" }],
        INTERACT_OUTSIDE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["invokeOnClose", "setReturnFocus"]
          },
          {
            target: "idle",
            actions: ["invokeOnClose"]
          }
        ],
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "idle",
          actions: ["invokeOnClose"]
        }]
      },
      states: {
        idle: { on: {
          "TRIGGER.CLICK": [{
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          }, {
            target: "#color-picker-focused",
            actions: ["invokeOnClose"]
          }],
          POINTER_DOWN: {
            target: "dragging",
            actions: [
              "setActiveChannel",
              "setColorFromPoint",
              "focusThumb"
            ]
          },
          "AREA.FOCUS": { actions: ["setActiveChannel"] },
          "CHANNEL_SLIDER.FOCUS": { actions: ["setActiveChannel"] },
          "CHANNEL.STEP": { actions: ["stepChannel", "invokeOnChangeEnd"] },
          "CHANNEL_INPUT.BLUR": { actions: ["setChannelColorFromInput"] },
          "SWATCH_TRIGGER.CLICK": [
            {
              guard: and("isOpenControlled", "closeOnSelect"),
              actions: [
                "setValue",
                "invokeOnChangeEnd",
                "invokeOnClose"
              ]
            },
            {
              guard: "closeOnSelect",
              target: "focused",
              actions: [
                "setValue",
                "invokeOnChangeEnd",
                "invokeOnClose",
                "setReturnFocus"
              ]
            },
            { actions: ["setValue", "invokeOnChangeEnd"] }
          ]
        } },
        dragging: {
          tags: ["dragging"],
          exit: ["clearActiveChannel"],
          effects: ["trackDrag", "disableTextSelection"],
          on: {
            POINTER_MOVE: { actions: ["setColorFromPoint", "focusThumb"] },
            POINTER_UP: {
              target: "idle",
              actions: ["invokeOnChangeEnd"]
            }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      closeOnSelect: ({ prop }) => !!prop("closeOnSelect"),
      isOpenControlled: ({ prop }) => prop("open") != null || !!prop("inline"),
      shouldRestoreFocus: ({ context }) => !!context.get("restoreFocus")
    },
    effects: {
      trackRenderedElements({ context, scope }) {
        return trackRenderedParts({
          getContainerEl: () => getRootEl(scope),
          getRootNode: () => scope.getRootNode(),
          parts: { label: () => getLabelEl(scope) },
          onChange: (rendered) => context.set("rendered", rendered)
        });
      },
      trackPositioning({ context, prop, scope }) {
        if (prop("inline")) return;
        if (!context.get("currentPlacement")) context.set("currentPlacement", prop("positioning")?.placement);
        const anchorEl = getTriggerEl(scope);
        const getPositionerEl$1 = () => getPositionerEl(scope);
        return getPlacement(anchorEl, getPositionerEl$1, {
          ...prop("positioning"),
          defer: true,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      trackPopup({ context, scope, prop, send }) {
        if (prop("inline")) return;
        return trackPopup(() => getContentEl(scope), () => ({
          type: "popover",
          modal: false,
          manageFocus: false,
          id: scope.id,
          parentId: prop("parentId"),
          getRootNode: scope.getRootNode,
          getTriggerEls: () => [getTriggerEl(scope)],
          persistentElements: prop("persistentElements"),
          onLayerChange: (layer) => context.set("layer", layer),
          dismissable: prop("dismissable"),
          onDismiss(details) {
            const { reason } = details;
            if (isDismissedFromOutside(details)) context.set("restoreFocus", !(details.focusable || details.contextmenu));
            send({
              type: "INTERACT_OUTSIDE",
              src: reason,
              focusVisible: reason === "escape-key"
            });
          }
        }));
      },
      detectPlatform({ context, scope }) {
        context.set("platform", { supportsEyeDropper: "EyeDropper" in scope.getWin() });
      },
      trackFormControl({ context, scope, send }) {
        const inputEl = getHiddenInputEl(scope);
        return trackFormControl(inputEl, {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({
              type: "VALUE.SET",
              value: context.initial("value"),
              src: "form-reset"
            });
          }
        });
      },
      trackDrag({ scope, event, send }) {
        return trackDrag(scope.getDoc(), {
          startPoint: event.point,
          pointerId: event.pointerId,
          onMove({ point }) {
            send({
              type: "POINTER_MOVE",
              point,
              format: event.format,
              src: event.src
            });
          },
          onEnd() {
            send({
              type: "POINTER_UP",
              src: event.src
            });
          }
        });
      },
      disableTextSelection({ scope }) {
        return disableTextSelection({
          doc: scope.getDoc(),
          target: getContentEl(scope)
        });
      }
    },
    actions: {
      openEyeDropper(params) {
        const { scope, context, prop, refs } = params;
        const win = scope.getWin();
        if (!("EyeDropper" in win)) return;
        new win.EyeDropper().open().then(({ sRGBHex }) => {
          const color = toValue(params, parseColor(sRGBHex));
          setValueWithReason({
            context,
            refs
          }, color, "eyedropper");
          return color;
        }).then((value) => {
          prop("onValueChangeEnd")?.({
            value,
            valueAsString: value.toString(context.get("format")),
            reason: "eyedropper"
          });
        }).catch(() => void 0);
      },
      setActiveChannel({ context, event }) {
        context.set("activeId", event.id);
        if (event.channel) context.set("activeChannel", event.channel);
        if (event.orientation) context.set("activeOrientation", event.orientation);
      },
      clearActiveChannel({ context }) {
        context.set("activeChannel", null);
        context.set("activeId", null);
        context.set("activeOrientation", null);
        context.set("areaDragPosition", null);
        context.set("sliderDragPercent", null);
      },
      setColorFromPoint(params) {
        const { context, event, scope, prop } = params;
        const id = context.get("activeId");
        const dir = prop("dir");
        if (id === "area") {
          const { xChannel, yChannel } = context.get("activeChannel");
          const percent2 = getAreaValueFromPoint(scope, event.point, dir);
          if (!percent2) return;
          context.set("areaDragPosition", percent2);
          editColor(params, event.format, (color) => color.withChannelValue(xChannel, color.getChannelPercentValue(xChannel, percent2.x)).withChannelValue(yChannel, color.getChannelPercentValue(yChannel, 1 - percent2.y)));
          return;
        }
        const channel = id;
        const percent = getChannelSliderValueFromPoint(scope, event.point, channel, dir);
        if (!percent) return;
        const sliderPercent = context.get("activeOrientation") === "vertical" ? percent.y : percent.x;
        context.set("sliderDragPercent", sliderPercent);
        editColor(params, event.format, (color) => color.withChannelValue(channel, color.getChannelPercentValue(channel, sliderPercent)));
      },
      setValue(params) {
        params.context.set("value", toValue(params, params.event.value));
      },
      syncAreaColor({ context, computed }) {
        context.set("areaColor", {
          color: computed("areaValue"),
          value: context.get("value")
        });
      },
      setFormat({ context, event }) {
        context.set("format", event.format);
      },
      dispatchChangeEvent({ scope, computed }) {
        dispatchInputValueEvent(getHiddenInputEl(scope), { value: computed("valueAsString") });
      },
      clearContentChannelDraft({ refs, scope }) {
        const draft = refs.get("channelDraft");
        if (draft && contains(getContentEl(scope), draft.el)) refs.set("channelDraft", null);
      },
      syncInputElements({ context, scope, refs }) {
        syncChannelInputs(refs, scope, context.get("value"));
      },
      invokeOnChangeEnd({ context, prop, computed, event }) {
        prop("onValueChangeEnd")?.({
          value: context.get("value"),
          valueAsString: computed("valueAsString"),
          reason: getValueChangeReason(event)
        });
      },
      setChannelColorFromInput(params) {
        const { context, event, scope, prop, refs } = params;
        if (event.type === "CHANNEL_INPUT.BLUR" && !event.edited) return;
        const { channel, isTextField, value } = event;
        const current = context.get("value");
        const format = context.get("format");
        const alpha = current.getChannelValue("alpha");
        let color;
        if (channel === "alpha") {
          const n = parseFloat(value);
          color = current.withChannelValue("alpha", Number.isNaN(n) ? alpha : n);
        } else if (isTextField) color = tryCatch(() => parse(channel === "hex" ? prefixHex(value) : value).withChannelValue("alpha", alpha), () => current);
        else {
          const inFormat = current.toFormat(format);
          color = Number.isNaN(value) ? inFormat : inFormat.withChannelValue(channel, value);
        }
        color = toValue(params, color);
        syncChannelInputs(refs, scope, current, color);
        context.set("value", color);
        prop("onValueChangeEnd")?.({
          value: color,
          valueAsString: color.toString(format),
          reason: getValueChangeReason(event)
        });
      },
      stepChannel(params) {
        const { channel, format, step, bound } = params.event;
        editColor(params, format, (color) => {
          if (!bound) return color.incrementChannel(channel, step);
          const { minValue, maxValue } = color.getChannelRange(channel);
          return color.withChannelValue(channel, bound === "min" ? minValue : maxValue);
        });
      },
      focusThumb({ context, scope, refs }) {
        const id = context.get("activeId");
        refs.get("focusFrame").request(() => {
          (id === "area" ? getAreaThumbEl(scope) : getChannelSliderThumbEl(scope, id))?.focus({
            preventScroll: true,
            focusVisible: false
          });
        });
      },
      setInitialFocus({ prop, scope, refs }) {
        refs.get("focusFrame").request(() => {
          const element = getInitialFocus({
            root: getContentEl(scope),
            getInitialEl: prop("initialFocusEl")
          });
          if (!element) return;
          element.focus({ preventScroll: true });
        });
      },
      setReturnFocus({ scope, event, refs, prop }) {
        const finalFocusEl = prop("finalFocusEl");
        if (finalFocusEl === false) return;
        const contentEl = getContentEl(scope);
        const focusOptions = getReturnFocusOptions(event);
        refs.get("focusFrame").request(() => {
          if (isFocusOutside(scope.getActiveElement(), [contentEl])) return;
          (finalFocusEl?.() ?? getTriggerEl(scope))?.focus(focusOptions);
        });
      },
      syncFormatSelectElement({ context, scope, refs }) {
        syncFormatSelect(refs.get("formatSyncFrame"), scope, context.get("format"));
      },
      cancelFrames({ refs }) {
        refs.get("focusFrame").cancel();
        refs.get("inputSyncFrame").cancel();
        refs.get("formatSyncFrame").cancel();
      },
      syncValueWithFormat(params) {
        const { context, refs } = params;
        const value = context.get("value");
        const newValue = toValue(params, value);
        if (newValue.isEqual(value)) return;
        setValueWithReason({
          context,
          refs
        }, newValue, "format-change");
      },
      invokeOnOpen({ prop, context, event }) {
        if (prop("inline")) return;
        prop("onOpenChange")?.({
          open: true,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose({ prop, context, event }) {
        if (prop("inline")) return;
        prop("onOpenChange")?.({
          open: false,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      toggleVisibility({ prop, event, send }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
function syncChannelInputs(refs, scope, currentValue, nextValue) {
  const channelInputEls = getChannelInputEls(scope);
  refs.get("inputSyncFrame").request(() => {
    const draftChannel = refs.get("channelDraft")?.channel;
    channelInputEls.forEach((inputEl) => {
      const channel = inputEl.dataset.channel;
      if (channel === draftChannel) return;
      setElementValue(inputEl, getChannelValue(nextValue || currentValue, channel));
    });
  });
}
function syncFormatSelect(frame, scope, format) {
  const selectEl = getFormatSelectEl(scope);
  if (!selectEl) return;
  frame.request(() => setElementValue(selectEl, format));
}
function getOpenChangeReason(event) {
  return event.src;
}
function getReturnFocusOptions(event) {
  const focusVisible = event.focusVisible ?? event.previousEvent?.focusVisible;
  return focusVisible == null ? { preventScroll: true } : {
    preventScroll: true,
    focusVisible
  };
}
function fitGamut(prop, color) {
  const gamut = prop("gamut");
  return gamut ? toGamut(color, gamut) : color;
}
function toValue(params, color, hueSource) {
  const { context, prop } = params;
  const format = context.get("format");
  if (color.getFormat() === format) return fitGamut(prop, color);
  return fitGamut(prop, withHueOf(color.toFormat(format), hueSource ?? getHueSource(params, color)));
}
function getHueSource({ context, computed }, color) {
  if (hasHue(color) && !isHuePowerless(color)) return color;
  const value = context.get("value");
  if (hasHue(value)) return value;
  return getAreaHueColor(computed("areaValue"), context.get("format"));
}
function editColor(params, format, edit) {
  const { context, computed } = params;
  if (!format) {
    const next2 = edit(computed("areaValue"));
    const valueFormat = context.get("format");
    const value = toValue(params, withHueOf(fromAreaColor(next2, valueFormat), getAreaHueColor(next2, valueFormat)));
    context.set("areaColor", {
      color: next2,
      value
    });
    context.set("value", value);
    return;
  }
  const next = edit(context.get("value").toFormat(format));
  context.set("value", toValue(params, next, hasHue(next) ? next : void 0));
}
function getValueChangeReason(event) {
  return event.src;
}
function setValueWithReason({ context, refs }, value, reason) {
  refs.set("valueReason", reason);
  context.set("value", value);
  refs.set("valueReason", void 0);
}

// components/color-picker.ts
var ColorPicker = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("color-picker", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  reassertSwatchColor(swatchEl, colorValue) {
    this.spreadProps(swatchEl, this.api.getSwatchProps({ value: colorValue }));
    let color = typeof colorValue === "string" ? colorValue : colorValue?.toString?.("css") ?? "";
    if (!color && colorValue && typeof colorValue.toString === "function") {
      try {
        color = String(colorValue.toString());
      } catch {
        color = "";
      }
    }
    if (!color && this.api.valueAsString) color = this.api.valueAsString;
    if (color) {
      swatchEl.style.setProperty("--color", color);
      swatchEl.style.background = color;
    }
  }
  render() {
    const rootEl = this.el.querySelector("[data-color-picker-root]");
    if (rootEl) this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.el.querySelector("[data-color-picker-label]");
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const hiddenInputEl = this.el.querySelector(
      "[data-color-picker-hidden-input]"
    );
    if (hiddenInputEl) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        this.api.valueAsString ?? "",
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps()
      );
    }
    const controlEl = this.el.querySelector("[data-color-picker-control]");
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const triggerEl = this.el.querySelector("[data-color-picker-trigger]");
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());
    const transparencyGrids = this.el.querySelectorAll(
      "[data-color-picker-transparency-grid]"
    );
    transparencyGrids.forEach((el) => {
      const size = el.getAttribute("data-size") || "12px";
      this.spreadProps(el, this.api.getTransparencyGridProps({ size }));
    });
    const triggerSwatch = triggerEl?.querySelector("[data-color-picker-swatch]");
    if (triggerSwatch) {
      this.reassertSwatchColor(triggerSwatch, this.api.value);
    }
    const hexInputs = this.el.querySelectorAll(
      '[data-color-picker-channel-input][data-channel="hex"]'
    );
    hexInputs.forEach(
      (el) => this.spreadProps(el, this.api.getChannelInputProps({ channel: "hex" }))
    );
    const alphaInputs = this.el.querySelectorAll(
      '[data-color-picker-channel-input][data-channel="alpha"]'
    );
    alphaInputs.forEach(
      (el) => this.spreadProps(el, this.api.getChannelInputProps({ channel: "alpha" }))
    );
    const positionerEl = this.el.querySelector("[data-color-picker-positioner]");
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());
    const contentEl = this.el.querySelector("[data-color-picker-content]");
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());
    const areaEl = this.el.querySelector("[data-color-picker-area]");
    if (areaEl) this.spreadProps(areaEl, this.api.getAreaProps());
    const areaBgEl = this.el.querySelector("[data-color-picker-area-background]");
    if (areaBgEl) this.spreadProps(areaBgEl, this.api.getAreaBackgroundProps());
    const areaThumbEl = this.el.querySelector("[data-color-picker-area-thumb]");
    if (areaThumbEl) this.spreadProps(areaThumbEl, this.api.getAreaThumbProps());
    const hueSliderEl = this.el.querySelector(
      '[data-color-picker-channel-slider][data-channel="hue"]'
    );
    if (hueSliderEl)
      this.spreadProps(hueSliderEl, this.api.getChannelSliderProps({ channel: "hue" }));
    const hueTrackEl = this.el.querySelector(
      '[data-color-picker-channel-slider-track][data-channel="hue"]'
    );
    if (hueTrackEl)
      this.spreadProps(
        hueTrackEl,
        this.api.getChannelSliderTrackProps({ channel: "hue", format: "hsba" })
      );
    const hueThumbEl = this.el.querySelector(
      '[data-color-picker-channel-slider-thumb][data-channel="hue"]'
    );
    if (hueThumbEl)
      this.spreadProps(
        hueThumbEl,
        this.api.getChannelSliderThumbProps({ channel: "hue", format: "hsba" })
      );
    const alphaSliderEl = this.el.querySelector(
      '[data-color-picker-channel-slider][data-channel="alpha"]'
    );
    if (alphaSliderEl)
      this.spreadProps(alphaSliderEl, this.api.getChannelSliderProps({ channel: "alpha" }));
    const alphaTrackEl = this.el.querySelector(
      '[data-color-picker-channel-slider-track][data-channel="alpha"]'
    );
    if (alphaTrackEl)
      this.spreadProps(
        alphaTrackEl,
        this.api.getChannelSliderTrackProps({ channel: "alpha", format: "hsba" })
      );
    const alphaThumbEl = this.el.querySelector(
      '[data-color-picker-channel-slider-thumb][data-channel="alpha"]'
    );
    if (alphaThumbEl)
      this.spreadProps(
        alphaThumbEl,
        this.api.getChannelSliderThumbProps({ channel: "alpha", format: "hsba" })
      );
    const redInputs = this.el.querySelectorAll(
      '[data-color-picker-channel-input][data-channel="red"]'
    );
    redInputs.forEach(
      (el) => this.spreadProps(el, this.api.getChannelInputProps({ channel: "red" }))
    );
    const greenInputs = this.el.querySelectorAll(
      '[data-color-picker-channel-input][data-channel="green"]'
    );
    greenInputs.forEach(
      (el) => this.spreadProps(el, this.api.getChannelInputProps({ channel: "green" }))
    );
    const blueInputs = this.el.querySelectorAll(
      '[data-color-picker-channel-input][data-channel="blue"]'
    );
    blueInputs.forEach(
      (el) => this.spreadProps(el, this.api.getChannelInputProps({ channel: "blue" }))
    );
    const swatchGroupEl = this.el.querySelector("[data-color-picker-swatch-group]");
    if (swatchGroupEl) this.spreadProps(swatchGroupEl, this.api.getSwatchGroupProps());
    const swatchTriggers = this.el.querySelectorAll(
      "[data-color-picker-swatch-trigger][data-value]"
    );
    swatchTriggers.forEach((trigger) => {
      const value = trigger.getAttribute("data-value");
      if (value) this.spreadProps(trigger, this.api.getSwatchTriggerProps({ value }));
      const swatchEl = trigger.querySelector("[data-color-picker-swatch][data-value]");
      if (swatchEl) {
        const swatchValue = swatchEl.getAttribute("data-value");
        if (swatchValue) this.reassertSwatchColor(swatchEl, swatchValue);
      }
    });
  }
};

// hooks/color-picker.ts
var BINDINGS = requireBindings(SPEC_BINDINGS["color-picker"], "color-picker");
function tryParseColor(raw, label = "color") {
  try {
    return parse(raw);
  } catch (error) {
    console.warn(`[corex] color-picker: failed to parse ${label}`, raw, error);
    return void 0;
  }
}
function readColorValueBinding(el) {
  const binding = bindProps(el, BINDINGS);
  if ("value" in binding && typeof binding.value === "string" && binding.value) {
    const parsed = tryParseColor(binding.value, "value");
    if (parsed) return { value: parsed };
  }
  if ("defaultValue" in binding && typeof binding.defaultValue === "string" && binding.defaultValue) {
    const parsed = tryParseColor(binding.defaultValue, "defaultValue");
    if (parsed) return { defaultValue: parsed };
  }
  return { defaultValue: tryParseColor("#000000", "fallback") };
}
function syncColorHiddenAndNotify(el, valueAsString) {
  if (valueAsString === void 0) {
    return;
  }
  const hidden = el.querySelector(
    partSelector(corexPart("color-picker", "hidden-input"))
  );
  if (hidden) {
    notifyPhoenixFormChange(hidden, valueAsString, { force: true });
  }
}
function readValueProps(el) {
  const defaultVal = getString(el, "defaultValue");
  return { defaultValue: defaultVal ? tryParseColor(defaultVal, "defaultValue") : void 0 };
}
var ColorPickerHook = zagHook({
  key: "colorPicker",
  scope: "color-picker",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const valueProps = readColorValueBinding(el);
    const zag = new ColorPicker(el, {
      id: el.id,
      ...valueProps,
      name: getString(el, "name"),
      defaultFormat: "rgba",
      closeOnSelect: getBoolean(el, "closeOnSelect"),
      defaultOpen: false,
      openAutoFocus: getBoolean(el, "openAutoFocus"),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      dir: getDir(el),
      positioning: readPositioningOptions(el),
      onValueChange: (details) => {
        syncColorHiddenAndNotify(el, details.valueAsString);
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            valueAsString: details.valueAsString
          },
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      },
      onValueChangeEnd: (details) => {
        syncColorHiddenAndNotify(el, details.valueAsString);
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            valueAsString: details.valueAsString
          },
          serverEventName: getString(el, "onValueChangeEnd"),
          clientEventName: getString(el, "onValueChangeEndClient")
        });
      },
      onOpenChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, open: details.open },
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
      },
      onFormatChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, format: details.format },
          serverEventName: getString(el, "onFormatChange"),
          clientEventName: getString(el, "onFormatChangeClient")
        });
      },
      onPointerDownOutside: () => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id },
          serverEventName: getString(el, "onPointerDownOutside"),
          clientEventName: getString(el, "onPointerDownOutsideClient")
        });
      },
      onFocusOutside: () => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id },
          serverEventName: getString(el, "onFocusOutside"),
          clientEventName: getString(el, "onFocusOutsideClient")
        });
      },
      onInteractOutside: () => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id },
          serverEventName: getString(el, "onInteractOutside"),
          clientEventName: getString(el, "onInteractOutsideClient")
        });
      }
    });
    dom.add("corex:color-picker:set-value", (event) => {
      const { value } = event.detail;
      if (typeof value !== "string") return;
      if (!tryParseColor(value, "set-value")) return;
      zag.api.setValue(value);
    });
    server.add("corex:color-picker:set-value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.value !== "string") return;
      if (!tryParseColor(payload.value, "set_value")) return;
      zag.api.setValue(payload.value);
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedProps(el, BINDINGS, hook.beforeAttrs);
    const parsedValue = typeof valuePatch.value === "string" && valuePatch.value ? tryParseColor(valuePatch.value, "value") : void 0;
    zag.updateProps({
      name: getString(el, "name"),
      closeOnSelect: getBoolean(el, "closeOnSelect"),
      openAutoFocus: getBoolean(el, "openAutoFocus"),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      dir: getDir(el),
      positioning: readPositioningOptions(el),
      ...parsedValue !== void 0 ? { value: parsedValue } : {}
    });
    zag.render();
  }
});
export {
  ColorPickerHook as ColorPicker,
  readValueProps
};
