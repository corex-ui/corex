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

export function getJsonStringList(el: HTMLElement, datasetKey: string): string[] | undefined {
  const raw = el.dataset[datasetKey];
  if (raw === undefined) return undefined;
  if (!raw || raw.trim() === "") return [];
  const trimmed = raw.trim();
  if (!trimmed.startsWith("[")) return undefined;
  return parseDatasetValueList(raw);
}

export function readControlledOrDefaultStringList(
  el: HTMLElement,
  valueKey: string,
  defaultValueKey: string
): string[] {
  return (
    (getBoolean(el, "controlled")
      ? getStringList(el, valueKey)
      : getStringList(el, defaultValueKey)) ?? []
  );
}

export function readFormFieldServerPaths(
  el: HTMLElement,
  datasetKey = "defaultPaths"
): string[] | undefined {
  if (!getBoolean(el, "formField")) {
    return undefined;
  }

  const json = getJsonStringList(el, datasetKey);
  if (json !== undefined) return json;

  const raw = el.dataset[datasetKey];
  if (!raw) return [];
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function isZagValueControlled(el: HTMLElement): boolean {
  return getBoolean(el, "controlled");
}

export function readDatasetStringList(el: HTMLElement, datasetKey: string): string[] {
  return parseDatasetValueList(el.dataset[datasetKey]);
}

export function readUpdatedServerStringList(
  el: HTMLElement,
  before?: DatasetSnapshot
): { value: string[] } | Record<string, never> {
  if (!isZagValueControlled(el)) {
    return {};
  }

  if (!datasetKeyChanged(before, el, "value")) {
    return {};
  }

  return { value: readDatasetStringList(el, "value") };
}

export function mountStringListBinding(
  el: HTMLElement
): { value: string[] } | { defaultValue: string[] } {
  if (getBoolean(el, "controlled")) {
    return { value: readDatasetStringList(el, "value") };
  }

  return { defaultValue: readDatasetStringList(el, "defaultValue") };
}

export function readUpdatedServerString(
  el: HTMLElement,
  before?: DatasetSnapshot
): { value: string | null } | Record<string, never> {
  if (!isZagValueControlled(el)) {
    return {};
  }

  if (!datasetKeyChanged(before, el, "value")) {
    return {};
  }

  return { value: z(getString(el, "value")) };
}

export function mountStringBinding(
  el: HTMLElement,
  valueKey: string,
  defaultKey: string
): { value: string | null } | { defaultValue: string | null } {
  if (getBoolean(el, "controlled")) {
    return { value: z(getString(el, valueKey)) };
  }

  return { defaultValue: z(getString(el, defaultKey)) };
}

export function readUpdatedServerChecked(
  el: HTMLElement,
  before?: DatasetSnapshot
): { checked: CheckedState } | Record<string, never> {
  if (!getBoolean(el, "controlled")) {
    return {};
  }

  if (!datasetKeyChanged(before, el, "checked")) {
    return {};
  }

  return { checked: getCheckedState(el, "checked") };
}

export function mountCheckedBinding(
  el: HTMLElement
): { checked: CheckedState } | { defaultChecked: CheckedState } {
  if (getBoolean(el, "controlled")) {
    return { checked: getCheckedState(el, "checked") };
  }

  return { defaultChecked: getCheckedState(el, "defaultChecked") };
}

function readDatasetTagsList(el: HTMLElement, datasetKey: "tags" | "defaultTags"): string[] {
  const raw = datasetKey === "tags" ? el.dataset.tags : el.dataset.defaultTags;
  if (!raw || raw.trim() === "") return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) && v.every((x) => typeof x === "string") ? (v as string[]) : [];
  } catch {
    return [];
  }
}

export function mountTagsBinding(
  el: HTMLElement
): { value: string[] } | { defaultValue: string[] } {
  if (isZagValueControlled(el)) {
    return { value: readDatasetTagsList(el, "tags") };
  }

  return { defaultValue: readDatasetTagsList(el, "defaultTags") };
}

function numberInputStep(el: HTMLElement): number {
  return getNumber(el, "step") ?? 1;
}

export type NumberServerValuePatch = {
  value?: string;
  step?: number;
};

export function readUpdatedServerNumber(
  el: HTMLElement,
  before?: DatasetSnapshot
): NumberServerValuePatch {
  const step = numberInputStep(el);
  const base: NumberServerValuePatch = { step };

  const sync = getBoolean(el, "controlled") || getBoolean(el, "formField");
  if (!sync) {
    return base;
  }

  if (!anyDatasetKeyChanged(before, el, ["value", "defaultValue"])) {
    return base;
  }

  const raw =
    getString(el, "value") ??
    (getBoolean(el, "formField") ? getString(el, "defaultValue") : undefined);
  if (raw === undefined) {
    return base;
  }

  if (raw === "") {
    return { ...base, value: "" };
  }

  return {
    ...base,
    value: formatDisplayValue(raw, step),
  };
}

