import {
  formatNumber,
  getNumberFormat
} from "./chunk-FJFJYKXU.mjs";

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/format-bytes.mjs
var bitPrefixes = [
  "",
  "kilo",
  "mega",
  "giga",
  "tera"
];
var bytePrefixes = [
  "",
  "kilo",
  "mega",
  "giga",
  "tera",
  "peta"
];
function formatBytes(bytes, locale = "en-US", options = {}) {
  if (Number.isNaN(bytes)) return "";
  const { unitSystem = "decimal", precision = 3, unit = "byte", unitDisplay = "short" } = options;
  const factor = unitSystem === "binary" ? 1024 : 1e3;
  const prefix = unit === "bit" ? bitPrefixes : bytePrefixes;
  let value = Math.abs(bytes);
  let index = 0;
  while (value >= factor && index < prefix.length - 1) {
    value /= factor;
    index++;
  }
  const integerDigits = value >= 1 ? Math.floor(Math.log10(value)) + 1 : 1;
  let rounded = parseFloat(value.toPrecision(Math.max(precision, integerDigits)));
  if (rounded >= factor && index < prefix.length - 1) {
    rounded /= factor;
    index++;
  }
  const signed = bytes < 0 ? -rounded : rounded;
  const unitName = prefix[index] + unit;
  if (unitName === "byte" && unitDisplay === "short") return formatByteSymbol(signed, locale);
  return formatNumber(signed, locale, {
    style: "unit",
    unit: unitName,
    unitDisplay
  });
}
function formatByteSymbol(value, locale) {
  const symbol = getNumberFormat(locale, {
    style: "unit",
    unit: "byte",
    unitDisplay: "narrow"
  }).formatToParts(value).find((part) => part.type === "unit")?.value;
  return getNumberFormat(locale, {
    style: "unit",
    unit: "byte",
    unitDisplay: "short"
  }).formatToParts(value).map((part) => part.type === "unit" && symbol ? symbol : part.value).join("");
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/number-parser.mjs
var NUMBERING_SYSTEMS = [
  "latn",
  "arab",
  "arabext",
  "hanidec",
  "deva",
  "beng",
  "fullwide"
];
var PLURAL_SAMPLES = [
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
var DIGIT = /[\p{Nd}〇零一二三四五六七八九]/u;
var TRAILING_DIGIT = /[\p{Nd}〇零一二三四五六七八九]$/u;
var SPACE = /\p{White_Space}/u;
var LITERAL_PADDING = /[()\p{White_Space}\p{Cf}]/gu;
var REGEXP_SPECIAL = /[.*+?^${}()|[\]\\]/g;
var NUMBER = /^([+-]?)([0-9,]*)(\.[0-9]*)?(?:[eE]([+-]?[0-9]*))?$/;
var COMPACT = /~([0-9]+)(?:\/([0-9.]+))?~/;
var EXPONENT_MARK = /[eE]$/;
var digitMaps = /* @__PURE__ */ new Map([["latn", new Map(Array.from("0123456789", (digit) => [digit, digit]))]]);
function getDigits(numberingSystem) {
  let digits = digitMaps.get(numberingSystem);
  if (!digits) {
    const numerals = [...new Intl.NumberFormat("en", {
      numberingSystem,
      useGrouping: false
    }).format(9876543210)].reverse();
    digits = new Map(numerals.map((digit, index) => [digit, String(index)]));
    if (numberingSystem === "hanidec") digits.set("\u96F6", "0");
    digitMaps.set(numberingSystem, digits);
  }
  return digits;
}
function findPart(parts, type) {
  return parts.find((part) => part.type === type)?.value;
}
function hasTrailingSign(parts, type) {
  const sign = parts.findIndex((part) => part.type === type);
  const integer = parts.findIndex((part) => part.type === "integer");
  return integer >= 0 && sign > integer;
}
function createTokenPattern(replacements) {
  const tokens = [...replacements.keys()].sort((a, b) => b.length - a.length).map((token) => token.replace(REGEXP_SPECIAL, "\\$&"));
  tokens.push("\\p{White_Space}", "\\p{Cf}");
  return new RegExp(tokens.join("|"), "gu");
}
function getCompactLabels(locale, options) {
  const labels = /* @__PURE__ */ new Map();
  const formatter = new Intl.NumberFormat(locale, options);
  const adjust = options.style === "percent" ? 2 : 0;
  for (let power = 3; power <= 15; power++) for (const factor of [
    1,
    1.2,
    2,
    3,
    5
  ]) {
    const parts = formatter.formatToParts(factor * 10 ** (power - adjust));
    const label = findPart(parts, "compact");
    if (!label) continue;
    const integer = parts.filter((part) => part.type === "integer").map((part) => part.value).join("");
    if (integer) {
      const magnitude = power - ([...integer].length - 1);
      labels.set(label, {
        power: magnitude,
        impliedDigits: labels.get(label)?.impliedDigits
      });
    } else labels.set(label, {
      power,
      impliedDigits: String(factor)
    });
  }
  return labels;
}
function collectAffixes(options, probeOptions, samples) {
  const { locale, style, currencyDisplay } = options;
  const words = /* @__PURE__ */ new Map();
  const replacements = /* @__PURE__ */ new Map();
  if (style === "unit" || style === "currency" && currencyDisplay === "name") {
    const probe = new Intl.NumberFormat(locale, {
      ...probeOptions,
      notation: "standard",
      signDisplay: "auto"
    });
    for (const value of PLURAL_SAMPLES) {
      const parts = probe.formatToParts(value);
      const unit = findPart(parts, "unit");
      if (unit && !findPart(parts, "integer") && !findPart(parts, "fraction")) words.set(unit, String(value));
      samples.push(parts);
    }
  }
  for (const parts of samples) for (const { type, value } of parts) {
    if (type === "currency" || type === "unit" || type === "percentSign") replacements.set(value, "");
    if (type === "literal") {
      const literal = value.replace(LITERAL_PADDING, "");
      if (literal) replacements.set(literal, "");
    }
  }
  return {
    words,
    replacements
  };
}
function createProfile(options) {
  const { locale, numberingSystem, notation, style, unit, useGrouping } = options;
  const digits = getDigits(numberingSystem);
  const probeOptions = {
    ...options,
    minimumIntegerDigits: 1,
    minimumSignificantDigits: 1,
    maximumSignificantDigits: 21,
    roundingIncrement: 1,
    roundingPriority: "auto",
    roundingMode: "halfExpand",
    useGrouping: true,
    signDisplay: "always"
  };
  const probe = new Intl.NumberFormat(locale, {
    ...probeOptions,
    notation: "standard"
  });
  const sample = 1000000125e-3;
  const negative = probe.formatToParts(-1000000125e-3);
  const positive = probe.formatToParts(sample);
  const minus = findPart(negative, "minusSign");
  const plus = findPart(positive, "plusSign");
  const decimal = findPart(positive, "decimal");
  const group = findPart(positive, "group");
  const accounting = negative.some(({ type, value }) => type === "literal" && value.includes("("));
  const trailingMinus = hasTrailingSign(negative, "minusSign") ? "-" : "";
  const trailingPlus = hasTrailingSign(positive, "plusSign") ? "+" : "";
  const scientific = notation === "scientific" || notation === "engineering";
  const exponentParts = scientific ? new Intl.NumberFormat(locale, probeOptions).formatToParts(125e-8) : [];
  const exponent = findPart(exponentParts, "exponentSeparator");
  const asciiExponent = exponent && Array.from(exponent, (char) => digits.get(char) ?? char).join("");
  const exponentMinus = findPart(exponentParts, "exponentMinusSign");
  const { words, replacements } = collectAffixes(options, probeOptions, [
    negative,
    positive,
    exponentParts
  ]);
  replacements.set(".", "\0");
  replacements.set(",", "\0");
  if (decimal) replacements.set(decimal, ".");
  if (group && !SPACE.test(group)) replacements.set(group, useGrouping ? "," : "\0");
  if (group === "'" || group === "\u2019") for (const char of ["'", "\u2019"]) replacements.set(char, useGrouping ? "," : "\0");
  if (numberingSystem === "arab" && decimal === "\u066B") {
    replacements.set(",", ".");
    replacements.set("\u060C", ".");
    replacements.set(".", useGrouping ? "," : "\0");
  }
  if (numberingSystem === "latn") {
    replacements.set("\u066B", ".");
    replacements.set("\u066C", useGrouping ? "," : "\0");
  }
  if (numberingSystem === "fullwide") {
    if (decimal) replacements.set("\uFF0E", ".");
    if (group) replacements.set("\uFF0C", useGrouping ? "," : "\0");
  }
  if (minus && minus !== "-") replacements.set(minus, "-");
  if (plus && plus !== "+") replacements.set(plus, "+");
  if (exponent) replacements.set(exponent, "e");
  if (exponentMinus) replacements.set(exponentMinus, "-");
  if (style === "percent" || style === "unit" && unit === "percent") for (const sign of [
    "%",
    "\u066A",
    "\uFF05",
    "\uFE6A"
  ]) replacements.set(sign, "");
  for (const [digit, ascii] of digits) if (digit !== ascii) replacements.set(digit, ascii);
  if (numberingSystem !== "latn") {
    for (const digit of "0123456789") if (!digits.has(digit)) replacements.set(digit, "\0");
  }
  if (notation === "compact") {
    replacements.set("~", "\0");
    for (const [label, { power, impliedDigits }] of getCompactLabels(locale, probeOptions)) {
      const coefficient = impliedDigits == null ? "" : `/${impliedDigits}`;
      replacements.set(label, `~${power}${coefficient}~`);
    }
  }
  return {
    options,
    accounting,
    digits,
    words,
    replacements,
    tokens: createTokenPattern(replacements),
    scientific,
    exponent,
    asciiExponent,
    exponentMinus,
    trailingSigns: trailingMinus + trailingPlus,
    spaceGroup: group && SPACE.test(group) ? group : void 0,
    allowPlus: options.signDisplay === "always" || options.signDisplay === "exceptZero"
  };
}
function tokenize(text, profile) {
  let value = profile.words.get(text.trim()) ?? text.replace(profile.tokens, (token, index) => {
    if (token === profile.spaceGroup && TRAILING_DIGIT.test(text.slice(Math.max(0, index - 2), index)) && DIGIT.test(String.fromCodePoint(text.codePointAt(index + token.length) ?? 0))) return profile.options.useGrouping ? "," : "\0";
    return profile.replacements.get(token) ?? "";
  });
  const trailingSign = value.at(-1);
  if (trailingSign && profile.trailingSigns.includes(trailingSign)) {
    const body = value.slice(0, -1);
    if (!EXPONENT_MARK.test(body)) value = trailingSign + body;
  }
  const parenthesized = profile.accounting && value.startsWith("(");
  const open = parenthesized && !value.endsWith(")");
  if (parenthesized) {
    value = value.slice(1, open ? void 0 : -1);
    if (value.startsWith("-") || value.startsWith("+")) return;
  }
  let compactPower;
  if (profile.options.notation === "compact" && value.includes("~")) {
    const compact = COMPACT.exec(value);
    if (!compact) return;
    const before = value.slice(0, compact.index);
    const after = value.slice(compact.index + compact[0].length);
    const hasDigitsBefore = before !== "" && before !== "+" && before !== "-";
    if (hasDigitsBefore && after) return;
    const [, power2, impliedDigits] = compact;
    compactPower = power2;
    value = before + (after || (hasDigitsBefore ? "" : impliedDigits ?? ""));
  }
  const match = NUMBER.exec(value);
  if (!match) return;
  const [, sign, whole, fraction, exponent] = match;
  if (exponent != null && compactPower != null) return;
  const power = exponent ?? compactPower;
  const integer = whole.replaceAll(",", "");
  const hasDigits = integer.length > 0 || (fraction?.length ?? 0) > 1;
  if (power != null && !hasDigits) return;
  return {
    sign: parenthesized ? "-" : sign,
    integer,
    fraction,
    power,
    complete: !open && hasDigits && power !== "" && power !== "-" && power !== "+"
  };
}
function selectNumberingSystem(text, profile) {
  let system;
  for (const char of text) {
    if (!DIGIT.test(char) || profile.digits.has(char)) continue;
    const alternate = NUMBERING_SYSTEMS.find((candidate) => getDigits(candidate).has(char));
    if (!alternate || system && alternate !== system) return;
    system = alternate;
  }
  return system;
}
function createNumberParser(locale, options = {}) {
  let primary;
  let roundPercent;
  const alternates = /* @__PURE__ */ new Map();
  function readNumber(text) {
    primary ?? (primary = createProfile(new Intl.NumberFormat(locale, options).resolvedOptions()));
    const token = tokenize(text, primary);
    if (token) return {
      token,
      profile: primary
    };
    const system = selectNumberingSystem(text, primary);
    if (!system) return;
    let profile = alternates.get(system);
    if (!profile) {
      profile = createProfile(new Intl.NumberFormat(primary.options.locale, {
        ...options,
        numberingSystem: system
      }).resolvedOptions());
      alternates.set(system, profile);
    }
    const { exponent, asciiExponent, exponentMinus } = primary;
    let alternateText = exponent ? text.replaceAll(exponent, "e") : text;
    if (asciiExponent && asciiExponent !== exponent) alternateText = alternateText.replaceAll(asciiExponent, "e");
    if (exponentMinus && exponentMinus !== "-") alternateText = alternateText.replaceAll(exponentMinus, "-");
    const alternateToken = tokenize(alternateText, profile);
    if (alternateToken) return {
      token: alternateToken,
      profile
    };
  }
  let lastText;
  let lastResult;
  function read(text) {
    if (text !== lastText) {
      lastResult = readNumber(text);
      lastText = text;
    }
    return lastResult;
  }
  return {
    parse(value) {
      const result = read(value);
      if (!result?.token.complete) return NaN;
      const { token, profile } = result;
      const { style, notation, maximumFractionDigits, maximumSignificantDigits, roundingIncrement } = profile.options;
      const power = Number(token.power ?? 0);
      let mantissa = `${token.sign}${token.integer || "0"}${token.fraction ?? ""}`;
      if (style === "percent" && notation === "standard" && token.power == null && ((token.fraction?.length ?? 1) - 1 > (maximumFractionDigits ?? 0) || maximumSignificantDigits != null || (roundingIncrement ?? 1) > 1)) {
        roundPercent ?? (roundPercent = new Intl.NumberFormat("en-US", {
          ...profile.options,
          style: "decimal",
          numberingSystem: "latn",
          useGrouping: false,
          signDisplay: "auto"
        }));
        mantissa = roundPercent.format(mantissa);
      }
      const n = style === "percent" ? Number(`${mantissa}e${power - 2}`) : token.power == null ? Number(mantissa) : Number(`${mantissa}e${power}`);
      return Number.isFinite(n) ? n : NaN;
    },
    isValidPartialNumber(value, min = -Infinity, max = Infinity) {
      const result = read(value);
      if (!result) return false;
      const { token, profile } = result;
      if (token.sign === "-" && min >= 0) return false;
      if (token.sign === "+" && (!profile.allowPlus || max <= 0)) return false;
      if (token.fraction && profile.options.maximumFractionDigits === 0 && profile.options.roundingPriority !== "morePrecision") return false;
      return token.power == null || profile.scientific || profile.options.notation === "compact";
    }
  };
}

export {
  formatBytes,
  createNumberParser
};
