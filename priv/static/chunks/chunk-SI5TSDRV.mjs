// lib/number-input-format.ts
var MAX_FRACTION_DIGITS = 10;
function fractionDigitsForStep(step) {
  if (!Number.isFinite(step) || step === Math.trunc(step)) {
    return null;
  }
  const frac = step.toString().split(".")[1]?.replace(/0+$/, "");
  if (!frac) return null;
  return Math.min(frac.length, MAX_FRACTION_DIGITS);
}
function formatOptionsFromStep(step) {
  const digits = fractionDigitsForStep(step);
  if (digits === null) {
    return { useGrouping: true };
  }
  return {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
    useGrouping: true
  };
}
function mergeFormatOptions(step) {
  return formatOptionsFromStep(step);
}
function formatSubmitOptions(step) {
  return { ...formatOptionsFromStep(step), useGrouping: false };
}
function formatSubmitValue(value, step) {
  if (value === void 0 || value === null) return "";
  const trimmed = String(value).trim();
  if (trimmed === "") return "";
  const n = typeof value === "number" ? value : Number(trimmed.replace(/,/g, ""));
  if (Number.isNaN(n)) return trimmed.replace(/,/g, "");
  return new Intl.NumberFormat("en-US", formatSubmitOptions(step)).format(n);
}
function resolveNumberInputSubmitValue(valueAsNumber, displayValue, step) {
  if (valueAsNumber !== void 0 && Number.isFinite(valueAsNumber) && !Number.isNaN(valueAsNumber)) {
    return formatSubmitValue(valueAsNumber, step);
  }
  const stripped = (displayValue ?? "").replace(/,/g, "").trim();
  if (stripped === "") return "";
  return formatSubmitValue(stripped, step);
}
function formatDisplayValue(value, step) {
  if (value === void 0 || value === null) return "";
  const trimmed = String(value).trim();
  if (trimmed === "") return "";
  const n = typeof value === "number" ? value : Number(trimmed.replace(/,/g, ""));
  if (Number.isNaN(n)) return trimmed;
  return new Intl.NumberFormat("en-US", mergeFormatOptions(step)).format(n);
}

export {
  mergeFormatOptions,
  resolveNumberInputSubmitValue,
  formatDisplayValue
};
