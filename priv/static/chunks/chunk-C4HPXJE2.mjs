import {
  syncInputFormAssociation
} from "./chunk-RBNUBLEI.mjs";

// lib/form/scalar.ts
function dispatchFormInputEvents(input, options = {}) {
  input.dispatchEvent(new Event("input", { bubbles: true }));
  if (options.change !== false) {
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
}
function syncCheckedHiddenInput(input, checked, options = {}) {
  input.checked = checked;
  dispatchFormInputEvents(input, options);
}
function notifyPhoenixFormChange(input, value, options = {}) {
  const next = String(value);
  const unchanged = String(input.value) === next;
  if (!unchanged) {
    input.value = next;
  }
  if (input.getAttribute("value") !== next) {
    input.setAttribute("value", next);
  }
  if (unchanged && options.force !== true) {
    return;
  }
  options.onTouched?.();
  if (options.dispatch === false) {
    return;
  }
  dispatchFormInputEvents(input, { change: options.change });
}
function markUsed(_input) {
}
function setScalarValue(input, value, options = {}) {
  notifyPhoenixFormChange(input, value, options);
}
function syncFormInput(input, getValue, onTouched) {
  notifyPhoenixFormChange(input, getValue(), { onTouched });
}
function hiddenInputPropsWithoutChecked(props) {
  const rest = { ...props };
  delete rest.defaultChecked;
  delete rest.checked;
  return rest;
}
function syncCheckableHiddenInput(inputEl, hostEl, checked, spreadProps, hiddenInputProps) {
  spreadProps(inputEl, hiddenInputPropsWithoutChecked(hiddenInputProps));
  inputEl.checked = checked;
  syncInputFormAssociation(inputEl, hostEl);
}
function hiddenInputPropsWithoutValue(props) {
  const rest = { ...props };
  delete rest.defaultValue;
  delete rest.value;
  return rest;
}
function syncHiddenInputValue(inputEl, hostEl, value, spreadProps, hiddenProps) {
  if (Object.keys(hiddenProps).length > 0) {
    spreadProps(inputEl, hiddenInputPropsWithoutValue(hiddenProps));
  }
  inputEl.value = value;
  syncInputFormAssociation(inputEl, hostEl);
}

export {
  dispatchFormInputEvents,
  syncCheckedHiddenInput,
  notifyPhoenixFormChange,
  markUsed,
  setScalarValue,
  syncFormInput,
  hiddenInputPropsWithoutChecked,
  syncCheckableHiddenInput,
  syncHiddenInputValue
};
