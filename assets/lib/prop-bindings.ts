import { anyDatasetKeyChanged, type DatasetSnapshot } from "./controlled-attr-snapshot";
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
 * `defaultValue`).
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
};

export type SpecBindings = {
  bindings: PropBinding[];
};

export function requireBindings(spec: SpecBindings | undefined, scope: string): SpecBindings {
  if (!spec) throw new Error(`No SPEC_BINDINGS for ${scope}`);
  return spec;
}

export function specBind(
  scope: string,
  el: HTMLElement,
  spec: SpecBindings | undefined,
  options: { format?: Record<string, (raw: string) => string> } = {}
): Record<string, unknown> {
  return bindProps(el, requireBindings(spec, scope), options);
}

const z = (s: string | undefined) => (s === undefined ? null : s);

export function isControlled(el: HTMLElement, binding: PropBinding): boolean {
  return el.dataset[binding.attr] !== undefined;
}

export function isAttrPresent(el: HTMLElement, attr: string): boolean {
  return el.dataset[attr] !== undefined;
}

export type PropValue = string | number | boolean | string[] | number[] | null | undefined;

export function readKind(el: HTMLElement, attr: string, kind: PropKind): PropValue {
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
    if (!binding.defaultAttr) {
      if (el.dataset[binding.attr] === undefined && binding.kind !== "boolean") continue;
      let value = readKind(el, binding.attr, binding.kind);
      const format = options.format?.[binding.prop];
      if (format && typeof value === "string") value = format(value);
      if (value !== null && value !== undefined) out[binding.prop] = value;
      continue;
    }

    const controlled = isControlled(el, binding);
    const attr = controlled ? binding.attr : binding.defaultAttr;

    let value = readKind(el, attr, binding.kind);

    const format = options.format?.[binding.prop];
    if (format && typeof value === "string") value = format(value);

    if (value === null || value === undefined) continue;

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
    if (binding.defaultAttr && !isControlled(el, binding)) continue;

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
 * Number inputs display a formatted value, so their binding formats on read.
 */
export function numberFormat(step: number): (raw: string) => string {
  return (raw: string) => formatDisplayValue(raw, step);
}

export function parseDatasetValueList(raw: string | undefined): string[] {
  if (raw === undefined) return [];
  const trimmed = raw.trim();
  if (trimmed === "") return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) {
        return parsed as string[];
      }
      return [];
    } catch {
      return [];
    }
  }
  return trimmed
    .split(",")
    .map((v) => v.trim())
    .filter((v) => v.length > 0);
}

export { getNumber, getStringList };
export type { CheckedState, DatasetSnapshot };
