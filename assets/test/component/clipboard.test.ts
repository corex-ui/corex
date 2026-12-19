import { describe, expect, it } from "vitest";
import { Clipboard } from "../../components/clipboard";
import { clipboardTree } from "../helpers/component-smoke";

describe("Clipboard", () => {
  it("applies dataset aria labels to input and trigger", () => {
    const el = clipboardTree();
    el.dataset.inputAriaLabel = "Copy value";
    el.dataset.triggerAriaLabel = "Copy";
    el.innerHTML = `
      <div data-clipboard-root>
        <div data-clipboard-control>
          <input data-clipboard-input />
          <button data-clipboard-trigger></button>
        </div>
      </div>
    `;
    const c = new Clipboard(el, { id: el.id });
    c.render();
    expect(el.querySelector("[data-clipboard-input]")?.getAttribute("aria-label")).toBe(
      "Copy value"
    );
    expect(el.querySelector("[data-clipboard-trigger]")?.getAttribute("aria-label")).toBe("Copy");
    c.destroy();
  });
});
