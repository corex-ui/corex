import { connect, machine, collection, type Props, type Api, anatomy } from "@zag-js/select";
import type { ListCollection } from "@zag-js/collection";
import { VanillaMachine } from "@zag-js/vanilla";
import { Component, corexPart, type SchemaOf } from "../lib/core";
import { itemValue, zagListCollectionConfig } from "../lib/list-collection";
import { getBoolean, getString, syncInputFormAssociation } from "../lib/util";

type Item = {
  value?: string;
  label: string;
  disabled?: boolean;
  group?: string;
};

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Select extends Component<Props, Api, Schema> {
  private _options: Item[] = [];
  hasGroups: boolean = false;
  private placeholder: string = "";

  constructor(el: HTMLElement | null, props: Props) {
    super(el, props);
    const collectionFromProps = (props as Props & { collection?: { items: Item[] } }).collection;
    this._options = collectionFromProps?.items ?? [];
    this.placeholder = getString(this.el, "placeholder") || "";
  }

  get options(): Item[] {
    return Array.isArray(this._options) ? this._options : [];
  }

  setOptions(options: Item[]) {
    this._options = Array.isArray(options) ? options : [];
  }

  /** Refresh placeholder from host dataset (may change across LiveView morphs). */
  refreshPlaceholder(): void {
    this.placeholder = getString(this.el, "placeholder") || "";
  }

  getCollection(): ListCollection<Item> {
    return collection(zagListCollectionConfig(this.options, this.hasGroups));
  }

  initMachine(props: Props): VanillaMachine<Schema> {
    const getCollection = this.getCollection.bind(this);

    return new VanillaMachine(machine, {
      ...props,
      get collection() {
        return getCollection();
      },
    });
  }
  initApi(): Api {
    return this.zagConnect(connect);
  }

  applyItemProps(): void {
    const contentEl = this.queryPart(parts.content);
    if (!contentEl) return;

    const isOwnedByContent = (el: Element) =>
      el.closest('[data-select-content]') === contentEl;

    contentEl
      .querySelectorAll<HTMLElement>('[data-select-item-group]')
      .forEach((groupEl) => {
        if (!isOwnedByContent(groupEl)) return;
        const groupId = groupEl.dataset.id ?? "";
        this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
        const labelEl = this.queryPart(parts.itemGroupLabel, { root: groupEl });
        if (labelEl) {
          this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
        }
      });

    contentEl
      .querySelectorAll<HTMLElement>('[data-select-item]')
      .forEach((itemEl) => {
        if (!isOwnedByContent(itemEl)) return;
        const value = itemEl.dataset.value ?? "";
        if (!value) return;

        const item = this.options.find((i) => String(itemValue(i)) === String(value));
        if (!item) return;

        this.spreadProps(itemEl, this.api.getItemProps({ item }));

        const textEl = this.queryPart(parts.itemText, { root: itemEl });
        if (textEl) {
          this.spreadProps(textEl, this.api.getItemTextProps({ item }));
        }

        const indicatorEl = this.queryPart(parts.itemIndicator, { root: itemEl });
        if (indicatorEl) {
          this.spreadProps(indicatorEl, this.api.getItemIndicatorProps({ item }));
        }
      });
  }

  render(): void {
    const root =
      this.queryPart(parts.root) ?? this.el;

    this.spreadProps(root, this.api.getRootProps());

    const valueInput = this.queryPart<HTMLInputElement>(corexPart("select", "value-input"));
    const formArrayName = getString(this.el, "hiddenSelectName");

    if (valueInput) {
      syncInputFormAssociation(valueInput, this.el);

      if (valueInput.name && !formArrayName && !getBoolean(this.el, "controlled")) {
        const valueStr = this.api.value?.length ? this.api.value.map(String).join(",") : "";
        valueInput.value = valueStr;
      }
    }

    const hiddenSelect = this.queryPart<HTMLSelectElement>(corexPart("select", "hidden-select"));
    if (hiddenSelect) {
      this.spreadProps(hiddenSelect, this.api.getHiddenSelectProps());

      if (formArrayName) {
        hiddenSelect.name = formArrayName;
        hiddenSelect.disabled = false;

        const valueSet = new Set((this.api.value ?? []).map(String));

        Array.from(hiddenSelect.options).forEach((option) => {
          if (option.value === "") {
            option.selected = false;
            return;
          }

          option.selected = valueSet.has(option.value);
        });

        if (valueInput) valueInput.removeAttribute("name");
      } else if (valueInput?.name) {
        hiddenSelect.disabled = true;
        hiddenSelect.removeAttribute("name");
      } else if (hiddenSelect.name) {
        const valueSet = new Set((this.api.value ?? []).map(String));

        Array.from(hiddenSelect.options).forEach((option) => {
          if (option.value === "") {
            option.selected = false;
            return;
          }

          option.selected = valueSet.has(option.value);
        });
      } else {
        hiddenSelect.disabled = true;
        hiddenSelect.removeAttribute("name");
      }

      syncInputFormAssociation(hiddenSelect, this.el);
    }

    const staticParts = [
      [parts.label, () => this.api.getLabelProps()],
      [parts.control, () => this.api.getControlProps()],
      [parts.trigger, () => this.api.getTriggerProps()],
      [parts.indicator, () => this.api.getIndicatorProps()],
      [parts.clearTrigger, () => this.api.getClearTriggerProps()],
      [parts.positioner, () => this.api.getPositionerProps()],
      [parts.list, () => this.api.getListProps()],
    ] as const;
    for (const [part, props] of staticParts) {
      const el = this.queryPart(part);
      if (el) this.spreadProps(el, props());
    }

    const valueText = this.el.querySelector<HTMLElement>(
      '[data-select-trigger] [data-select-item-text]'
    );
    if (valueText && this.el.dataset.updateTrigger !== "false") {
      this.refreshPlaceholder();
      const valueAsString = this.api.valueAsString;
      if (this.api.value && this.api.value.length > 0 && !valueAsString) {
        const selectedValue = this.api.value[0];
        const selectedItem = this.options.find((item: Item) => {
          return String(itemValue(item)) === String(selectedValue);
        });
        valueText.textContent = selectedItem?.label || this.placeholder;
      } else {
        valueText.textContent = valueAsString || this.placeholder;
      }
    }

    const contentEl = this.queryPart(parts.content);
    if (contentEl) {
      this.spreadProps(contentEl, this.api.getContentProps());
      this.applyItemProps();
    }
  }
}
