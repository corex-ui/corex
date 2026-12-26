import { connect, machine, collection, type Props, type Api, anatomy } from "@zag-js/listbox";
import type { ListCollection } from "@zag-js/collection";
import { VanillaMachine } from "@zag-js/vanilla";
import { Component, withSpecIds, type SchemaOf } from "../lib/core";
import { itemValue, zagListCollectionConfig } from "../lib/list-collection";

type Item = {
  value?: string;
  label: string;
  disabled?: boolean;
  group?: string;
};

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Listbox extends Component<Props<Item>, Api, Schema> {
  private _options: Item[] = [];
  hasGroups: boolean = false;

  constructor(el: HTMLElement | null, props: Props<Item>) {
    super(el, props);
    const collectionFromProps = (props as Props<Item> & { collection?: { items: Item[] } })
      .collection;
    this._options = collectionFromProps?.items ?? [];
  }

  get options(): Item[] {
    return Array.isArray(this._options) ? this._options : [];
  }

  setOptions(options: Item[]) {
    this._options = Array.isArray(options) ? options : [];
  }

  getCollection(): ListCollection<Item> {
    return collection(zagListCollectionConfig(this.options, this.hasGroups));
  }

  initMachine(props: Props<Item>): VanillaMachine<Schema> {
    const getCollection = this.getCollection.bind(this);
    return new VanillaMachine(machine, {
      ...withSpecIds("listbox", props),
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

    const isOwnedByContent = (el: Element) => el.closest("[data-listbox-content]") === contentEl;

    contentEl.querySelectorAll<HTMLElement>("[data-listbox-item-group]").forEach((groupEl) => {
      if (!isOwnedByContent(groupEl)) return;
      const groupId = groupEl.dataset.id ?? "";
      this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
      const labelEl = this.queryPart(parts.itemGroupLabel, { root: groupEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
      }
    });

    contentEl.querySelectorAll<HTMLElement>("[data-listbox-item]").forEach((itemEl) => {
      if (!isOwnedByContent(itemEl)) return;
      const value = itemEl.dataset.value ?? "";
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
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const hiddenInputs = this.el.querySelectorAll<HTMLInputElement>("[data-listbox-hidden-input]");
    const values = this.api.value ?? [];
    hiddenInputs.forEach((input, index) => {
      const next = values[index] ?? "";
      if (input.value !== next) input.value = next;
    });

    const inputEl = this.queryPart(parts.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());

    const contentEl = this.queryPart(parts.content);
    if (contentEl) {
      this.spreadProps(contentEl, this.api.getContentProps());
      const listEl = this.queryPart(parts.list, { root: contentEl });
      if (listEl) this.spreadProps(listEl, this.api.getListProps());
      this.applyItemProps();
    }
  }
}
