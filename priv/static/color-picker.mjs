import {
  getPlacement,
  getPlacementSide,
  getPlacementStyles
} from "./chunks/chunk-V4CLCILR.mjs";
import {
  getDismissReason,
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  trackDismissableElement
} from "./chunks/chunk-QFEVWS4I.mjs";
import "./chunks/chunk-JUMSO4NH.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-G5VWPLJK.mjs";
import {
  notifyPhoenixFormChange,
  syncHiddenInputValue
} from "./chunks/chunk-422EUDLN.mjs";
import {
  mountStringBinding,
  readUpdatedServerString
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
  ariaAttr,
  canPushEvent,
  clampValue,
  contains,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  disableTextSelection,
  dispatchInputValueEvent,
  getBoolean,
  getDir,
  getEventKey,
  getEventPoint,
  getEventStep,
  getInitialFocus,
  getPercentValue,
  getRelativePoint,
  getString,
  getValuePercent,
  isComposingEvent,
  isFocusOutside,
  isLeftClick,
  isModifierKey,
  mod,
  partSelector,
  query,
  queryAll,
  setElementValue,
  snapValueToStep,
  toFixedNumber,
  trackFormControl,
  trackPointerMove,
  tryCatch,
  visuallyHiddenStyle
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/color-picker.anatomy.mjs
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
  "formatSelect"
]);
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/color-picker.dom.mjs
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

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/color-format-gradient.mjs
var generateRGB_R = (orientation, dir, zValue) => {
  const maskImage = `linear-gradient(to ${orientation[Number(!dir)]}, transparent, #000)`;
  return {
    areaStyles: { backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(${zValue},0,0),rgb(${zValue},255,0))` },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(${zValue},0,255),rgb(${zValue},255,255))`,
      WebkitMaskImage: maskImage,
      maskImage
    }
  };
};
var generateRGB_G = (orientation, dir, zValue) => {
  const maskImage = `linear-gradient(to ${orientation[Number(!dir)]}, transparent, #000)`;
  return {
    areaStyles: { backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(0,${zValue},0),rgb(255,${zValue},0))` },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(0,${zValue},255),rgb(255,${zValue},255))`,
      WebkitMaskImage: maskImage,
      maskImage
    }
  };
};
var generateRGB_B = (orientation, dir, zValue) => {
  const maskImage = `linear-gradient(to ${orientation[Number(!dir)]}, transparent, #000)`;
  return {
    areaStyles: { backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(0,0,${zValue}),rgb(255,0,${zValue}))` },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${orientation[Number(dir)]},rgb(0,255,${zValue}),rgb(255,255,${zValue}))`,
      WebkitMaskImage: maskImage,
      maskImage
    }
  };
};
var generateHSL_H = (orientation, dir, zValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { background: [
      `linear-gradient(to ${orientation[Number(dir)]}, hsla(0,0%,0%,1) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,1) 100%)`,
      `linear-gradient(to ${orientation[Number(!dir)]},hsl(0,0%,50%),hsla(0,0%,50%,0))`,
      `hsl(${zValue}, 100%, 50%)`
    ].join(",") }
  };
};
var generateHSL_S = (orientation, dir, alphaValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { background: [
      `linear-gradient(to ${orientation[Number(!dir)]}, hsla(0,0%,0%,${alphaValue}) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,${alphaValue}) 100%)`,
      `linear-gradient(to ${orientation[Number(dir)]},hsla(0,100%,50%,${alphaValue}),hsla(60,100%,50%,${alphaValue}),hsla(120,100%,50%,${alphaValue}),hsla(180,100%,50%,${alphaValue}),hsla(240,100%,50%,${alphaValue}),hsla(300,100%,50%,${alphaValue}),hsla(359,100%,50%,${alphaValue}))`,
      "hsl(0, 0%, 50%)"
    ].join(",") }
  };
};
var generateHSL_L = (orientation, dir, zValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { backgroundImage: [`linear-gradient(to ${orientation[Number(!dir)]},hsl(0,0%,${zValue}%),hsla(0,0%,${zValue}%,0))`, `linear-gradient(to ${orientation[Number(dir)]},hsl(0,100%,${zValue}%),hsl(60,100%,${zValue}%),hsl(120,100%,${zValue}%),hsl(180,100%,${zValue}%),hsl(240,100%,${zValue}%),hsl(300,100%,${zValue}%),hsl(360,100%,${zValue}%))`].join(",") }
  };
};
var generateHSB_H = (orientation, dir, zValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { background: [
      `linear-gradient(to ${orientation[Number(dir)]},hsl(0,0%,0%),hsla(0,0%,0%,0))`,
      `linear-gradient(to ${orientation[Number(!dir)]},hsl(0,0%,100%),hsla(0,0%,100%,0))`,
      `hsl(${zValue}, 100%, 50%)`
    ].join(",") }
  };
};
var generateHSB_S = (orientation, dir, alphaValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { background: [
      `linear-gradient(to ${orientation[Number(!dir)]},hsla(0,0%,0%,${alphaValue}),hsla(0,0%,0%,0))`,
      `linear-gradient(to ${orientation[Number(dir)]},hsla(0,100%,50%,${alphaValue}),hsla(60,100%,50%,${alphaValue}),hsla(120,100%,50%,${alphaValue}),hsla(180,100%,50%,${alphaValue}),hsla(240,100%,50%,${alphaValue}),hsla(300,100%,50%,${alphaValue}),hsla(359,100%,50%,${alphaValue}))`,
      `linear-gradient(to ${orientation[Number(!dir)]},hsl(0,0%,0%),hsl(0,0%,100%))`
    ].join(",") }
  };
};
var generateHSB_B = (orientation, dir, alphaValue) => {
  return {
    areaStyles: {},
    areaGradientStyles: { background: [
      `linear-gradient(to ${orientation[Number(!dir)]},hsla(0,0%,100%,${alphaValue}),hsla(0,0%,100%,0))`,
      `linear-gradient(to ${orientation[Number(dir)]},hsla(0,100%,50%,${alphaValue}),hsla(60,100%,50%,${alphaValue}),hsla(120,100%,50%,${alphaValue}),hsla(180,100%,50%,${alphaValue}),hsla(240,100%,50%,${alphaValue}),hsla(300,100%,50%,${alphaValue}),hsla(359,100%,50%,${alphaValue}))`,
      "#000"
    ].join(",") }
  };
};
var generateOKLAB_AB = (orientation, dir, L) => {
  const l = L === 0 ? "none" : `${(L * 100).toFixed(2)}%`;
  const maskImage = `linear-gradient(to ${orientation[Number(!dir)]}, black, transparent)`;
  return {
    areaStyles: { background: `linear-gradient(to ${orientation[Number(dir)]} in oklab, oklab(${l} -100% 100%), oklab(${l} 100% 100%))` },
    areaGradientStyles: {
      background: `linear-gradient(to ${orientation[Number(dir)]} in oklab, oklab(${l} -100% -100%), oklab(${l} 100% -100%))`,
      maskImage,
      WebkitMaskImage: maskImage
    }
  };
};

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/area-gradient.mjs
function getColorAreaGradient(color, options) {
  const { xChannel, yChannel, dir: dirProp = "ltr" } = options;
  const { zChannel } = color.getColorAxes({
    xChannel,
    yChannel
  });
  const zValue = color.getChannelValue(zChannel);
  const { minValue: zMin, maxValue: zMax } = color.getChannelRange(zChannel);
  const orientation = ["top", dirProp === "rtl" ? "left" : "right"];
  let dir = false;
  let background = {
    areaStyles: {},
    areaGradientStyles: {}
  };
  let alphaValue = (zValue - zMin) / (zMax - zMin);
  let isHSL = color.getFormat() === "hsla";
  switch (zChannel) {
    case "red":
      dir = xChannel === "green";
      background = generateRGB_R(orientation, dir, zValue);
      break;
    case "green":
      dir = xChannel === "red";
      background = generateRGB_G(orientation, dir, zValue);
      break;
    case "blue":
      dir = xChannel === "red";
      background = generateRGB_B(orientation, dir, zValue);
      break;
    case "hue":
      dir = xChannel !== "saturation";
      if (isHSL) background = generateHSL_H(orientation, dir, zValue);
      else background = generateHSB_H(orientation, dir, zValue);
      break;
    case "saturation":
      dir = xChannel === "hue";
      if (isHSL) background = generateHSL_S(orientation, dir, alphaValue);
      else background = generateHSB_S(orientation, dir, alphaValue);
      break;
    case "brightness":
      dir = xChannel === "hue";
      background = generateHSB_B(orientation, dir, alphaValue);
      break;
    case "lightness":
      if (color.getFormat() === "oklab") {
        dir = xChannel === "b";
        background = generateOKLAB_AB(orientation, dir, zValue);
        break;
      }
      dir = xChannel === "hue";
      background = generateHSL_L(orientation, dir, zValue);
  }
  return background;
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/color.mjs
var isEqualObject = (a, b) => {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (let key in a) if (a[key] !== b[key]) return false;
  return true;
};
var Color = class {
  toHexInt() {
    return this.toFormat("rgba").toHexInt();
  }
  getChannelValue(channel) {
    if (channel in this) return this[channel];
    throw new Error("Unsupported color channel: " + channel);
  }
  getChannelValuePercent(channel, valueToCheck) {
    const value = valueToCheck ?? this.getChannelValue(channel);
    const { minValue, maxValue } = this.getChannelRange(channel);
    return getValuePercent(value, minValue, maxValue);
  }
  getChannelPercentValue(channel, percentToCheck) {
    const { minValue, maxValue, step } = this.getChannelRange(channel);
    const percentValue = getPercentValue(percentToCheck, minValue, maxValue, step);
    return snapValueToStep(percentValue, minValue, maxValue, step);
  }
  withChannelValue(channel, value) {
    const { minValue, maxValue } = this.getChannelRange(channel);
    if (channel in this) {
      let clone = this.clone();
      clone[channel] = clampValue(value, minValue, maxValue);
      return clone;
    }
    throw new Error("Unsupported color channel: " + channel);
  }
  getColorAxes(xyChannels) {
    let { xChannel, yChannel } = xyChannels;
    let xCh = xChannel || this.getChannels().find((c) => c !== yChannel);
    let yCh = yChannel || this.getChannels().find((c) => c !== xCh);
    return {
      xChannel: xCh,
      yChannel: yCh,
      zChannel: this.getChannels().find((c) => c !== xCh && c !== yCh)
    };
  }
  incrementChannel(channel, stepSize) {
    const { minValue, maxValue, step } = this.getChannelRange(channel);
    const value = snapValueToStep(clampValue(this.getChannelValue(channel) + stepSize, minValue, maxValue), minValue, maxValue, step);
    return this.withChannelValue(channel, value);
  }
  decrementChannel(channel, stepSize) {
    return this.incrementChannel(channel, -stepSize);
  }
  isEqual(color) {
    return isEqualObject(this.toJSON(), color.toJSON()) && this.getChannelValue("alpha") === color.getChannelValue("alpha");
  }
};

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/oklab-math.mjs
function srgbChannelToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function linearChannelToSrgb(c) {
  return c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}
function srgbToLinearRgb(r255, g255, b255) {
  return {
    r: srgbChannelToLinear(r255 / 255),
    g: srgbChannelToLinear(g255 / 255),
    b: srgbChannelToLinear(b255 / 255)
  };
}
function linearRgbToSrgb({ r, g, b }) {
  return {
    r: Math.round(clamp01(linearChannelToSrgb(r)) * 255),
    g: Math.round(clamp01(linearChannelToSrgb(g)) * 255),
    b: Math.round(clamp01(linearChannelToSrgb(b)) * 255)
  };
}
function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
function linearRgbToOklab({ r, g, b }) {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);
  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
  };
}
function oklabToLinearRgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  return {
    r: 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.341319396 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  };
}
function oklchToOklab(L, C, Hdeg) {
  const h = Hdeg * Math.PI / 180;
  return {
    L,
    a: C * Math.cos(h),
    b: C * Math.sin(h)
  };
}
function oklabToOklch(L, a, b) {
  const C = Math.sqrt(a * a + b * b);
  let H = Math.atan2(b, a) * 180 / Math.PI;
  if (H < 0) H += 360;
  return {
    L,
    C,
    H
  };
}
function isLinearRgbInSrgbGamut({ r, g, b }, eps = 1e-3) {
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}
function linearDisplayP3ToLinearSrgb(r, g, b) {
  const x = 0.4865709486482162 * r + 0.26566769316909306 * g + 0.1982172852343625 * b;
  const y = 0.2289745640697488 * r + 0.6917385218365064 * g + 0.079286914093745 * b;
  const z = 0 * r + 0.04511338185890264 * g + 1.043944368900976 * b;
  return {
    r: 3.2404541621141054 * x - 1.5371385940306088 * y - 0.4985314095560158 * z,
    g: -0.9692660305051868 * x + 1.8760108454466942 * y + 0.0415560175303498 * z,
    b: 0.0556434309591147 * x - 0.2039769598730574 * y + 1.0572251882231791 * z
  };
}
function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(h / 60 % 2 - 1));
  const m = v - c;
  let r1 = 0, g1 = 0, b1 = 0;
  if (h < 60) {
    r1 = c;
    g1 = x;
    b1 = 0;
  } else if (h < 120) {
    r1 = x;
    g1 = c;
    b1 = 0;
  } else if (h < 180) {
    r1 = 0;
    g1 = c;
    b1 = x;
  } else if (h < 240) {
    r1 = 0;
    g1 = x;
    b1 = c;
  } else if (h < 300) {
    r1 = x;
    g1 = 0;
    b1 = c;
  } else {
    r1 = c;
    g1 = 0;
    b1 = x;
  }
  return [
    r1 + m,
    g1 + m,
    b1 + m
  ];
}
function isDisplayP3HsvInSrgbGamut(h, s, v, eps = 1e-3) {
  const [r, g, b] = hsvToRgb(h, s, v);
  return isLinearRgbInSrgbGamut(linearDisplayP3ToLinearSrgb(srgbChannelToLinear(r), srgbChannelToLinear(g), srgbChannelToLinear(b)), eps);
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/gamut.mjs
function isInSrgbGamut(color) {
  const oklab = color.toFormat("oklab");
  const L = oklab.getChannelValue("lightness");
  const a = oklab.getChannelValue("a");
  const b = oklab.getChannelValue("b");
  return isLinearRgbInSrgbGamut(oklabToLinearRgb(L, a, b));
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPrimitive.mjs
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

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/rgb-color.mjs
var HEX_COLOR_REGEX = /^#[\da-f]+$/i;
var RGB_COLOR_REGEX = /^rgba?\((.*)\)$/;
var HEX_STARTING_REGEX = /[^#]/gi;
var RGBColor = class RGBColor2 extends Color {
  constructor(red, green, blue, alpha) {
    super();
    this.red = red;
    this.green = green;
    this.blue = blue;
    this.alpha = alpha;
  }
  static parse(value) {
    let colors = [];
    if (HEX_COLOR_REGEX.test(value) && [
      4,
      5,
      7,
      9
    ].includes(value.length)) {
      const values = (value.length < 6 ? value.replace(HEX_STARTING_REGEX, "$&$&") : value).slice(1).split("");
      while (values.length > 0) colors.push(parseInt(values.splice(0, 2).join(""), 16));
      colors[3] = colors[3] !== void 0 ? colors[3] / 255 : void 0;
    }
    const match = value.match(RGB_COLOR_REGEX);
    if (match?.[1]) colors = match[1].split(",").map((value2) => Number(value2.trim())).map((num, i) => clampValue(num, 0, i < 3 ? 255 : 1));
    return colors.length < 3 ? void 0 : new RGBColor2(colors[0], colors[1], colors[2], colors[3] ?? 1);
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return "#" + (this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0")).toUpperCase();
      case "hexa":
        return "#" + (this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0") + Math.round(this.alpha * 255).toString(16).padStart(2, "0")).toUpperCase();
      case "rgb":
        return `rgb(${this.red}, ${this.green}, ${this.blue})`;
      case "css":
      case "rgba":
        return `rgba(${this.red}, ${this.green}, ${this.blue}, ${this.alpha})`;
      case "hsl":
        return this.toHSL().toString("hsl");
      case "hsb":
        return this.toHSB().toString("hsb");
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "rgba":
        return this;
      case "hsba":
        return this.toHSB();
      case "hsla":
        return this.toHSL();
      case "oklab": {
        const lin = srgbToLinearRgb(this.red, this.green, this.blue);
        const { L, a, b } = linearRgbToOklab(lin);
        return new OklabColor(L, a, b, toFixedNumber(this.alpha, 4));
      }
      case "oklch":
        return this.toFormat("oklab").toFormat("oklch");
      default:
        throw new Error("Unsupported color conversion: rgb -> " + format);
    }
  }
  toHexInt() {
    return this.red << 16 | this.green << 8 | this.blue;
  }
  /**
  * Converts an RGB color value to HSB.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
  * @returns An HSBColor object.
  */
  toHSB() {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min = Math.min(red, green, blue);
    const brightness = Math.max(red, green, blue);
    const chroma = brightness - min;
    const saturation = brightness === 0 ? 0 : chroma / brightness;
    let hue = 0;
    if (chroma !== 0) {
      switch (brightness) {
        case red:
          hue = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / chroma + 2;
          break;
        case blue:
          hue = (red - green) / chroma + 4;
      }
      hue /= 6;
    }
    return new HSBColor(toFixedNumber(hue * 360, 2), toFixedNumber(saturation * 100, 2), toFixedNumber(brightness * 100, 2), toFixedNumber(this.alpha, 2));
  }
  /**
  * Converts an RGB color value to HSL.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
  * @returns An HSLColor object.
  */
  toHSL() {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min = Math.min(red, green, blue);
    const max = Math.max(red, green, blue);
    const lightness = (max + min) / 2;
    const chroma = max - min;
    let hue = -1;
    let saturation = -1;
    if (chroma === 0) hue = saturation = 0;
    else {
      saturation = chroma / (lightness < 0.5 ? max + min : 2 - max - min);
      switch (max) {
        case red:
          hue = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / chroma + 2;
          break;
        case blue:
          hue = (red - green) / chroma + 4;
      }
      hue /= 6;
    }
    return new HSLColor(toFixedNumber(hue * 360, 2), toFixedNumber(saturation * 100, 2), toFixedNumber(lightness * 100, 2), toFixedNumber(this.alpha, 2));
  }
  clone() {
    return new RGBColor2(this.red, this.green, this.blue, this.alpha);
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return { style: "decimal" };
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  formatChannelValue(channel, locale) {
    let options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    return new Intl.NumberFormat(locale, options).format(value);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return {
          minValue: 0,
          maxValue: 255,
          step: 1,
          pageSize: 17
        };
      case "alpha":
        return {
          minValue: 0,
          maxValue: 1,
          step: 0.01,
          pageSize: 0.1
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  toJSON() {
    return {
      r: this.red,
      g: this.green,
      b: this.blue,
      a: this.alpha
    };
  }
  getFormat() {
    return "rgba";
  }
  getChannels() {
    return RGBColor2.colorChannels;
  }
};
_defineProperty(RGBColor, "colorChannels", [
  "red",
  "green",
  "blue"
]);

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/hsl-color.mjs
var HSL_REGEX = /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/;
var HSLColor = class HSLColor2 extends Color {
  constructor(hue, saturation, lightness, alpha) {
    super();
    this.hue = hue;
    this.saturation = saturation;
    this.lightness = lightness;
    this.alpha = alpha;
  }
  static parse(value) {
    let m;
    if (m = value.match(HSL_REGEX)) {
      const [h, s, l, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
      return new HSLColor2(mod(h, 360), clampValue(s, 0, 100), clampValue(l, 0, 100), clampValue(a ?? 1, 0, 1));
    }
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsl":
        return `hsl(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.lightness, 2)}%)`;
      case "css":
      case "hsla":
        return `hsla(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.lightness, 2)}%, ${this.alpha})`;
      case "hsb":
        return this.toHSB().toString("hsb");
      case "rgb":
        return this.toRGB().toString("rgb");
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "hsla":
        return this;
      case "hsba":
        return this.toHSB();
      case "rgba":
        return this.toRGB();
      case "oklab":
      case "oklch":
        return this.toRGB().toFormat(format);
      default:
        throw new Error("Unsupported color conversion: hsl -> " + format);
    }
  }
  /**
  * Converts a HSL color to HSB.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_HSV.
  * @returns An HSBColor object.
  */
  toHSB() {
    let saturation = this.saturation / 100;
    let lightness = this.lightness / 100;
    let brightness = lightness + saturation * Math.min(lightness, 1 - lightness);
    saturation = brightness === 0 ? 0 : 2 * (1 - lightness / brightness);
    return new HSBColor(toFixedNumber(this.hue, 2), toFixedNumber(saturation * 100, 2), toFixedNumber(brightness * 100, 2), toFixedNumber(this.alpha, 2));
  }
  /**
  * Converts a HSL color to RGB.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative.
  * @returns An RGBColor object.
  */
  toRGB() {
    let hue = this.hue;
    let saturation = this.saturation / 100;
    let lightness = this.lightness / 100;
    let a = saturation * Math.min(lightness, 1 - lightness);
    let fn = (n, k = (n + hue / 30) % 12) => lightness - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return new RGBColor(Math.round(fn(0) * 255), Math.round(fn(8) * 255), Math.round(fn(4) * 255), toFixedNumber(this.alpha, 2));
  }
  clone() {
    return new HSLColor2(this.hue, this.saturation, this.lightness, this.alpha);
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "hue":
        return {
          style: "unit",
          unit: "degree",
          unitDisplay: "narrow"
        };
      case "saturation":
      case "lightness":
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  formatChannelValue(channel, locale) {
    let options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    if (channel === "saturation" || channel === "lightness") value /= 100;
    return new Intl.NumberFormat(locale, options).format(value);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "hue":
        return {
          minValue: 0,
          maxValue: 360,
          step: 1,
          pageSize: 15
        };
      case "saturation":
      case "lightness":
        return {
          minValue: 0,
          maxValue: 100,
          step: 1,
          pageSize: 10
        };
      case "alpha":
        return {
          minValue: 0,
          maxValue: 1,
          step: 0.01,
          pageSize: 0.1
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  toJSON() {
    return {
      h: this.hue,
      s: this.saturation,
      l: this.lightness,
      a: this.alpha
    };
  }
  getFormat() {
    return "hsla";
  }
  getChannels() {
    return HSLColor2.colorChannels;
  }
};
_defineProperty(HSLColor, "colorChannels", [
  "hue",
  "saturation",
  "lightness"
]);

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/hsb-color.mjs
var HSB_REGEX = /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/;
var HSBColor = class HSBColor2 extends Color {
  constructor(hue, saturation, brightness, alpha) {
    super();
    this.hue = hue;
    this.saturation = saturation;
    this.brightness = brightness;
    this.alpha = alpha;
  }
  /**
  * Create HSBColor from float sRGB values (0-1 range, clamped).
  * Higher precision than going through integer RGBColor (0-255).
  */
  static fromSrgbFloat(r, g, b, alpha) {
    const rc = Math.max(0, Math.min(1, r));
    const gc = Math.max(0, Math.min(1, g));
    const bc = Math.max(0, Math.min(1, b));
    const min = Math.min(rc, gc, bc);
    const brightness = Math.max(rc, gc, bc);
    const chroma = brightness - min;
    const saturation = brightness === 0 ? 0 : chroma / brightness;
    let hue = 0;
    if (chroma !== 0) {
      switch (brightness) {
        case rc:
          hue = (gc - bc) / chroma + (gc < bc ? 6 : 0);
          break;
        case gc:
          hue = (bc - rc) / chroma + 2;
          break;
        case bc:
          hue = (rc - gc) / chroma + 4;
      }
      hue /= 6;
    }
    return new HSBColor2(toFixedNumber(hue * 360, 4), toFixedNumber(saturation * 100, 4), toFixedNumber(brightness * 100, 4), toFixedNumber(alpha, 4));
  }
  static parse(value) {
    let m;
    if (m = value.match(HSB_REGEX)) {
      const [h, s, b, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
      return new HSBColor2(mod(h, 360), clampValue(s, 0, 100), clampValue(b, 0, 100), clampValue(a ?? 1, 0, 1));
    }
  }
  toString(format = "css") {
    switch (format) {
      case "css":
        return this.toHSL().toString("css");
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsb":
        return `hsb(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.brightness, 2)}%)`;
      case "hsba":
        return `hsba(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.brightness, 2)}%, ${this.alpha})`;
      case "hsl":
        return this.toHSL().toString("hsl");
      case "rgb":
        return this.toRGB().toString("rgb");
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "hsba":
        return this;
      case "hsla":
        return this.toHSL();
      case "rgba":
        return this.toRGB();
      case "oklab":
      case "oklch":
        return this.toRGB().toFormat(format);
      default:
        throw new Error("Unsupported color conversion: hsb -> " + format);
    }
  }
  /**
  * Converts a HSB color to HSL.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_HSL.
  * @returns An HSLColor object.
  */
  toHSL() {
    let saturation = this.saturation / 100;
    let brightness = this.brightness / 100;
    let lightness = brightness * (1 - saturation / 2);
    saturation = lightness === 0 || lightness === 1 ? 0 : (brightness - lightness) / Math.min(lightness, 1 - lightness);
    return new HSLColor(toFixedNumber(this.hue, 2), toFixedNumber(saturation * 100, 2), toFixedNumber(lightness * 100, 2), toFixedNumber(this.alpha, 2));
  }
  /**
  * Converts a HSV color value to RGB.
  * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative.
  * @returns An RGBColor object.
  */
  toRGB() {
    let hue = this.hue;
    let saturation = this.saturation / 100;
    let brightness = this.brightness / 100;
    let fn = (n, k = (n + hue / 60) % 6) => brightness - saturation * brightness * Math.max(Math.min(k, 4 - k, 1), 0);
    return new RGBColor(Math.round(fn(5) * 255), Math.round(fn(3) * 255), Math.round(fn(1) * 255), toFixedNumber(this.alpha, 2));
  }
  clone() {
    return new HSBColor2(this.hue, this.saturation, this.brightness, this.alpha);
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "hue":
        return {
          style: "unit",
          unit: "degree",
          unitDisplay: "narrow"
        };
      case "saturation":
      case "brightness":
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  formatChannelValue(channel, locale) {
    let options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    if (channel === "saturation" || channel === "brightness") value /= 100;
    return new Intl.NumberFormat(locale, options).format(value);
  }
  getChannelRange(channel) {
    switch (channel) {
      case "hue":
        return {
          minValue: 0,
          maxValue: 360,
          step: 1,
          pageSize: 15
        };
      case "saturation":
      case "brightness":
        return {
          minValue: 0,
          maxValue: 100,
          step: 1,
          pageSize: 10
        };
      case "alpha":
        return {
          minValue: 0,
          maxValue: 1,
          step: 0.01,
          pageSize: 0.1
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  toJSON() {
    return {
      h: this.hue,
      s: this.saturation,
      b: this.brightness,
      a: this.alpha
    };
  }
  getFormat() {
    return "hsba";
  }
  getChannels() {
    return HSBColor2.colorChannels;
  }
};
_defineProperty(HSBColor, "colorChannels", [
  "hue",
  "saturation",
  "brightness"
]);

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/oklab-color.mjs
function oklabToHsb(L, a, b, alpha) {
  const lin = oklabToLinearRgb(L, a, b);
  return HSBColor.fromSrgbFloat(linearChannelToSrgb(lin.r), linearChannelToSrgb(lin.g), linearChannelToSrgb(lin.b), alpha);
}
var OKLAB_HEAD = /^oklab\(\s*/i;
function parseCssNumber(token) {
  const t = token.trim().toLowerCase();
  if (t === "none") return void 0;
  if (t.endsWith("%")) return Number.parseFloat(t) / 100;
  const n = Number.parseFloat(t);
  return Number.isFinite(n) ? n : void 0;
}
function parseOklabParams(inner) {
  const [main, alphaPart] = inner.split(/\s*\/\s*/);
  const tokens = main.trim().split(/\s+/).filter(Boolean);
  if (tokens.length < 3) return;
  const L = parseCssNumber(tokens[0]);
  const a = parseCssNumber(tokens[1]);
  const b = parseCssNumber(tokens[2]);
  if (L === void 0 || a === void 0 || b === void 0) return;
  let alpha = 1;
  if (alphaPart) {
    const at = alphaPart.trim().toLowerCase();
    if (at !== "none") {
      const av = at.endsWith("%") ? Number.parseFloat(at) / 100 : Number.parseFloat(at);
      if (Number.isFinite(av)) alpha = clampValue(av, 0, 1);
    }
  }
  return {
    L: clampValue(L, 0, 1),
    a,
    b,
    alpha
  };
}
var OklabColor = class OklabColor2 extends Color {
  constructor(lightness, a, b, alpha) {
    super();
    this.lightness = lightness;
    this.a = a;
    this.b = b;
    this.alpha = alpha;
  }
  static parse(value) {
    if (!OKLAB_HEAD.test(value)) return;
    const end = value.lastIndexOf(")");
    if (end < 0) return;
    const p = parseOklabParams(value.slice(value.indexOf("(") + 1, end));
    if (!p) return;
    return new OklabColor2(p.L, p.a, p.b, p.alpha);
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return this.toFormat("rgba").toString("hex");
      case "hexa":
        return this.toFormat("rgba").toString("hexa");
      case "oklab":
        return formatOklabCss(this.lightness, this.a, this.b, this.alpha);
      case "css":
        return formatOklabCss(this.lightness, this.a, this.b, this.alpha);
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "oklab":
        return this;
      case "oklch":
        return this.toOklch();
      case "rgba":
        return this.toRgb();
      case "hsla":
        return this.toRgb().toFormat("hsla");
      case "hsba":
        return oklabToHsb(this.lightness, this.a, this.b, this.alpha);
      default:
        throw new Error("Unsupported color conversion: oklab -> " + format);
    }
  }
  toRgb() {
    const { r, g, b } = linearRgbToSrgb(oklabToLinearRgb(this.lightness, this.a, this.b));
    return new RGBColor(r, g, b, toFixedNumber(this.alpha, 4));
  }
  toOklch() {
    const { L, C, H } = oklabToOklch(this.lightness, this.a, this.b);
    return new OklchColor(L, H, C, toFixedNumber(this.alpha, 4));
  }
  clone() {
    return new OklabColor2(this.lightness, this.a, this.b, this.alpha);
  }
  getChannelValue(channel) {
    switch (channel) {
      case "lightness":
        return this.lightness;
      case "a":
        return this.a;
      case "b":
        return this.b;
      case "alpha":
        return this.alpha;
      default:
        throw new Error("Unsupported color channel: " + channel);
    }
  }
  withChannelValue(channel, value) {
    const { minValue, maxValue } = this.getChannelRange(channel);
    const v = clampValue(value, minValue, maxValue);
    switch (channel) {
      case "lightness":
        return new OklabColor2(v, this.a, this.b, this.alpha);
      case "a":
        return new OklabColor2(this.lightness, v, this.b, this.alpha);
      case "b":
        return new OklabColor2(this.lightness, this.a, v, this.alpha);
      case "alpha":
        return new OklabColor2(this.lightness, this.a, this.b, v);
      default:
        throw new Error("Unsupported color channel: " + channel);
    }
  }
  formatChannelValue(channel, locale) {
    const options = this.getChannelFormatOptions(channel);
    const val = this.getChannelValue(channel);
    return new Intl.NumberFormat(locale, options).format(val);
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "lightness":
      case "a":
      case "b":
      case "alpha":
        return {
          style: "decimal",
          maximumFractionDigits: 4
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  getChannelRange(channel) {
    switch (channel) {
      case "lightness":
        return {
          minValue: 0,
          maxValue: 1,
          step: 1e-3,
          pageSize: 0.05
        };
      case "a":
      case "b":
        return {
          minValue: -0.4,
          maxValue: 0.4,
          step: 1e-3,
          pageSize: 0.02
        };
      case "alpha":
        return {
          minValue: 0,
          maxValue: 1,
          step: 0.01,
          pageSize: 0.1
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  toJSON() {
    return {
      l: this.lightness,
      a: this.a,
      b: this.b,
      alpha: this.alpha
    };
  }
  getFormat() {
    return "oklab";
  }
  getChannels() {
    return OklabColor2.colorChannels;
  }
  isEqual(color) {
    if (color.getFormat() !== "oklab") return super.isEqual(color);
    const o = color;
    return this.lightness === o.lightness && this.a === o.a && this.b === o.b && this.alpha === o.alpha;
  }
};
_defineProperty(OklabColor, "colorChannels", [
  "lightness",
  "a",
  "b"
]);
function formatOklabCss(L, a, b, alpha) {
  const l = toFixedNumber(L, 4);
  const aa = toFixedNumber(a, 4);
  const bb = toFixedNumber(b, 4);
  if (alpha >= 1) return `oklab(${l} ${aa} ${bb})`;
  return `oklab(${l} ${aa} ${bb} / ${toFixedNumber(alpha, 4)})`;
}
var OKLCH_HEAD = /^oklch\(\s*/i;
function parseCssNumberOrAngle(token) {
  const t = token.trim().toLowerCase();
  if (t === "none") return void 0;
  if (t.endsWith("deg")) return Number.parseFloat(t);
  if (t.endsWith("turn")) return Number.parseFloat(t) * 360;
  if (t.endsWith("grad")) return Number.parseFloat(t) / 400 * 360;
  if (t.endsWith("rad")) return Number.parseFloat(t) * 180 / Math.PI;
  if (t.endsWith("%")) return Number.parseFloat(t) / 100;
  const n = Number.parseFloat(t);
  return Number.isFinite(n) ? n : void 0;
}
function parseOklchParams(inner) {
  const [main, alphaPart] = inner.split(/\s*\/\s*/);
  const tokens = main.trim().split(/\s+/).filter(Boolean);
  if (tokens.length < 3) return;
  const Lraw = parseCssNumberOrAngle(tokens[0]);
  const Craw = parseCssNumberOrAngle(tokens[1]);
  const Hraw = parseCssNumberOrAngle(tokens[2]);
  if (Lraw === void 0 || Craw === void 0 || Hraw === void 0) return;
  const L = tokens[0].trim().endsWith("%") ? Lraw : clampValue(Lraw, 0, 1);
  const C = tokens[1].trim().endsWith("%") ? Craw * 0.5 : Craw;
  const H = mod(Hraw, 360);
  let alpha = 1;
  if (alphaPart) {
    const at = alphaPart.trim().toLowerCase();
    if (at !== "none") {
      const av = at.endsWith("%") ? Number.parseFloat(at) / 100 : Number.parseFloat(at);
      if (Number.isFinite(av)) alpha = clampValue(av, 0, 1);
    }
  }
  return {
    L,
    C: clampValue(C, 0, 0.5),
    H,
    alpha
  };
}
var OklchColor = class OklchColor2 extends Color {
  constructor(lightness, hue, chroma, alpha) {
    super();
    this.lightness = lightness;
    this.hue = hue;
    this.chroma = chroma;
    this.alpha = alpha;
  }
  static parse(value) {
    if (!OKLCH_HEAD.test(value)) return;
    const end = value.lastIndexOf(")");
    if (end < 0) return;
    const p = parseOklchParams(value.slice(value.indexOf("(") + 1, end));
    if (!p) return;
    return new OklchColor2(p.L, p.H, p.C, p.alpha);
  }
  toString(format = "css") {
    switch (format) {
      case "hex":
        return this.toFormat("rgba").toString("hex");
      case "hexa":
        return this.toFormat("rgba").toString("hexa");
      case "oklch":
        return formatOklchCss(this.lightness, this.chroma, this.hue, this.alpha);
      case "css":
        return formatOklchCss(this.lightness, this.chroma, this.hue, this.alpha);
      default:
        return this.toFormat(format).toString(format);
    }
  }
  toFormat(format) {
    switch (format) {
      case "oklch":
        return this;
      case "oklab":
        return this.toOklab();
      case "rgba":
        return this.toRgb();
      case "hsla":
        return this.toRgb().toFormat("hsla");
      case "hsba": {
        const { a, b, L } = oklchToOklab(this.lightness, this.chroma, this.hue);
        return oklabToHsb(L, a, b, this.alpha);
      }
      default:
        throw new Error("Unsupported color conversion: oklch -> " + format);
    }
  }
  toOklab() {
    const { a, b, L } = oklchToOklab(this.lightness, this.chroma, this.hue);
    return new OklabColor(L, a, b, toFixedNumber(this.alpha, 4));
  }
  toRgb() {
    return this.toOklab().toFormat("rgba");
  }
  clone() {
    return new OklchColor2(this.lightness, this.hue, this.chroma, this.alpha);
  }
  getChannelValue(channel) {
    switch (channel) {
      case "lightness":
        return this.lightness;
      case "hue":
        return this.hue;
      case "chroma":
        return this.chroma;
      case "alpha":
        return this.alpha;
      default:
        throw new Error("Unsupported color channel: " + channel);
    }
  }
  withChannelValue(channel, value) {
    const { minValue, maxValue } = this.getChannelRange(channel);
    let v = clampValue(value, minValue, maxValue);
    if (channel === "hue") v = mod(v, 360);
    switch (channel) {
      case "lightness":
        return new OklchColor2(v, this.hue, this.chroma, this.alpha);
      case "hue":
        return new OklchColor2(this.lightness, v, this.chroma, this.alpha);
      case "chroma":
        return new OklchColor2(this.lightness, this.hue, v, this.alpha);
      case "alpha":
        return new OklchColor2(this.lightness, this.hue, this.chroma, v);
      default:
        throw new Error("Unsupported color channel: " + channel);
    }
  }
  formatChannelValue(channel, locale) {
    const options = this.getChannelFormatOptions(channel);
    const val = this.getChannelValue(channel);
    return new Intl.NumberFormat(locale, options).format(val);
  }
  getChannelFormatOptions(channel) {
    switch (channel) {
      case "lightness":
      case "chroma":
      case "alpha":
        return {
          style: "decimal",
          maximumFractionDigits: 4
        };
      case "hue":
        return {
          style: "unit",
          unit: "degree",
          unitDisplay: "narrow"
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  getChannelRange(channel) {
    switch (channel) {
      case "lightness":
        return {
          minValue: 0,
          maxValue: 1,
          step: 1e-3,
          pageSize: 0.05
        };
      case "hue":
        return {
          minValue: 0,
          maxValue: 360,
          step: 0.01,
          pageSize: 15
        };
      case "chroma":
        return {
          minValue: 0,
          maxValue: 0.5,
          step: 1e-3,
          pageSize: 0.02
        };
      case "alpha":
        return {
          minValue: 0,
          maxValue: 1,
          step: 0.01,
          pageSize: 0.1
        };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
  toJSON() {
    return {
      l: this.lightness,
      h: this.hue,
      c: this.chroma,
      alpha: this.alpha
    };
  }
  getFormat() {
    return "oklch";
  }
  getChannels() {
    return OklchColor2.colorChannels;
  }
  isEqual(color) {
    if (color.getFormat() !== "oklch") return super.isEqual(color);
    const o = color;
    return this.lightness === o.lightness && this.hue === o.hue && this.chroma === o.chroma && this.alpha === o.alpha;
  }
};
_defineProperty(OklchColor, "colorChannels", [
  "lightness",
  "hue",
  "chroma"
]);
function formatOklchCss(L, C, H, alpha) {
  const l = toFixedNumber(L, 4);
  const c = toFixedNumber(C, 4);
  const h = toFixedNumber(H, 2);
  if (alpha >= 1) return `oklch(${l} ${c} ${h})`;
  return `oklch(${l} ${c} ${h} / ${toFixedNumber(alpha, 4)})`;
}

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/native-color.mjs
var nativeColors = "aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgrey:d3d3d3,lightgreen:90ee90,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370d8,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:d87093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32";
var makeMap = (str) => {
  const map = /* @__PURE__ */ new Map();
  const list = str.split(",");
  for (let i = 0; i < list.length; i++) {
    const [key, val] = list[i].split(":");
    map.set(key, `#${val}`);
    if (key.includes("gray")) map.set(key.replace("gray", "grey"), `#${val}`);
  }
  return map;
};
var nativeColorMap = makeMap(nativeColors);

// ../node_modules/.pnpm/@zag-js+color-utils@2.0.0-next.4/node_modules/@zag-js/color-utils/dist/parse-color.mjs
var parseColor = (value) => {
  if (nativeColorMap.has(value)) return parseColor(nativeColorMap.get(value));
  const result = OklabColor.parse(value) || OklchColor.parse(value) || RGBColor.parse(value) || HSBColor.parse(value) || HSLColor.parse(value);
  if (!result) {
    const error = /* @__PURE__ */ new Error("Invalid color value: " + value);
    Error.captureStackTrace?.(error, parseColor);
    throw error;
  }
  return result;
};
var normalizeColor = (v) => {
  return typeof v === "string" ? parseColor(v) : v;
};

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-channel-display-color.mjs
function getChannelDisplayColor(color, channel) {
  const fmt = color.getFormat();
  switch (channel) {
    case "hue":
      if (fmt === "oklch") return color.withChannelValue("alpha", 1);
      return parseColor(`hsl(${color.getChannelValue("hue")}, 100%, 50%)`);
    case "lightness":
    case "chroma":
    case "a":
    case "b":
    case "brightness":
    case "saturation":
    case "red":
    case "green":
    case "blue":
      return color.withChannelValue("alpha", 1);
    case "alpha":
      return color;
    default:
      throw new Error("Unknown color channel: " + channel);
  }
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-channel-label.mjs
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
function getChannelLabel(channel) {
  return channelLabels[channel];
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-channel-input-value.mjs
function getChannelValue(color, channel) {
  if (channel == null) return "";
  if (channel === "hex") return color.toString("hex");
  if (channel === "css") return color.toString("css");
  if (channel in color) return roundedValue(color, channel);
  const fmt = color.getFormat();
  const isHSL = fmt === "hsla";
  switch (channel) {
    case "hue":
      if (fmt === "oklch") return roundedValue(color.toFormat("oklch"), "hue");
      return isHSL ? roundedValue(color.toFormat("hsla"), "hue") : roundedValue(color.toFormat("hsba"), "hue");
    case "saturation":
      return isHSL ? roundedValue(color.toFormat("hsla"), "saturation") : roundedValue(color.toFormat("hsba"), "saturation");
    case "lightness":
      if (fmt === "oklab" || fmt === "oklch") return roundedValue(color, "lightness");
      return roundedValue(color.toFormat("hsla"), "lightness");
    case "brightness":
      return roundedValue(color.toFormat("hsba"), "brightness");
    case "a":
    case "b":
      return roundedValue(color.toFormat("oklab"), channel);
    case "chroma":
      return roundedValue(color.toFormat("oklch"), channel);
    case "red":
    case "green":
    case "blue":
      return roundedValue(color.toFormat("rgba"), channel);
    default:
      return roundedValue(color, channel);
  }
}
function roundedValue(color, channel) {
  const value = color.getChannelValue(channel);
  const { step } = color.getChannelRange(channel);
  if (step >= 1) return Math.round(value).toString();
  const decimals = Math.min(4, Math.max(0, Math.ceil(-Math.log10(step))));
  return parseFloat(value.toFixed(decimals)).toString();
}
function getChannelRange(color, channel) {
  switch (channel) {
    case "hex":
      const minColor = parseColor("#000000");
      const maxColor = parseColor("#FFFFFF");
      return {
        minValue: minColor.toHexInt(),
        maxValue: maxColor.toHexInt(),
        pageSize: 10,
        step: 1
      };
    case "css":
      return;
    case "hue":
      if (color.getFormat() === "oklch") return color.toFormat("oklch").getChannelRange("hue");
      return color.toFormat("hsla").getChannelRange(channel);
    case "saturation":
    case "lightness":
      if (color.getFormat() === "oklab" || color.getFormat() === "oklch") return color.getChannelRange(channel);
      return color.toFormat("hsla").getChannelRange(channel);
    case "brightness":
      return color.toFormat("hsba").getChannelRange(channel);
    case "a":
    case "b":
      return color.toFormat("oklab").getChannelRange(channel);
    case "chroma":
      return color.toFormat("oklch").getChannelRange(channel);
    case "red":
    case "green":
    case "blue":
      return color.toFormat("rgba").getChannelRange(channel);
    default:
      return color.getChannelRange(channel);
  }
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-gamut-overlay-path.mjs
function getGamutOverlayData(areaValue, axes, format, options) {
  if (format !== "oklch" && format !== "oklab") return null;
  if (axes.xChannel !== "saturation" || axes.yChannel !== "brightness") return null;
  return buildDisplayP3GamutPath(areaValue.getChannelValue("hue"), options?.pixelRatio ?? 1);
}
function gamutOverlayRowCount(pixelRatio) {
  return Math.min(200, Math.max(32, Math.round(80 * Math.max(1, pixelRatio))));
}
function buildDisplayP3GamutPath(hue, pixelRatio) {
  const steps = gamutOverlayRowCount(pixelRatio);
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const brightness = i / steps;
    if (brightness < 0.01) continue;
    let lo = 0;
    let hi = 1;
    for (let j = 0; j < 20; j++) {
      const mid = (lo + hi) / 2;
      if (isDisplayP3HsvInSrgbGamut(hue, mid, brightness)) lo = mid;
      else hi = mid;
    }
    const xp = Math.min(lo * 100, 100);
    const yp = 100 - brightness * 100;
    points.push({
      x: xp,
      y: yp
    });
  }
  if (points.length < 2) return null;
  const cmds = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
  const labelY = 96;
  let labelX = points[0].x;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    if (a.y >= labelY && b.y <= labelY || a.y <= labelY && b.y >= labelY) {
      const t = (labelY - a.y) / (b.y - a.y);
      labelX = a.x + t * (b.x - a.x);
      break;
    }
  }
  if (points[0].y < labelY) labelX = points[0].x;
  return {
    path: cmds.join(" "),
    labelPosition: {
      x: Math.min(labelX - 16, 99),
      y: labelY
    }
  };
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-slider-background.mjs
function getSliderBackgroundDirection(orientation, dir) {
  if (orientation === "vertical") return "top";
  else if (dir === "ltr") return "right";
  else return "left";
}
var getSliderBackground = (props) => {
  const { channel, value, dir, orientation } = props;
  const bgDirection = getSliderBackgroundDirection(orientation, dir);
  const fmt = value.getFormat();
  switch (channel) {
    case "hue":
      if (fmt === "oklch") {
        const L = value.getChannelValue("lightness");
        const C = value.getChannelValue("chroma");
        return `linear-gradient(to ${bgDirection} in oklch increasing hue, oklch(${L} ${C} 0), oklch(${L} ${C} 360))`;
      }
      return `linear-gradient(to ${bgDirection}, rgb(255, 0, 0) 0%, rgb(255, 255, 0) 17%, rgb(0, 255, 0) 33%, rgb(0, 255, 255) 50%, rgb(0, 0, 255) 67%, rgb(255, 0, 255) 83%, rgb(255, 0, 0) 100%)`;
    case "lightness": {
      const { minValue, maxValue } = value.getChannelRange(channel);
      return `linear-gradient(to ${bgDirection}, ${value.withChannelValue(channel, minValue).toString("css")}, ${value.withChannelValue(channel, (maxValue - minValue) / 2).toString("css")}, ${value.withChannelValue(channel, maxValue).toString("css")})`;
    }
    case "saturation":
    case "brightness":
    case "red":
    case "green":
    case "blue":
    case "alpha":
    case "a":
    case "b":
    case "chroma": {
      const { minValue, maxValue } = value.getChannelRange(channel);
      let start = value.withChannelValue(channel, minValue).toString("css");
      let end = value.withChannelValue(channel, maxValue).toString("css");
      if (fmt === "oklab" && (channel === "a" || channel === "b")) return `linear-gradient(to ${bgDirection} in oklab, ${start}, ${end})`;
      if (fmt === "oklch" && channel === "chroma") return `linear-gradient(to ${bgDirection} in oklch, ${start}, ${end})`;
      return `linear-gradient(to ${bgDirection}, ${start}, ${end})`;
    }
    default:
      throw new Error("Unknown color channel: " + channel);
  }
};

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/color-picker.connect.mjs
function getDefaultDevicePixelRatio() {
  if (typeof globalThis === "undefined") return 1;
  const dpr = globalThis.devicePixelRatio;
  return typeof dpr === "number" && Number.isFinite(dpr) ? dpr : 1;
}
function connect(service, normalize) {
  const { context, send, prop, computed, state, scope, refs } = service;
  const layer = context.get("layer");
  const value = context.get("value");
  const format = context.get("format");
  const locale = prop("locale");
  const areaValue = computed("areaValue");
  const valueAsString = computed("valueAsString");
  const disabled = computed("disabled");
  const readOnly = !!prop("readOnly");
  const invalid = !!prop("invalid");
  const required = !!prop("required");
  const interactive = computed("interactive");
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
    const pixelRatio = props.pixelRatio ?? getDefaultDevicePixelRatio();
    return getGamutOverlayData(areaValue, getAreaChannels(props), format, { pixelRatio });
  }
  const currentPlacement = context.get("currentPlacement");
  const currentPlacementSide = currentPlacement ? getPlacementSide(currentPlacement) : void 0;
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  function getSwatchTriggerState(props) {
    const color = normalizeColor(props.value).toFormat(context.get("format"));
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
      side: currentPlacementSide
    };
  }
  function getContentState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      placement: currentPlacement,
      side: currentPlacementSide
    };
  }
  return {
    dragging,
    open,
    valueAsString,
    value,
    isInSrgbGamut: isInSrgbGamut(value),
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
        src: "set-color"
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
        src: "set-channel"
      });
    },
    format: context.get("format"),
    setFormat(format2) {
      send({
        type: "FORMAT.SET",
        format: format2,
        src: "set-format"
      });
    },
    alpha: value.getChannelValue("alpha"),
    setAlpha(alphaValue) {
      const color = value.withChannelValue("alpha", alphaValue);
      send({
        type: "VALUE.SET",
        value: color,
        src: "set-alpha"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid),
        style: { "--value": value.toString("css") }
      });
    },
    getLabelProps() {
      return normalize.element({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope),
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        "data-invalid": dataAttr(invalid),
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
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        "data-invalid": dataAttr(invalid),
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
        dir: prop("dir"),
        disabled: triggerState.disabled,
        "aria-label": `select color. current color is ${valueAsString}`,
        "aria-controls": getContentId(scope),
        "aria-labelledby": getLabelId(scope),
        "aria-haspopup": prop("inline") ? void 0 : "dialog",
        "data-disabled": dataAttr(triggerState.disabled),
        "data-readonly": dataAttr(triggerState.readOnly),
        "data-invalid": dataAttr(triggerState.invalid),
        "data-placement": triggerState.placement,
        "data-side": triggerState.side,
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
        dir: prop("dir"),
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
        dir: prop("dir"),
        role: prop("inline") ? void 0 : "dialog",
        tabIndex: -1,
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-state": contentState.open ? "open" : "closed",
        hidden: !contentState.open,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true })
      });
    },
    getValueTextProps() {
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-focus": dataAttr(focused)
      });
    },
    getAreaProps(props = {}) {
      const { xChannel, yChannel } = getAreaChannels(props);
      const { areaStyles } = getColorAreaGradient(areaValue, {
        xChannel,
        yChannel,
        dir: prop("dir")
      });
      return normalize.element({
        ...parts.area.attrs(scope.id),
        role: "group",
        "data-invalid": dataAttr(invalid),
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        onPointerDown(event) {
          if (!interactive) return;
          if (!isLeftClick(event)) return;
          if (isModifierKey(event)) return;
          const point = getEventPoint(event);
          send({
            type: "AREA.POINTER_DOWN",
            point,
            channel: {
              xChannel,
              yChannel
            },
            id: "area"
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
      const { xChannel, yChannel } = getAreaChannels(props);
      const { areaGradientStyles } = getColorAreaGradient(areaValue, {
        xChannel,
        yChannel,
        dir: prop("dir")
      });
      return normalize.element({
        ...parts.areaBackground.attrs(scope.id),
        "data-invalid": dataAttr(invalid),
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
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
      const dragPos = context.get("areaDragPosition");
      const isRtl = prop("dir") === "rtl";
      let xPercent;
      let yPercent;
      if (dragPos) {
        xPercent = dragPos.x;
        yPercent = dragPos.y;
      } else {
        xPercent = areaValue.getChannelValuePercent(xChannel);
        yPercent = 1 - areaValue.getChannelValuePercent(yChannel);
      }
      const finalXPercent = isRtl ? 1 - xPercent : xPercent;
      const xRange = areaValue.getChannelRange(xChannel);
      const yRange = areaValue.getChannelRange(yChannel);
      const color = areaValue.withChannelValue("alpha", 1).toString("css");
      return normalize.element({
        ...parts.areaThumb.attrs(scope.id),
        id: getAreaThumbId(scope),
        dir: prop("dir"),
        tabIndex: disabled ? void 0 : 0,
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        role: "slider",
        "aria-disabled": ariaAttr(disabled),
        "aria-invalid": ariaAttr(invalid),
        "aria-valuemin": xRange.minValue,
        "aria-valuemax": xRange.maxValue,
        "aria-valuenow": areaValue.getChannelValue(xChannel),
        "aria-label": `${getChannelLabel(xChannel)} and ${getChannelLabel(yChannel)}`,
        "aria-roledescription": "2d slider",
        "aria-valuetext": `${getChannelLabel(xChannel)} ${areaValue.formatChannelValue(xChannel, locale)}, ${getChannelLabel(yChannel)} ${areaValue.formatChannelValue(yChannel, locale)}`,
        style: {
          position: "absolute",
          left: `${finalXPercent * 100}%`,
          top: `${yPercent * 100}%`,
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
          const step = getEventStep(event);
          const exec = {
            ArrowUp() {
              send({
                type: "AREA.ARROW_UP",
                channel,
                step
              });
            },
            ArrowDown() {
              send({
                type: "AREA.ARROW_DOWN",
                channel,
                step
              });
            },
            ArrowLeft() {
              send({
                type: "AREA.ARROW_LEFT",
                channel,
                step
              });
            },
            ArrowRight() {
              send({
                type: "AREA.ARROW_RIGHT",
                channel,
                step
              });
            },
            PageUp() {
              send({
                type: "AREA.PAGE_UP",
                channel,
                step: yRange.pageSize
              });
            },
            PageDown() {
              send({
                type: "AREA.PAGE_DOWN",
                channel,
                step: yRange.pageSize
              });
            },
            Home() {
              send({
                type: "AREA.HOME",
                channel,
                step: xRange.pageSize
              });
            },
            End() {
              send({
                type: "AREA.END",
                channel,
                step: xRange.pageSize
              });
            },
            Escape(event2) {
              event2.stopPropagation();
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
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
            type: "CHANNEL_SLIDER.POINTER_DOWN",
            channel,
            format: format2,
            point,
            id: channel,
            orientation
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
          backgroundImage: getSliderBackground({
            orientation,
            channel,
            dir: prop("dir"),
            value: normalizedValue
          })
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
      const offset = (channelValue - channelRange.minValue) / (channelRange.maxValue - channelRange.minValue);
      const isRtl = prop("dir") === "rtl";
      const finalOffset = orientation === "horizontal" && isRtl ? 1 - offset : offset;
      const placementStyles = orientation === "horizontal" ? {
        left: `${finalOffset * 100}%`,
        top: "50%"
      } : {
        top: `${(1 - offset) * 100}%`,
        left: "50%"
      };
      return normalize.element({
        ...parts.channelSliderThumb.attrs(scope.id),
        id: getChannelSliderThumbId(scope, channel),
        role: "slider",
        "aria-label": getChannelLabel(channel),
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
        "aria-valuetext": normalizedValue.formatChannelValue(channel, locale),
        style: {
          forcedColorAdjust: "none",
          position: "absolute",
          background: getChannelDisplayColor(areaValue, channel).toString("css"),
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
          const step = getEventStep(event) * channelRange.step;
          const exec = {
            ArrowUp() {
              send({
                type: "CHANNEL_SLIDER.ARROW_UP",
                channel,
                format: format2,
                step
              });
            },
            ArrowDown() {
              send({
                type: "CHANNEL_SLIDER.ARROW_DOWN",
                channel,
                format: format2,
                step
              });
            },
            ArrowLeft() {
              send({
                type: "CHANNEL_SLIDER.ARROW_LEFT",
                channel,
                format: format2,
                step
              });
            },
            ArrowRight() {
              send({
                type: "CHANNEL_SLIDER.ARROW_RIGHT",
                channel,
                format: format2,
                step
              });
            },
            PageUp() {
              send({
                type: "CHANNEL_SLIDER.PAGE_UP",
                channel,
                format: format2,
                step: channelRange.pageSize
              });
            },
            PageDown() {
              send({
                type: "CHANNEL_SLIDER.PAGE_DOWN",
                channel,
                format: format2,
                step: channelRange.pageSize
              });
            },
            Home() {
              send({
                type: "CHANNEL_SLIDER.HOME",
                channel,
                format: format2
              });
            },
            End() {
              send({
                type: "CHANNEL_SLIDER.END",
                channel,
                format: format2
              });
            },
            Escape(event2) {
              event2.stopPropagation();
            }
          }[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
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
        dir: prop("dir"),
        type: isTextField ? "text" : "number",
        "data-channel": channel,
        "aria-label": getChannelLabel(channel),
        "aria-invalid": ariaAttr(invalid),
        spellCheck: false,
        autoComplete: "off",
        disabled,
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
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
          refs.set("channelDraft", null);
          const value2 = isTextField ? event.currentTarget.value : event.currentTarget.valueAsNumber;
          send({
            type: "CHANNEL_INPUT.BLUR",
            channel,
            value: value2,
            isTextField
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
              isTextField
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
        dir: prop("dir"),
        disabled,
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        "aria-label": "Pick a color from the screen",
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
        dir: prop("dir"),
        type: "button",
        "aria-label": `select ${swatchState.valueAsString} as the color`,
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
        dir: prop("dir"),
        hidden: !swatchState.checked
      });
    },
    getSwatchProps(props) {
      const { respectAlpha = true } = props;
      const swatchState = getSwatchTriggerState(props);
      const color = swatchState.value.toString(respectAlpha ? "css" : "hex");
      return normalize.element({
        ...parts.swatch.attrs(scope.id),
        dir: prop("dir"),
        "data-state": swatchState.checked ? "checked" : "unchecked",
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
        dir: prop("dir"),
        type: "button",
        "aria-label": `change color format to ${getNextFormat(format)}`,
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
        "aria-label": "change color format",
        dir: prop("dir"),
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
var formatRegex = new RegExp(`^(${formats.join("|")})$`);
function getNextFormat(format) {
  const index = formats.indexOf(format);
  return formats[index + 1] ?? formats[0];
}
function assertFormat(format) {
  if (formatRegex.test(format)) return format;
  throw new Error(`Unsupported color format: ${format}`);
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/color-picker.parse.mjs
var parse = (colorString) => {
  return parseColor(colorString);
};

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/get-area-format.mjs
function getAreaFormat(format) {
  if (format.startsWith("hsl")) return "hsla";
  if (format.startsWith("hsb")) return "hsba";
  if (format === "oklab") return "hsba";
  if (format === "oklch") return "hsba";
  return "hsba";
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/utils/is-valid-hex.mjs
var HEX_REGEX = /^[0-9a-fA-F]{3,8}$/;
function isValidHex(value) {
  return HEX_REGEX.test(value);
}
function prefixHex(value) {
  if (value.startsWith("#")) return value;
  if (isValidHex(value)) return `#${value}`;
  return value;
}

// ../node_modules/.pnpm/@zag-js+color-picker@2.0.0-next.4/node_modules/@zag-js/color-picker/dist/color-picker.machine.mjs
var { and } = createGuards();
var hashObject = (obj) => {
  let hash = "";
  for (const key in obj) hash += `${key}:${obj[key] ?? ""};`;
  return hash;
};
var DEFAULT_COLOR = parse("#000000");
var machine = createMachine({
  props({ props }) {
    const color = props.value ?? props.defaultValue ?? DEFAULT_COLOR;
    return {
      dir: "ltr",
      locale: "en-US",
      defaultValue: DEFAULT_COLOR,
      defaultFormat: color.getFormat(),
      openAutoFocus: true,
      ...props,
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
      focusFrame: AnimationFrame.create(),
      inputSyncFrame: AnimationFrame.create(),
      formatSyncFrame: AnimationFrame.create(),
      channelDraft: null
    };
  },
  context({ prop, bindable, getContext }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue").toFormat(prop("format") ?? prop("defaultFormat")),
        value: prop("value")?.toFormat(prop("format") ?? prop("defaultFormat")),
        isEqual(a, b) {
          return b != null && a.isEqual(b);
        },
        hash(a) {
          return hashObject(a.toJSON());
        },
        onChange(value) {
          const format = getContext().get("format");
          prop("onValueChange")?.({
            value,
            valueAsString: value.toString(format)
          });
        }
      })),
      format: bindable(() => ({
        defaultValue: prop("defaultFormat"),
        value: prop("format"),
        onChange(format) {
          prop("onFormatChange")?.({ format });
        }
      })),
      activeId: bindable(() => ({ defaultValue: null })),
      activeChannel: bindable(() => ({ defaultValue: null })),
      activeOrientation: bindable(() => ({ defaultValue: null })),
      editedColor: bindable(() => ({ defaultValue: null })),
      areaDragPosition: bindable(() => ({ defaultValue: null })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      restoreFocus: bindable(() => ({ defaultValue: true })),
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
      const editedColor = context.get("editedColor");
      if (editedColor?.toFormat(format).isEqual(value)) return editedColor;
      return value.toFormat(getAreaFormat(format));
    }
  },
  effects: ["trackFormControl"],
  entry: ["syncFormatSelectElement"],
  exit: ["cancelFrames"],
  watch({ prop, context, action, track }) {
    track([() => context.hash("value")], () => {
      action(["syncInputElements", "dispatchChangeEvent"]);
    });
    track([() => context.get("format")], () => {
      action(["syncFormatSelectElement", "syncValueWithFormat"]);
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
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["setInitialFocus"]
        },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setInitialFocus"]
        }],
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setInitialFocus"]
        }],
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
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["setInitialFocus"]
        },
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setInitialFocus"]
        }],
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: ["invokeOnOpen", "setInitialFocus"]
        }],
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
      effects: ["trackPositioning", "trackDismissableElement"],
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
          "AREA.POINTER_DOWN": {
            target: "dragging",
            actions: [
              "setActiveChannel",
              "setAreaColorFromPoint",
              "focusAreaThumb"
            ]
          },
          "AREA.FOCUS": { actions: ["setActiveChannel"] },
          "CHANNEL_SLIDER.POINTER_DOWN": {
            target: "dragging",
            actions: [
              "setActiveChannel",
              "setChannelColorFromPoint",
              "focusChannelThumb"
            ]
          },
          "CHANNEL_SLIDER.FOCUS": { actions: ["setActiveChannel"] },
          "AREA.ARROW_LEFT": { actions: ["decrementAreaXChannel", "invokeOnChangeEnd"] },
          "AREA.ARROW_RIGHT": { actions: ["incrementAreaXChannel", "invokeOnChangeEnd"] },
          "AREA.ARROW_UP": { actions: ["incrementAreaYChannel", "invokeOnChangeEnd"] },
          "AREA.ARROW_DOWN": { actions: ["decrementAreaYChannel", "invokeOnChangeEnd"] },
          "AREA.PAGE_UP": { actions: ["incrementAreaYChannel", "invokeOnChangeEnd"] },
          "AREA.PAGE_DOWN": { actions: ["decrementAreaYChannel", "invokeOnChangeEnd"] },
          "AREA.HOME": { actions: ["decrementAreaXChannel", "invokeOnChangeEnd"] },
          "AREA.END": { actions: ["incrementAreaXChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.ARROW_LEFT": { actions: ["decrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.ARROW_RIGHT": { actions: ["incrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.ARROW_UP": { actions: ["incrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.ARROW_DOWN": { actions: ["decrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.PAGE_UP": { actions: ["incrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.PAGE_DOWN": { actions: ["decrementChannel", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.HOME": { actions: ["setChannelToMin", "invokeOnChangeEnd"] },
          "CHANNEL_SLIDER.END": { actions: ["setChannelToMax", "invokeOnChangeEnd"] },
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
          effects: ["trackPointerMove", "disableTextSelection"],
          on: {
            "AREA.POINTER_MOVE": { actions: ["setAreaColorFromPoint", "focusAreaThumb"] },
            "AREA.POINTER_UP": {
              target: "idle",
              actions: ["invokeOnChangeEnd"]
            },
            "CHANNEL_SLIDER.POINTER_MOVE": { actions: ["setChannelColorFromPoint", "focusChannelThumb"] },
            "CHANNEL_SLIDER.POINTER_UP": {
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
      trackDismissableElement({ context, scope, prop, send }) {
        if (prop("inline")) return;
        const getContentEl$1 = () => getContentEl(scope);
        return trackDismissableElement(getContentEl$1, {
          type: "popover",
          onLayerChange(layer) {
            context.set("layer", layer);
          },
          exclude: getTriggerEl(scope),
          defer: true,
          getRootNode: scope.getRootNode,
          onInteractOutside(event) {
            prop("onInteractOutside")?.(event);
            if (event.defaultPrevented) return;
            context.set("restoreFocus", !(event.detail.focusable || event.detail.contextmenu));
          },
          onPointerDownOutside: prop("onPointerDownOutside"),
          onFocusOutside: prop("onFocusOutside"),
          onDismiss(event) {
            send({
              type: "INTERACT_OUTSIDE",
              src: getDismissReason(event),
              focusVisible: event?.type === "keydown"
            });
          }
        });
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
              src: "form.reset"
            });
          }
        });
      },
      trackPointerMove({ context, scope, event, send }) {
        return trackPointerMove(scope.getDoc(), {
          onPointerMove({ point }) {
            send({
              type: context.get("activeId") === "area" ? "AREA.POINTER_MOVE" : "CHANNEL_SLIDER.POINTER_MOVE",
              point,
              format: event.format,
              orientation: context.get("activeOrientation") ?? void 0
            });
          },
          onPointerUp() {
            send({ type: context.get("activeId") === "area" ? "AREA.POINTER_UP" : "CHANNEL_SLIDER.POINTER_UP" });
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
      openEyeDropper({ scope, context, prop }) {
        const win = scope.getWin();
        if (!("EyeDropper" in win)) return;
        new win.EyeDropper().open().then(({ sRGBHex }) => {
          const format = context.get("value").getFormat();
          const color = parseColor(sRGBHex).toFormat(format);
          context.set("value", color);
          return color;
        }).then((value) => {
          prop("onValueChangeEnd")?.({
            value,
            valueAsString: value.toString(context.get("format"))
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
      },
      setAreaColorFromPoint(params) {
        const { context, event, scope, prop } = params;
        const { xChannel, yChannel } = event.channel || context.get("activeChannel");
        const percent = getAreaValueFromPoint(scope, event.point, prop("dir"));
        if (!percent) return;
        context.set("areaDragPosition", {
          x: percent.x,
          y: percent.y
        });
        editColor(params, event.format, (color) => color.withChannelValue(xChannel, color.getChannelPercentValue(xChannel, percent.x)).withChannelValue(yChannel, color.getChannelPercentValue(yChannel, 1 - percent.y)));
      },
      setChannelColorFromPoint(params) {
        const { context, event, scope, prop } = params;
        const channel = event.channel || context.get("activeId");
        const percent = getChannelSliderValueFromPoint(scope, event.point, channel, prop("dir"));
        if (!percent) return;
        const channelPercent = (event.orientation || context.get("activeOrientation") || "horizontal") === "horizontal" ? percent.x : percent.y;
        editColor(params, event.format, (color) => color.withChannelValue(channel, color.getChannelPercentValue(channel, channelPercent)));
      },
      setValue({ context, event }) {
        const format = context.get("format");
        context.set("value", event.value.toFormat(format));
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
      invokeOnChangeEnd({ context, prop, computed }) {
        prop("onValueChangeEnd")?.({
          value: context.get("value"),
          valueAsString: computed("valueAsString")
        });
      },
      setChannelColorFromInput({ context, event, scope, prop, refs }) {
        const { channel, isTextField, value } = event;
        const currentAlpha = context.get("value").getChannelValue("alpha");
        let color;
        if (channel === "alpha") {
          let valueAsNumber = parseFloat(value);
          valueAsNumber = Number.isNaN(valueAsNumber) ? currentAlpha : valueAsNumber;
          color = context.get("value").withChannelValue("alpha", valueAsNumber);
        } else if (isTextField) color = tryCatch(() => {
          const parseValue = channel === "hex" ? prefixHex(value) : value;
          return parse(parseValue).withChannelValue("alpha", currentAlpha).toFormat(context.get("format"));
        }, () => context.get("value"));
        else {
          const current = context.get("value").toFormat(context.get("format"));
          const valueAsNumber = Number.isNaN(value) ? current.getChannelValue(channel) : value;
          color = current.withChannelValue(channel, valueAsNumber);
        }
        syncChannelInputs(refs, scope, context.get("value"), color);
        context.set("value", color);
        prop("onValueChangeEnd")?.({
          value: color,
          valueAsString: color.toString(context.get("format"))
        });
      },
      incrementChannel(params) {
        const { channel, format, step } = params.event;
        editColor(params, format, (color) => color.incrementChannel(channel, step));
      },
      decrementChannel(params) {
        const { channel, format, step } = params.event;
        editColor(params, format, (color) => color.decrementChannel(channel, step));
      },
      incrementAreaXChannel(params) {
        const { channel, step } = params.event;
        editColor(params, void 0, (color) => color.incrementChannel(channel.xChannel, step));
      },
      decrementAreaXChannel(params) {
        const { channel, step } = params.event;
        editColor(params, void 0, (color) => color.decrementChannel(channel.xChannel, step));
      },
      incrementAreaYChannel(params) {
        const { channel, step } = params.event;
        editColor(params, void 0, (color) => color.incrementChannel(channel.yChannel, step));
      },
      decrementAreaYChannel(params) {
        const { channel, step } = params.event;
        editColor(params, void 0, (color) => color.decrementChannel(channel.yChannel, step));
      },
      setChannelToMax(params) {
        const { channel, format } = params.event;
        editColor(params, format, (color) => color.withChannelValue(channel, color.getChannelRange(channel).maxValue));
      },
      setChannelToMin(params) {
        const { channel, format } = params.event;
        editColor(params, format, (color) => color.withChannelValue(channel, color.getChannelRange(channel).minValue));
      },
      focusAreaThumb({ scope, refs }) {
        refs.get("focusFrame").request(() => {
          getAreaThumbEl(scope)?.focus({ preventScroll: true });
        });
      },
      focusChannelThumb({ event, scope, refs }) {
        refs.get("focusFrame").request(() => {
          getChannelSliderThumbEl(scope, event.channel)?.focus({ preventScroll: true });
        });
      },
      setInitialFocus({ prop, scope, refs }) {
        if (!prop("openAutoFocus")) return;
        refs.get("focusFrame").request(() => {
          const element = getInitialFocus({
            root: getContentEl(scope),
            getInitialEl: prop("initialFocusEl")
          });
          if (!element) return;
          element.focus({ preventScroll: true });
        });
      },
      setReturnFocus({ scope, event, refs }) {
        const contentEl = getContentEl(scope);
        const focusOptions = getReturnFocusOptions(event);
        refs.get("focusFrame").request(() => {
          if (isFocusOutside(scope.getActiveElement(), [contentEl])) return;
          getTriggerEl(scope)?.focus(focusOptions);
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
      syncValueWithFormat({ context }) {
        const value = context.get("value");
        const newValue = value.toFormat(context.get("format"));
        if (newValue.isEqual(value)) return;
        context.set("value", newValue);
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
  return event.focusVisible ?? event.previousEvent?.focusVisible ? {
    preventScroll: true,
    focusVisible: true
  } : { preventScroll: true };
}
function editColor({ context, computed }, format, edit) {
  const next = edit(format ? context.get("value").toFormat(format) : computed("areaValue"));
  context.set("editedColor", next);
  context.set("value", next.toFormat(context.get("format")));
}

// components/color-picker.ts
var ColorPicker = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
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
function tryParseColor(raw, label = "color") {
  try {
    return parse(raw);
  } catch (error) {
    console.warn(`[corex] color-picker: failed to parse ${label}`, raw, error);
    return void 0;
  }
}
function readColorValueBinding(el) {
  const binding = mountStringBinding(el, "value", "defaultValue");
  if ("value" in binding && binding.value) {
    const parsed = tryParseColor(binding.value, "value");
    if (parsed) return { value: parsed };
  }
  if ("defaultValue" in binding && binding.defaultValue) {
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
var ColorPickerHook = createZagLiveHook({
  key: "colorPicker",
  controlledKeys: ["value"],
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
    server.add("color_picker_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.value !== "string") return;
      if (!tryParseColor(payload.value, "set_value")) return;
      zag.api.setValue(payload.value);
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedServerString(el, hook.beforeAttrs);
    const parsedValue = valuePatch.value !== void 0 && valuePatch.value ? tryParseColor(valuePatch.value, "value") : void 0;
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
