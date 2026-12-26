import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/switch";
import { Component, corexPart, type SchemaOf, withSpecIds } from "../lib/core";
import { syncCheckableHiddenInput } from "../lib/checkable-form-sync";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Switch extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("switch", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());

    const inputEl = this.queryPart<HTMLInputElement>(corexPart("switch", "hidden-input"), {
      root: rootEl,
      direct: true,
    });
    if (inputEl instanceof HTMLInputElement) {
      syncCheckableHiddenInput(
        inputEl,
        this.el,
        this.api.checked === true,
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps() as Record<string, unknown>
      );
    }

    rootEl.querySelectorAll<HTMLElement>(":scope > [data-switch-label]").forEach((labelEl) => {
      this.spreadProps(labelEl, this.api.getLabelProps());
    });

    const controlEl = this.queryPart(parts.control, { root: rootEl, direct: true });
    if (controlEl) {
      this.spreadProps(controlEl, this.api.getControlProps());

      const thumbEl = this.queryPart(parts.thumb, { root: controlEl, direct: true });
      if (thumbEl) {
        this.spreadProps(thumbEl, this.api.getThumbProps());
      }
    }
  }
}
