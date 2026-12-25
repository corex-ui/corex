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

  it("syncs form-value hidden input from api value", () => {
    const el = editableTree();
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    hidden.id = `${el.id}-value`;
    hidden.setAttribute("data-editable-form-value", "");
    el.appendChild(hidden);
    const c = new Editable(el, { id: el.id, getValueText: () => "Saved" });
    c.init();
    expect(hidden.value).toBe("Saved");
    c.destroy();
  });
});
