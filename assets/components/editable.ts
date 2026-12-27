import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/editable";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";
import { syncInputFormAssociation } from "../lib/util";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Editable extends Component<Props, Api, Schema> {
  /** Text for the item being edited; v2 reads it from `getValueText`. */
  private getValueText: (value: string) => string = () => "";

  constructor(el: HTMLElement | null, props: Props) {
    super(el, props);
    this.getValueText = props.getValueText ?? (() => "");
  }

  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("editable", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  /**
   * The committed text.
   *
   * v2 keeps the committed text on the preview (via `getValueText`) and the
   * text being typed on `inputValue`, which is empty until an edit starts.
   */
  get value(): string {
    return this.getValueText(this.api.editingValue ?? "");
  }

  setValue(value: string): void {
    this.api.edit({ value: "", text: value });
    this.api.commit();
  }

  render(): void {
    const inputEl = this.queryPart(parts.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());

    const previewEl = this.queryPart(parts.preview);
    if (previewEl) {
      this.spreadProps(previewEl, this.api.getPreviewProps({ value: this.api.editingValue ?? "" }));
      const committed = this.value;
      const placeholder =
        this.el.getAttribute("data-placeholder") ??
        previewEl.getAttribute("data-placeholder") ??
        "";
      previewEl.textContent = committed === "" ? placeholder : committed;
      if (committed === "") previewEl.setAttribute("data-placeholder-shown", "");
      else previewEl.removeAttribute("data-placeholder-shown");
    }

    if (inputEl instanceof HTMLInputElement) {
      const hidden = inputEl.hidden || inputEl.hasAttribute("hidden");
      if (!this.api.editing || hidden) {
        const committed = this.value;
        if (inputEl.value !== committed) inputEl.value = committed;
      }
      syncInputFormAssociation(inputEl, this.el);
    }
  }
}
