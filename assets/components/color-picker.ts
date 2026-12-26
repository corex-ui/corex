import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, parse, type Props, type Api } from "@zag-js/color-picker";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";
import { syncHiddenInputValue } from "../lib/value-form-sync";

type Schema = SchemaOf<typeof machine>;

export class ColorPicker extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("color-picker", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  private reassertSwatchColor(swatchEl: HTMLElement, colorValue: unknown): void {
    this.spreadProps(swatchEl, this.api.getSwatchProps({ value: colorValue as never }));
    let color =
      typeof colorValue === "string"
        ? colorValue
        : ((colorValue as { toString?: (format?: string) => string } | null)?.toString?.("css") ??
          "");
    if (
      !color &&
      colorValue &&
      typeof (colorValue as { toString?: () => string }).toString === "function"
    ) {
      try {
        color = String((colorValue as { toString: () => string }).toString());
      } catch {
        color = "";
      }
    }
    if (!color && this.api.valueAsString) color = this.api.valueAsString;
    if (color) {
      swatchEl.style.setProperty("--color", color);
      swatchEl.style.background = color;
    }
  }

  render(): void {
    const rootEl = this.el.querySelector<HTMLElement>("[data-color-picker-root]");
    if (rootEl) this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.el.querySelector<HTMLElement>("[data-color-picker-label]");
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const hiddenInputEl = this.el.querySelector<HTMLInputElement>(
      "[data-color-picker-hidden-input]"
    );
    if (hiddenInputEl) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        this.api.valueAsString ?? "",
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps() as Record<string, unknown>
      );
    }

    const controlEl = this.el.querySelector<HTMLElement>("[data-color-picker-control]");
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    const triggerEl = this.el.querySelector<HTMLElement>("[data-color-picker-trigger]");
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());

    const transparencyGrids = this.el.querySelectorAll<HTMLElement>(
      "[data-color-picker-transparency-grid]"
    );
    transparencyGrids.forEach((el) => {
      const size = el.getAttribute("data-size") || "12px";
      this.spreadProps(el, this.api.getTransparencyGridProps({ size }));
    });

    const triggerSwatch = triggerEl?.querySelector<HTMLElement>("[data-color-picker-swatch]");
    if (triggerSwatch) {
      this.reassertSwatchColor(triggerSwatch, this.api.value);
    }

    const hexInputs = this.el.querySelectorAll<HTMLInputElement>(
      '[data-color-picker-channel-input][data-channel="hex"]'
    );
    hexInputs.forEach((el) =>
      this.spreadProps(el, this.api.getChannelInputProps({ channel: "hex" }))
    );

    const alphaInputs = this.el.querySelectorAll<HTMLInputElement>(
      '[data-color-picker-channel-input][data-channel="alpha"]'
    );
    alphaInputs.forEach((el) =>
      this.spreadProps(el, this.api.getChannelInputProps({ channel: "alpha" }))
    );

    const positionerEl = this.el.querySelector<HTMLElement>("[data-color-picker-positioner]");
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());

    const contentEl = this.el.querySelector<HTMLElement>("[data-color-picker-content]");
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());

    const areaEl = this.el.querySelector<HTMLElement>("[data-color-picker-area]");
    if (areaEl) this.spreadProps(areaEl, this.api.getAreaProps());

    const areaBgEl = this.el.querySelector<HTMLElement>("[data-color-picker-area-background]");
    if (areaBgEl) this.spreadProps(areaBgEl, this.api.getAreaBackgroundProps());

    const areaThumbEl = this.el.querySelector<HTMLElement>("[data-color-picker-area-thumb]");
    if (areaThumbEl) this.spreadProps(areaThumbEl, this.api.getAreaThumbProps());

    const hueSliderEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider][data-channel="hue"]'
    );
    if (hueSliderEl)
      this.spreadProps(hueSliderEl, this.api.getChannelSliderProps({ channel: "hue" }));

    const hueTrackEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider-track][data-channel="hue"]'
    );
    if (hueTrackEl)
      this.spreadProps(
        hueTrackEl,
        this.api.getChannelSliderTrackProps({ channel: "hue", format: "hsba" })
      );

    const hueThumbEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider-thumb][data-channel="hue"]'
    );
    if (hueThumbEl)
      this.spreadProps(
        hueThumbEl,
        this.api.getChannelSliderThumbProps({ channel: "hue", format: "hsba" })
      );

    const alphaSliderEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider][data-channel="alpha"]'
    );
    if (alphaSliderEl)
      this.spreadProps(alphaSliderEl, this.api.getChannelSliderProps({ channel: "alpha" }));

    const alphaTrackEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider-track][data-channel="alpha"]'
    );
    if (alphaTrackEl)
      this.spreadProps(
        alphaTrackEl,
        this.api.getChannelSliderTrackProps({ channel: "alpha", format: "hsba" })
      );

    const alphaThumbEl = this.el.querySelector<HTMLElement>(
      '[data-color-picker-channel-slider-thumb][data-channel="alpha"]'
    );
    if (alphaThumbEl)
      this.spreadProps(
        alphaThumbEl,
        this.api.getChannelSliderThumbProps({ channel: "alpha", format: "hsba" })
      );

    const redInputs = this.el.querySelectorAll<HTMLInputElement>(
      '[data-color-picker-channel-input][data-channel="red"]'
    );
    redInputs.forEach((el) =>
      this.spreadProps(el, this.api.getChannelInputProps({ channel: "red" }))
    );

    const greenInputs = this.el.querySelectorAll<HTMLInputElement>(
      '[data-color-picker-channel-input][data-channel="green"]'
    );
    greenInputs.forEach((el) =>
      this.spreadProps(el, this.api.getChannelInputProps({ channel: "green" }))
    );

    const blueInputs = this.el.querySelectorAll<HTMLInputElement>(
      '[data-color-picker-channel-input][data-channel="blue"]'
    );
    blueInputs.forEach((el) =>
      this.spreadProps(el, this.api.getChannelInputProps({ channel: "blue" }))
    );

    const swatchGroupEl = this.el.querySelector<HTMLElement>("[data-color-picker-swatch-group]");
    if (swatchGroupEl) this.spreadProps(swatchGroupEl, this.api.getSwatchGroupProps());

    const swatchTriggers = this.el.querySelectorAll<HTMLElement>(
      "[data-color-picker-swatch-trigger][data-value]"
    );
    swatchTriggers.forEach((trigger) => {
      const value = trigger.getAttribute("data-value");
      if (value) this.spreadProps(trigger, this.api.getSwatchTriggerProps({ value }));
      const swatchEl = trigger.querySelector<HTMLElement>("[data-color-picker-swatch][data-value]");
      if (swatchEl) {
        const swatchValue = swatchEl.getAttribute("data-value");
        if (swatchValue) this.reassertSwatchColor(swatchEl, swatchValue);
      }
    });
  }
}

export { parse };
