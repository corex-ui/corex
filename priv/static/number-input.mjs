import {
  dispatchFormInputEvents,
  markUsed,
  syncFormInput,
  syncHiddenInputValue
} from "./chunks/chunk-422EUDLN.mjs";
import {
  formatDisplayValue,
  mergeFormatOptions,
  mountNumberBinding,
  readUpdatedServerNumber,
  resolveNumberInputSubmitValue
} from "./chunks/chunk-ZGXHBDA3.mjs";
import {
  emitResponse,
  idMatches,
  notifyChange,
  parseRespondTo,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  MAX_Z_INDEX,
  VanillaMachine,
  addDomEvent,
  ariaAttr,
  callAll,
  canPushEvent,
  clampValue,
  corexPart,
  createAnatomy,
  createZagLiveHook,
  dataAttr,
  decrementValue,
  dispatchInputValueEvent,
  getBoolean,
  getDir,
  getEventPoint,
  getEventStepValue,
  getNativeEvent,
  getNumber,
  getString,
  getWindow,
  incrementValue,
  isComposingEvent,
  isFirefox,
  isIPhone,
  isInternalChangeEvent,
  isIos,
  isLeftClick,
  isModifierKey,
  isSafari,
  isValueWithinRange,
  memo,
  mergeWithDefault,
  observeAttributes,
  partSelector,
  raf,
  recordCursor,
  requestPointerLock,
  restoreCursor,
  roundToDpr,
  roundToStepPrecision,
  setCaretToEnd,
  setElementValue,
  setup,
  syncInputFormAssociation,
  toPx,
  trackFormControl,
  visuallyHiddenStyle,
  wrap
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.anatomy.mjs
var anatomy = createAnatomy("numberInput").parts("root", "label", "input", "control", "valueText", "incrementTrigger", "decrementTrigger", "scrubber", "scrubberCursor");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.dom.mjs
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:hidden-input`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getIncrementTriggerEl = (ctx) => ctx.query(ctx.selector(parts.incrementTrigger));
var getDecrementTriggerEl = (ctx) => ctx.query(ctx.selector(parts.decrementTrigger));
var getScrubberEl = (ctx) => ctx.query(ctx.selector(parts.scrubber));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var dispatchHiddenInputValue = (ctx, value) => {
  const inputEl = getHiddenInputEl(ctx);
  if (!inputEl) return;
  dispatchInputValueEvent(inputEl, { value });
};
var getTriggerEl = (ctx, direction) => direction > 0 ? getIncrementTriggerEl(ctx) : getDecrementTriggerEl(ctx);
var preventTextSelection = (ctx, direction) => {
  const doc = ctx.getDoc();
  const html = doc.documentElement;
  const body = doc.body;
  body.style.pointerEvents = "none";
  html.style.userSelect = "none";
  html.style.cursor = direction === "vertical" ? "ns-resize" : "ew-resize";
  return () => {
    body.style.pointerEvents = "";
    html.style.userSelect = "";
    html.style.cursor = "";
    if (!html.style.length) html.removeAttribute("style");
    if (!body.style.length) body.removeAttribute("style");
  };
};
var getMousemoveValue = (ctx, opts) => {
  const { point, isRtl, event, axis, teleportDistance } = opts;
  const win = ctx.getWin();
  const x = roundToDpr(event.movementX, win.devicePixelRatio);
  const y = roundToDpr(event.movementY, win.devicePixelRatio);
  const isVertical = axis === "vertical";
  const delta = isVertical ? y : x;
  const direction = Math.sign(delta) * (isVertical ? -1 : isRtl ? -1 : 1) || null;
  const newPoint = {
    x: point.x + x,
    y: point.y + y
  };
  const half = roundToDpr(7.5, win.devicePixelRatio);
  if (teleportDistance != null) {
    const scrubberEl = getScrubberEl(ctx);
    if (scrubberEl) {
      const rect = scrubberEl.getBoundingClientRect();
      if (isVertical) {
        const center = rect.top + rect.height / 2;
        const min = center - teleportDistance / 2;
        const max = center + teleportDistance / 2;
        newPoint.y = wrap(newPoint.y + half - min, max - min) + min - half;
      } else {
        const center = rect.left + rect.width / 2;
        const min = center - teleportDistance / 2;
        const max = center + teleportDistance / 2;
        newPoint.x = wrap(newPoint.x + half - min, max - min) + min - half;
      }
    }
  } else if (isVertical) {
    const height = win.innerHeight;
    newPoint.y = wrap(newPoint.y + half, height) - half;
  } else {
    const width = win.innerWidth;
    newPoint.x = wrap(newPoint.x + half, width) - half;
  }
  return {
    direction,
    point: newPoint,
    delta
  };
};

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.translations.mjs
var defaultTranslations = {
  incrementLabel: "increment value",
  decrementLabel: "decrease value",
  roleDescription: "number field"
};

// ../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberFormatter.mjs
var $1dfb119a85e764e5$var$formatterCache = /* @__PURE__ */ new Map();
var $1dfb119a85e764e5$var$supportsSignDisplay = false;
try {
  $1dfb119a85e764e5$var$supportsSignDisplay = new Intl.NumberFormat("de-DE", {
    signDisplay: "exceptZero"
  }).resolvedOptions().signDisplay === "exceptZero";
} catch {
}
var $1dfb119a85e764e5$export$cc77c4ff7e8673c5 = class {
  constructor(locale, options = {}) {
    this.numberFormatter = $1dfb119a85e764e5$var$getCachedNumberFormatter(locale, options);
    this.options = options;
  }
  /**
  * Formats a number value as a string, according to the locale and options provided to the
  * constructor.
  */
  format(value) {
    let res = "";
    if (!$1dfb119a85e764e5$var$supportsSignDisplay && this.options.signDisplay != null) res = $1dfb119a85e764e5$export$711b50b3c525e0f2(this.numberFormatter, this.options.signDisplay, value);
    else res = this.numberFormatter.format(value);
    return res;
  }
  /** Formats a number to an array of parts such as separators, digits, punctuation, and more. */
  formatToParts(value) {
    return this.numberFormatter.formatToParts(value);
  }
  /** Formats a number range as a string. */
  formatRange(start, end) {
    if (typeof this.numberFormatter.formatRange === "function") return this.numberFormatter.formatRange(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    return `${this.format(start)} \u2013 ${this.format(end)}`;
  }
  /** Formats a number range as an array of parts. */
  formatRangeToParts(start, end) {
    if (typeof this.numberFormatter.formatRangeToParts === "function") return this.numberFormatter.formatRangeToParts(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    let startParts = this.numberFormatter.formatToParts(start);
    let endParts = this.numberFormatter.formatToParts(end);
    return [
      ...startParts.map((p) => ({
        ...p,
        source: "startRange"
      })),
      {
        type: "literal",
        value: " \u2013 ",
        source: "shared"
      },
      ...endParts.map((p) => ({
        ...p,
        source: "endRange"
      }))
    ];
  }
  /** Returns the resolved formatting options based on the values passed to the constructor. */
  resolvedOptions() {
    let options = this.numberFormatter.resolvedOptions();
    if (!$1dfb119a85e764e5$var$supportsSignDisplay && this.options.signDisplay != null) options = {
      ...options,
      signDisplay: this.options.signDisplay
    };
    return options;
  }
};
function $1dfb119a85e764e5$var$getCachedNumberFormatter(locale, options = {}) {
  let { numberingSystem } = options;
  if (numberingSystem && locale.includes("-nu-")) {
    if (!locale.includes("-u-")) locale += "-u-";
    locale += `-nu-${numberingSystem}`;
  }
  let cacheKey = locale + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  if ($1dfb119a85e764e5$var$formatterCache.has(cacheKey)) return $1dfb119a85e764e5$var$formatterCache.get(cacheKey);
  let numberFormatter = new Intl.NumberFormat(locale, options);
  $1dfb119a85e764e5$var$formatterCache.set(cacheKey, numberFormatter);
  return numberFormatter;
}
function $1dfb119a85e764e5$export$711b50b3c525e0f2(numberFormat, signDisplay, num) {
  if (signDisplay === "auto") return numberFormat.format(num);
  else if (signDisplay === "never") return numberFormat.format(Math.abs(num));
  else {
    let needsPositiveSign = false;
    if (signDisplay === "always") needsPositiveSign = num > 0 || Object.is(num, 0);
    else if (signDisplay === "exceptZero") {
      if (Object.is(num, -0) || Object.is(num, 0)) num = Math.abs(num);
      else needsPositiveSign = num > 0;
    }
    if (needsPositiveSign) {
      let negative = numberFormat.format(-num);
      let noSign = numberFormat.format(num);
      let minus = negative.replace(noSign, "").replace(/\u200e|\u061C/, "");
      if ([
        ...minus
      ].length !== 1) console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case");
      let positive = negative.replace(noSign, "!!!").replace(minus, "+").replace("!!!", noSign);
      return positive;
    } else return numberFormat.format(num);
  }
}

// ../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberParser.mjs
var $eb76cf4feb040f77$var$CURRENCY_SIGN_REGEX = new RegExp("^.*\\(.*\\).*$");
var $eb76cf4feb040f77$var$NUMBERING_SYSTEMS = [
  "latn",
  "arab",
  "hanidec",
  "deva",
  "beng",
  "fullwide"
];
var $eb76cf4feb040f77$export$cd11ab140839f11d = class {
  constructor(locale, options = {}) {
    this.locale = locale;
    this.options = options;
  }
  /**
  * Parses the given string to a number. Returns NaN if a valid number could not be parsed.
  */
  parse(value) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).parse(value);
  }
  /**
  * Returns whether the given string could potentially be a valid number. This should be used to
  * validate user input as the user types. If a `minValue` or `maxValue` is provided, the validity
  * of the minus/plus sign characters can be checked.
  */
  isValidPartialNumber(value, minValue, maxValue) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).isValidPartialNumber(value, minValue, maxValue);
  }
  /**
  * Returns a numbering system for which the given string is valid in the current locale.
  * If no numbering system could be detected, the default numbering system for the current
  * locale is returned.
  */
  getNumberingSystem(value) {
    return $eb76cf4feb040f77$var$getNumberParserImpl(this.locale, this.options, value).options.numberingSystem;
  }
};
var $eb76cf4feb040f77$var$numberParserCache = /* @__PURE__ */ new Map();
function $eb76cf4feb040f77$var$getNumberParserImpl(locale, options, value) {
  let defaultParser = $eb76cf4feb040f77$var$getCachedNumberParser(locale, options);
  if (!locale.includes("-nu-") && !defaultParser.isValidPartialNumber(value)) {
    for (let numberingSystem of $eb76cf4feb040f77$var$NUMBERING_SYSTEMS) if (numberingSystem !== defaultParser.options.numberingSystem) {
      let parser = $eb76cf4feb040f77$var$getCachedNumberParser(locale + (locale.includes("-u-") ? "-nu-" : "-u-nu-") + numberingSystem, options);
      if (parser.isValidPartialNumber(value)) return parser;
    }
  }
  return defaultParser;
}
function $eb76cf4feb040f77$var$getCachedNumberParser(locale, options) {
  let cacheKey = locale + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  let parser = $eb76cf4feb040f77$var$numberParserCache.get(cacheKey);
  if (!parser) {
    parser = new $eb76cf4feb040f77$var$NumberParserImpl(locale, options);
    $eb76cf4feb040f77$var$numberParserCache.set(cacheKey, parser);
  }
  return parser;
}
var $eb76cf4feb040f77$var$NumberParserImpl = class {
  constructor(locale, options = {}) {
    this.locale = locale;
    if (options.roundingIncrement !== 1 && options.roundingIncrement != null) {
      if (options.maximumFractionDigits == null && options.minimumFractionDigits == null) {
        options.maximumFractionDigits = 0;
        options.minimumFractionDigits = 0;
      } else if (options.maximumFractionDigits == null) options.maximumFractionDigits = options.minimumFractionDigits;
      else if (options.minimumFractionDigits == null) options.minimumFractionDigits = options.maximumFractionDigits;
    }
    this.formatter = new Intl.NumberFormat(locale, options);
    this.options = this.formatter.resolvedOptions();
    this.symbols = $eb76cf4feb040f77$var$getSymbols(locale, this.formatter, this.options, options);
    if (this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18)) console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
  }
  parse(value) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    let fullySanitizedValue = this.sanitize(value);
    if (!isGroupSymbolAllowed && this.symbols.group && fullySanitizedValue.includes(this.symbols.group)) return NaN;
    else if (this.symbols.group) fullySanitizedValue = fullySanitizedValue.replaceAll(this.symbols.group, "");
    if (this.symbols.decimal) fullySanitizedValue = fullySanitizedValue.replace(this.symbols.decimal, ".");
    if (this.symbols.minusSign) fullySanitizedValue = fullySanitizedValue.replace(this.symbols.minusSign, "-");
    fullySanitizedValue = fullySanitizedValue.replace(this.symbols.numeral, this.symbols.index);
    if (this.options.style === "percent") {
      let isNegative = fullySanitizedValue.indexOf("-");
      fullySanitizedValue = fullySanitizedValue.replace("-", "");
      fullySanitizedValue = fullySanitizedValue.replace("+", "");
      let index = fullySanitizedValue.indexOf(".");
      if (index === -1) index = fullySanitizedValue.length;
      fullySanitizedValue = fullySanitizedValue.replace(".", "");
      if (index - 2 === 0) fullySanitizedValue = `0.${fullySanitizedValue}`;
      else if (index - 2 === -1) fullySanitizedValue = `0.0${fullySanitizedValue}`;
      else if (index - 2 === -2) fullySanitizedValue = "0.00";
      else fullySanitizedValue = `${fullySanitizedValue.slice(0, index - 2)}.${fullySanitizedValue.slice(index - 2)}`;
      if (isNegative > -1) fullySanitizedValue = `-${fullySanitizedValue}`;
    }
    let newValue = fullySanitizedValue ? +fullySanitizedValue : NaN;
    if (isNaN(newValue)) return NaN;
    if (this.options.style === "percent") {
      let options = {
        ...this.options,
        style: "decimal",
        minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
        maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
      };
      return new $eb76cf4feb040f77$export$cd11ab140839f11d(this.locale, options).parse(new (0, $1dfb119a85e764e5$export$cc77c4ff7e8673c5)(this.locale, options).format(newValue));
    }
    if (this.options.currencySign === "accounting" && $eb76cf4feb040f77$var$CURRENCY_SIGN_REGEX.test(value)) newValue = -1 * newValue;
    return newValue;
  }
  sanitize(value) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    if (this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((obj) => obj.unit === value)) return this.symbols.noNumeralUnits.find((obj) => obj.unit === value).value.toString();
    value = value.replace(this.symbols.literals, "");
    if (this.symbols.minusSign) value = value.replace("-", this.symbols.minusSign);
    if (this.options.numberingSystem === "arab") {
      if (this.symbols.decimal) {
        value = $eb76cf4feb040f77$var$replaceAll(value, ",", this.symbols.decimal);
        value = $eb76cf4feb040f77$var$replaceAll(value, String.fromCharCode(1548), this.symbols.decimal);
      }
      if (this.symbols.group && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, ".", this.symbols.group);
    }
    if (this.symbols.group === "\u2019" && value.includes("'") && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, "'", this.symbols.group);
    if (this.symbols.group === "'" && value.includes("\u2019") && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, "\u2019", this.symbols.group);
    if (this.options.locale === "fr-FR" && this.symbols.group && isGroupSymbolAllowed) {
      value = $eb76cf4feb040f77$var$replaceAll(value, " ", this.symbols.group);
      value = $eb76cf4feb040f77$var$replaceAll(value, /\u00A0/g, this.symbols.group);
    }
    return value;
  }
  isValidPartialNumber(value, minValue = -Infinity, maxValue = Infinity) {
    let isGroupSymbolAllowed = this.formatter.resolvedOptions().useGrouping;
    value = this.sanitize(value);
    if (this.symbols.minusSign && value.startsWith(this.symbols.minusSign) && minValue < 0) value = value.slice(this.symbols.minusSign.length);
    else if (this.symbols.plusSign && value.startsWith(this.symbols.plusSign) && maxValue > 0) value = value.slice(this.symbols.plusSign.length);
    if (this.symbols.decimal && value.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0) return false;
    if (this.symbols.group && isGroupSymbolAllowed) value = $eb76cf4feb040f77$var$replaceAll(value, this.symbols.group, "");
    value = value.replace(this.symbols.numeral, "");
    if (this.symbols.decimal) value = value.replace(this.symbols.decimal, "");
    return value.length === 0;
  }
};
var $eb76cf4feb040f77$var$nonLiteralParts = /* @__PURE__ */ new Set([
  "decimal",
  "fraction",
  "integer",
  "minusSign",
  "plusSign",
  "group"
]);
var $eb76cf4feb040f77$var$pluralNumbers = [
  0,
  4,
  2,
  1,
  11,
  20,
  3,
  7,
  100,
  21,
  0.1,
  1.1
];
function $eb76cf4feb040f77$var$getSymbols(locale, formatter, intlOptions, originalOptions) {
  let symbolFormatter = new Intl.NumberFormat(locale, {
    ...intlOptions,
    // Resets so we get the full range of symbols
    minimumSignificantDigits: 1,
    maximumSignificantDigits: 21,
    roundingIncrement: 1,
    roundingPriority: "auto",
    roundingMode: "halfExpand",
    useGrouping: true
  });
  let allParts = symbolFormatter.formatToParts(-10000.111);
  let posAllParts = symbolFormatter.formatToParts(10000.111);
  let pluralParts = $eb76cf4feb040f77$var$pluralNumbers.map((n) => symbolFormatter.formatToParts(n));
  let noNumeralUnits = pluralParts.map((p, i) => {
    let unit = p.find((p2) => p2.type === "unit");
    if (unit && !p.some((p2) => p2.type === "integer" || p2.type === "fraction")) return {
      unit: unit.value,
      value: $eb76cf4feb040f77$var$pluralNumbers[i]
    };
    return null;
  }).filter((p) => !!p);
  let minusSign = allParts.find((p) => p.type === "minusSign")?.value ?? "-";
  let plusSign = posAllParts.find((p) => p.type === "plusSign")?.value;
  if (!plusSign && (originalOptions?.signDisplay === "exceptZero" || originalOptions?.signDisplay === "always")) plusSign = "+";
  let decimalParts = new Intl.NumberFormat(locale, {
    ...intlOptions,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).formatToParts(1e-3);
  let decimal = decimalParts.find((p) => p.type === "decimal")?.value;
  let group = allParts.find((p) => p.type === "group")?.value;
  let allPartsLiterals = allParts.filter((p) => !$eb76cf4feb040f77$var$nonLiteralParts.has(p.type)).map((p) => $eb76cf4feb040f77$var$escapeRegex(p.value));
  let pluralPartsLiterals = pluralParts.flatMap((p) => p.filter((p2) => !$eb76cf4feb040f77$var$nonLiteralParts.has(p2.type)).map((p2) => $eb76cf4feb040f77$var$escapeRegex(p2.value)));
  let sortedLiterals = [
    .../* @__PURE__ */ new Set([
      ...allPartsLiterals,
      ...pluralPartsLiterals
    ])
  ].sort((a, b) => b.length - a.length);
  let literals = sortedLiterals.length === 0 ? new RegExp("\\p{White_Space}|\\p{Cf}", "gu") : new RegExp(`${sortedLiterals.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu");
  let numerals = [
    ...new Intl.NumberFormat(intlOptions.locale, {
      useGrouping: false
    }).format(9876543210)
  ].reverse();
  let indexes = new Map(numerals.map((d, i) => [
    d,
    i
  ]));
  let numeral = new RegExp(`[${numerals.join("")}]`, "g");
  let index = (d) => String(indexes.get(d));
  return {
    minusSign,
    plusSign,
    decimal,
    group,
    literals,
    numeral,
    numerals,
    index,
    noNumeralUnits
  };
}
function $eb76cf4feb040f77$var$replaceAll(str, find, replace) {
  if (str.replaceAll) return str.replaceAll(find, replace);
  return str.split(find).join(replace);
}
function $eb76cf4feb040f77$var$escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.utils.mjs
var createFormatter = (locale, options = {}) => {
  return new Intl.NumberFormat(locale, options);
};
var createParser = (locale, options = {}) => {
  return new $eb76cf4feb040f77$export$cd11ab140839f11d(locale, options);
};
var MINUS_SIGNS = /[\u2012\u2013\u2014\u2212\uFE63\uFF0D]/g;
var PERSIAN_DIGITS = /[\u06F0-\u06F9]/g;
var FULLWIDTH_DECIMAL = /\uFF0E/g;
var FULLWIDTH_GROUP = /\uFF0C/g;
var normalizeNumberText = (value) => value.replace(MINUS_SIGNS, "-").replace(PERSIAN_DIGITS, (d) => String(d.charCodeAt(0) - 1776)).replace(FULLWIDTH_DECIMAL, ".").replace(FULLWIDTH_GROUP, "");
var parseValue = (input, params) => {
  const { computed } = params;
  const value = normalizeNumberText(input);
  if (value === "") return NaN;
  return computed("parser").parse(value);
};
var formatNumber = (value, formatter, formatOptions) => {
  if (value == null || Number.isNaN(value)) return "";
  if (formatOptions) return formatter.format(value);
  const decimal = formatter.formatToParts(1.1).find((part) => part.type === "decimal")?.value ?? ".";
  return value.toString().replace(".", decimal);
};
var formatValue = (value, params) => {
  const { prop, computed } = params;
  return formatNumber(value, computed("formatter"), prop("formatOptions"));
};
var getDefaultStep = (step, formatOptions) => {
  let defaultStep = step !== void 0 && !Number.isNaN(step) ? step : 1;
  if (formatOptions?.style === "percent" && (step === void 0 || Number.isNaN(step))) defaultStep = 0.01;
  return defaultStep;
};
function snapToStep(value, base, step, direction) {
  const tolerance = 1e-10;
  const steps = (value - base) / step;
  const snapped = direction > 0 ? Math.floor(steps + tolerance) : Math.ceil(steps - tolerance);
  return roundToStepPrecision(base + snapped * step, step);
}

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.connect.mjs
function connect(service, normalize) {
  const { state, send, prop, scope, computed, context } = service;
  const focused = state.hasTag("focus");
  const disabled = computed("isDisabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const scrubbing = state.matches("scrubbing");
  const empty = computed("isValueEmpty");
  const invalid = prop("invalid") !== void 0 ? !!prop("invalid") : computed("isOutOfRange");
  const isIncrementDisabled = disabled || !computed("canIncrement") || readOnly;
  const isDecrementDisabled = disabled || !computed("canDecrement") || readOnly;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const min = prop("min");
  const max = prop("max");
  const allowsNegative = min == null || min < 0;
  const inputMode = prop("inputMode") ?? (context.get("platform").iPhone && allowsNegative ? "text" : "decimal");
  function getRootState() {
    return {
      disabled,
      focused,
      invalid,
      scrubbing
    };
  }
  function getInputState() {
    return {
      disabled,
      invalid,
      readOnly,
      scrubbing
    };
  }
  function getIncrementTriggerState() {
    return { disabled: isIncrementDisabled };
  }
  function getDecrementTriggerState() {
    return { disabled: isDecrementDisabled };
  }
  return {
    focused,
    scrubbing,
    invalid,
    empty,
    value: context.get("value"),
    formattedValue: computed("formattedValue"),
    setValue(value) {
      send({
        type: "VALUE.SET",
        value,
        src: "script"
      });
    },
    clearValue() {
      send({
        type: "VALUE.CLEAR",
        src: "script"
      });
    },
    increment() {
      send({
        type: "VALUE.INCREMENT",
        src: "script"
      });
    },
    decrement() {
      send({
        type: "VALUE.DECREMENT",
        src: "script"
      });
    },
    setToMax() {
      if (max == null) return;
      send({
        type: "VALUE.SET",
        value: max,
        src: "script"
      });
    },
    setToMin() {
      if (min == null) return;
      send({
        type: "VALUE.SET",
        value: min,
        src: "script"
      });
    },
    focus() {
      getInputEl(scope)?.focus();
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-focus": dataAttr(rootState.focused),
        "data-invalid": dataAttr(rootState.invalid),
        "data-scrubbing": dataAttr(rootState.scrubbing)
      });
    },
    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-focus": dataAttr(focused),
        "data-invalid": dataAttr(invalid),
        "data-required": dataAttr(required),
        "data-scrubbing": dataAttr(scrubbing),
        id: getLabelId(scope),
        htmlFor: getInputId(scope),
        onClick() {
          raf(() => {
            setCaretToEnd(getInputEl(scope));
          });
        }
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        role: "group",
        "aria-disabled": disabled,
        "data-focus": dataAttr(focused),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-scrubbing": dataAttr(scrubbing),
        "aria-invalid": ariaAttr(invalid)
      });
    },
    getValueTextProps() {
      return normalize.element({
        ...parts.valueText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-focus": dataAttr(focused),
        "data-scrubbing": dataAttr(scrubbing)
      });
    },
    getInputState,
    getInputProps() {
      const inputState = getInputState();
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        id: getInputId(scope),
        defaultValue: context.get("inputValue"),
        pattern: prop("formatOptions") ? void 0 : prop("pattern"),
        inputMode,
        "aria-invalid": ariaAttr(inputState.invalid),
        "data-invalid": dataAttr(inputState.invalid),
        disabled: inputState.disabled,
        "data-disabled": dataAttr(inputState.disabled),
        readOnly: inputState.readOnly,
        required: prop("required"),
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        type: "text",
        "aria-roledescription": context.get("platform").ios ? void 0 : translations.roleDescription,
        "data-scrubbing": dataAttr(inputState.scrubbing),
        onFocus() {
          send({ type: "INPUT.FOCUS" });
        },
        onBlur() {
          send({
            type: "INPUT.BLUR",
            src: "input-blur"
          });
        },
        onInput(event) {
          const selection = recordCursor(event.currentTarget);
          send({
            type: "INPUT.CHANGE",
            value: event.currentTarget.value,
            selection,
            src: "input-change"
          });
        },
        onBeforeInput(event) {
          try {
            const { selectionStart, selectionEnd, value } = event.currentTarget;
            const nextValue = value.slice(0, selectionStart) + (event.data ?? "") + value.slice(selectionEnd);
            const allowOutOfRange = prop("allowOutOfRange");
            if (!computed("parser").isValidPartialNumber(normalizeNumberText(nextValue), allowOutOfRange ? void 0 : min, allowOutOfRange ? void 0 : max)) event.preventDefault();
          } catch {
          }
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (readOnly) return;
          if (isComposingEvent(event)) return;
          const step = getEventStepValue(event, {
            step: prop("step"),
            largeStep: prop("largeStep"),
            smallStep: prop("smallStep")
          });
          const exec = {
            ArrowUp() {
              send({
                type: "INPUT.ARROW_UP",
                step,
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            ArrowDown() {
              send({
                type: "INPUT.ARROW_DOWN",
                step,
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            PageUp() {
              send({
                type: "INPUT.ARROW_UP",
                step,
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            PageDown() {
              send({
                type: "INPUT.ARROW_DOWN",
                step,
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            Home() {
              if (isModifierKey(event) || min == null) return;
              send({
                type: "INPUT.HOME",
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            End() {
              if (isModifierKey(event) || max == null) return;
              send({
                type: "INPUT.END",
                src: "keyboard"
              });
              event.preventDefault();
              event.stopPropagation();
            },
            Enter(event2) {
              const selection = recordCursor(event2.currentTarget);
              send({
                type: "INPUT.ENTER",
                selection,
                src: "keyboard"
              });
            }
          }[event.key];
          exec?.(event);
        }
      });
    },
    getHiddenInputProps() {
      const value = context.get("value");
      const handleChange = (e) => {
        if (isInternalChangeEvent(getNativeEvent(e)) || disabled || readOnly) return;
        const next = e.currentTarget.valueAsNumber;
        if (Number.isNaN(next)) send({
          type: "VALUE.CLEAR",
          src: "autofill"
        });
        else send({
          type: "VALUE.SET",
          value: next,
          src: "autofill"
        });
      };
      return normalize.input({
        type: "number",
        id: getHiddenInputId(scope),
        name: prop("name"),
        form: prop("form"),
        min,
        max,
        step: "any",
        disabled,
        readOnly,
        required,
        defaultValue: value == null ? "" : String(value),
        "aria-hidden": true,
        tabIndex: -1,
        style: visuallyHiddenStyle,
        onChange: handleChange,
        onInput: handleChange,
        onFocus() {
          getInputEl(scope)?.focus({ preventScroll: true });
        }
      });
    },
    getDecrementTriggerState,
    getDecrementTriggerProps() {
      const decrementTriggerState = getDecrementTriggerState();
      return normalize.button({
        ...parts.decrementTrigger.attrs(scope.id),
        dir: prop("dir"),
        disabled: decrementTriggerState.disabled,
        "data-disabled": dataAttr(decrementTriggerState.disabled),
        "aria-label": translations.decrementLabel,
        type: "button",
        tabIndex: -1,
        "aria-controls": getInputId(scope),
        "data-scrubbing": dataAttr(scrubbing),
        onClick(event) {
          if (decrementTriggerState.disabled || event.detail !== 0) return;
          send({
            type: "VALUE.DECREMENT",
            src: "decrement-trigger"
          });
        },
        onPointerDown(event) {
          if (decrementTriggerState.disabled) return;
          if (!isLeftClick(event)) return;
          send({
            type: "TRIGGER.PRESS_DOWN",
            direction: -1,
            pointerType: event.pointerType,
            src: "decrement-trigger"
          });
          if (event.pointerType === "mouse") event.preventDefault();
          if (event.pointerType === "touch") event.currentTarget?.focus({ preventScroll: true });
        },
        onPointerUp(event) {
          send({
            type: "TRIGGER.PRESS_UP",
            direction: -1,
            pointerType: event.pointerType,
            src: "decrement-trigger"
          });
        },
        onPointerLeave(event) {
          if (decrementTriggerState.disabled) return;
          send({
            type: "TRIGGER.PRESS_UP",
            direction: -1,
            pointerType: event.pointerType,
            cancelled: true,
            src: "decrement-trigger"
          });
        },
        onPointerCancel(event) {
          send({
            type: "TRIGGER.PRESS_UP",
            direction: -1,
            pointerType: event.pointerType,
            cancelled: true,
            src: "decrement-trigger"
          });
        }
      });
    },
    getIncrementTriggerState,
    getIncrementTriggerProps() {
      const incrementTriggerState = getIncrementTriggerState();
      return normalize.button({
        ...parts.incrementTrigger.attrs(scope.id),
        dir: prop("dir"),
        disabled: incrementTriggerState.disabled,
        "data-disabled": dataAttr(incrementTriggerState.disabled),
        "aria-label": translations.incrementLabel,
        type: "button",
        tabIndex: -1,
        "aria-controls": getInputId(scope),
        "data-scrubbing": dataAttr(scrubbing),
        onClick(event) {
          if (incrementTriggerState.disabled || event.detail !== 0) return;
          send({
            type: "VALUE.INCREMENT",
            src: "increment-trigger"
          });
        },
        onPointerDown(event) {
          if (incrementTriggerState.disabled || !isLeftClick(event)) return;
          send({
            type: "TRIGGER.PRESS_DOWN",
            direction: 1,
            pointerType: event.pointerType,
            src: "increment-trigger"
          });
          if (event.pointerType === "mouse") event.preventDefault();
          if (event.pointerType === "touch") event.currentTarget?.focus({ preventScroll: true });
        },
        onPointerUp(event) {
          send({
            type: "TRIGGER.PRESS_UP",
            direction: 1,
            pointerType: event.pointerType,
            src: "increment-trigger"
          });
        },
        onPointerLeave(event) {
          send({
            type: "TRIGGER.PRESS_UP",
            direction: 1,
            pointerType: event.pointerType,
            cancelled: true,
            src: "increment-trigger"
          });
        },
        onPointerCancel(event) {
          send({
            type: "TRIGGER.PRESS_UP",
            direction: 1,
            pointerType: event.pointerType,
            cancelled: true,
            src: "increment-trigger"
          });
        }
      });
    },
    getScrubberProps() {
      const direction = prop("scrubberDirection");
      const point = context.get("scrubberCursorPoint");
      return normalize.element({
        ...parts.scrubber.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        role: "presentation",
        "data-scrubbing": dataAttr(scrubbing),
        onMouseDown(event) {
          if (disabled || readOnly) return;
          if (!isLeftClick(event)) return;
          const pt = getEventPoint(event);
          const dpr = getWindow(event.currentTarget).devicePixelRatio;
          pt.x = pt.x - roundToDpr(7.5, dpr);
          pt.y = pt.y - roundToDpr(7.5, dpr);
          send({
            type: "SCRUBBER.PRESS_DOWN",
            point: pt
          });
          event.preventDefault();
          raf(() => {
            setCaretToEnd(getInputEl(scope));
          });
        },
        style: {
          cursor: disabled ? void 0 : direction === "vertical" ? "ns-resize" : "ew-resize",
          "--scrubber-x": point ? toPx(point.x) : void 0,
          "--scrubber-y": point ? toPx(point.y) : void 0,
          "--scrubber-scale": `${1 / context.get("visualScale")}`
        }
      });
    },
    getScrubberCursorProps() {
      return normalize.element({
        ...parts.scrubberCursor.attrs(scope.id),
        hidden: !scrubbing || !context.get("platform").supportsPointerLock,
        style: {
          position: "fixed",
          pointerEvents: "none",
          left: "0px",
          top: "0px",
          zIndex: MAX_Z_INDEX,
          transform: "translate3d(var(--scrubber-x, 0px), var(--scrubber-y, 0px), 0px) scale(var(--scrubber-scale, 1))",
          willChange: "transform"
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+number-input@2.0.0-next.4/node_modules/@zag-js/number-input/dist/number-input.machine.mjs
var { choose, guards, createMachine } = setup();
var { not, and } = guards;
var machine = createMachine({
  props({ props }) {
    const step = getDefaultStep(props.step, props.formatOptions);
    return {
      dir: "ltr",
      locale: "en-US",
      focusInputOnChange: true,
      allowOutOfRange: false,
      pattern: "-?[0-9]*(.[0-9]+)?",
      defaultValue: null,
      step,
      spinOnPress: true,
      scrubberPixelSensitivity: 2,
      scrubberDirection: "horizontal",
      snapOnStep: false,
      ...props,
      largeStep: props.largeStep ?? 10 * step,
      smallStep: props.smallStep ?? step / 10
    };
  },
  initialState() {
    return "idle";
  },
  refs({ prop }) {
    return {
      syncFrame: AnimationFrame.create(),
      pressDirection: 1,
      focusFrame: AnimationFrame.create(),
      committedValue: prop("value") ?? prop("defaultValue") ?? null
    };
  },
  exit: ["cancelFrames"],
  context({ prop, bindable, getComputed, getEvent }) {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          const formattedValue = formatValue(value, {
            computed: getComputed(),
            prop
          });
          prop("onValueChange")?.({
            value,
            formattedValue,
            reason: getEvent().src
          });
        }
      })),
      inputValue: bindable(() => ({ defaultValue: formatNumber(prop("value") ?? prop("defaultValue"), createFormatter(prop("locale"), prop("formatOptions")), prop("formatOptions")) })),
      scrubberCursorPoint: bindable(() => ({
        defaultValue: null,
        hash(value) {
          return value ? `x:${value.x}, y:${value.y}` : "";
        }
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      cumulativeDelta: bindable(() => ({ defaultValue: 0 })),
      platform: bindable(() => ({ defaultValue: {
        iPhone: false,
        ios: false,
        supportsPointerLock: false
      } })),
      visualScale: bindable(() => ({ defaultValue: 1 }))
    };
  },
  computed: {
    isRtl: ({ prop }) => prop("dir") === "rtl",
    min: ({ prop }) => prop("min") ?? -Infinity,
    max: ({ prop }) => prop("max") ?? Infinity,
    formattedValue: ({ context, computed, prop }) => formatValue(context.get("value"), {
      computed,
      prop
    }),
    isAtMin: ({ context, computed }) => {
      const value = context.get("value");
      return value != null && value <= computed("min");
    },
    isAtMax: ({ context, computed }) => {
      const value = context.get("value");
      return value != null && value >= computed("max");
    },
    isOutOfRange: ({ context, prop }) => {
      const value = context.get("value");
      return value != null && !isValueWithinRange(value, prop("min"), prop("max"));
    },
    isValueEmpty: ({ context }) => context.get("value") == null,
    isDisabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    canIncrement: ({ computed }) => !computed("isAtMax"),
    canDecrement: ({ computed }) => !computed("isAtMin"),
    formatter: memo(({ prop }) => [prop("locale"), prop("formatOptions")], ([locale, formatOptions]) => createFormatter(locale, formatOptions)),
    parser: memo(({ prop }) => [prop("locale"), prop("formatOptions")], ([locale, formatOptions]) => createParser(locale, formatOptions))
  },
  watch({ track, action, context, computed, prop }) {
    track([
      () => context.get("value"),
      () => prop("locale"),
      () => JSON.stringify(prop("formatOptions"))
    ], () => {
      action(["syncInputValue", "syncHiddenInput"]);
    });
    track([() => context.get("inputValue")], () => {
      action(["syncInputValue", "syncInputElement"]);
    });
    track([() => computed("isOutOfRange")], () => {
      if (!computed("isOutOfRange")) return;
      action(["invokeOnInvalid"]);
    });
    track([() => context.hash("scrubberCursorPoint")], () => {
      action(["setVirtualCursorPosition"]);
    });
  },
  effects: ["trackFormControl", "detectPlatform"],
  on: {
    "INPUT.FOCUS": { actions: ["invokeOnFocus"] },
    "VALUE.SET": { actions: ["setRawValue", "invokeOnValueCommit"] },
    "VALUE.CLEAR": { actions: ["clearValue", "invokeOnValueCommit"] },
    "VALUE.INCREMENT": { actions: ["increment", "invokeOnValueCommit"] },
    "VALUE.DECREMENT": { actions: ["decrement", "invokeOnValueCommit"] }
  },
  states: {
    idle: { on: {
      "TRIGGER.PRESS_DOWN": [{
        guard: "isTouchPointer",
        target: "pressed",
        actions: ["setPressDirection"]
      }, {
        target: "pressed",
        actions: ["focusInput", "setPressDirection"]
      }],
      "SCRUBBER.PRESS_DOWN": {
        target: "scrubbing",
        actions: ["focusInput", "setCursorPoint"]
      },
      "INPUT.FOCUS": {
        target: "focused",
        actions: ["focusInput", "invokeOnFocus"]
      }
    } },
    focused: {
      tags: ["focus"],
      effects: ["attachWheelListener"],
      on: {
        "TRIGGER.PRESS_DOWN": [{
          guard: "isTouchPointer",
          target: "pressed",
          actions: ["setPressDirection"]
        }, {
          target: "pressed",
          actions: ["focusInput", "setPressDirection"]
        }],
        "SCRUBBER.PRESS_DOWN": {
          target: "scrubbing",
          actions: ["focusInput", "setCursorPoint"]
        },
        "INPUT.ARROW_UP": { actions: ["increment", "invokeOnValueCommit"] },
        "INPUT.ARROW_DOWN": { actions: ["decrement", "invokeOnValueCommit"] },
        "INPUT.HOME": { actions: ["decrementToMin", "invokeOnValueCommit"] },
        "INPUT.END": { actions: ["incrementToMax", "invokeOnValueCommit"] },
        "INPUT.CHANGE": { actions: ["setInputValue"] },
        "INPUT.BLUR": [{
          guard: and(not("allowOutOfRange"), not("isInRange")),
          target: "idle",
          actions: [
            "setClampedValue",
            "invokeOnBlur",
            "invokeOnValueCommit"
          ]
        }, {
          target: "idle",
          actions: [
            "setFormattedValue",
            "invokeOnBlur",
            "invokeOnValueCommit"
          ]
        }],
        "INPUT.ENTER": [{
          guard: and(not("allowOutOfRange"), not("isInRange")),
          actions: ["setClampedValue", "invokeOnValueCommit"]
        }, { actions: ["setFormattedValue", "invokeOnValueCommit"] }]
      }
    },
    pressed: {
      tags: ["focus"],
      initial: "waiting",
      effects: ["trackButtonDisabled", "preventContextMenu"],
      on: { "TRIGGER.PRESS_UP": [{
        guard: "isTouchPointer",
        target: "focused",
        actions: ["invokeOnValueCommit"]
      }, {
        target: "focused",
        actions: ["focusInput", "invokeOnValueCommit"]
      }] },
      states: {
        waiting: {
          effects: ["waitForChangeDelay"],
          entry: choose([{
            guard: not("isTouchPointer"),
            actions: ["step"]
          }]),
          on: {
            "TRIGGER.PRESS_UP": [
              {
                guard: and("isTouchPointer", "isTouchTap"),
                target: "focused",
                actions: ["step", "invokeOnValueCommit"]
              },
              {
                guard: "isTouchPointer",
                target: "focused"
              },
              {
                target: "focused",
                actions: ["focusInput", "invokeOnValueCommit"]
              }
            ],
            CHANGE_DELAY: {
              target: "repeating",
              guard: and("isInRange", "spinOnPress")
            }
          }
        },
        repeating: {
          effects: ["spinValue"],
          on: { SPIN: { actions: ["step"] } }
        }
      }
    },
    scrubbing: {
      tags: ["focus"],
      effects: [
        "activatePointerLock",
        "trackMousemove",
        "preventTextSelection",
        "trackVisualViewport"
      ],
      entry: ["clearCumulativeDelta"],
      on: {
        "SCRUBBER.STEP": { actions: ["step"] },
        "SCRUBBER.POINTER_UP": {
          target: "focused",
          actions: [
            "focusInput",
            "clearCursorPoint",
            "clearCumulativeDelta",
            "invokeOnValueCommit"
          ]
        },
        "SCRUBBER.POINTER_MOVE": { actions: ["setCursorPoint", "accumulateDelta"] }
      }
    }
  },
  implementations: {
    guards: {
      allowOutOfRange: ({ prop }) => !!prop("allowOutOfRange"),
      spinOnPress: ({ prop }) => !!prop("spinOnPress"),
      isInRange: ({ computed }) => !computed("isOutOfRange"),
      isTouchPointer: ({ event }) => event.pointerType === "touch",
      isTouchTap: ({ event }) => !event.cancelled
    },
    effects: {
      waitForChangeDelay({ send }) {
        const id = setTimeout(() => {
          send({ type: "CHANGE_DELAY" });
        }, 400);
        return () => clearTimeout(id);
      },
      preventContextMenu({ scope }) {
        return addDomEvent(scope.getWin(), "contextmenu", (event) => event.preventDefault());
      },
      spinValue({ send, refs }) {
        const id = setInterval(() => {
          send({
            type: "SPIN",
            src: getPressSource(refs.get("pressDirection"))
          });
        }, 60);
        return () => clearInterval(id);
      },
      detectPlatform({ context }) {
        context.set("platform", {
          iPhone: isIPhone(),
          ios: isIos(),
          supportsPointerLock: !isSafari()
        });
      },
      trackFormControl({ context, scope }) {
        const inputEl = getHiddenInputEl(scope) ?? getInputEl(scope);
        return trackFormControl(inputEl, {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            context.set("value", context.initial("value") ?? null);
          }
        });
      },
      preventTextSelection({ scope, prop }) {
        return preventTextSelection(scope, prop("scrubberDirection"));
      },
      trackButtonDisabled({ refs, scope, send }) {
        const direction = refs.get("pressDirection");
        const btn = getTriggerEl(scope, direction);
        return observeAttributes(btn, {
          attributes: ["disabled"],
          callback() {
            send({
              type: "TRIGGER.PRESS_UP",
              src: getPressSource(direction)
            });
          }
        });
      },
      attachWheelListener({ scope, send, prop }) {
        const inputEl = getInputEl(scope);
        if (!inputEl || !scope.isActiveElement(inputEl) || !prop("allowMouseWheel")) return;
        function onWheel(event) {
          if (prop("readOnly")) return;
          if (event.ctrlKey) return;
          const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
          const delta = event.shiftKey && isHorizontal ? event.deltaX : event.deltaY;
          if (delta === 0 || isHorizontal && !event.shiftKey) return;
          event.preventDefault();
          const step = event.altKey ? prop("smallStep") : event.shiftKey ? prop("largeStep") : prop("step");
          send({
            type: delta < 0 ? "VALUE.INCREMENT" : "VALUE.DECREMENT",
            step,
            src: "wheel"
          });
        }
        return addDomEvent(inputEl, "wheel", onWheel, { passive: false });
      },
      trackVisualViewport({ scope, context }) {
        const vV = scope.getWin().visualViewport;
        if (!vV) return;
        function onResize() {
          context.set("visualScale", vV.scale);
        }
        onResize();
        return addDomEvent(vV, "resize", onResize);
      },
      activatePointerLock({ scope }) {
        if (isSafari()) return;
        const cleanup = requestPointerLock(scope.getDoc());
        return () => {
          if (isFirefox()) setTimeout(() => cleanup?.(), 20);
          else cleanup?.();
        };
      },
      trackMousemove({ scope, send, context, computed, prop }) {
        const doc = scope.getDoc();
        function onMousemove(event) {
          const point = context.get("scrubberCursorPoint");
          const isRtl = computed("isRtl");
          const axis = prop("scrubberDirection");
          const teleportDistance = prop("scrubberTeleportDistance");
          const value = getMousemoveValue(scope, {
            point,
            isRtl,
            event,
            axis,
            teleportDistance
          });
          send({
            type: "SCRUBBER.POINTER_MOVE",
            direction: value.direction,
            point: value.point,
            delta: value.delta
          });
        }
        function onMouseup() {
          send({
            type: "SCRUBBER.POINTER_UP",
            src: "scrub"
          });
        }
        return callAll(addDomEvent(doc, "mousemove", onMousemove, false), addDomEvent(doc, "mouseup", onMouseup, false));
      }
    },
    actions: {
      focusInput({ scope, prop, refs }) {
        if (!prop("focusInputOnChange")) return;
        const inputEl = getInputEl(scope);
        if (scope.isActiveElement(inputEl)) return;
        refs.get("focusFrame").request(() => inputEl?.focus({ preventScroll: true }));
      },
      cancelFrames({ refs }) {
        refs.get("syncFrame").cancel();
        refs.get("focusFrame").cancel();
      },
      increment({ event, prop, computed, context }) {
        const value = context.get("value");
        const step = event.step ?? prop("step");
        const next = value == null ? 0 : incrementValue(value, step);
        setNumber({
          context,
          prop,
          computed
        }, getStepValue(next, step, 1, {
          prop,
          computed
        }));
      },
      decrement({ event, prop, computed, context }) {
        const value = context.get("value");
        const step = event.step ?? prop("step");
        const next = value == null ? 0 : decrementValue(value, step);
        setNumber({
          context,
          prop,
          computed
        }, getStepValue(next, step, -1, {
          prop,
          computed
        }));
      },
      setClampedValue({ context, prop, computed }) {
        const value = context.get("value");
        setNumber({
          context,
          prop,
          computed
        }, value == null ? null : clampValue(value, computed("min"), computed("max")));
      },
      setRawValue({ context, event, prop, computed }) {
        let value = event.value;
        if (!prop("allowOutOfRange")) value = clampValue(value, computed("min"), computed("max"));
        setNumber({
          context,
          prop,
          computed
        }, value);
      },
      setInputValue({ context, event, computed, prop }) {
        const text = event.value;
        context.set("inputValue", text);
        if (text.trim() === "") {
          context.set("value", null);
          return;
        }
        const value = parseValue(text, {
          computed,
          prop
        });
        if (!Number.isNaN(value)) context.set("value", normalizeZero(value));
      },
      clearValue({ context }) {
        context.set("value", null);
        context.set("inputValue", "");
      },
      incrementToMax({ context, prop, computed }) {
        setNumber({
          context,
          prop,
          computed
        }, computed("max"));
      },
      decrementToMin({ context, prop, computed }) {
        setNumber({
          context,
          prop,
          computed
        }, computed("min"));
      },
      setPressDirection({ refs, event }) {
        refs.set("pressDirection", event.direction);
      },
      step({ event, refs, action }) {
        action([(event.direction ?? refs.get("pressDirection")) > 0 ? "increment" : "decrement"]);
      },
      invokeOnFocus({ context, computed, prop }) {
        prop("onFocusChange")?.({
          focused: true,
          value: context.get("value"),
          formattedValue: computed("formattedValue")
        });
      },
      invokeOnBlur({ context, computed, prop }) {
        prop("onFocusChange")?.({
          focused: false,
          value: context.get("value"),
          formattedValue: computed("formattedValue")
        });
      },
      invokeOnInvalid({ context, computed, prop }) {
        const value = context.get("value");
        if (value == null) return;
        prop("onValueInvalid")?.({
          reason: value > computed("max") ? "rangeOverflow" : "rangeUnderflow",
          value,
          formattedValue: computed("formattedValue")
        });
      },
      invokeOnValueCommit({ context, computed, prop, event, refs }) {
        const reason = event.src;
        queueMicrotask(() => {
          const value = context.get("value");
          if (value === refs.get("committedValue")) return;
          refs.set("committedValue", value);
          prop("onValueCommit")?.({
            value,
            formattedValue: computed("formattedValue"),
            reason
          });
        });
      },
      syncInputValue({ context, computed, prop, state }) {
        const text = context.get("inputValue");
        const formatted = computed("formattedValue");
        if (text === formatted) return;
        if (state.hasTag("focus") && representsValue(text, context.get("value"), {
          computed,
          prop
        })) return;
        context.set("inputValue", formatted);
      },
      syncInputElement({ context, event, scope, refs }) {
        const value = context.get("inputValue");
        const inputEl = getInputEl(scope);
        const sel = event.selection ?? recordCursor(inputEl);
        refs.get("syncFrame").request(() => {
          const unchanged = inputEl?.value === value;
          setElementValue(inputEl, value);
          if (!unchanged) restoreCursor(inputEl, sel);
        });
      },
      syncHiddenInput({ scope, context }) {
        const value = context.get("value");
        dispatchHiddenInputValue(scope, value == null ? "" : String(value));
      },
      setFormattedValue({ context, computed }) {
        context.set("inputValue", computed("formattedValue"));
      },
      setCursorPoint({ context, event }) {
        context.set("scrubberCursorPoint", event.point);
      },
      clearCursorPoint({ context }) {
        context.set("scrubberCursorPoint", null);
      },
      setVirtualCursorPosition({ context, scope }) {
        const scrubberEl = getScrubberEl(scope);
        const point = context.get("scrubberCursorPoint");
        if (!scrubberEl || !point) return;
        scrubberEl.style.setProperty("--scrubber-x", `${point.x}px`);
        scrubberEl.style.setProperty("--scrubber-y", `${point.y}px`);
      },
      accumulateDelta({ context, event, prop, send }) {
        const delta = event.delta ?? 0;
        const newDelta = context.get("cumulativeDelta") + delta;
        const pixels = prop("scrubberPixelSensitivity");
        const sensitivity = pixels > 0 ? pixels : 1;
        if (Math.abs(newDelta) >= sensitivity) {
          const step = prop("step");
          if (event.direction) send({
            type: "SCRUBBER.STEP",
            step,
            direction: event.direction,
            src: "scrub"
          });
          context.set("cumulativeDelta", newDelta % sensitivity);
        } else context.set("cumulativeDelta", newDelta);
      },
      clearCumulativeDelta({ context }) {
        context.set("cumulativeDelta", 0);
      }
    }
  }
});
var getPressSource = (direction) => direction > 0 ? "increment-trigger" : "decrement-trigger";
function setNumber({ context, prop, computed }, value) {
  value = value == null ? null : normalizeZero(value);
  context.set("value", value);
  context.set("inputValue", formatValue(value, {
    computed,
    prop
  }));
}
function getStepValue(value, step, direction, { prop, computed }) {
  if (prop("snapOnStep")) value = snapToStep(value, prop("min") ?? 0, step, direction);
  return clampValue(value, computed("min"), computed("max"));
}
function representsValue(text, value, params) {
  if (text.trim() === "") return value == null;
  const parsed = parseValue(text, params);
  return Number.isNaN(parsed) || parsed === value;
}
var normalizeZero = (value) => value === 0 ? 0 : value;

// components/number-input.ts
var parts2 = anatomy.build();
var NumberInput = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const valueTextEl = this.queryPart(parts2.valueText);
    if (valueTextEl) this.spreadProps(valueTextEl, this.api.getValueTextProps());
    const inputEl = this.queryPart(parts2.input);
    if (inputEl instanceof HTMLInputElement) {
      const visibleProps = { ...this.api.getInputProps() };
      delete visibleProps.name;
      delete visibleProps.form;
      const ssrAriaLabel = inputEl.getAttribute("aria-label");
      this.spreadProps(inputEl, visibleProps);
      if (ssrAriaLabel && !inputEl.getAttribute("aria-label")) {
        inputEl.setAttribute("aria-label", ssrAriaLabel);
      }
      const formatted = this.api.formattedValue;
      if (inputEl.value !== formatted) {
        inputEl.value = formatted;
      }
    }
    const decrementEl = this.queryPart(parts2.decrementTrigger);
    if (decrementEl) this.spreadProps(decrementEl, this.api.getDecrementTriggerProps());
    const incrementEl = this.queryPart(parts2.incrementTrigger);
    if (incrementEl) this.spreadProps(incrementEl, this.api.getIncrementTriggerProps());
    const valueInputEl = this.queryPart(corexPart("number-input", "value-input"));
    if (valueInputEl instanceof HTMLInputElement) {
      const step = getNumber(this.el, "step") ?? 1;
      const submit = resolveNumberInputSubmitValue(
        this.api.value ?? void 0,
        this.api.formattedValue,
        step
      );
      syncHiddenInputValue(
        valueInputEl,
        this.el,
        submit,
        (el, props) => this.spreadProps(el, props),
        {}
      );
    }
  }
};

// hooks/number-input.ts
function machineState(api) {
  return {
    focused: api.focused,
    invalid: api.invalid,
    empty: api.empty,
    value: api.formattedValue,
    valueAsNumber: api.value ?? Number.NaN
  };
}
function submitValueForHost(el, valueAsNumber, displayValue = "") {
  const step = getNumber(el, "step") ?? 1;
  return resolveNumberInputSubmitValue(valueAsNumber, displayValue, step);
}
function syncNumberInputValueInput(el, value, notifyForm = false, valueAsNumber) {
  const valueInput = el.querySelector(
    partSelector(corexPart("number-input", "value-input"))
  );
  if (!valueInput) return;
  const step = getNumber(el, "step") ?? 1;
  const v = resolveNumberInputSubmitValue(valueAsNumber, value, step);
  const changed = valueInput.value !== v;
  if (changed) valueInput.value = v;
  syncInputFormAssociation(valueInput, el);
  if (notifyForm && (changed || v !== "")) {
    markUsed(valueInput);
    dispatchFormInputEvents(valueInput);
  }
}
function setZagValue(zag, value) {
  const step = getNumber(zag.el, "step") ?? 1;
  if (typeof value === "number") {
    if (Number.isNaN(value)) {
      zag.api.clearValue();
      return;
    }
    zag.machine.service.send({
      type: "VALUE.SET",
      value: formatDisplayValue(value, step)
    });
    return;
  }
  const trimmed = value.trim();
  if (trimmed === "") {
    zag.api.clearValue();
    return;
  }
  zag.machine.service.send({ type: "VALUE.SET", value: trimmed });
}
function initialDisplayValue(el) {
  const binding = mountNumberBinding(el);
  if ("value" in binding) return binding.value ?? "";
  return binding.defaultValue ?? "";
}
function bindFormSubmitFlush(el, zag) {
  const form = el.closest("form");
  if (!form) return () => {
  };
  const onSubmit = () => {
    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? void 0);
  };
  form.addEventListener("submit", onSubmit, true);
  return () => form.removeEventListener("submit", onSubmit, true);
}
function buildMachineProps(el, pushEvent, canPush, hook) {
  const step = getNumber(el, "step") ?? 1;
  return {
    id: el.id,
    ...mountNumberBinding(el),
    min: getNumber(el, "min"),
    max: getNumber(el, "max"),
    step,
    formatOptions: mergeFormatOptions(step),
    disabled: getBoolean(el, "disabled"),
    readOnly: getBoolean(el, "readonly"),
    invalid: getBoolean(el, "invalid"),
    required: getBoolean(el, "required"),
    allowMouseWheel: getBoolean(el, "allowMouseWheel"),
    dir: getDir(el),
    onValueChange: (details) => {
      const next = details.formattedValue;
      const isMountEcho = hook.fieldTouched !== true && next === (hook.initialValue ?? "");
      if (!isMountEcho) {
        hook.fieldTouched = true;
      }
      syncNumberInputValueInput(el, next, !isMountEcho, details.value ?? void 0);
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.formattedValue,
          valueAsNumber: details.value
        },
        serverEventName: getString(el, "onValueChange"),
        clientEventName: getString(el, "onValueChangeClient")
      });
    }
  };
}
function numberInputPropsForUpdate(el) {
  const step = getNumber(el, "step") ?? 1;
  return {
    id: el.id,
    min: getNumber(el, "min"),
    max: getNumber(el, "max"),
    step,
    formatOptions: mergeFormatOptions(step),
    disabled: getBoolean(el, "disabled"),
    readOnly: getBoolean(el, "readonly"),
    invalid: getBoolean(el, "invalid"),
    required: getBoolean(el, "required"),
    allowMouseWheel: getBoolean(el, "allowMouseWheel"),
    dir: getDir(el)
  };
}
var NumberInputHook = createZagLiveHook({
  key: "numberInput",
  controlledKeys: ["value", "defaultValue"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;
    hook.initialValue = initialDisplayValue(el);
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const zag = new NumberInput(el, buildMachineProps(el, pushEvent, canPush, hook));
    hook.unbindFormSubmit = bindFormSubmitFlush(el, zag);
    const emitState = (respondTo) => {
      const snapshot = machineState(zag.api);
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "number_input_state_response",
        serverPayload: { id: el.id, ...snapshot },
        el,
        domEventName: "number-input-state",
        domDetail: { id: el.id, ...snapshot }
      });
    };
    dom.add("corex:number-input:set-value", (event) => {
      const v = event.detail?.value;
      if (typeof v === "number" && !Number.isNaN(v)) setZagValue(zag, v);
      else if (typeof v === "string") setZagValue(zag, v);
    });
    dom.add("corex:number-input:clear-value", () => {
      zag.api.clearValue();
    });
    dom.add("corex:number-input:increment", () => {
      zag.api.increment();
    });
    dom.add("corex:number-input:decrement", () => {
      zag.api.decrement();
    });
    dom.add("corex:number-input:set-to-min", () => {
      zag.api.setToMin();
    });
    dom.add("corex:number-input:set-to-max", () => {
      zag.api.setToMax();
    });
    dom.add("corex:number-input:focus", () => {
      zag.api.focus();
    });
    dom.add("corex:number-input:state", (event) => {
      emitState(parseRespondTo(event.detail));
    });
    server.add("number_input_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.value === "number" && !Number.isNaN(payload.value)) {
        setZagValue(zag, payload.value);
      }
    });
    server.add("number_input_clear_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearValue();
    });
    server.add("number_input_increment", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.increment();
    });
    server.add("number_input_decrement", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.decrement();
    });
    server.add("number_input_set_to_min", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setToMin();
    });
    server.add("number_input_set_to_max", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setToMax();
    });
    server.add("number_input_focus", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.focus();
    });
    server.add("number_input_state", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitState(parseRespondTo(payload));
    });
    return zag;
  },
  afterInit(hook, zag) {
    const el = hook.el;
    const initialSubmit = submitValueForHost(
      el,
      zag.api.value ?? Number.NaN,
      zag.api.formattedValue
    );
    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? void 0);
    const valueInput = el.querySelector(
      partSelector(corexPart("number-input", "value-input"))
    );
    if (valueInput) {
      syncFormInput(valueInput, () => initialSubmit);
    }
  },
  update(hook, zag) {
    const el = hook.el;
    if (getBoolean(el, "fieldUsed")) {
      hook.fieldTouched = true;
    }
    const valuePatch = readUpdatedServerNumber(el, hook.beforeAttrs);
    if (valuePatch.value === "") {
      zag.api.clearValue();
      zag.updateProps({
        ...numberInputPropsForUpdate(el),
        ...valuePatch.step !== void 0 ? { step: valuePatch.step } : {}
      });
    } else {
      zag.updateProps({
        ...numberInputPropsForUpdate(el),
        ...valuePatch.value !== void 0 ? { value: valuePatch.value } : {},
        ...valuePatch.step !== void 0 ? { step: valuePatch.step } : {}
      });
    }
    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? void 0);
    zag.render();
  },
  destroy(hook) {
    hook.unbindFormSubmit?.();
  }
});
export {
  NumberInputHook as NumberInput,
  buildMachineProps,
  machineState,
  syncNumberInputValueInput
};
