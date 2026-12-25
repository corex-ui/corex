import { describe, expect, it } from "vitest";
import { bindProps, readUpdatedProps, type SpecBindings } from "../../lib/prop-bindings";
import { snapshotDataset } from "../../lib/controlled-attr-snapshot";

function el(dataset: Record<string, string> = {}, attrs: Record<string, string> = {}): HTMLElement {
  const node = document.createElement("div");
  for (const [key, value] of Object.entries(dataset)) node.dataset[key] = value;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

const NUMBER_LIST: SpecBindings = {
  bindings: [
    {
      prop: "value",
      attr: "value",
      defaultAttr: "defaultValue",
      kind: "numberList",
      formFieldSync: true,
    },
  ],
};

const STRING: SpecBindings = {
  bindings: [{ prop: "value", attr: "value", defaultAttr: "defaultValue", kind: "string" }],
};

const CHECKED: SpecBindings = {
  bindings: [
    {
      prop: "checked",
      attr: "checked",
      defaultAttr: "defaultChecked",
      kind: "checked",
      formFieldSync: true,
    },
  ],
};

const PRESSED: SpecBindings = {
  bindings: [{ prop: "pressed", attr: "pressed", defaultAttr: "defaultPressed", kind: "boolean" }],
};

describe("bindProps", () => {
  it("passes an uncontrolled prop as defaultValue", () => {
    const node = el({ defaultValue: "[20,80]" });
    expect(bindProps(node, NUMBER_LIST)).toEqual({ defaultValue: [20, 80] });
  });

  it("passes a controlled prop as value", () => {
    const node = el({ value: "[20,80]", controlled: "true" });
    expect(bindProps(node, NUMBER_LIST)).toEqual({ value: [20, 80] });
  });

  it("treats a form field as controlled", () => {
    const node = el({ value: "[10]", formField: "true" });
    expect(bindProps(node, NUMBER_LIST)).toEqual({ value: [10] });
  });

  it("reads an empty number list as an empty array", () => {
    const node = el({ defaultValue: "" });
    expect(bindProps(node, NUMBER_LIST)).toEqual({ defaultValue: [] });
  });

  it("reads a plain string prop", () => {
    const node = el({ value: "fra", controlled: "true" });
    expect(bindProps(node, STRING)).toEqual({ value: "fra" });
  });

  it("reads checked and indeterminate", () => {
    expect(bindProps(el({ defaultChecked: "true" }), CHECKED)).toEqual({
      defaultChecked: true,
    });
    expect(bindProps(el({ defaultChecked: "indeterminate" }), CHECKED)).toEqual({
      defaultChecked: "indeterminate",
    });
  });

  it("reads a boolean prop", () => {
    expect(bindProps(el({ defaultPressed: "true" }), PRESSED)).toEqual({
      defaultPressed: true,
    });
    expect(bindProps(el({ pressed: "true", controlled: "true" }), PRESSED)).toEqual({
      pressed: true,
    });
  });

  it("applies a formatter to the read value", () => {
    const node = el({ defaultValue: "10.0" });
    const out = bindProps(node, STRING, { format: { value: (raw) => String(Number(raw)) } });
    expect(out).toEqual({ defaultValue: "10" });
  });
});

describe("readUpdatedProps", () => {
  it("returns nothing for an uncontrolled component", () => {
    const node = el({ defaultValue: "[20,80]" });
    expect(readUpdatedProps(node, NUMBER_LIST, snapshotDataset(node, ["value"]))).toEqual({});
  });

  it("returns a controlled value that changed", () => {
    const node = el({ value: "[20,80]", controlled: "true" });
    const before = snapshotDataset(node, ["value", "defaultValue"]);
    node.dataset.value = "[30,70]";
    expect(readUpdatedProps(node, NUMBER_LIST, before)).toEqual({ value: [30, 70] });
  });

  it("returns nothing when the value did not change", () => {
    const node = el({ value: "[20,80]", controlled: "true" });
    const before = snapshotDataset(node, ["value", "defaultValue"]);
    expect(readUpdatedProps(node, NUMBER_LIST, before)).toEqual({});
  });

  it("treats a missing snapshot as changed", () => {
    const node = el({ value: "[5]", controlled: "true" });
    expect(readUpdatedProps(node, NUMBER_LIST, undefined)).toEqual({ value: [5] });
  });

  it("syncs a form field even when not controlled", () => {
    const node = el({ value: "[5]", formField: "true" });
    const before = snapshotDataset(node, ["value", "defaultValue"]);
    node.dataset.value = "[6]";
    expect(readUpdatedProps(node, NUMBER_LIST, before)).toEqual({ value: [6] });
  });

  it("returns a changed checked value", () => {
    const node = el({ checked: "false", controlled: "true" });
    const before = snapshotDataset(node, ["checked"]);
    node.dataset.checked = "true";
    expect(readUpdatedProps(node, CHECKED, before)).toEqual({ checked: true });
  });
});
