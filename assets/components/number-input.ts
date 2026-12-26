import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/number-input";
import { Component, corexPart, type SchemaOf, withSpecIds } from "../lib/core";
import { getNumber } from "../lib/util";
import { resolveNumberInputSubmitValue } from "../lib/number-input-format";
import { syncHiddenInputValue } from "../lib/value-form-sync";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class NumberInput extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("number-input", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    const valueTextEl = this.queryPart(parts.valueText);
    if (valueTextEl) this.spreadProps(valueTextEl, this.api.getValueTextProps());

    const inputEl = this.queryPart(parts.input);
    if (inputEl instanceof HTMLInputElement) {
      const visibleProps = { ...(this.api.getInputProps() as Record<string, unknown>) };
      delete visibleProps.name;
      delete visibleProps.form;
      const ssrAriaLabel = inputEl.getAttribute("aria-label");
      this.spreadProps(inputEl, visibleProps);
      // Keep SSR aria-label when there is no label part (Zag input props omit it).
      if (ssrAriaLabel && !inputEl.getAttribute("aria-label")) {
        inputEl.setAttribute("aria-label", ssrAriaLabel);
      }
      const formatted = this.api.formattedValue;
      if (inputEl.value !== formatted) {
        inputEl.value = formatted;
      }
    }

    const decrementEl = this.queryPart(parts.decrementTrigger);
    if (decrementEl) this.spreadProps(decrementEl, this.api.getDecrementTriggerProps());

    const incrementEl = this.queryPart(parts.incrementTrigger);
    if (incrementEl) this.spreadProps(incrementEl, this.api.getIncrementTriggerProps());

    const hiddenInputEl = this.queryPart<HTMLInputElement>(
      corexPart("number-input", "hidden-input")
    );
    if (hiddenInputEl instanceof HTMLInputElement) {
      const step = getNumber(this.el, "step") ?? 1;
      const submit = resolveNumberInputSubmitValue(
        this.api.value ?? undefined,
        this.api.formattedValue,
        step
      );
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        submit,
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps() as Record<string, unknown>
      );
    }
  }
}
