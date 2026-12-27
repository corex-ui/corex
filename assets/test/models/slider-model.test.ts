import { describe, expect, it } from "vitest";
import { SliderModel } from "@zag-js/testing";
import { domModel } from "@zag-js/testing/dom";
import { Slider } from "../../components/slider";

const SliderDom = domModel(SliderModel);

/**
 * Runs Zag's own Slider model against Corex's rendered markup.
 *
 * These models encode the behavior Zag promises (keyboard, pointer, aria,
 * range geometry), so testing Corex through them asserts that the wrapper and
 * the Elixir markup actually expose what the machine expects. They are faster
 * than Wallaby and do not need a server.
 */
function mountSlider(props: Record<string, unknown> = {}): {
  el: HTMLElement;
  component: Slider;
} {
  const el = document.createElement("div");
  el.id = "slider-model";
  el.innerHTML = `
    <div data-slider-root="slider-model">
      <span data-slider-label="slider-model" id="slider:slider-model:label">Volume</span>
      <div data-slider-control="slider-model">
        <div data-slider-track="slider-model">
          <div data-slider-range="slider-model"></div>
          <div data-slider-thumb="slider-model" data-index="0"></div>
        </div>
      </div>
      <output data-slider-value-text="slider-model"></output>
      <input data-slider-hidden-input="slider-model" data-index="0" type="hidden" />
    </div>
  `;
  document.body.appendChild(el);

  const component = new Slider(el, {
    id: "slider-model",
    min: 0,
    max: 100,
    defaultValue: [40],
    ...props,
  } as never);
  component.init();

  return { el, component };
}

describe("Zag SliderModel against Corex markup", () => {
  it("reports the rendered value", async () => {
    const { el, component } = mountSlider();
    const model = new SliderDom({ element: el });

    expect(await model.grabThumbValue(0)).toBe(40);

    component.destroy();
    el.remove();
  });

  it("moves the thumb with the keyboard", async () => {
    const { el, component } = mountSlider();
    const model = new SliderDom({ element: el });

    await model.focusThumb(0);
    await model.pressKey("ArrowRight");
    await model.seeThumbValue(0, 41);

    component.destroy();
    el.remove();
  });

  it("follows a server-pushed value", async () => {
    const { el, component } = mountSlider();
    const model = new SliderDom({ element: el });

    component.updateProps({ value: [70] } as never);
    component.render();

    await model.seeThumbValue(0, 70);

    component.destroy();
    el.remove();
  });

  it("marks the root disabled and keeps the thumb inert", async () => {
    // Zag writes `data-disabled` on the root but, in next.7, the thumb only
    // receives `aria-disabled`. Assert what Corex actually renders so a Zag
    // change shows up here rather than in a browser.
    const { el, component } = mountSlider({ disabled: true });

    const root = el.querySelector("[data-slider-root]")!;
    const thumb = el.querySelector("[data-slider-thumb]")!;

    expect(root.hasAttribute("data-disabled")).toBe(true);
    expect(thumb.getAttribute("aria-disabled")).toBe("true");

    component.destroy();
    el.remove();
  });
});
