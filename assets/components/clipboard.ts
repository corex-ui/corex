import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/clipboard";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Clipboard extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("clipboard", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root);
    if (rootEl) {
      this.spreadProps(rootEl, this.api.getRootProps());

      const labelEl = this.queryPart(parts.label, { root: rootEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getLabelProps());
      }

      const controlEl = this.queryPart(parts.control, { root: rootEl });
      if (controlEl) {
        this.spreadProps(controlEl, this.api.getControlProps());

        const inputEl = this.queryPart(parts.input, { root: controlEl });
        if (inputEl) {
          const inputProps = { ...this.api.getInputProps() };
          const inputAriaLabel = this.el.dataset.inputAriaLabel;
          if (inputAriaLabel) {
            inputProps["aria-label"] = inputAriaLabel;
          }
          this.spreadProps(inputEl, inputProps);
        }

        const triggerEl = this.queryPart(parts.trigger, { root: controlEl });
        if (triggerEl) {
          const triggerProps = { ...this.api.getTriggerProps() };
          const ariaLabel = this.el.dataset.triggerAriaLabel;
          if (ariaLabel) {
            triggerProps["aria-label"] = ariaLabel;
          }
          this.spreadProps(triggerEl, triggerProps);
        }
      }
    }
  }
}
