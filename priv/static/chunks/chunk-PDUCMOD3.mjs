import {
  formatDisplayValue
} from "./chunk-SI5TSDRV.mjs";
import {
  anyDatasetKeyChanged,
  datasetKeyChanged,
  getBoolean,
  getCheckedState,
  getNumber,
  getString,
  getStringList
} from "./chunk-5XOOQWGS.mjs";

// lib/read-props.ts
var z = (s) => s === void 0 ? null : s;
function readStringControlledZagProps(el, valueKey, defaultKey) {
  return mountStringBinding(el, valueKey, defaultKey);
}
function readStringControlledZagUpdate(el, valueKey, _defaultKey, before) {
  if (!isZagValueControlled(el)) {
    return {};
  }
  if (!datasetKeyChanged(before, el, valueKey)) {
    return {};
  }
  return { value: z(getString(el, valueKey)) };
}
function parseDatasetValueList(raw) {
  if (raw === void 0) return [];
  const trimmed = raw.trim();
  if (trimmed === "") return [];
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
}
function getJsonStringList(el, datasetKey) {
  const raw = el.dataset[datasetKey];
  if (raw === void 0) return void 0;
  if (!raw || raw.trim() === "") return [];
  const trimmed = raw.trim();
  if (!trimmed.startsWith("[")) return void 0;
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
function isZagValueControlled(el) {
  return getBoolean(el, "controlled");
}
function readDatasetStringList(el, datasetKey) {
  return parseDatasetValueList(el.dataset[datasetKey]);
}
function readUpdatedServerStringList(el, before) {
  if (!isZagValueControlled(el)) {
    return {};
  }
  if (!datasetKeyChanged(before, el, "value")) {
    return {};
  }
  return { value: readDatasetStringList(el, "value") };
}
function mountStringListBinding(el) {
  if (getBoolean(el, "controlled")) {
    return { value: readDatasetStringList(el, "value") };
  }
  return { defaultValue: readDatasetStringList(el, "defaultValue") };
}
function readUpdatedServerString(el, before) {
  if (!isZagValueControlled(el)) {
    return {};
  }
  if (!datasetKeyChanged(before, el, "value")) {
    return {};
  }
  return { value: z(getString(el, "value")) };
}
function mountStringBinding(el, valueKey, defaultKey) {
  if (getBoolean(el, "controlled")) {
    return { value: z(getString(el, valueKey)) };
  }
  return { defaultValue: z(getString(el, defaultKey)) };
}
function isZagCheckedControlled(el) {
  return getBoolean(el, "controlled");
}
function readUpdatedServerChecked(el, before) {
  if (!isZagCheckedControlled(el)) {
    return {};
  }
  if (!datasetKeyChanged(before, el, "checked")) {
    return {};
  }
  return { checked: getCheckedState(el, "checked") };
}
function mountCheckedBinding(el) {
  if (getBoolean(el, "controlled")) {
    return { checked: getCheckedState(el, "checked") };
  }
  return { defaultChecked: getCheckedState(el, "defaultChecked") };
}
function readDatasetTagsList(el, datasetKey) {
  const raw = datasetKey === "tags" ? el.dataset.tags : el.dataset.defaultTags;
  if (!raw || raw.trim() === "") return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) && v.every((x) => typeof x === "string") ? v : [];
  } catch {
    return [];
  }
}
function mountTagsBinding(el) {
  if (isZagValueControlled(el)) {
    return { value: readDatasetTagsList(el, "tags") };
  }
  return { defaultValue: readDatasetTagsList(el, "defaultTags") };
}
function numberInputStep(el) {
  return getNumber(el, "step") ?? 1;
}
function readUpdatedServerNumber(el, before) {
  const step = numberInputStep(el);
  const base = { step };
  const sync = getBoolean(el, "controlled") || getBoolean(el, "formField");
  if (!sync) {
    return base;
  }
  if (!anyDatasetKeyChanged(before, el, ["value", "defaultValue"])) {
    return base;
  }
  const raw = getString(el, "value") ?? (getBoolean(el, "formField") ? getString(el, "defaultValue") : void 0);
  if (raw === void 0) {
    return base;
  }
  if (raw === "") {
    return { ...base, value: "" };
  }
  return {
    ...base,
    value: formatDisplayValue(raw, step)
  };
}
function mountNumberBinding(el) {
  const step = numberInputStep(el);
  if (getBoolean(el, "controlled")) {
    const raw = getString(el, "value");
    const value = raw !== void 0 && raw !== "" ? formatDisplayValue(raw, step) : void 0;
    return { value, step };
  }
  const rawDefault = getString(el, "defaultValue");
  const defaultValue = rawDefault !== void 0 && rawDefault !== "" ? formatDisplayValue(rawDefault, step) : void 0;
  return { defaultValue, step };
}
function readStringListControlledZagUpdate(el, _valueKey, _defaultValueKey, before) {
  return readUpdatedServerStringList(el, before);
}
function readStringListControlledZagProps(el, _valueKey, _defaultValueKey) {
  return mountStringListBinding(el);
}
function readControlledOrDefaultStringList(el, valueKey, defaultValueKey) {
  return (getBoolean(el, "controlled") ? getStringList(el, valueKey) : getStringList(el, defaultValueKey)) ?? [];
}

export {
  readStringControlledZagProps,
  readStringControlledZagUpdate,
  parseDatasetValueList,
  getJsonStringList,
  readFormFieldServerPaths,
  isZagValueControlled,
  readDatasetStringList,
  readUpdatedServerStringList,
  mountStringListBinding,
  readUpdatedServerString,
  mountStringBinding,
  readUpdatedServerChecked,
  mountCheckedBinding,
  mountTagsBinding,
  readUpdatedServerNumber,
  mountNumberBinding,
  readStringListControlledZagUpdate,
  readStringListControlledZagProps,
  readControlledOrDefaultStringList
};
