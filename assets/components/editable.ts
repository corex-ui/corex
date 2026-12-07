import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api} from "@zag-js/editable";
import {Component, type SchemaOf} from "../lib/core";
import { syncInputFormAssociation } from "../lib/util";


type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Editable extends Component<Props, Api, Schema> {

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

    const controlEl = this.queryPart(parts.control);
    if (controlEl) {
      this.spreadProps(controlEl, this.api.getControlProps());
      // Zag control props omit data-readonly; keep host/SSR signal for ui-readonly.
      if (this.el.hasAttribute("data-readonly")) {
        controlEl.setAttribute("data-readonly", "");
      } else {
        controlEl.removeAttribute("data-readonly");
      }
    }

    const areaEl = this.queryPart(parts.area);
    if (areaEl) this.spreadProps(areaEl, this.api.getAreaProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const formValueEl = this.el.querySelector<HTMLInputElement>(`#${this.el.id}-value`);
    if (formValueEl) {
      formValueEl.value = this.api.value;
      syncInputFormAssociation(formValueEl, this.el);
    }

    const inputEl = this.queryPart(parts.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());

    const previewEl = this.queryPart(parts.preview);
    if (previewEl) this.spreadProps(previewEl, this.api.getPreviewProps());

    const editTriggerEl = this.queryPart(parts.editTrigger);
    if (editTriggerEl) this.spreadProps(editTriggerEl, this.api.getEditTriggerProps());

    const submitTriggerEl = this.queryPart(parts.submitTrigger);
    if (submitTriggerEl) this.spreadProps(submitTriggerEl, this.api.getSubmitTriggerProps());

    const cancelTriggerEl = this.queryPart(parts.cancelTrigger);
    if (cancelTriggerEl) this.spreadProps(cancelTriggerEl, this.api.getCancelTriggerProps());
  }
}
