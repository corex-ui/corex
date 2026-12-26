import { describe, expect, it } from "vitest";
import { Editable } from "../../components/editable";
import { editableTree } from "../helpers/component-smoke";

describe("Editable", () => {
  it("render includes preview and input parts", () => {
    const el = editableTree();
    const c = new Editable(el, { id: el.id, getValueText: () => "Edit me" });
    c.render();
    expect(el.querySelector("[data-editable-preview]")).toBeTruthy();
    expect(el.querySelector("[data-editable-input]")).toBeTruthy();
    c.destroy();
  });

  it("syncs the named Zag input from the committed value", () => {
    const el = editableTree();
    const placeholder = el.querySelector("[data-editable-input]");
    const input = document.createElement("input");
    input.setAttribute("data-editable-input", el.id);
    input.hidden = true;
    placeholder?.replaceWith(input);
    const c = new Editable(el, { id: el.id, getValueText: () => "Saved" });
    c.init();
    expect(input.value).toBe("Saved");
    c.destroy();
  });
});
