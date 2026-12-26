export const PHX_HAS_FOCUSED = "phx-has-focused";

/**
 * LiveView `used_input?/1` is param-based. A real `input`/`change` on the named
 * control is enough. Do not write LiveView private focus state.
 */
export function reapplyLiveViewValueInputUsage(_input: HTMLInputElement) {
  return;
}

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
  if (options.markUsed !== false) {
    reapplyLiveViewValueInputUsage(input);
  }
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
  if (options.markUsed !== false) {
    reapplyLiveViewValueInputUsage(input);
  }
  if (options.dispatch === false) {
    return;
  }
  dispatchFormInputEvents(input, { change: options.change });
}

export function syncLiveViewFormInput(
  input: HTMLInputElement,
  getValue: () => string,
  onTouched?: () => void
): void {
  notifyPhoenixFormChange(input, getValue(), { onTouched });
}

export function queueLiveViewFormInputSync(
  input: HTMLInputElement,
  getValue: () => string,
  onTouched?: () => void
): void {
  syncLiveViewFormInput(input, getValue, onTouched);
}
