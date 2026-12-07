import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api} from "@zag-js/pin-input";
import {Component, partSelector, corexPart, type SchemaOf} from "../lib/core";
import { stripZagSubmitNames } from "../lib/form-field-array-submit";
import { getString } from "../lib/util";
import { syncHiddenInputValue } from "../lib/value-form-sync";


type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class PinInput extends Component<Props, Api, Schema> {

  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, props);
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

    render(): void {
    const rootEl =
      this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const hiddenInputEl = this.queryPart<HTMLInputElement>(corexPart("pin-input", "hidden-input"));
    if (hiddenInputEl instanceof HTMLInputElement) {
      syncHiddenInputValue(
        hiddenInputEl,
        this.el,
        this.api.valueAsString ?? "",
        (el, props) => this.spreadProps(el, props),
        this.api.getHiddenInputProps() as Record<string, unknown>
      );
      if (getString(this.el, "submitName")) {
        hiddenInputEl.removeAttribute("name");
        hiddenInputEl.removeAttribute("form");
      }
    }

    stripZagSubmitNames(this.el, "pin-input", ["hidden-input", "input"]);

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    // Prefer DOM order over data-index lookup so props (incl. data-ownedby) are
    // always applied — Zag focus advance queries inputs by [data-ownedby].
    const inputEls = Array.from(
      this.el.querySelectorAll<HTMLElement>(partSelector(parts.input))
    );
    const count = Math.max(this.api.items?.length ?? 0, inputEls.length);
    for (let i = 0; i < count; i += 1) {
      const inputEl =
        inputEls[i] ??
        this.el.querySelector<HTMLElement>(
          `[data-pin-input-input][data-index="${i}"]`
        );
      if (!inputEl) continue;
      this.spreadProps(inputEl, this.api.getInputProps({ index: i }));
      // Cells must not participate in <form phx-change> — hiddens submit instead.
      inputEl.removeAttribute("name");
      inputEl.setAttribute("form", "");
    }
  }
}
