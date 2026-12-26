import {
  anyDatasetKeyChanged,
  datasetKeyChanged,
  type DatasetSnapshot,
} from "./controlled-attr-snapshot";
import { formatDisplayValue } from "./number-input-format";
import {
  getBoolean,
  getCheckedState,
  getNumber,
  getString,
  getStringList,
  type CheckedState,
} from "./util";

/**
 * Prop bindings driven by the component spec.
 *
 * Each Zag prop is either controlled (the server owns the value, passed as
 * `value`) or uncontrolled (the machine owns it after mount, passed as
 * `defaultValue`). Before this existed, every prop had its own pair of
 * `mount*` / `readUpdatedServer*` helpers and the pairs drifted: some checked
 * `data-controlled`, some also checked `data-form-field`, and two of them had
 * no callers at all.
 *
 * The spec records which props a component binds, so one implementation
 * covers all of them.
 */

export type PropKind = "string" | "stringList" | "number" | "numberList" | "boolean" | "checked";

export type PropBinding = {
  /** The Zag prop name, e.g. `value`. */
  prop: string;
  /** The data attribute holding the value, e.g. `value`. */
  attr: string;
  kind: PropKind;
  /** The data attribute holding the uncontrolled default, e.g. `defaultValue`. */
  defaultAttr?: string;
  /**
   * Also treat `data-form-field` as controlled. Form components sync from the
   * server on every patch, so the server owns the value even when the
   * component is not explicitly `controlled`.
   */
  formFieldSync?: boolean;
};

export type SpecBindings = {
  bindings: PropBinding[];
};

type Bound<T> = { value: T } | { defaultValue: T };

const z = (s: string | undefined) => (s === undefined ? null : s);

function isControlled(el: HTMLElement, binding: PropBinding): boolean {
  if (getBoolean(el, "controlled")) return true;
  return binding.formFieldSync === true && getBoolean(el, "formField");
}

export type PropValue = string | number | boolean | string[] | number[] | null | undefined;

function readKind(el: HTMLElement, attr: string, kind: PropKind): PropValue {
  switch (kind) {
    case "string":
      return z(getString(el, attr));
    case "stringList":
      return getStringList(el, attr) ?? [];
    case "number": {
      const raw = getString(el, attr);
      if (raw === undefined || raw.trim() === "") return null;
      const n = Number(raw.replace(/,/g, ""));
      return Number.isFinite(n) ? n : null;
    }
    case "numberList": {
      const raw = el.dataset[attr];
      if (raw === undefined || raw.trim() === "") return [];
      try {
        const parsed = JSON.parse(raw) as unknown;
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
      return getCheckedState(el, attr as "checked" | "defaultChecked");
  }
}

/**
 * Props to pass to the machine on mount.
 *
 * A controlled prop is passed as `value`; an uncontrolled one as
 * `defaultValue`. That is the whole contract, and it is the same for every
 * component.
 */
export function bindProps(
  el: HTMLElement,
  spec: SpecBindings,
  options: { format?: Record<string, (raw: string) => string> } = {}
): Record<string, unknown> {
  const out: Record<string, unknown> = {};

  for (const binding of spec.bindings) {
    const controlled = isControlled(el, binding);
    const attr = controlled ? binding.attr : (binding.defaultAttr ?? binding.attr);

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

/**
 * Props to pass on a server patch.
 *
 * Only props whose data attribute changed are returned, so a patch that
 * re-renders for an unrelated reason does not reset what the user is doing.
 */
export function readUpdatedProps(
  el: HTMLElement,
  spec: SpecBindings,
  before?: DatasetSnapshot,
  options: { format?: Record<string, (raw: string) => string> } = {}
): Record<string, PropValue> {
  const out: Record<string, PropValue> = {};

  for (const binding of spec.bindings) {
    if (!isControlled(el, binding)) continue;

    const keys = [binding.attr, binding.defaultAttr].filter((k): k is string => Boolean(k));
    if (!anyDatasetKeyChanged(before, el, keys)) continue;

    let value = readKind(el, binding.attr, binding.kind);

    const format = options.format?.[binding.prop];
    if (format && typeof value === "string") value = format(value);

    out[binding.prop] = value;
  }

  return out;
}

/**
 * A single boolean prop binding, for components whose only state is `open`.
 */
export function bindOpen(el: HTMLElement): Bound<boolean> {
  return getBoolean(el, "controlled")
    ? { value: getBoolean(el, "open") }
    : { defaultValue: getBoolean(el, "defaultOpen") };
}

export function readUpdatedOpen(
  el: HTMLElement,
  before?: DatasetSnapshot
): { open: boolean } | Record<string, never> {
  if (!getBoolean(el, "controlled")) return {};
  if (!datasetKeyChanged(before, el, "open")) return {};
  return { open: getBoolean(el, "open") };
}

/**
 * The open state the server rendered, controlled or not. Components that need
 * the value without binding a prop (dialog focus handling) read it here.
 */
export function readOpenOrDefault(el: HTMLElement): boolean {
  return getBoolean(el, "controlled") ? getBoolean(el, "open") : getBoolean(el, "defaultOpen");
}

/**
 * Number inputs display a formatted value, so their binding formats on read.
 */
export function numberFormat(step: number): (raw: string) => string {
  return (raw: string) => formatDisplayValue(raw, step);
}

export { getNumber, getStringList };
export type { CheckedState, DatasetSnapshot };
