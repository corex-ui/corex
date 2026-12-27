import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/password-input";
import { Component, withSpecIds, type SchemaOf } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class PasswordInput extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("password-input", props));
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

    const inputEl = this.queryPart(parts.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());

    const triggerEl = this.queryPart(parts.visibilityTrigger);
    if (triggerEl) this.spreadProps(triggerEl, this.api.getVisibilityTriggerProps());

    const indicatorEl = this.queryPart(parts.indicator);
    if (indicatorEl) this.spreadProps(indicatorEl, this.api.getIndicatorProps());
  }
}
