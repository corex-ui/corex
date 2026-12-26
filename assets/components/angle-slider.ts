import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/angle-slider";
import { Component, corexPart, type SchemaOf, withSpecIds } from "../lib/core";
import { syncHiddenInputValue } from "../lib/value-form-sync";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class AngleSlider extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("angle-slider", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const hiddenInputEl = this.queryPart<HTMLInputElement>(
      corexPart("angle-slider", "hidden-input")
    );
    if (hiddenInputEl instanceof HTMLInputElement) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        String(this.api.value),
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps() as Record<string, unknown>
      );
      // data-submit-name is always the form name; data-name is gated until used.
      // Strip Zag's name until the server/hook has named the input.
      const submitName = this.el.dataset.submitName;
      const gatedName = this.el.dataset.name;
      if (submitName && !gatedName) {
        hiddenInputEl.removeAttribute("name");
        hiddenInputEl.removeAttribute("form");
      }
    }

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    const thumbEl = this.queryPart(parts.thumb);
    if (thumbEl) this.spreadProps(thumbEl, this.api.getThumbProps());

    const valueTextEl = this.queryPart(parts.valueText);
    if (valueTextEl) {
      this.spreadProps(valueTextEl, this.api.getValueTextProps());
      const valueSpan = this.queryPart<HTMLInputElement>(corexPart("angle-slider", "value"), {
        root: valueTextEl,
      });
      const format = this.el.dataset.valueTextAs;
      const nextValue =
        format === "raw"
          ? String(this.api.value)
          : String(this.api.valueAsDegree ?? this.api.value);
      if (valueSpan && valueSpan.textContent !== nextValue) valueSpan.textContent = nextValue;
    }

    const markerGroupEl = this.queryPart(parts.markerGroup);
    if (markerGroupEl) this.spreadProps(markerGroupEl, this.api.getMarkerGroupProps());

    this.el.querySelectorAll<HTMLElement>("[data-angle-slider-marker]").forEach((markerEl) => {
      const valueStr = markerEl.dataset.value;
      if (valueStr == null) return;
      const value = Number(valueStr);
      if (Number.isNaN(value)) return;
      this.spreadProps(markerEl, this.api.getMarkerProps({ value }));
    });
  }
}
