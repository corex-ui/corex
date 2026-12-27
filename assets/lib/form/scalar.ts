import { syncInputFormAssociation } from "../util";

export type NotifyPhoenixFormChangeOptions = {
  onTouched?: () => void;
  change?: boolean;
  markUsed?: boolean;
  force?: boolean;
  /** When false, write value only — do not dispatch input/change (no phx-change). */
  dispatch?: boolean;
};

export function dispatchFormInputEvents(
  input: HTMLInputElement,
  options: { change?: boolean } = {}
): void {
  input.dispatchEvent(new Event("input", { bubbles: true }));
  if (options.change !== false) {
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

export function syncCheckedHiddenInput(
  input: HTMLInputElement,
  checked: boolean,
  options: { change?: boolean; markUsed?: boolean } = {}
): void {
  input.checked = checked;
  dispatchFormInputEvents(input, options);
}

export function notifyPhoenixFormChange(
  input: HTMLInputElement,
  value: string,
  options: NotifyPhoenixFormChangeOptions = {}
): void {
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

export function markUsed(_input: HTMLInputElement): void {}

export function setScalarValue(
  input: HTMLInputElement,
  value: string,
  options: NotifyPhoenixFormChangeOptions = {}
): void {
  notifyPhoenixFormChange(input, value, options);
}

export function syncFormInput(
  input: HTMLInputElement,
  getValue: () => string,
  onTouched?: () => void
): void {
  notifyPhoenixFormChange(input, getValue(), { onTouched });
}

export function hiddenInputPropsWithoutChecked(
  props: Record<string, unknown>
): Record<string, unknown> {
  const rest = { ...props };
  delete rest.defaultChecked;
  delete rest.checked;
  return rest;
}

export function syncCheckableHiddenInput(
  inputEl: HTMLInputElement,
  hostEl: HTMLElement,
  checked: boolean,
  spreadProps: (el: HTMLElement, props: Record<string, unknown>) => void,
  hiddenInputProps: Record<string, unknown>
): void {
  spreadProps(inputEl, hiddenInputPropsWithoutChecked(hiddenInputProps));
  inputEl.checked = checked;
  syncInputFormAssociation(inputEl, hostEl);
}

export function hiddenInputPropsWithoutValue(
  props: Record<string, unknown>
): Record<string, unknown> {
  const rest = { ...props };
  delete rest.defaultValue;
  delete rest.value;
  return rest;
}

export function syncHiddenInputValue(
  inputEl: HTMLInputElement,
  hostEl: HTMLElement,
  value: string,
  spreadProps: (el: HTMLElement, props: Record<string, unknown>) => void,
  hiddenProps: Record<string, unknown>
): void {
  if (Object.keys(hiddenProps).length > 0) {
    spreadProps(inputEl, hiddenInputPropsWithoutValue(hiddenProps));
  }
  inputEl.value = value;
  syncInputFormAssociation(inputEl, hostEl);
}
