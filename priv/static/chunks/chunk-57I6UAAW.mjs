import {
  notifyPhoenixFormChange
} from "./chunk-C4HPXJE2.mjs";
import {
  associateInputWithFormIfOutside,
  getBoolean,
  getString
} from "./chunk-RBNUBLEI.mjs";

// lib/form/array.ts
function isFormFieldUsed(el, userTouched = false) {
  return userTouched || getBoolean(el, "fieldUsed") === true;
}
function padValues(values, fixedLength) {
  const out = values.map((v) => String(v));
  while (out.length < fixedLength) out.push("");
  return out.slice(0, fixedLength);
}
function arrayInputId(scope, hostId, index) {
  return index === "empty" ? `${scope}:${hostId}:array-input-empty` : `${scope}:${hostId}:array-input-${index}`;
}
function createArrayInput(scope, submitName, hostEl, value, empty, index) {
  const input = document.createElement("input");
  input.type = "hidden";
  input.id = arrayInputId(scope, hostEl.id, index);
  input.setAttribute(`data-${scope}-array-input`, "");
  if (empty) input.setAttribute("data-empty", "true");
  if (submitName) {
    input.name = submitName;
    associateInputWithFormIfOutside(input, hostEl);
  }
  input.value = value;
  return input;
}
function syncArrayInputsInPlace(container, scope, submitName, hostEl, values, _fieldTouched) {
  const existing = Array.from(
    container.querySelectorAll(`[data-${scope}-array-input]`)
  );
  if (values.length === 0) {
    existing.forEach((node) => node.remove());
    const empty = createArrayInput(scope, submitName, hostEl, "", true, "empty");
    container.appendChild(empty);
    return empty;
  }
  const emptyNodes = existing.filter((n) => n.hasAttribute("data-empty"));
  emptyNodes.forEach((n) => n.remove());
  let valueNodes = existing.filter((n) => !n.hasAttribute("data-empty"));
  while (valueNodes.length < values.length) {
    const input = createArrayInput(scope, submitName, hostEl, "", false, valueNodes.length);
    container.appendChild(input);
    valueNodes = Array.from(
      container.querySelectorAll(`[data-${scope}-array-input]:not([data-empty])`)
    );
  }
  while (valueNodes.length > values.length) {
    const last = valueNodes[valueNodes.length - 1];
    last?.remove();
    valueNodes = valueNodes.slice(0, -1);
  }
  valueNodes.forEach((input, index) => {
    input.id = arrayInputId(scope, hostEl.id, index);
    input.value = values[index] ?? "";
    input.name = submitName;
    associateInputWithFormIfOutside(input, hostEl);
  });
  return valueNodes[valueNodes.length - 1] ?? null;
}
function syncArrayHiddenInputsForPhoenix(el, values, options = {}) {
  const scope = options.scope ?? "tags-input";
  const submitName = options.submitName ?? getString(el, "submitName");
  if (!submitName) return;
  const fixedLength = options.fixedLength;
  const padded = fixedLength !== void 0 ? padValues(values, fixedLength) : values.map((v) => String(v));
  const fieldTouched = isFormFieldUsed(el, options.fieldTouched === true);
  const allEmpty = padded.length > 0 && padded.every((v) => String(v).trim() === "");
  const normalized = fixedLength !== void 0 && fieldTouched && allEmpty ? [] : padded;
  const container = el.querySelector(`[data-${scope}-array-inputs]`);
  if (!container) return;
  const notifyInput = syncArrayInputsInPlace(
    container,
    scope,
    submitName,
    el,
    normalized,
    fieldTouched
  );
  const notifyLiveView = options.notifyLiveView ?? false;
  if (!notifyLiveView || !notifyInput) return;
  options.onTouched?.();
  notifyPhoenixFormChange(notifyInput, notifyInput.value, {
    onTouched: void 0,
    force: true
  });
}
function setArrayValues(el, values, options = {}) {
  syncArrayHiddenInputsForPhoenix(el, values, options);
}
function bindArrayFieldSubmitIntent(hostEl, onPrepareSubmit) {
  const form = hostEl.closest("form");
  if (!form) return () => {
  };
  const handler = () => {
    onPrepareSubmit();
  };
  form.addEventListener("submit", handler, { capture: true });
  return () => form.removeEventListener("submit", handler, { capture: true });
}
function hasArraySubmitName(el) {
  return getString(el, "submitName") !== void 0;
}
function stripZagSubmitNames(el, scope, parts = ["hidden-input"]) {
  if (!hasArraySubmitName(el)) return;
  for (const part of parts) {
    el.querySelectorAll(`[data-${scope}-${part}]`).forEach((node) => {
      node.removeAttribute("name");
      node.removeAttribute("form");
    });
  }
}
function syncTagsArrayInputsForPhoenix(el, values, onTouched, opts = {}) {
  setArrayValues(el, values, {
    onTouched,
    scope: "tags-input",
    notifyLiveView: opts.notifyLiveView,
    fieldTouched: opts.fieldTouched === true
  });
}
function syncTagsInputFormForPhoenix(el, values, onTouched, opts = {}) {
  syncTagsArrayInputsForPhoenix(el, values, onTouched, opts);
}

export {
  isFormFieldUsed,
  setArrayValues,
  bindArrayFieldSubmitIntent,
  stripZagSubmitNames,
  syncTagsInputFormForPhoenix
};
