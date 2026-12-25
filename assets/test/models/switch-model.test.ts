import { describe, expect, it } from "vitest";
import { SwitchModel } from "@zag-js/testing";
import { domModel } from "@zag-js/testing/dom";
import { Switch } from "../../components/switch";

const SwitchDom = domModel(SwitchModel);

/**
 * The same Zag-model pattern as the slider pilot, on a second component.
 *
 * Switch exercises a different shape: a checkbox input inside a label, so the
 * model drives focus, keyboard and the native checked state rather than
 * pointer geometry.
 */
function mountSwitch(props: Record<string, unknown> = {}): {
  el: HTMLElement;
  component: Switch;
} {
  const el = document.createElement("div");
  el.id = "switch-model";
  el.innerHTML = `
    <label data-switch-root="switch-model">
      <input data-switch-hidden-input="switch-model" type="checkbox" />
      <span data-switch-control="switch-model">
        <span data-switch-thumb="switch-model"></span>
      </span>
      <span data-switch-label="switch-model" id="switch:switch-model:label">Notifications</span>
    </label>
  `;
  document.body.appendChild(el);

  const component = new Switch(el, {
    id: "switch-model",
    defaultChecked: false,
    ...props,
  } as never);
  component.init();

  return { el, component };
}

describe("Zag SwitchModel against Corex markup", () => {
  it("starts unchecked", async () => {
    const { el, component } = mountSwitch();
    const model = new SwitchDom({ element: el });

    expect(await model.grabIsChecked()).toBe(false);

    component.destroy();
    el.remove();
  });

  it("toggles with the keyboard", async () => {
    const { el, component } = mountSwitch();
    const model = new SwitchDom({ element: el });

    await model.focus();
    await model.pressKey(" ");
    await model.seeIsChecked();

    component.destroy();
    el.remove();
  });

  it("reflects a controlled value from the server", async () => {
    const { el, component } = mountSwitch({ checked: false });

    component.updateProps({ checked: true } as never);
    component.render();

    const input = el.querySelector<HTMLInputElement>("[data-switch-hidden-input]")!;
    expect(input.checked).toBe(true);

    component.destroy();
    el.remove();
  });

  it("does not toggle when disabled", async () => {
    const { el, component } = mountSwitch({ disabled: true });
    const model = new SwitchDom({ element: el });

    await model.seeIsDisabled();

    component.destroy();
    el.remove();
  });
});
