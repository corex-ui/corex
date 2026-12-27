import { connect, machine, type Props, type Api, anatomy } from "@zag-js/tabs";
import { VanillaMachine } from "@zag-js/vanilla";
import { Component, partSelector, withSpecIds, type SchemaOf } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Tabs extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("tabs", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());

    const listEl = this.queryPart(parts.list, { root: rootEl, direct: true });
    if (!listEl) return;
    this.spreadProps(listEl, this.api.getListProps());

    const triggers = listEl.querySelectorAll<HTMLElement>(":scope > [data-tabs-trigger]");

    triggers.forEach((triggerEl) => {
      const value = triggerEl.dataset.value;
      const disabled = triggerEl.dataset.disabled === "";

      if (!value) return;

      this.spreadProps(triggerEl, this.api.getTriggerProps({ value, disabled }));
    });

    const indicatorEl = rootEl.querySelector<HTMLElement>(partSelector(parts.indicator));
    if (indicatorEl) this.spreadProps(indicatorEl, this.api.getIndicatorProps());

    const contents = rootEl.querySelectorAll<HTMLElement>(":scope > [data-tabs-content]");

    contents.forEach((contentEl) => {
      const value = contentEl.dataset.value;

      if (!value) return;

      this.spreadProps(contentEl, this.api.getContentProps({ value }));
    });
  }
}