export function mountNumberBinding(
  el: HTMLElement
):
  | { value: string | undefined; step: number | undefined; defaultValue?: never }
  | { value?: never; defaultValue: string | undefined; step: number | undefined } {
  const step = numberInputStep(el);

  if (getBoolean(el, "controlled")) {
    const raw = getString(el, "value");
    const value = raw !== undefined && raw !== "" ? formatDisplayValue(raw, step) : undefined;
    return { value, step };
  }

  const rawDefault = getString(el, "defaultValue");
  const defaultValue =
    rawDefault !== undefined && rawDefault !== ""
      ? formatDisplayValue(rawDefault, step)
      : undefined;

  return { defaultValue, step };
}

export function readStringControlledZagProps(
  el: HTMLElement,
  valueKey: string,
  defaultKey: string
): { value: string | null } | { defaultValue: string | null } {
  return mountStringBinding(el, valueKey, defaultKey);
}

export function readStringListControlledZagProps(
  el: HTMLElement,
  _valueKey: string,
  _defaultValueKey: string
): { value: string[] | undefined } | { defaultValue: string[] | undefined } {
  return mountStringListBinding(el);
}

export function readBooleanControlledZagProps(
  el: HTMLElement,
  openKey: string,
  defaultOpenKey: string
): { open: boolean } | { defaultOpen: boolean } {
  return getBoolean(el, "controlled")
    ? { open: getBoolean(el, openKey) }
    : { defaultOpen: getBoolean(el, defaultOpenKey) };
}

export function readControlledOrDefaultBoolean(
  el: HTMLElement,
  openKey: string,
  defaultOpenKey: string
): boolean {
  return getBoolean(el, "controlled") ? getBoolean(el, openKey) : getBoolean(el, defaultOpenKey);
}

export function readBooleanControlledZagUpdate(
  el: HTMLElement,
  openKey: string,
  _defaultOpenKey: string,
  before?: DatasetSnapshot
): { open: boolean } | Record<string, never> {
  if (!getBoolean(el, "controlled")) {
    return {};
  }

  if (!datasetKeyChanged(before, el, openKey)) {
    return {};
  }

  return { open: getBoolean(el, openKey) };
}

export function readStringControlledZagUpdate(
  el: HTMLElement,
  _valueKey: string,
  _defaultKey: string,
  before?: DatasetSnapshot
): Record<string, string | null> {
  if (!isZagValueControlled(el)) {
    return {};
  }

  if (!datasetKeyChanged(before, el, "value")) {
    return {};
  }

  return { value: z(getString(el, "value")) };
}

export function readNumberControlledZagUpdate(
  el: HTMLElement,
  before?: DatasetSnapshot
): NumberServerValuePatch {
  return readUpdatedServerNumber(el, before);
}

export function parseDatasetNumberList(raw: string | undefined): number[] {
  if (raw === undefined) return [];
  const trimmed = raw.trim();
  if (trimmed === "") return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) => Number(item)).filter((n) => Number.isFinite(n));
    } catch {
      return [];
    }
  }
  const n = Number(trimmed);
  return Number.isFinite(n) ? [n] : [];
}

function numberListOrDefault(values: number[]): number[] {
  return values.length > 0 ? values : [0];
}

export function mountNumberListBinding(
  el: HTMLElement
): { value: number[] } | { defaultValue: number[] } {
  if (getBoolean(el, "controlled")) {
    return { value: numberListOrDefault(parseDatasetNumberList(el.dataset.value)) };
  }

  return {
    defaultValue: numberListOrDefault(parseDatasetNumberList(el.dataset.defaultValue)),
  };
}

export function readUpdatedServerNumberList(
  el: HTMLElement,
  before?: DatasetSnapshot
): { value: number[] } | Record<string, never> {
  const sync = getBoolean(el, "controlled") || getBoolean(el, "formField");
  if (!sync) {
    return {};
  }

  if (!anyDatasetKeyChanged(before, el, ["value", "defaultValue"])) {
    return {};
  }

  const raw =
    getString(el, "value") ??
    (getBoolean(el, "formField") ? getString(el, "defaultValue") : undefined);
  if (raw === undefined) {
    return {};
  }

  return { value: numberListOrDefault(parseDatasetNumberList(raw)) };
}

export function readStringListControlledZagUpdate(
  el: HTMLElement,
  _valueKey: string,
  _defaultValueKey: string,
  before?: DatasetSnapshot
): { value: string[] | undefined } | Record<string, never> {
  return readUpdatedServerStringList(el, before);
}

export { getNumber, getStringList };
export type { CheckedState, DatasetSnapshot };
