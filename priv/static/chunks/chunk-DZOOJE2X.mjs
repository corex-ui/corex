import {
  formatDisplayValue
} from "./chunk-SI5TSDRV.mjs";
import {
  anyDatasetKeyChanged,
  datasetKeyChanged,
  getBoolean,
  getCheckedState,
  getString,
  getStringList
} from "./chunk-5XOOQWGS.mjs";

// lib/prop-bindings.ts
var z = (s) => s === void 0 ? null : s;
function isControlled(el, binding) {
  if (getBoolean(el, "controlled")) return true;
  return binding.formFieldSync === true && getBoolean(el, "formField");
}
function readKind(el, attr, kind) {
  switch (kind) {
    case "string":
      return z(getString(el, attr));
    case "stringList":
      return getStringList(el, attr) ?? [];
    case "number": {
      const raw = getString(el, attr);
      if (raw === void 0 || raw.trim() === "") return null;
      const n = Number(raw.replace(/,/g, ""));
      return Number.isFinite(n) ? n : null;
    }
    case "numberList": {
      const raw = el.dataset[attr];
      if (raw === void 0 || raw.trim() === "") return [];
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.map(Number).filter((n) => Number.isFinite(n));
      } catch {
        const n = Number(raw);
        return Number.isFinite(n) ? [n] : [];
      }
    }
    case "boolean":
      return getBoolean(el, attr);
    case "checked":
      return getCheckedState(el, attr);
  }
}
function bindProps(el, spec, options = {}) {
  const out = {};
  for (const binding of spec.bindings) {
    const controlled = isControlled(el, binding);
    const attr = controlled ? binding.attr : binding.defaultAttr ?? binding.attr;
    let value = readKind(el, attr, binding.kind);
    const format = options.format?.[binding.prop];
    if (format && typeof value === "string") value = format(value);
    if (controlled) {
      out[binding.prop] = value;
    } else {
      const name = binding.prop;
      out[`default${name.charAt(0).toUpperCase()}${name.slice(1)}`] = value;
    }
  }
  return out;
}
function readUpdatedProps(el, spec, before, options = {}) {
  const out = {};
  for (const binding of spec.bindings) {
    if (!isControlled(el, binding)) continue;
    const keys = [binding.attr, binding.defaultAttr].filter((k) => Boolean(k));
    if (!anyDatasetKeyChanged(before, el, keys)) continue;
    let value = readKind(el, binding.attr, binding.kind);
    const format = options.format?.[binding.prop];
    if (format && typeof value === "string") value = format(value);
    out[binding.prop] = value;
  }
  return out;
}
function bindOpen(el) {
  return getBoolean(el, "controlled") ? { value: getBoolean(el, "open") } : { defaultValue: getBoolean(el, "defaultOpen") };
}
function readUpdatedOpen(el, before) {
  if (!getBoolean(el, "controlled")) return {};
  if (!datasetKeyChanged(before, el, "open")) return {};
  return { open: getBoolean(el, "open") };
}
function readOpenOrDefault(el) {
  return getBoolean(el, "controlled") ? getBoolean(el, "open") : getBoolean(el, "defaultOpen");
}
function numberFormat(step) {
  return (raw) => formatDisplayValue(raw, step);
}

export {
  bindProps,
  readUpdatedProps,
  bindOpen,
  readUpdatedOpen,
  readOpenOrDefault,
  numberFormat
};
