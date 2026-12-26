import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/editable";
import { Component, corexPart, type SchemaOf } from "../lib/core";
import { syncInputFormAssociation } from "../lib/util";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

/**
 * Corex keeps the v1 anatomy on top of the v2 machine.
 *
 * Zag v2 reduced `@zag-js/editable` to `preview` and `input`: the field is
 * edited in place by clicking the preview, and the edit/submit/cancel triggers
 * are gone. Corex's public API still exposes root, control, area, label and the
 * three triggers, so those parts are rendered here and given state that the v2
 * machine already computes (`api.editing`, `api.editingValue`, `api.isEditable`).
 *
 * The behaviour change users see is the v2 one: clicking the preview starts an
 * edit. The triggers remain as an explicit alternative for keyboard and
 * scripted flows.
 */
const corex = {
  root: corexPart("editable", "root"),
  control: corexPart("editable", "control"),
  area: corexPart("editable", "area"),
  label: corexPart("editable", "label"),
  editTrigger: corexPart("editable", "edit-trigger"),
  submitTrigger: corexPart("editable", "submit-trigger"),
  cancelTrigger: corexPart("editable", "cancel-trigger"),
};

export class Editable extends Component<Props, Api, Schema> {
  /** Text for the item being edited; v2 reads it from `getValueText`. */
  private getValueText: (value: string) => string = () => "";

  constructor(el: HTMLElement | null, props: Props) {
    super(el, props);
    this.getValueText = props.getValueText ?? (() => "");
  }

  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, props);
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
    const editing = this.api.editing;
    const disabled = this.el.hasAttribute("data-disabled");
    const readOnly = this.el.hasAttribute("data-readonly");
    const invalid = this.el.hasAttribute("data-invalid");
    const required = this.el.hasAttribute("data-required");
    const dir = this.el.getAttribute("dir") ?? undefined;

    const shared = {
      "data-disabled": disabled ? "" : undefined,
      "data-readonly": readOnly ? "" : undefined,
      "data-invalid": invalid ? "" : undefined,
      "data-required": required ? "" : undefined,
      "data-editing": editing ? "" : undefined,
      dir,
    } as Record<string, string | undefined>;

    const rootEl = this.queryPart(corex.root) ?? this.el;
    this.spreadProps(rootEl, shared);

    const controlEl = this.queryPart(corex.control);
    if (controlEl) this.spreadProps(controlEl, shared);

    const areaEl = this.queryPart(corex.area);
    if (areaEl) this.spreadProps(areaEl, shared);

    const labelEl = this.queryPart(corex.label);
    if (labelEl) this.spreadProps(labelEl, shared);

    // v2 owns these two parts completely.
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

    const canEdit = !disabled && !readOnly;

    const editTriggerEl = this.queryPart(corex.editTrigger);
    if (editTriggerEl) {
      this.spreadProps(editTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Edit",
        "data-state": editing ? "editing" : "idle",
        hidden: !canEdit || editing ? "" : undefined,
        onClick: () => {
          if (!canEdit) return;
          this.api.edit({ value: "" });
        },
      });
    }

    const submitTriggerEl = this.queryPart(corex.submitTrigger);
    if (submitTriggerEl) {
      this.spreadProps(submitTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Save",
        "data-state": editing ? "editing" : "idle",
        hidden: editing ? undefined : "",
        onClick: () => {
          this.api.commit();
        },
      });
    }

    const cancelTriggerEl = this.queryPart(corex.cancelTrigger);
    if (cancelTriggerEl) {
      this.spreadProps(cancelTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Cancel",
        "data-state": editing ? "editing" : "idle",
        hidden: editing ? undefined : "",
        onClick: () => {
          this.api.cancel();
        },
      });
    }

    const formValueEl = this.el.querySelector<HTMLInputElement>(`#${this.el.id}-value`);
    if (formValueEl) {
      formValueEl.value = this.value;
      syncInputFormAssociation(formValueEl, this.el);
    }
  }
}
